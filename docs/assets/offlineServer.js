(function (global) {
  'use strict';

  const STORAGE_KEY = 'samosbor_singleplayer_db_v1';
  const SAVE_VERSION = 1;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function createDefaultNotebook() {
    return [
      "[ВВОДНАЯ]: Приговор приведён в исполнение. Нас, двадцать три заключённых, погрузили в клеть и отправили вниз, на нулевой этаж, в самое пекло Самосбора.",
      "[ВВОДНАЯ]: Мы почти достигли дна, когда лопнул трос. Клеть рухнула вниз.",
      "[ВВОДНАЯ]: Я очнулся среди обломков. Рядом — растерзанный конвоир.",
      "[ВВОДНАЯ]: Остальные выжившие разбежались кто куда. Я сорвал с конвоира противогаз и заперся в жилячейке.",
      "[ЦЕЛЬ]: Найти Главный Лифт в секторе E4 и подняться наверх.",
      "[СОВЕТ]: Не забывай про фильтр. Туман здесь живой."
    ];
  }

  function createDefaultPlayer(name) {
    const skinNum = Math.floor(Math.random() * 10) + 1;
    return {
      username: name || 'Ликвидатор-7749',
      talons: 0,
      hp: 100,
      maxHp: 100,
      filter: 100,
      hunger: 100,
      tox: 0,
      level: 1,
      xp: 0,
      monstersKilled: 0,
      bossesKilled: 0,
      roomsCleared: 0,
      puzzlesSolved: 0,
      rating: 0,
      playtime: 0,
      appearance: { skin: 'skin_' + skinNum },
      location: 'safe_room',
      floor: 0,
      maxFloor: 0,
      activeEvent: null,
      activeEventNode: null,
      workbenchLevel: 1,
      unlockedSectors: { 0: ['A0'] },
      questItems: [],
      foundItems: [],
      quickSlots: [null, null],
      solvedGames: [],
      bossDefeated: {},
      perks: [],
      mutations: [],
      robots: {},
      achievements: {},
      notebook: createDefaultNotebook(),
      equipment: {
        weapon: 'weapon_wood',
        clothes: 'clothes_robe',
        mask: 'mask_cloth',
        backpack: null
      },
      inventory: ['food_ration'],
      storage: []
    };
  }

  const LORE_LEADERBOARD = [
    { name: 'Ликвидатор Семен', title: 'Генеральный Секретарь', level: 28, floor: 24, playtime: 48200, rating: 18500 },
    { name: 'Сталкер Глеб', title: 'Генеральный Секретарь', level: 22, floor: 16, playtime: 31400, rating: 11200 },
    { name: 'Майор Борисов', title: 'Ударник Труда', level: 18, floor: 15, playtime: 24100, rating: 7450 },
    { name: 'Снайпер Анна', title: 'Ударник Труда', level: 15, floor: 12, playtime: 18500, rating: 5120 },
    { name: 'Борис «Торч»', title: 'Ударник Труда', level: 12, floor: 10, playtime: 12900, rating: 3200 },
    { name: 'Проф. Шухов', title: 'Ударник Труда', level: 10, floor: 7, playtime: 9400, rating: 2150 },
    { name: 'Дед Макар', title: 'Ударник Труда', level: 8, floor: 4, playtime: 6200, rating: 1450 },
    { name: 'Капитан Михалыч', title: 'Заключенный', level: 5, floor: 2, playtime: 3100, rating: 720 },
    { name: 'Сёма Шнифер', title: 'Заключенный', level: 3, floor: 1, playtime: 1450, rating: 310 }
  ];

  class LocalSocket {
    constructor() {
      this.id = 'local_inmate';
      this.connected = true;
      this._listeners = {};
      this._onceListeners = {};
      this._data = global.SAMOSBOR_DATA;
      this._db = this._loadDB();
      this._activeCombat = null;
      this._globalBoss = null;
      this._currentShopItems = [];
      this._nextShopUpdate = 0;
      this._lastWorkTime = 0;
      this._tickCount = 0;
      this._dirty = false;
      this._loopsStarted = false;

      if (!this._db.map) this._db.map = {};
      this._generateFloor(0);
      this._generateFloor(this._db.player.floor || 0);
      this._generateShop(false);

      // Schedule auto-connect & auto-login after client registers its listeners
      setTimeout(() => this._bootClient(), 60);
    }

    on(event, fn) {
      if (!this._listeners[event]) this._listeners[event] = [];
      this._listeners[event].push(fn);
      return this;
    }

    once(event, fn) {
      if (!this._onceListeners[event]) this._onceListeners[event] = [];
      this._onceListeners[event].push(fn);
      return this;
    }

    off(event, fn) {
      if (this._listeners[event]) {
        this._listeners[event] = fn ? this._listeners[event].filter(f => f !== fn) : [];
      }
      if (this._onceListeners[event]) {
        this._onceListeners[event] = fn ? this._onceListeners[event].filter(f => f !== fn) : [];
      }
      return this;
    }

    _dispatchClient(event, data) {
      const list = (this._listeners[event] || []).slice();
      for (let i = 0; i < list.length; i++) {
        try { list[i](data); } catch (e) { console.error('[OfflineSocket] listener error on', event, e); }
      }
      if (this._onceListeners[event] && this._onceListeners[event].length) {
        const onceList = this._onceListeners[event].splice(0);
        for (let i = 0; i < onceList.length; i++) {
          try { onceList[i](data); } catch (e) { console.error('[OfflineSocket] once listener error on', event, e); }
        }
      }
    }

    emit(event, data) {
      try {
        this._handleEmit(event, data);
      } catch (e) {
        console.error('[OfflineServer] error handling', event, e);
      }
      return this;
    }

    _loadDB() {
      try {
        const raw = global.localStorage ? global.localStorage.getItem(STORAGE_KEY) : null;
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.player) {
            // Normalize fields
            const p = parsed.player;
            if (!p.inventory) p.inventory = [];
            if (!p.storage) p.storage = [];
            if (!p.questItems) p.questItems = [];
            if (!p.foundItems) p.foundItems = [];
            if (!p.quickSlots) p.quickSlots = [null, null];
            if (!p.perks) p.perks = [];
            if (!p.mutations) p.mutations = [];
            if (!p.unlockedSectors || Array.isArray(p.unlockedSectors)) p.unlockedSectors = { 0: Array.isArray(p.unlockedSectors) ? p.unlockedSectors : ['A0'] };
            if (!p.solvedGames) p.solvedGames = [];
            if (!p.bossDefeated) p.bossDefeated = {};
            if (!p.robots) p.robots = {};
            if (!p.achievements || Array.isArray(p.achievements)) p.achievements = {};
            if (!p.notebook || p.notebook.length === 0) p.notebook = createDefaultNotebook();
            if (!p.appearance) p.appearance = { skin: 'skin_1' };
            if (!p.equipment) p.equipment = { weapon: 'weapon_wood', clothes: 'clothes_robe', mask: 'mask_cloth', backpack: null };
            if (p.hp <= 0) {
              p.hp = p.maxHp || 100;
              p.location = 'safe_room';
            }
            return parsed;
          }
        }
      } catch (e) {
        console.warn('[OfflineServer] Failed loading save:', e);
      }
      return {
        version: SAVE_VERSION,
        player: createDefaultPlayer(this._detectPlatformName()),
        map: {}
      };
    }

    _detectPlatformName() {
      try {
        if (global.pkbUserData && global.pkbUserData.name) return String(global.pkbUserData.name).slice(0, 24);
        if (global.vkUserData && global.vkUserData.first_name) return String(global.vkUserData.first_name).slice(0, 24);
      } catch (e) {}
      return 'Ликвидатор-7749';
    }

    _saveDB(immediate) {
      this._dirty = true;
      if (immediate) {
        this._flushSave();
      }
    }

    _flushSave() {
      if (!this._dirty) return;
      this._dirty = false;
      try {
        if (global.localStorage) {
          global.localStorage.setItem(STORAGE_KEY, JSON.stringify(this._db));
        }
      } catch (e) {
        console.warn('[OfflineServer] Failed saving to localStorage:', e);
      }
    }

    resetSave() {
      this._activeCombat = null;
      this._globalBoss = null;
      this._db = {
        version: SAVE_VERSION,
        player: createDefaultPlayer(this._detectPlatformName()),
        map: {}
      };
      this._generateFloor(0);
      this._generateShop(false);
      this._dirty = true;
      this._flushSave();
      this._dispatchClient('loginSuccess', { username: this._db.player.username, showIntro: false });
      this._dispatchClient('startGame');
      this._broadcastGameState();
    }

    _bootClient() {
      this._dispatchClient('connect');
      const p = this._db.player;
      this._dispatchClient('loginSuccess', { username: p.username, showIntro: false });
      this._dispatchClient('startGame');
      this._broadcastGameState();

      if (!this._loopsStarted) {
        this._loopsStarted = true;
        setInterval(() => this._combatTick(), 250);
        setInterval(() => this._worldTick(), 1000);
        setInterval(() => this._generateShop(true), 10 * 60 * 1000);
        if (global.addEventListener) {
          global.addEventListener('beforeunload', () => {
            this._dirty = true;
            this._flushSave();
          });
        }
      }
    }

    _generateShop(shouldBroadcast) {
      const D = this._data;
      const pool = [
        'food_ration', 'food_pure', 'food_medkit',
        'mat_chem', 'mat_electro', 'mat_scrap', 'mat_tape',
        'special_knife', 'special_shocker',
        'backpack_small', 'backpack_med',
        ...Object.keys(D.BASE_EQUIP).filter(k => D.BASE_EQUIP[k].type !== 'backpack')
      ];
      this._currentShopItems = D.shuffleArray(pool).slice(0, 6).map(id => D.rollItemWithRarity(id));
      this._nextShopUpdate = Date.now() + 10 * 60 * 1000;
      if (shouldBroadcast) this._broadcastGameState();
    }

    _generateFloor(floorIndex) {
      if (this._db.map[floorIndex]) return;
      const D = this._data;
      this._db.map[floorIndex] = {};
      const cfg = D.FLOOR_CONFIGS[floorIndex] || D.FLOOR_CONFIGS[0];
      const letters = ['A', 'B', 'C', 'D', 'E'];
      let allSectors = [];
      for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 5; x++) {
          const id = `${letters[y]}${x}`;
          if (id !== 'A0' && id !== 'E4') allSectors.push(id);
        }
      }
      allSectors = D.shuffleArray(allSectors);
      const locks = [];
      (cfg.keys || ['quest_boltcutter', 'quest_battery', 'quest_red_card', 'quest_fuse']).forEach(item => {
        locks.push({ type: 'item', val: item });
      });
      let mPool = [
        ...D.shuffleArray(D.CIRCUIT_MINIGAMES).slice(0, 1),
        ...D.shuffleArray(D.PHYSICAL_MINIGAMES).slice(0, 1),
        ...D.shuffleArray(D.LOGIC_MINIGAMES).slice(0, 1),
        ...D.shuffleArray(D.RIDDLES_150).slice(0, 2)
      ];
      mPool = D.shuffleArray(mPool);
      mPool.forEach(mg => locks.push({ type: 'minigame', val: mg }));

      const floorKeys = [...D.RANDOM_LOC_KEYS];
      if (floorIndex >= 5 && floorIndex < 10) floorKeys.push('archive', 'archive', 'warehouse');
      else if (floorIndex >= 10 && floorIndex < 15) floorKeys.push('substation', 'reactor', 'generator', 'substation');
      else if (floorIndex >= 15 && floorIndex < 20) floorKeys.push('armory', 'armory', 'quarantine');
      else if (floorIndex >= 20 && floorIndex < 25) floorKeys.push('flesh_corridor', 'flesh_corridor', 'treatment');
      else if (floorIndex >= 25) floorKeys.push('abyss_rift', 'abyss_rift', 'flesh_corridor');

      const pool = D.shuffleArray([...floorKeys, ...floorKeys]);
      let locIdx = 0;
      let floorThreat = 'Низкая';
      if (floorIndex >= 25) floorThreat = 'СМЕРТЕЛЬНАЯ';
      else if (floorIndex >= 15) floorThreat = 'Критическая';
      else if (floorIndex >= 5) floorThreat = 'Высокая';
      else if (floorIndex > 0) floorThreat = 'Средняя';

      for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 5; x++) {
          const sectorId = `${letters[y]}${x}`;
          let locType;
          if (sectorId === 'A0') locType = 'airlock';
          else if (sectorId === 'E4') locType = 'elevator';
          else {
            locType = pool[locIdx % pool.length];
            locIdx++;
          }
          const info = D.LOCATION_TYPES[locType];
          let reqType = null;
          let reqValue = null;
          if (sectorId !== 'A0' && sectorId !== 'E4') {
            const lockIdx = allSectors.indexOf(sectorId);
            if (lockIdx < locks.length) {
              reqType = locks[lockIdx].type;
              reqValue = locks[lockIdx].val;
            }
          }
          this._db.map[floorIndex][sectorId] = {
            id: sectorId,
            type: locType,
            name: `${info.name} [Эт.${floorIndex}]`,
            bg: info.bg,
            icon: info.icon,
            threat: floorThreat,
            reqType: reqType,
            reqValue: reqValue
          };
        }
      }
      this._saveDB(false);
    }

    _checkAchievements(p) {
      const D = this._data;
      if (!p.achievements || typeof p.achievements !== 'object' || Array.isArray(p.achievements)) {
        p.achievements = {};
      }
      const allItemIds = [...(p.inventory || []), ...(p.storage || [])];
      if (p.equipment) {
        if (p.equipment.weapon) allItemIds.push(p.equipment.weapon);
        if (p.equipment.mask) allItemIds.push(p.equipment.mask);
        if (p.equipment.clothes || p.equipment.suit) allItemIds.push(p.equipment.clothes || p.equipment.suit);
        if (p.equipment.backpack) allItemIds.push(p.equipment.backpack);
      }
      const hasRare = allItemIds.some(id => String(id).includes('_rare') || String(id).includes('_epic') || String(id).includes('_legendary')) ? 1 : 0;
      const hasEpic = allItemIds.some(id => String(id).includes('_epic') || String(id).includes('_legendary')) ? 1 : 0;
      const hasLegendary = allItemIds.some(id => String(id).includes('_legendary')) ? 1 : 0;
      const isFullyEquipped = (p.equipment && p.equipment.weapon && p.equipment.mask && (p.equipment.clothes || p.equipment.suit) && p.equipment.backpack) ? 1 : 0;

      let fullFloorsCleared = 0;
      if (p.unlockedSectors && typeof p.unlockedSectors === 'object') {
        for (const fl in p.unlockedSectors) {
          if (Array.isArray(p.unlockedSectors[fl]) && p.unlockedSectors[fl].length >= 25) {
            fullFloorsCleared = 1;
            break;
          }
        }
      }

      const metrics = {
        monstersKilled: p.monstersKilled || 0,
        bossesKilled: Math.max(p.bossesKilled || 0, Object.keys(p.bossDefeated || {}).length),
        maxFloor: Math.max(p.maxFloor || 0, p.floor || 0),
        roomsCleared: p.roomsCleared || 0,
        puzzlesSolved: Math.max(p.puzzlesSolved || 0, p.solvedGames ? p.solvedGames.length : 0),
        fullFloorsCleared: fullFloorsCleared,
        hasRare: hasRare,
        hasEpic: hasEpic,
        hasLegendary: hasLegendary,
        isFullyEquipped: isFullyEquipped
      };

      D.ACHIEVEMENTS_LIST.forEach(ach => {
        if (!p.achievements[ach.id]) {
          const cur = metrics[ach.stat] || 0;
          if (cur >= ach.target) {
            p.achievements[ach.id] = { unlockedAt: Date.now() };
            p.talons = (p.talons || 0) + (ach.rewardTalons || 0);
            p.xp = (p.xp || 0) + (ach.rewardXp || 0);
            if (!p.notebook) p.notebook = [];
            p.notebook.push(`[🏆 ДОСТИЖЕНИЕ]: Получено «${ach.name}»! (+${ach.rewardTalons} талонов, +${ach.rewardXp} XP)`);
            this._dispatchClient('achievementUnlocked', ach);
            this._dispatchClient('playSound', 'victory');
          }
        }
      });
    }

    _processLevelUps(p, logs) {
      const D = this._data;
      let nextLevelXp = (p.level || 1) * 100;
      let leveled = false;
      while ((p.xp || 0) >= nextLevelXp) {
        p.xp -= nextLevelXp;
        p.level = (p.level || 1) + 1;
        p.maxHp = (p.maxHp || 100) + 10;
        p.hp = p.maxHp;
        leveled = true;
        if (logs) logs.push(`>>> УРОВЕНЬ ${p.level}! <<<`);
        const availablePerks = D.GAME_PERKS.filter(pk => !(p.perks || []).includes(pk.id));
        if (availablePerks.length > 0) {
          const shuffled = D.shuffleArray(availablePerks);
          this._dispatchClient('showLevelUp', shuffled.slice(0, 3));
        }
        nextLevelXp = p.level * 100;
      }
      return leveled;
    }

    _buildLeaderboard(p, title) {
      const entries = LORE_LEADERBOARD.map(e => Object.assign({}, e));
      entries.push({
        name: p.username,
        title: title,
        level: p.level || 1,
        floor: p.floor || 0,
        rating: p.rating || 0,
        playtime: p.playtime || 0
      });
      entries.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      return entries.slice(0, 15).map((e, idx) => Object.assign({}, e, { rank: idx + 1 }));
    }

    _broadcastGameState() {
      const D = this._data;
      const p = this._db.player;
      if (!p) return;

      p.rating = (p.xp || 0) + ((p.monstersKilled || 0) * 10) + ((p.roomsCleared || 0) * 5) + ((p.floor || 0) * 100) + Math.floor((p.playtime || 0) / 60);
      let title = 'Заключенный';
      if (p.rating >= 10000) title = 'Генеральный Секретарь';
      else if (p.rating >= 1000) title = 'Ударник Труда';

      const floor = p.floor || 0;
      this._generateFloor(floor);
      this._checkAchievements(p);

      const leaderboard = this._buildLeaderboard(p, title);
      const myRankEntry = leaderboard.find(e => e.name === p.username);
      const rankPos = myRankEntry ? myRankEntry.rank : (LORE_LEADERBOARD.length + 1);
      const locKey = `${floor}_${p.location}`;

      this._dispatchClient('gameState', {
        me: {
          username: p.username,
          talons: p.talons || 0,
          location: p.location || 'safe_room',
          floor: floor,
          maxFloor: Math.max(p.maxFloor || 0, floor),
          stats: D.getPlayerStats(p),
          equipment: p.equipment,
          inventory: p.inventory || [],
          storage: p.storage || [],
          maxInv: D.getMaxInv(p),
          maxStorage: 40,
          hunger: p.hunger !== undefined ? p.hunger : 100,
          tox: p.tox || 0,
          mutations: p.mutations || [],
          questItems: p.questItems || [],
          unlockedSectors: (p.unlockedSectors && p.unlockedSectors[floor]) || ['A0'],
          notebook: p.notebook || createDefaultNotebook(),
          quickSlots: p.quickSlots || [null, null],
          perks: p.perks || [],
          level: p.level || 1,
          xp: p.xp || 0,
          monstersKilled: p.monstersKilled || 0,
          roomsCleared: p.roomsCleared || 0,
          rating: p.rating,
          rankPos: rankPos,
          title: title,
          bossDefeated: p.bossDefeated || {},
          bossesKilled: Math.max(p.bossesKilled || 0, Object.keys(p.bossDefeated || {}).length),
          puzzlesSolved: Math.max(p.puzzlesSolved || 0, p.solvedGames ? p.solvedGames.length : 0),
          achievements: p.achievements || {},
          currentRobot: p.robots && p.robots[locKey] !== undefined ? p.robots[locKey] : null,
          robots: p.robots || {},
          totalRobotsEarnings: Object.values(p.robots || {}).reduce((a, b) => a + (Number(b) || 0), 0),
          appearance: p.appearance || { skin: 'skin_1' },
          playtime: p.playtime || 0,
          workbenchLevel: p.workbenchLevel || 1
        },
        sectorPlayers: [],
        map: this._db.map[floor],
        GAME_PERKS: D.GAME_PERKS,
        GAME_ITEMS: D.GAME_ITEMS,
        MUTATIONS: D.MUTATIONS,
        BESTIARY: D.BASE_MONSTERS,
        ACHIEVEMENTS_LIST: D.ACHIEVEMENTS_LIST,
        fleaMarket: [],
        shopItems: this._currentShopItems,
        nextShopUpdate: this._nextShopUpdate,
        leaderboard: leaderboard,
        onlineList: [],
        chatHistory: [],
        coopSquadsList: []
      });
    }

    _applyToxicity(p, combat) {
      const D = this._data;
      if (p.mutations && p.mutations.includes('mut_toxic_blood')) return;
      p.tox = (p.tox || 0) + 5;
      if (p.tox >= 100) {
        p.tox = 0;
        const availableMut = D.MUTATIONS.filter(m => !(p.mutations || []).includes(m.id));
        if (availableMut.length > 0) {
          const m = availableMut[Math.floor(Math.random() * availableMut.length)];
          p.mutations.push(m.id);
          if (combat) combat.logs.push(`\n>>> МУТАЦИЯ: [${m.name}] <<<\n`);
        }
      }
    }

    _executePlayerAttack(combat, stats, p) {
      let dmg = stats.dmg;
      if (combat.pCritNext) {
        let cb = 1 + (Math.floor(Math.random() * 16) + 10) / 100;
        if (p.perks.includes('perk_butcher')) cb += 0.3;
        dmg = Math.floor(dmg * cb);
        combat.pCritNext = false;
        combat.logs.push(`> КРИТ! ${dmg} урона.`);
        combat.sounds.push('hit_crit');
        combat.vfx.push('enemy_crit');
      } else {
        combat.logs.push(`> Атака. ${dmg} урона.`);
        combat.sounds.push('hit_player');
        combat.vfx.push('enemy_hit');
      }
      if (combat.eDodging) {
        if (Math.random() < 0.6) {
          combat.logs.push(`> ПРОМАХ! Враг уклонился.`);
          combat.sounds.push('dodge');
          combat.eDodging = false;
          return;
        }
        combat.eDodging = false;
      }
      if (combat.isGlobal && this._globalBoss) {
        this._globalBoss.hp -= dmg;
      } else if (combat.enemy) {
        combat.enemy.hp -= dmg;
      }
    }

    _combatTick() {
      const D = this._data;
      const p = this._db.player;
      const combat = this._activeCombat;
      if (!combat || !p || combat.paused) return;

      if (combat.isGlobal) {
        const gb = this._globalBoss;
        if (!gb) {
          this._activeCombat = null;
          return;
        }
        gb.eTimer -= 0.25;
        if (gb.eTimer <= 0) {
          gb.eTimer = 2.0;
          const isSpecialAttack = Math.random() < 0.25;
          let specialName = 'СОКРУШИТЕЛЬНЫЙ ТАРАН';
          if (gb.name.includes('СЛИЗИ') || gb.name.includes('Смотритель')) specialName = 'КИСЛОТНЫЙ ШКВАЛ САМОСБОРА';
          else if (gb.name.includes('ТРУПОРЕЗ')) specialName = 'ГИДРАВЛИЧЕСКИЙ РАЗРЫВ';
          else if (gb.name.includes('УТОПЛЕННИК')) specialName = 'ЕДКИЙ ВОДОВОРОТ СТОКОВ';
          else if (gb.name.includes('ИФРИТ')) specialName = 'ПАРОВОЙ ВЗРЫВ СВЕРХДАВЛЕНИЯ';
          else if (gb.name.includes('МЯСОРОД')) specialName = 'ВЫБРОС МЯСНЫХ СПОР';
          else if (gb.name.includes('АРХИВАРИУС')) specialName = 'ПСИХИЧЕСКИЙ РАЗРЫВ ПАМЯТИ';
          else if (gb.name.includes('РЕАКТОР')) specialName = 'ТЕРМОЯДЕРНЫЙ ВЫБРОС';
          else if (gb.name.includes('КОМЕНДАНТ')) specialName = 'ШТРАФНОЙ ЗАЛП КАРТЕЧЬЮ';
          else if (gb.name.includes('ЧЕРНОБОГ')) specialName = 'СИНГУЛЯРНОСТЬ ТУМАНА';

          let bossPower = gb.dmg;
          if (isSpecialAttack) bossPower = Math.floor(bossPower * 1.85) + 8;
          let eDmg = Math.max(2, bossPower - Math.floor(D.getPlayerStats(p).def / 5));

          if (combat.pDodging) {
            if (Math.random() < 0.70) {
              combat.logs.push(`> 💨 УКЛОНЕНИЕ ОТ ${isSpecialAttack ? ('СПЕЦПРИЕМА «' + specialName + '»') : 'АТАКИ БОССА'}!`);
              combat.sounds.push('dodge');
              combat.vfx.push('player_dodge');
              combat.pCritNext = true;
              combat.pDodging = false;
              eDmg = 0;
            } else {
              combat.logs.push(`> ⚠️ Не удалось уйти от ${isSpecialAttack ? ('спецприема «' + specialName + '»!') : 'удара босса!'}`);
            }
          }
          if (eDmg > 0) {
            if (isSpecialAttack) {
              combat.logs.push(`> ⚡ [БОСС: СПЕЦПРИЕМ!] ${gb.name} обрушивает «${specialName}»! КРИТИЧЕСКИЙ УРОН -${eDmg} HP!`);
              combat.sounds.push('explosion');
              combat.vfx.push('boss_special');
              combat.vfx.push('crit_hit');
            } else {
              combat.logs.push(`> 💥 [БОСС] ${gb.name} атакует! -${eDmg} HP.`);
              combat.sounds.push('hit_enemy');
              combat.vfx.push('player_hit');
            }
            p.hp = Math.max(0, p.hp - eDmg);
            this._applyToxicity(p, combat);
            combat.pDodging = false;
          }
        }

        if (gb.hp <= 0) {
          let log = (combat.logs || []).join('\n') + '\n';
          p.talons = (p.talons || 0) + gb.reward;
          p.xp = (p.xp || 0) + gb.xp;
          p.monstersKilled = (p.monstersKilled || 0) + 1;
          p.bossesKilled = (p.bossesKilled || 0) + 1;
          log += `> БОСС ${gb.name} ПОВЕРЖЕН! +${gb.reward} талонов, +${gb.xp} XP.\n`;
          if (gb.isElevatorBoss) {
            if (!p.bossDefeated) p.bossDefeated = {};
            p.bossDefeated[p.floor || 0] = true;
            log += `\n>>> ПУТЬ ВНИЗ ОТКРЫТ! <<<\n`;
          }
          if (gb.lore) {
            p.notebook.push(gb.lore);
            log += `>>> ЗАПИСЬ В БЛОКНОТ! <<<\n`;
          }
          const levelLogs = [];
          this._processLevelUps(p, levelLogs);
          if (levelLogs.length) log += levelLogs.join('\n') + '\n';

          this._activeCombat = null;
          this._globalBoss = null;
          this._checkAchievements(p);
          this._dispatchClient('combatEnd', { log: log, enemy: gb, win: true });
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        if (p.hp <= 0) {
          const log = (combat.logs || []).join('\n') + '\n> ЭВАКУАЦИЯ.';
          p.hp = 0;
          p.talons = Math.floor((p.talons || 0) / 2);
          p.location = 'safe_room';
          this._activeCombat = null;
          this._globalBoss = null;
          this._dispatchClient('combatEnd', { log: log, enemy: gb, win: false });
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        combat.pTimer -= 0.25;
        if (combat.pTimer <= 0) {
          combat.pTimer = 2.0 / D.getSpeedMult(p.filter);
          this._executePlayerAttack(combat, D.getPlayerStats(p), p);
        }
        if (combat.logs.length > 0) {
          this._dispatchClient('combatTick', {
            enemyHp: Math.max(0, gb.hp),
            enemyMaxHp: gb.maxHp,
            logs: combat.logs,
            sounds: combat.sounds,
            vfx: combat.vfx
          });
          combat.logs = [];
          combat.sounds = [];
          combat.vfx = [];
        }
        return;
      }

      // Normal fog monster combat
      if (!combat.enemy) {
        this._activeCombat = null;
        return;
      }
      combat.pTimer -= 0.25;
      combat.eTimer -= 0.25;
      combat.logs = [];
      combat.sounds = [];
      combat.vfx = [];

      if (combat.eTimer <= 0) {
        combat.eTimer = 2.0;
        if (Math.random() < 0.18) {
          combat.eDodging = true;
          combat.logs.push(`> Враг готовит резкий рывок.`);
        } else {
          const isMobSpecial = Math.random() < 0.20;
          let mobDmg = combat.enemy.dmg || 10;
          let mobSpecName = 'ЯРОСТНЫЙ ВЫПАД';
          const mName = combat.enemy.name || '';
          if (mName.includes('Хлюп')) mobSpecName = 'КИСЛОТНЫЙ ПЛЕВОК';
          else if (mName.includes('Комар')) mobSpecName = 'ТОКСИЧНЫЙ ПРОКОЛ';
          else if (mName.includes('Крыса')) mobSpecName = 'БЕШЕНЫЙ УКУС';
          else if (mName.includes('Паразит')) mobSpecName = 'НЕЙРОИНФЕКЦИЯ';
          else if (mName.includes('Ликвидатор')) mobSpecName = 'КАРТЕЧНЫЙ ЗАЛП';
          else if (mName.includes('Культист')) mobSpecName = 'ТЕМНОЕ ПРОКЛЯТИЕ';
          else if (mName.includes('Биомасса')) mobSpecName = 'РАЗРЫВ ПСЕВДОПЛОТИ';

          if (isMobSpecial) mobDmg = Math.floor(mobDmg * 1.7) + 4;
          let eDmg = Math.max(1, mobDmg - Math.floor(D.getPlayerStats(p).def / 5));

          if (combat.pDodging) {
            if (Math.random() < 0.75) {
              combat.logs.push(`> 💨 УКЛОНЕНИЕ ОТ ${isMobSpecial ? ('СПЕЦПРИЕМА «' + mobSpecName + '»') : 'АТАКИ'}!`);
              combat.sounds.push('dodge');
              combat.vfx.push('player_dodge');
              combat.pCritNext = true;
              combat.pDodging = false;
              eDmg = 0;
            } else {
              combat.logs.push(`> ⚠️ Не успел уклониться!`);
            }
          }
          if (eDmg > 0) {
            if (isMobSpecial) {
              combat.logs.push(`> ⚡ [СПЕЦПРИЕМ ВРАГА!] «${mobSpecName}» наносит -${eDmg} HP!`);
              combat.sounds.push('explosion');
              combat.vfx.push('enemy_special');
            } else {
              combat.logs.push(`> ВРАГ АТАКУЕТ! -${eDmg} HP.`);
              combat.sounds.push('hit_enemy');
              combat.vfx.push('player_hit');
            }
            p.hp = Math.max(0, p.hp - eDmg);
            this._applyToxicity(p, combat);
            combat.pDodging = false;
          }
        }
      }

      if (combat.pTimer <= 0 && !combat.paused) {
        combat.pTimer = 2.0 / D.getSpeedMult(p.filter);
        this._executePlayerAttack(combat, D.getPlayerStats(p), p);
      }

      if (p.hp <= 0 || !combat.enemy || combat.enemy.hp <= 0) {
        let log = (combat.logs || []).join('\n') + '\n';
        if (p.hp > 0 && combat.enemy) {
          if (p.perks.includes('perk_vampire')) {
            p.hp = Math.min(p.maxHp, p.hp + 5);
            log += `> +5 HP (вампиризм).\n`;
          }
          p.talons = (p.talons || 0) + combat.enemy.reward;
          p.xp = (p.xp || 0) + combat.enemy.xp;
          p.monstersKilled = (p.monstersKilled || 0) + 1;
          log += `> ВРАГ ПОВЕРЖЕН! +${combat.enemy.reward} талонов, +${combat.enemy.xp} XP.\n`;
          this._checkAchievements(p);
          const lvlLogs = [];
          this._processLevelUps(p, lvlLogs);
          if (lvlLogs.length) log += lvlLogs.join('\n') + '\n';
          if (combat.enemy.loot) {
            combat.enemy.loot.forEach(drop => {
              const dropC = p.perks.includes('perk_hoarder') ? drop.chance * 1.5 : drop.chance;
              if (Math.random() < dropC) {
                if (p.inventory.length < D.getMaxInv(p)) {
                  p.inventory.push(drop.id);
                  log += `> НАЙДЕНО: ${D.GAME_ITEMS[drop.id] ? D.GAME_ITEMS[drop.id].name : drop.id}.\n`;
                } else {
                  log += `> НАЙДЕНО: ${D.GAME_ITEMS[drop.id] ? D.GAME_ITEMS[drop.id].name : drop.id}, но Сундук полон!\n`;
                }
              }
            });
          }
        } else {
          p.hp = 0;
          p.talons = Math.floor((p.talons || 0) / 2);
          p.location = 'safe_room';
          log += `> ЭВАКУАЦИЯ.`;
        }
        this._dispatchClient('combatEnd', { log: log, enemy: combat.enemy, win: p.hp > 0 });
        this._activeCombat = null;
        this._saveDB(true);
        this._broadcastGameState();
      } else if (combat.logs.length > 0) {
        this._dispatchClient('combatTick', {
          enemyHp: combat.enemy.hp,
          enemyMaxHp: combat.enemy.maxHp,
          logs: combat.logs,
          sounds: combat.sounds,
          vfx: combat.vfx
        });
        combat.logs = [];
        combat.sounds = [];
        combat.vfx = [];
      }
    }

    _worldTick() {
      const p = this._db.player;
      if (!p) return;
      this._tickCount++;
      let updated = false;

      p.playtime = (p.playtime || 0) + 1;
      if (this._tickCount % 60 === 0) {
        p.hunger = Math.max(0, (p.hunger !== undefined ? p.hunger : 100) - 1);
        if (p.hunger === 0) p.hp = Math.max(0, p.hp - 2);
        updated = true;
      }
      if (p.location === 'safe_room') {
        if (this._tickCount % 4 === 0 && p.filter < 100) {
          p.filter++;
          updated = true;
        }
        if (this._tickCount % 6 === 0 && p.hp < p.maxHp && p.hp > 0 && p.hunger > 0) {
          p.hp++;
          updated = true;
        }
      }
      if (this._tickCount % 5 === 0 && p.robots) {
        for (const rLoc in p.robots) {
          if (p.robots[rLoc] < 250) {
            p.robots[rLoc]++;
            updated = true;
          }
        }
      }

      if (updated) {
        this._saveDB(false);
        this._broadcastGameState();
      }
      if (this._tickCount % 5 === 0) {
        this._flushSave();
      }
    }

    _checkLifterTrigger(p, loc) {
      const D = this._data;
      if (loc === 'E4' && !p.talkedToLifter) {
        p.talkedToLifter = true;
        const evLifter = D.RANDOM_EVENTS.find(e => e.id === 'npc_lifter');
        if (evLifter) {
          p.activeEvent = evLifter.id;
          p.activeEventNode = null;
          setTimeout(() => this._dispatchClient('triggerEvent', evLifter), 350);
        }
      }
    }

    _handleEmit(event, data) {
      const D = this._data;
      const p = this._db.player;

      switch (event) {
        case 'login':
        case 'vkLogin':
        case 'pkbLogin': {
          if (data && (data.firstName || data.name || data.username)) {
            const candidate = String(data.firstName || data.name || data.username).trim().slice(0, 24);
            if (candidate && p.username === 'Ликвидатор-7749') {
              p.username = candidate;
            }
          }
          if (!p.appearance) p.appearance = { skin: 'skin_1' };
          this._dispatchClient('loginSuccess', { username: p.username, showIntro: false });
          this._dispatchClient('startGame');
          this._broadcastGameState();
          return;
        }

        case 'saveCharacter': {
          if (!p.appearance) {
            const randomSkinNum = Math.floor(Math.random() * 10) + 1;
            p.appearance = { skin: 'skin_' + randomSkinNum };
          }
          this._saveDB(true);
          this._dispatchClient('startGame');
          this._broadcastGameState();
          return;
        }

        case 'resetProgress': {
          this.resetSave();
          return;
        }

        case 'selectPerk': {
          if (data && !p.perks.includes(data)) {
            p.perks.push(data);
            if (data === 'perk_health') {
              p.maxHp += 25;
              p.hp += 25;
            }
            this._saveDB(true);
            this._broadcastGameState();
          }
          return;
        }

        case 'talkToNpc': {
          if (this._activeCombat) return;
          let targetId = data;
          if (!targetId || targetId === 'npc_lifter') {
            targetId = D.getLifterIdForFloor(p.floor || 0);
          }
          const ev = D.RANDOM_EVENTS.find(e => e.id === targetId) || D.RANDOM_EVENTS.find(e => e.id === 'npc_lifter');
          if (ev) {
            p.activeEvent = ev.id;
            p.activeEventNode = null;
            this._saveDB(false);
            this._dispatchClient('triggerEvent', ev);
            this._broadcastGameState();
          }
          return;
        }

        case 'changeLocation': {
          const locId = data;
          if (this._activeCombat) {
            const c = this._activeCombat;
            const isDead = (c.enemy && c.enemy.hp <= 0) || p.hp <= 0;
            const isGlobalBossDead = c.isGlobal && (!this._globalBoss || this._globalBoss.hp <= 0);
            if (isDead || isGlobalBossDead || locId === 'safe_room') {
              if (locId === 'safe_room' && !isDead && !isGlobalBossDead) {
                p.hp = Math.max(1, Math.floor(p.hp * 0.7));
              }
              this._activeCombat = null;
              if (c.isGlobal) this._globalBoss = null;
            } else {
              this._dispatchClient('terminalError', 'НЕЛЬЗЯ ПЕРЕМЕЩАТЬСЯ ВО ВРЕМЯ БОЯ!');
              return;
            }
          }

          const currentFloor = p.floor || 0;
          if (!p.unlockedSectors || typeof p.unlockedSectors !== 'object') p.unlockedSectors = { 0: ['A0'] };
          if (!Array.isArray(p.unlockedSectors[currentFloor])) p.unlockedSectors[currentFloor] = ['A0'];

          p.hunger = Math.max(0, (p.hunger !== undefined ? p.hunger : 100) - 1);
          if (p.hunger === 0) p.hp = Math.max(1, p.hp - 2);

          if (locId === 'safe_room') {
            p.location = 'safe_room';
            this._saveDB(true);
            this._dispatchClient('transition', { to: locId, text: 'ВХОД В ЖИЛЯЧЕЙКУ...' });
            this._broadcastGameState();
            return;
          }

          if (!this._db.map[currentFloor] || !this._db.map[currentFloor][locId]) {
            this._dispatchClient('terminalError', 'СЕКТОР НЕДОСТУПЕН');
            return;
          }

          if (p.unlockedSectors[currentFloor].includes(locId)) {
            p.location = locId;
            this._checkLifterTrigger(p, locId);
            this._saveDB(true);
            this._dispatchClient('transition', { to: locId, text: `ВХОД В СЕКТОР ${locId}...` });
            this._broadcastGameState();
            return;
          }

          const sectorData = this._db.map[currentFloor][locId];
          if (sectorData.reqType === 'item') {
            const reqItem = sectorData.reqValue;
            const hasItem = (p.questItems && p.questItems.includes(reqItem)) || (p.foundItems && p.foundItems.includes(reqItem));
            if (hasItem) {
              if (reqItem === 'quest_fuse' || reqItem === 'quest_battery') {
                const idx = p.questItems.indexOf(reqItem);
                if (idx !== -1) p.questItems.splice(idx, 1);
              }
              if (!p.unlockedSectors[currentFloor].includes(locId)) {
                p.unlockedSectors[currentFloor].push(locId);
              }
              p.location = locId;
              this._checkLifterTrigger(p, locId);
              p.roomsCleared = (p.roomsCleared || 0) + 1;
              p.notebook.push(`[ЭТАЖ ${currentFloor}]: Открыл сектор ${locId} с помощью ${D.GAME_ITEMS[reqItem] ? D.GAME_ITEMS[reqItem].name : reqItem}.`);
              this._checkAchievements(p);
              this._dispatchClient('playSound', 'victory');
              this._saveDB(true);
              this._dispatchClient('transition', { to: locId, text: 'ЗАМОК ОТКРЫТ...' });
              this._broadcastGameState();
            } else {
              this._dispatchClient('terminalError', `НУЖЕН ПРЕДМЕТ: ${D.GAME_ITEMS[reqItem] ? D.GAME_ITEMS[reqItem].name : reqItem}`);
              this._dispatchClient('playSound', 'click');
            }
          } else if (sectorData.reqType === 'minigame') {
            this._dispatchClient('startMinigame', { locId: locId, gameData: sectorData.reqValue });
          } else {
            if (!p.unlockedSectors[currentFloor].includes(locId)) {
              p.unlockedSectors[currentFloor].push(locId);
            }
            p.location = locId;
            this._checkLifterTrigger(p, locId);
            this._saveDB(true);
            this._dispatchClient('transition', { to: locId, text: `ВХОД В СЕКТОР ${locId}...` });
            this._broadcastGameState();
          }
          return;
        }

        case 'minigameWon': {
          const locId = data;
          const currentFloor = p.floor || 0;
          if (!p.unlockedSectors || typeof p.unlockedSectors !== 'object') p.unlockedSectors = { 0: ['A0'] };
          if (!Array.isArray(p.unlockedSectors[currentFloor])) p.unlockedSectors[currentFloor] = ['A0'];
          if (!p.unlockedSectors[currentFloor].includes(locId)) p.unlockedSectors[currentFloor].push(locId);
          p.location = locId;
          p.puzzlesSolved = (p.puzzlesSolved || 0) + 1;
          this._checkLifterTrigger(p, locId);
          p.roomsCleared = (p.roomsCleared || 0) + 1;
          p.notebook.push(`[ЭТАЖ ${currentFloor}]: Взломал гермодверь в ${locId}.`);
          this._checkAchievements(p);
          this._dispatchClient('playSound', 'victory');
          this._saveDB(true);
          this._dispatchClient('transition', { to: locId, text: 'ВЗЛОМ УСПЕШЕН...' });
          this._broadcastGameState();
          return;
        }

        case 'minigameCancel': {
          p.location = 'safe_room';
          this._saveDB(true);
          this._dispatchClient('transition', { to: 'safe_room', text: 'ОТСТУПЛЕНИЕ...' });
          this._broadcastGameState();
          return;
        }

        case 'changeFloor': {
          const dir = data;
          const currentFloor = p.floor || 0;
          if (dir === 'down') {
            if (!p.bossDefeated || !p.bossDefeated[currentFloor]) {
              this._dispatchClient('terminalError', 'ЛИФТ НЕ АКТИВИРОВАН.');
              return;
            }
            if (currentFloor >= 30) {
              this._dispatchClient('terminalError', 'ДНО ГИГАХРУЩЕВКИ.');
              return;
            }
            p.floor = currentFloor + 1;
            p.maxFloor = Math.max(p.maxFloor || 0, p.floor);
            p.location = 'A0';
            if (!p.unlockedSectors[p.floor]) p.unlockedSectors[p.floor] = ['A0'];
            p.notebook.push(`[ЭТАЖ ${p.floor}]: Лифт опустился на этаж ${p.floor}.`);
            this._checkAchievements(p);
            this._generateFloor(p.floor);
            this._saveDB(true);
            this._dispatchClient('transition', { to: 'map', text: `СПУСК НА ЭТАЖ ${p.floor}...` });
            this._broadcastGameState();
          } else if (dir === 'up') {
            if (currentFloor <= 0) {
              this._dispatchClient('terminalError', 'ЭТО ВЕРХНИЙ ЭТАЖ.');
              return;
            }
            p.floor = currentFloor - 1;
            p.location = 'E4';
            if (!p.unlockedSectors[p.floor]) p.unlockedSectors[p.floor] = ['A0'];
            this._generateFloor(p.floor);
            this._saveDB(true);
            this._dispatchClient('transition', { to: 'map', text: `ПОДЪЕМ НА ЭТАЖ ${p.floor}...` });
            this._broadcastGameState();
          }
          return;
        }

        case 'selectFloor': {
          const tf = parseInt(data, 10);
          const maxAllowed = Math.max(p.maxFloor || 0, p.floor || 0);
          if (isNaN(tf) || tf < 0 || tf > maxAllowed) {
            this._dispatchClient('terminalError', 'ЭТАЖ ЗАБЛОКИРОВАН.');
            return;
          }
          p.floor = tf;
          p.maxFloor = Math.max(p.maxFloor || 0, tf);
          if (!p.unlockedSectors[p.floor]) p.unlockedSectors[p.floor] = ['A0'];
          if (p.location !== 'safe_room') p.location = 'A0';
          this._generateFloor(p.floor);
          this._saveDB(true);
          this._dispatchClient('transition', { to: 'map', text: `ПЕРЕХОД НА ЭТАЖ ${p.floor}...` });
          this._broadcastGameState();
          return;
        }

        case 'buyItem': {
          const itemId = data;
          const item = D.GAME_ITEMS[itemId];
          if (item && p.talons >= item.cost && this._currentShopItems.includes(itemId)) {
            if (item.reqLevel && p.level < item.reqLevel) {
              this._dispatchClient('terminalError', `ТРЕБУЕТСЯ УРОВЕНЬ ${item.reqLevel}!`);
              this._dispatchClient('playSound', 'defeat');
              return;
            }
            if (p.inventory.length >= D.getMaxInv(p)) {
              this._dispatchClient('terminalError', 'СУНДУК ПОЛОН!');
              return;
            }
            p.talons -= item.cost;
            p.inventory.push(itemId);
            this._dispatchClient('playSound', 'buy');
            this._dispatchClient('terminalError', `ПОЛУЧЕНО: ${item.name}`);
            this._saveDB(true);
            this._broadcastGameState();
          }
          return;
        }

        case 'sellItem': {
          const invIndex = data;
          if (!p.inventory[invIndex]) return;
          const itemId = p.inventory[invIndex];
          const itemData = D.GAME_ITEMS[itemId];
          if (!itemData) return;
          if (itemData.type === 'quest') {
            this._dispatchClient('terminalError', 'КВЕСТОВЫЙ ПРЕДМЕТ НЕЛЬЗЯ СДАТЬ.');
            return;
          }
          let price = Math.max(1, Math.floor((itemData.cost || 5) * 0.4));
          if (itemData.type === 'material') price = Math.max(2, Math.floor((itemData.cost || 5) * 0.5));
          p.inventory.splice(invIndex, 1);
          p.talons = (p.talons || 0) + price;
          this._dispatchClient('playSound', 'buy');
          this._dispatchClient('terminalError', `СДАНО: ${itemData.name} (+${price} т.)`);
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'dropItem': {
          if (!p.inventory[data]) return;
          p.inventory.splice(data, 1);
          this._dispatchClient('playSound', 'equip');
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'moveToStorage': {
          if (p.location !== 'safe_room') {
            this._dispatchClient('terminalError', 'СКЛАД ДОСТУПЕН ТОЛЬКО В ЖИЛЯЧЕЙКЕ.');
            return;
          }
          if (!p.inventory[data]) return;
          p.storage = p.storage || [];
          if (p.storage.length >= 40) {
            this._dispatchClient('terminalError', 'СКЛАД БАЗЫ ПОЛОН (МАКС. 40).');
            return;
          }
          p.storage.push(p.inventory.splice(data, 1)[0]);
          this._dispatchClient('playSound', 'equip');
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'moveFromStorage': {
          if (p.location !== 'safe_room') {
            this._dispatchClient('terminalError', 'СКЛАД ДОСТУПЕН ТОЛЬКО В ЖИЛЯЧЕЙКЕ.');
            return;
          }
          p.storage = p.storage || [];
          if (!p.storage[data]) return;
          if (p.inventory.length >= D.getMaxInv(p)) {
            this._dispatchClient('terminalError', 'РЮКЗАК ПОЛОН!');
            return;
          }
          p.inventory.push(p.storage.splice(data, 1)[0]);
          this._dispatchClient('playSound', 'equip');
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'dropStorageItem': {
          if (p.location !== 'safe_room') return;
          p.storage = p.storage || [];
          if (!p.storage[data]) return;
          p.storage.splice(data, 1);
          this._dispatchClient('playSound', 'equip');
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'equipItem': {
          if (!p.inventory[data]) return;
          const itemId = p.inventory[data];
          const itemData = D.GAME_ITEMS[itemId];
          if (itemData && ['weapon', 'clothes', 'mask', 'backpack'].includes(itemData.type)) {
            if (itemData.reqLevel && p.level < itemData.reqLevel) {
              this._dispatchClient('terminalError', `НУЖЕН УРОВЕНЬ ${itemData.reqLevel}`);
              this._dispatchClient('playSound', 'defeat');
              return;
            }
            if (p.equipment[itemData.type]) p.inventory.push(p.equipment[itemData.type]);
            p.equipment[itemData.type] = itemId;
            p.inventory.splice(data, 1);
            if (p.inventory.length > D.getMaxInv(p)) {
              this._dispatchClient('terminalError', 'ПРЕВЫШЕН ЛИМИТ ВЕСА!');
            }
            this._checkAchievements(p);
            this._dispatchClient('playSound', 'equip');
            this._saveDB(true);
            this._broadcastGameState();
          }
          return;
        }

        case 'unequipItem': {
          if (!p.equipment[data]) return;
          if (p.inventory.length >= D.getMaxInv(p) && data !== 'backpack') {
            this._dispatchClient('terminalError', 'СУНДУК ПОЛОН!');
            return;
          }
          p.inventory.push(p.equipment[data]);
          p.equipment[data] = null;
          this._dispatchClient('playSound', 'equip');
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'setQuickSlot': {
          if (!data) return;
          const { invIndex, slotIndex } = data;
          if (!p.inventory[invIndex]) return;
          const itemId = p.inventory[invIndex];
          const itemData = D.GAME_ITEMS[itemId];
          if (!itemData) return;
          if (itemData.type !== 'consumable' && itemData.type !== 'special' && !itemData.isCure) {
            this._dispatchClient('terminalError', 'ЭТОТ ПРЕДМЕТ НЕЛЬЗЯ ПОЛОЖИТЬ НА ПОЯС.');
            return;
          }
          if (!p.quickSlots) p.quickSlots = [null, null];
          if (p.quickSlots[slotIndex]) {
            if (p.inventory.length >= D.getMaxInv(p)) {
              this._dispatchClient('terminalError', 'СУНДУК ПОЛОН.');
              return;
            }
            p.inventory.push(p.quickSlots[slotIndex]);
          }
          p.quickSlots[slotIndex] = itemId;
          p.inventory.splice(invIndex, 1);
          this._dispatchClient('playSound', 'equip');
          this._dispatchClient('terminalError', `НА ПОЯС: ${itemData.name}`);
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'unequipQuickSlot': {
          if (!p.quickSlots) p.quickSlots = [null, null];
          if (p.quickSlots[data]) {
            if (p.inventory.length >= D.getMaxInv(p)) {
              this._dispatchClient('terminalError', 'СУНДУК ПОЛОН!');
              return;
            }
            p.inventory.push(p.quickSlots[data]);
            p.quickSlots[data] = null;
            this._dispatchClient('playSound', 'equip');
            this._saveDB(true);
            this._broadcastGameState();
          }
          return;
        }

        case 'useQuickSlot': {
          const idx = data;
          const combat = this._activeCombat;
          if (!p.quickSlots || !p.quickSlots[idx]) return;
          const itemId = p.quickSlots[idx];
          const itemData = D.GAME_ITEMS[itemId];
          if (!itemData) return;
          if (itemData.type === 'consumable') {
            p.filter = Math.min(100, p.filter + (itemData.restoreFilter || 0));
            p.hp = Math.min(p.maxHp, p.hp + (itemData.restoreHp || 0));
            p.hunger = Math.min(100, p.hunger + (itemData.restoreHunger || 0));
            p.quickSlots[idx] = null;
            if (combat) {
              combat.logs.push(`> ПРИМЕНЕНО: ${itemData.name}.`);
              combat.sounds.push('heal');
              combat.vfx.push('heal');
            } else {
              this._dispatchClient('terminalError', `ИСПОЛЬЗОВАНО: ${itemData.name}`);
              this._dispatchClient('playSound', 'heal');
              this._dispatchClient('vfxHeal');
            }
            this._saveDB(true);
            this._broadcastGameState();
          } else if (itemData.type === 'special' && combat) {
            const dmg = itemData.combatDmg || 30;
            if (combat.isGlobal && this._globalBoss) this._globalBoss.hp -= dmg;
            else if (combat.enemy) combat.enemy.hp -= dmg;
            combat.logs.push(`> БРОШЕНО: ${itemData.name}! Урон: ${dmg}.`);
            combat.sounds.push('special');
            combat.vfx.push('enemy_crit');
            p.quickSlots[idx] = null;
            this._saveDB(true);
            this._broadcastGameState();
          }
          return;
        }

        case 'useItem': {
          const combat = this._activeCombat;
          if (!p.inventory[data]) return;
          const itemData = D.GAME_ITEMS[p.inventory[data]];
          if (itemData && itemData.type === 'consumable') {
            p.filter = Math.min(100, p.filter + (itemData.restoreFilter || 0));
            p.hp = Math.min(p.maxHp, p.hp + (itemData.restoreHp || 0));
            p.hunger = Math.min(100, p.hunger + (itemData.restoreHunger || 0));
            p.inventory.splice(data, 1);
            if (combat) {
              combat.logs.push(`> ПРИМЕНЕНО: ${itemData.name}.`);
              combat.sounds.push('heal');
              combat.vfx.push('heal');
            } else {
              this._dispatchClient('terminalError', `ИСПОЛЬЗОВАНО: ${itemData.name}`);
              this._dispatchClient('playSound', 'heal');
              this._dispatchClient('vfxHeal');
            }
            this._saveDB(true);
            this._broadcastGameState();
          } else if (itemData && itemData.isCure) {
            p.tox = Math.max(0, p.tox - 50);
            p.inventory.splice(data, 1);
            this._dispatchClient('terminalError', 'ЗАРАЖЕНИЕ СНИЖЕНО!');
            this._dispatchClient('playSound', 'heal');
            this._dispatchClient('vfxHeal');
            this._saveDB(true);
            this._broadcastGameState();
          }
          return;
        }

        case 'modWeapon': {
          if (!data) return;
          const { wIdx, mIdx } = data;
          if (!p.inventory[wIdx] || !p.inventory[mIdx]) return;
          const wId = p.inventory[wIdx];
          const matId = p.inventory[mIdx];
          const wData = D.GAME_ITEMS[wId];
          const mData = D.GAME_ITEMS[matId];
          if (!wData || !mData || wData.type !== 'weapon' || mData.type !== 'material') return;
          if (wData.isFire || wData.isElectro || wData.isBleed) {
            this._dispatchClient('terminalError', 'УЖЕ МОДИФИЦИРОВАНО!');
            return;
          }
          let el = '';
          if (matId === 'mat_chem') el = '_fire';
          else if (matId === 'mat_electro') el = '_electro';
          else if (matId === 'mat_scrap') el = '_bleed';
          else {
            this._dispatchClient('terminalError', 'НЕПОДХОДЯЩИЙ МАТЕРИАЛ.');
            return;
          }
          const newWId = wId + el;
          if (D.GAME_ITEMS[newWId]) {
            p.inventory.splice(Math.max(wIdx, mIdx), 1);
            p.inventory.splice(Math.min(wIdx, mIdx), 1);
            p.inventory.push(newWId);
            this._dispatchClient('terminalError', `МОДИФИКАЦИЯ: ${D.GAME_ITEMS[newWId].name}!`);
            this._dispatchClient('playSound', 'equip');
            this._saveDB(true);
            this._broadcastGameState();
          }
          return;
        }

        case 'upgradeGear': {
          if (!data) return;
          const { targetIdx, donorIdx, type } = data;
          if (typeof targetIdx !== 'number' || typeof donorIdx !== 'number') return;
          if (targetIdx === donorIdx) {
            this._dispatchClient('terminalError', 'НЕЛЬЗЯ ВЫБРАТЬ ОДИН И ТОТ ЖЕ ПРЕДМЕТ!');
            return;
          }
          if (!p.inventory[targetIdx] || !p.inventory[donorIdx]) {
            this._dispatchClient('terminalError', 'ПРЕДМЕТЫ НЕ НАЙДЕНЫ В ИНВЕНТАРЕ!');
            return;
          }
          const targetId = p.inventory[targetIdx];
          const donorId = p.inventory[donorIdx];
          const targetItem = D.GAME_ITEMS[targetId];
          const donorItem = D.GAME_ITEMS[donorId];
          if (!targetItem || !donorItem) return;
          if (type === 'clothes' && targetItem.type !== 'clothes') {
            this._dispatchClient('terminalError', 'ОСНОВНОЙ ПРЕДМЕТ ДОЛЖЕН БЫТЬ ОДЕЖДОЙ/БРОНЕЙ!');
            return;
          }
          if (type === 'mask' && targetItem.type !== 'mask') {
            this._dispatchClient('terminalError', 'ОСНОВНОЙ ПРЕДМЕТ ДОЛЖЕН БЫТЬ ПРОТИВОГАЗОМ/МАСКОЙ!');
            return;
          }
          if (donorItem.type !== 'clothes' && donorItem.type !== 'mask') {
            this._dispatchClient('terminalError', 'В КАЧЕСТВЕ МАТЕРИАЛА НЕОБХОДИМО ВЛОЖИТЬ ОДЕЖДУ!');
            return;
          }
          const RARITY_ORDER = ['', 'uncommon', 'rare', 'epic', 'legendary'];
          let baseId = targetId;
          let currentRarity = '';
          for (const r of ['_legendary', '_epic', '_rare', '_uncommon']) {
            if (targetId.endsWith(r)) {
              currentRarity = r.slice(1);
              baseId = targetId.slice(0, -r.length);
              break;
            }
          }
          const curIdx = RARITY_ORDER.indexOf(currentRarity);
          if (curIdx === -1 || curIdx >= RARITY_ORDER.length - 1) {
            this._dispatchClient('terminalError', 'ЭКИПИРОВКА УЖЕ МАКСИМАЛЬНОГО РАНГА (ЛЕГЕНДАРНЫЙ)!');
            return;
          }
          const nextRarity = RARITY_ORDER[curIdx + 1];
          const nextId = nextRarity === '' ? baseId : `${baseId}_${nextRarity}`;
          if (!D.GAME_ITEMS[nextId]) {
            this._dispatchClient('terminalError', 'ОШИБКА: РЕЦЕПТ МОДЕРНИЗАЦИИ НЕ НАЙДЕН.');
            return;
          }
          const upgradedItem = D.GAME_ITEMS[nextId];
          p.inventory.splice(Math.max(targetIdx, donorIdx), 1);
          p.inventory.splice(Math.min(targetIdx, donorIdx), 1);
          p.inventory.push(nextId);
          this._dispatchClient('playSound', 'equip');
          this._dispatchClient('terminalError', `⚙️ УЛУЧШЕНО: ${upgradedItem.name}! Защита: ${upgradedItem.def} DEF.`);
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'upgradeWorkbench': {
          p.workbenchLevel = p.workbenchLevel || 1;
          if (p.workbenchLevel >= 5) {
            this._dispatchClient('terminalError', 'ВЕРСТАК УЖЕ МАКСИМАЛЬНОГО УРОВНЯ (УР. 5)!');
            return;
          }
          const cost = Math.floor(2500 * Math.pow(2, p.workbenchLevel - 1));
          if ((p.talons || 0) < cost) {
            this._dispatchClient('terminalError', `НЕДОСТАТОЧНО ТАЛОНОВ! ТРЕБУЕТСЯ: ${cost} ТАЛОНОВ.`);
            return;
          }
          p.talons -= cost;
          p.workbenchLevel++;
          this._dispatchClient('playSound', 'equip');
          this._dispatchClient('terminalError', `⚙️ ВЕРСТАК МОДЕРНИЗИРОВАН ДО УРОВНЯ ${p.workbenchLevel}!`);
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'craftItem': {
          p.workbenchLevel = p.workbenchLevel || 1;
          const RECIPES = {
            weapon_pipe: { reqLvl: 1, reqs: ['mat_scrap', 'mat_tape'] },
            food_medkit: { reqLvl: 1, reqs: ['mat_chem', 'food_ration'] },
            special_shocker: { reqLvl: 1, reqs: ['mat_electro', 'mat_scrap'] },
            tool_robot: { reqLvl: 1, reqs: ['mat_electro', 'mat_scrap', 'mat_tape'] },
            weapon_crowbar: { reqLvl: 2, reqs: ['mat_scrap', 'mat_scrap', 'mat_tape'] },
            special_knife: { reqLvl: 2, reqs: ['mat_scrap', 'mat_tape'] },
            backpack_small: { reqLvl: 2, reqs: ['mat_scrap', 'mat_scrap', 'mat_tape', 'mat_tape'] },
            weapon_axe: { reqLvl: 3, reqs: ['mat_scrap', 'mat_scrap', 'mat_scrap', 'mat_tape'] },
            food_pure: { reqLvl: 3, reqs: ['food_ration', 'food_ration', 'mat_chem'] },
            backpack_med: { reqLvl: 3, reqs: ['mat_scrap', 'mat_scrap', 'mat_chem', 'mat_tape', 'mat_tape'] },
            weapon_shotgun: { reqLvl: 4, reqs: ['mat_scrap', 'mat_scrap', 'mat_electro', 'mat_electro', 'mat_tape'] },
            special_grenade: { reqLvl: 4, reqs: ['mat_scrap', 'mat_chem', 'mat_electro'] },
            backpack_large: { reqLvl: 4, reqs: ['mat_scrap', 'mat_scrap', 'mat_electro', 'mat_electro', 'mat_tape', 'mat_tape'] },
            weapon_flamethrower: { reqLvl: 5, reqs: ['mat_scrap', 'mat_chem', 'mat_chem', 'mat_electro', 'mat_electro', 'mat_tape'] },
            clothes_liquidator: { reqLvl: 5, reqs: ['mat_chem', 'mat_chem', 'mat_scrap', 'mat_scrap', 'mat_electro', 'mat_tape'] }
          };
          const recipe = RECIPES[data];
          if (!recipe) {
            this._dispatchClient('terminalError', 'РЕЦЕПТ НЕ НАЙДЕН.');
            return;
          }
          if (p.workbenchLevel < recipe.reqLvl) {
            this._dispatchClient('terminalError', `ТРЕБУЕТСЯ ВЕРСТАК УРОВНЯ ${recipe.reqLvl}!`);
            return;
          }
          const tempInv = [...p.inventory];
          const tempStorage = [...(p.storage || [])];
          const takeFromInv = [];
          const takeFromStorage = [];
          for (const ing of recipe.reqs) {
            const idxInv = tempInv.indexOf(ing);
            if (idxInv !== -1) {
              tempInv.splice(idxInv, 1);
              takeFromInv.push(ing);
            } else {
              const idxSt = tempStorage.indexOf(ing);
              if (idxSt !== -1) {
                tempStorage.splice(idxSt, 1);
                takeFromStorage.push(ing);
              } else {
                const name = D.GAME_ITEMS[ing] ? D.GAME_ITEMS[ing].name : ing;
                this._dispatchClient('terminalError', `НУЖНО: ${name}`);
                return;
              }
            }
          }
          if (p.inventory.length - takeFromInv.length + 1 > D.getMaxInv(p)) {
            this._dispatchClient('terminalError', 'РЮКЗАК ПЕРЕПОЛНЕН.');
            return;
          }
          takeFromInv.forEach(ing => {
            const i = p.inventory.indexOf(ing);
            if (i !== -1) p.inventory.splice(i, 1);
          });
          takeFromStorage.forEach(ing => {
            const i = p.storage.indexOf(ing);
            if (i !== -1) p.storage.splice(i, 1);
          });
          p.inventory.push(data);
          this._dispatchClient('playSound', 'equip');
          this._dispatchClient('terminalError', `СОБРАНО: ${D.GAME_ITEMS[data] ? D.GAME_ITEMS[data].name : data}`);
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'work': {
          if (this._activeCombat) {
            this._dispatchClient('terminalError', 'В БОЮ НЕЛЬЗЯ ФАРМИТЬ.');
            return;
          }
          const now = Date.now();
          if (now - this._lastWorkTime < 250) return;
          this._lastWorkTime = now;
          let farmAmount = 1;
          if (p.inventory) {
            if (p.inventory.includes('tool_scraper')) farmAmount = 2;
            if (p.inventory.includes('tool_pump')) farmAmount = 4;
            if (p.inventory.includes('tool_harvester')) farmAmount = 8;
          }
          if (p.inventory.length + farmAmount > D.getMaxInv(p)) {
            this._dispatchClient('terminalError', 'СУНДУК ПОЛОН!');
            return;
          }
          for (let i = 0; i < farmAmount; i++) p.inventory.push('food_ration');
          p.hunger = Math.max(0, (p.hunger !== undefined ? p.hunger : 100) - 1);
          this._dispatchClient('playSound', 'farm');
          this._dispatchClient('vfxFarm', farmAmount);
          this._dispatchClient('terminalError', `+${farmAmount} СЛИЗЬ`);
          this._saveDB(false);
          this._broadcastGameState();
          return;
        }

        case 'installRobot': {
          const idx = p.inventory.indexOf('tool_robot');
          if (idx === -1) {
            this._dispatchClient('terminalError', 'НЕТ АВТОСБОРЩИКА В СУНДУКЕ.');
            return;
          }
          const locKey = `${p.floor || 0}_${p.location}`;
          p.inventory.splice(idx, 1);
          p.robots[locKey] = 0;
          this._dispatchClient('playSound', 'equip');
          this._dispatchClient('terminalError', 'АВТОСБОРЩИК УСТАНОВЛЕН.');
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'collectRobot': {
          const locKey = `${p.floor || 0}_${p.location}`;
          if (p.robots[locKey] === undefined) return;
          const amount = p.robots[locKey];
          if (amount <= 0) {
            this._dispatchClient('terminalError', 'РОБОТ ПУСТ (0/250). Сборщик продолжает добычу.');
            return;
          }
          p.robots[locKey] = 0;
          p.talons = (p.talons || 0) + amount;
          let addedSlime = false;
          if (p.inventory.length < D.getMaxInv(p)) {
            p.inventory.push('food_ration');
            addedSlime = true;
          }
          this._dispatchClient('playSound', 'buy');
          this._dispatchClient('terminalError', addedSlime
            ? `СОБРАНО: +${amount} ТАЛОНОВ, +1 СЛИЗЬ. Сборщик активен!`
            : `СОБРАНО: +${amount} ТАЛОНОВ. Сборщик активен (0/250)!`);
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'dismantleRobot': {
          const locKey = `${p.floor || 0}_${p.location}`;
          if (p.robots[locKey] === undefined) {
            this._dispatchClient('terminalError', 'В ЭТОМ СЕКТОРЕ НЕТ ВАШЕГО СБОРЩИКА.');
            return;
          }
          if (p.inventory.length >= D.getMaxInv(p)) {
            this._dispatchClient('terminalError', 'РЮКЗАК ПОЛОН! Освободите место для робота.');
            return;
          }
          const leftover = p.robots[locKey] || 0;
          if (leftover > 0) p.talons = (p.talons || 0) + leftover;
          delete p.robots[locKey];
          p.inventory.push('tool_robot');
          this._dispatchClient('playSound', 'equip');
          this._dispatchClient('terminalError', `СБОРЩИК ДЕМОНТИРОВАН И ВОЗВРАЩЕН В РЮКЗАК (+${leftover} талонов).`);
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'collectAllRobots': {
          if (!p.robots || Object.keys(p.robots).length === 0) {
            this._dispatchClient('terminalError', 'НЕТ УСТАНОВЛЕННЫХ АВТОСБОРЩИКОВ.');
            return;
          }
          let totalTalons = 0;
          let robotCount = 0;
          for (const rKey in p.robots) {
            robotCount++;
            totalTalons += (p.robots[rKey] || 0);
            p.robots[rKey] = 0;
          }
          if (totalTalons <= 0) {
            this._dispatchClient('terminalError', `ВСЕ СБОРЩИКИ (${robotCount} шт.) ПУСТЫ (добыча идёт...)`);
            return;
          }
          p.talons = (p.talons || 0) + totalTalons;
          if (p.inventory.length < D.getMaxInv(p)) p.inventory.push('food_ration');
          this._dispatchClient('playSound', 'buy');
          this._dispatchClient('terminalError', `СОБРАНО СО ВСЕХ СБОРЩИКОВ (${robotCount} шт.): +${totalTalons} ТАЛОНОВ!`);
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'explore': {
          const currentFloor = p.floor || 0;
          if (p.location === 'safe_room') {
            this._dispatchClient('terminalError', 'ВЫ В ЖИЛЯЧЕЙКЕ. ВЫЙДИТЕ В СЕКТОР ЧЕРЕЗ КАРТУ.');
            return;
          }
          if (p.hp <= 0) {
            this._dispatchClient('terminalError', 'КРИТИЧЕСКОЕ СОСТОЯНИЕ.');
            return;
          }
          if (p.filter < 10) {
            this._dispatchClient('terminalError', 'НЕДОСТАТОЧНО ФИЛЬТРА.');
            return;
          }
          if (this._activeCombat) {
            const c = this._activeCombat;
            if (c.isGlobal && this._globalBoss && this._globalBoss.hp > 0 && p.hp > 0) {
              this._dispatchClient('transition', { to: 'combat', text: 'ВОЗВРАТ В РЕЙД...' });
              this._dispatchClient('combatStart', { enemy: this._globalBoss });
              return;
            }
            if (c.enemy && c.enemy.hp > 0 && p.hp > 0) {
              this._dispatchClient('transition', { to: 'combat', text: 'ВОЗВРАТ В БОЙ...' });
              this._dispatchClient('combatStart', { enemy: c.enemy });
              return;
            }
            this._activeCombat = null;
            this._globalBoss = null;
          }

          if (p.location === 'E4') {
            if (p.bossDefeated && p.bossDefeated[currentFloor]) {
              this._dispatchClient('terminalError', 'ЛИФТ УЖЕ ЗАПУЩЕН.');
              return;
            }
            const cfg = D.FLOOR_CONFIGS[currentFloor] || D.FLOOR_CONFIGS[0];
            const neededKeys = cfg.elevatorKeys || ['quest_lift_repair', 'quest_lift_buttons', 'quest_lift_wire'];
            const missing = [];
            for (const k of neededKeys) {
              const hasKey = p.liftRepaired || (p.foundItems && p.foundItems.includes(k)) || (p.questItems && p.questItems.includes(k));
              if (!hasKey) missing.push(D.GAME_ITEMS[k] ? D.GAME_ITEMS[k].name : k);
            }
            if (missing.length > 0) {
              const hint = cfg.elevatorHint || `ЛИФТ НЕ АКТИВИРОВАН. Требуются: ${missing.join(', ')}.`;
              this._dispatchClient('terminalError', hint);
              this._dispatchClient('playSound', 'click');
              const lifterId = D.getLifterIdForFloor(currentFloor);
              const evLifter = D.RANDOM_EVENTS.find(e => e.id === lifterId) || D.RANDOM_EVENTS.find(e => e.id === 'npc_lifter');
              if (evLifter) {
                p.activeEvent = evLifter.id;
                p.activeEventNode = null;
                this._saveDB(false);
                this._dispatchClient('triggerEvent', evLifter);
              }
              return;
            }
            const bossBase = D.getBossForFloor(currentFloor);
            this._globalBoss = {
              name: bossBase.name,
              hp: bossBase.hp,
              maxHp: bossBase.hp,
              dmg: bossBase.dmg,
              reward: bossBase.reward,
              xp: bossBase.xp,
              img: bossBase.img,
              isElevatorBoss: true,
              lore: bossBase.lore,
              eTimer: 2.0
            };
            this._activeCombat = {
              isGlobal: true,
              floor: currentFloor,
              pTimer: 2.0 / D.getSpeedMult(p.filter),
              pDodging: false,
              pCritNext: false,
              logs: [],
              sounds: [],
              vfx: [],
              paused: false
            };
            p.questItems = (p.questItems || []).filter(i => !neededKeys.includes(i));
            this._saveDB(true);
            this._dispatchClient('transition', { to: 'combat', text: 'ВХОД В ЗОНУ РЕЙДА...' });
            setTimeout(() => {
              if (this._globalBoss) this._dispatchClient('combatStart', { enemy: this._globalBoss });
              this._broadcastGameState();
            }, 1500);
            return;
          }

          if (Math.random() < 0.28) {
            const ev = D.getRandomEventForPlayer(p, currentFloor);
            if (ev) {
              p.activeEvent = ev.id;
              p.activeEventNode = null;
              const fCost = p.perks.includes('perk_lungs') ? 7 : 10;
              const pRate = p.mutations && p.mutations.includes('mut_thick_skin') ? 2.0 : 1.0;
              p.filter = Math.max(0, p.filter - Math.floor(fCost * pRate));
              this._saveDB(false);
              this._dispatchClient('triggerEvent', ev);
              this._broadcastGameState();
              return;
            }
          }

          const fCost = p.perks.includes('perk_lungs') ? 7 : 10;
          const pRate = p.mutations && p.mutations.includes('mut_thick_skin') ? 2.0 : 1.0;
          p.filter = Math.max(0, p.filter - Math.floor(fCost * pRate));
          let possibleMonsters = D.BASE_MONSTERS.filter(m => currentFloor >= m.minFloor && currentFloor <= m.minFloor + 10);
          if (possibleMonsters.length === 0) possibleMonsters = [D.BASE_MONSTERS[D.BASE_MONSTERS.length - 1]];
          const baseMob = Object.assign({}, possibleMonsters[Math.floor(Math.random() * possibleMonsters.length)]);
          const multiplier = 1 + (currentFloor * 0.4);
          const lootPool = [
            { id: 'food_ration', chance: 0.3 },
            { id: 'mat_scrap', chance: 0.3 },
            { id: 'mat_tape', chance: 0.2 },
            { id: 'mat_chem', chance: 0.15 },
            { id: 'mat_electro', chance: 0.1 }
          ];
          if (currentFloor > 5) lootPool.push({ id: 'special_knife', chance: 0.05 });
          if (currentFloor > 10) lootPool.push({ id: 'weapon_pipe', chance: 0.03 });
          const rolledLoot = lootPool.map(l => ({ id: D.rollItemWithRarity(l.id), chance: l.chance }));
          const monster = {
            name: `${baseMob.name} [Lvl ${currentFloor + 1}]`,
            hp: Math.floor(baseMob.hp * multiplier),
            maxHp: Math.floor(baseMob.hp * multiplier),
            dmg: Math.floor(baseMob.dmg * multiplier),
            reward: Math.floor(baseMob.reward * multiplier),
            xp: Math.floor(baseMob.xp * multiplier),
            img: baseMob.img,
            loot: rolledLoot
          };
          this._activeCombat = {
            enemy: monster,
            pTimer: 2.0 / D.getSpeedMult(p.filter),
            eTimer: 2.0,
            pDodging: false,
            eDodging: false,
            pCritNext: false,
            logs: [],
            sounds: [],
            vfx: [],
            paused: false
          };
          this._saveDB(false);
          this._dispatchClient('transition', { to: 'combat', text: 'ВХОД В ТУМАН...' });
          setTimeout(() => {
            if (this._activeCombat && this._activeCombat.enemy) {
              this._dispatchClient('combatStart', { enemy: this._activeCombat.enemy });
            }
            this._broadcastGameState();
          }, 1200);
          return;
        }

        case 'combatAction': {
          const combat = this._activeCombat;
          if (!combat || combat.paused) return;
          const stats = D.getPlayerStats(p);
          if (combat.isGlobal && this._globalBoss) {
            const gb = this._globalBoss;
            if (data === 'dodge') {
              combat.pDodging = true;
              combat.logs.push('> УКЛОНЕНИЕ...');
              combat.sounds.push('dodge');
            } else if (data === 'attack') {
              combat.pTimer = 2.0 / D.getSpeedMult(p.filter);
              this._executePlayerAttack(combat, stats, p);
            } else if (data === 'aimed_success') {
              combat.pTimer = 2.0 / D.getSpeedMult(p.filter);
              const cb = p.perks.includes('perk_butcher') ? 2.3 : 2.0;
              const dmg = Math.floor(stats.dmg * cb);
              combat.logs.push(`> КРИТ! ${dmg} урона.`);
              combat.sounds.push('hit_crit');
              combat.vfx.push('enemy_crit');
              gb.hp -= dmg;
            } else if (data === 'aimed_fail') {
              combat.pTimer = 2.0 / D.getSpeedMult(p.filter);
              const eDmg = Math.max(1, gb.dmg - Math.floor(stats.def / 5));
              combat.logs.push(`> ПРОМАХ! -${eDmg} HP.`);
              combat.sounds.push('hit_enemy');
              combat.vfx.push('player_hit');
              p.hp = Math.max(0, p.hp - eDmg);
              this._applyToxicity(p, combat);
            }
          } else if (combat.enemy) {
            if (data === 'dodge') {
              combat.pDodging = true;
              combat.logs.push('> УКЛОНЕНИЕ...');
              combat.sounds.push('dodge');
            } else if (data === 'attack') {
              combat.pTimer = 2.0 / D.getSpeedMult(p.filter);
              this._executePlayerAttack(combat, stats, p);
            } else if (data === 'aimed_success') {
              combat.pTimer = 2.0 / D.getSpeedMult(p.filter);
              const cb = p.perks.includes('perk_butcher') ? 2.3 : 2.0;
              const dmg = Math.floor(stats.dmg * cb);
              combat.logs.push(`> КРИТ! ${dmg} урона.`);
              combat.sounds.push('hit_crit');
              combat.vfx.push('enemy_crit');
              combat.enemy.hp -= dmg;
            } else if (data === 'aimed_fail') {
              combat.pTimer = 2.0 / D.getSpeedMult(p.filter);
              const eDmg = Math.max(1, combat.enemy.dmg - Math.floor(stats.def / 5));
              combat.logs.push(`> ПРОМАХ! -${eDmg} HP.`);
              combat.sounds.push('hit_enemy');
              combat.vfx.push('player_hit');
              p.hp = Math.max(0, p.hp - eDmg);
              this._applyToxicity(p, combat);
            }
          }
          return;
        }

        case 'combatMinigameResult': {
          const combat = this._activeCombat;
          if (!combat) return;
          combat.paused = false;
          if (data) {
            combat.logs.push('> [УСПЕХ] РЕАКТОР СТАБИЛИЗИРОВАН!');
            combat.sounds.push('victory');
          } else {
            combat.logs.push('> [ПРОМАХ] ВЗРЫВ!');
            combat.sounds.push('hit_enemy');
            combat.vfx.push('player_hit');
            p.hp = Math.max(0, p.hp - 40);
          }
          return;
        }

        case 'resolveEvent': {
          const choiceId = data;
          if (!p.activeEvent) return;
          const ev = D.RANDOM_EVENTS.find(e => e.id === p.activeEvent);
          if (!ev) {
            p.activeEvent = null;
            p.activeEventNode = null;
            return;
          }
          const activeNode = (p.activeEventNode && ev.nodes && ev.nodes[p.activeEventNode]) ? ev.nodes[p.activeEventNode] : ev;
          let choice = activeNode.choices ? activeNode.choices.find(c => c.id === choiceId) : null;
          if (!choice && ev.choices) choice = ev.choices.find(c => c.id === choiceId);
          if (!choice) {
            p.activeEvent = null;
            p.activeEventNode = null;
            return;
          }
          if (choice.reqCost && p.talons < choice.reqCost) {
            this._dispatchClient('terminalError', `НЕ ХВАТАЕТ ТАЛОНОВ (${choice.reqCost} т.).`);
            return;
          }
          if (choice.reqItem) {
            const hasItem = (p.inventory && p.inventory.includes(choice.reqItem)) || (p.questItems && p.questItems.includes(choice.reqItem));
            if (!hasItem) {
              const itemName = D.GAME_ITEMS[choice.reqItem] ? D.GAME_ITEMS[choice.reqItem].name : choice.reqItem;
              this._dispatchClient('terminalError', `ТРЕБУЕТСЯ: ${itemName}`);
              return;
            }
            if (p.inventory && p.inventory.includes(choice.reqItem)) {
              p.inventory.splice(p.inventory.indexOf(choice.reqItem), 1);
            }
          }
          if (choice.reqElevatorKeys) {
            const curF = p.floor || 0;
            const cfg = D.FLOOR_CONFIGS[curF] || D.FLOOR_CONFIGS[0];
            const neededKeys = cfg.elevatorKeys || ['quest_lift_repair', 'quest_lift_buttons', 'quest_lift_wire'];
            const missing = [];
            for (const rItem of neededKeys) {
              const has = (p.inventory && p.inventory.includes(rItem)) || (p.questItems && p.questItems.includes(rItem)) || (p.foundItems && p.foundItems.includes(rItem));
              if (!has) missing.push(D.GAME_ITEMS[rItem] ? D.GAME_ITEMS[rItem].name : rItem);
            }
            if (missing.length > 0) {
              this._dispatchClient('terminalError', `НЕ ХВАТАЕТ ДЕТАЛЕЙ ДЛЯ ЛИФТА: ${missing.join(', ')}`);
              return;
            }
            for (const rItem of neededKeys) {
              if (p.inventory && p.inventory.includes(rItem)) p.inventory.splice(p.inventory.indexOf(rItem), 1);
              if (p.questItems && p.questItems.includes(rItem)) p.questItems.splice(p.questItems.indexOf(rItem), 1);
            }
          }
          if (choice.reqItems && Array.isArray(choice.reqItems)) {
            const missing = [];
            for (const rItem of choice.reqItems) {
              const has = (p.inventory && p.inventory.includes(rItem)) || (p.questItems && p.questItems.includes(rItem)) || (p.foundItems && p.foundItems.includes(rItem));
              if (!has) missing.push(D.GAME_ITEMS[rItem] ? D.GAME_ITEMS[rItem].name : rItem);
            }
            if (missing.length > 0) {
              this._dispatchClient('terminalError', `НЕ ХВАТАЕТ ДЕТАЛЕЙ: ${missing.join(', ')}`);
              return;
            }
            for (const rItem of choice.reqItems) {
              if (p.inventory && p.inventory.includes(rItem)) p.inventory.splice(p.inventory.indexOf(rItem), 1);
              if (p.questItems && p.questItems.includes(rItem)) p.questItems.splice(p.questItems.indexOf(rItem), 1);
            }
          }
          if (choice.reqCost) p.talons -= choice.reqCost;

          const isWin = Math.random() <= (choice.chance !== undefined ? choice.chance : 1);
          let log = '';
          if (isWin) {
            log = choice.winLog || '> Успех.';
            if (choice.activateElevator) {
              p.liftRepaired = true;
              if (!p.foundItems) p.foundItems = [];
              const curF = p.floor || 0;
              const cfg = D.FLOOR_CONFIGS[curF] || D.FLOOR_CONFIGS[0];
              const neededKeys = cfg.elevatorKeys || ['quest_lift_repair', 'quest_lift_buttons', 'quest_lift_wire'];
              neededKeys.forEach(k => {
                if (!p.foundItems.includes(k)) p.foundItems.push(k);
              });
              this._dispatchClient('playSound', 'victory');
            }
            if (choice.winLoot) {
              const gl = D.rollItemWithRarity(choice.winLoot);
              if (p.inventory.length < D.getMaxInv(p)) {
                p.inventory.push(gl);
                log += ` (+${D.GAME_ITEMS[gl] ? D.GAME_ITEMS[gl].name : gl})`;
              } else {
                log += `\n> Добыча брошена: сундук переполнен!`;
              }
            }
            if (choice.winQuestItem) {
              if (!p.questItems.includes(choice.winQuestItem)) p.questItems.push(choice.winQuestItem);
              if (!p.foundItems) p.foundItems = [];
              if (!p.foundItems.includes(choice.winQuestItem)) p.foundItems.push(choice.winQuestItem);
              const qName = D.GAME_ITEMS[choice.winQuestItem] ? D.GAME_ITEMS[choice.winQuestItem].name : choice.winQuestItem;
              log += ` (+${qName})`;
              this._dispatchClient('playSound', 'victory');
            }
            if (choice.winTalons) {
              p.talons += choice.winTalons;
              log += ` (+${choice.winTalons} т.)`;
            }
            if (choice.winHp) p.hp = Math.min(p.maxHp, p.hp + choice.winHp);
            if (choice.loseHp) {
              const dmg = Math.abs(choice.loseHp);
              p.hp = Math.max(0, p.hp - dmg);
              log += ` (💥 -${dmg} HP)`;
              this._dispatchClient('playSound', 'hit');
            }
            if (choice.winXp) {
              p.xp += choice.winXp;
              log += ` (+${choice.winXp} XP)`;
              this._processLevelUps(p);
            }
            if (choice.winNotebook) {
              if (!p.notebook) p.notebook = [];
              if (!p.notebook.includes(choice.winNotebook)) {
                p.notebook.push(choice.winNotebook);
                log += `\n> Новая запись в блокноте!`;
              }
            }
          } else {
            log = choice.failLog || '> Провал.';
            if (choice.failHp) p.hp += choice.failHp;
          }

          if (p.hp <= 0) {
            p.hp = 0;
            p.talons = Math.floor((p.talons || 0) / 2);
            p.location = 'safe_room';
            p.activeEvent = null;
            p.activeEventNode = null;
            log += '\n> КРИТИЧЕСКИЙ УРОН: ЭВАКУАЦИЯ В ЖИЛЯЧЕЙКУ.';
            this._saveDB(true);
            this._dispatchClient('combatEventResult', log);
            this._broadcastGameState();
            return;
          }

          if (isWin && choice.nextNode && ev.nodes && ev.nodes[choice.nextNode]) {
            p.activeEventNode = choice.nextNode;
            const nextData = ev.nodes[choice.nextNode];
            const payload = {
              id: ev.id,
              title: nextData.title || ev.title,
              npc: ev.npc,
              text: nextData.text,
              choices: nextData.choices
            };
            this._saveDB(true);
            this._dispatchClient('triggerEvent', payload);
            if (log && log.trim() !== '> Успех.') {
              this._dispatchClient('terminalError', log.replace(/^>\s*/, ''));
            }
            this._broadcastGameState();
            return;
          }

          p.activeEvent = null;
          p.activeEventNode = null;
          this._saveDB(true);
          this._dispatchClient('combatEventResult', log);
          this._broadcastGameState();
          return;
        }

        case 'radarRaidComplete': {
          if (!data || typeof data !== 'object') return;
          const won = Boolean(data.won);
          const earnedXP = Math.max(0, Math.min(20000, Number(data.xp) || 0));
          const earnedTalons = won ? Math.max(0, Math.min(50000, Number(data.talons) || 0)) : 0;
          const kills = Math.max(0, Math.min(1000, Number(data.kills) || 0));

          p.talons = (p.talons || 0) + earnedTalons;
          p.xp = (p.xp || 0) + earnedXP;
          p.monstersKilled = (p.monstersKilled || 0) + kills;
          if (won) p.roomsCleared = (p.roomsCleared || 0) + 1;

          this._processLevelUps(p);

          if (won && Array.isArray(data.lootItems)) {
            if (!p.inventory) p.inventory = [];
            const maxInv = D.getMaxInv(p);
            data.lootItems.forEach(itemId => {
              if (p.inventory.length < maxInv && (D.GAME_ITEMS[itemId] || D.BASE_EQUIP[itemId])) {
                p.inventory.push(itemId);
              }
            });
          }

          p.location = 'safe_room';
          p.hp = won ? p.maxHp : 0;
          if (!p.notebook) p.notebook = [];
          if (won) {
            p.notebook.push(`[РЕЙД // ЭВАКУАЦИЯ]: Успешный выход через шахту лифта. Зачислено: +${earnedTalons} талонов, +${earnedXP} XP.`);
          } else {
            p.notebook.push(`[РЕЙД // РАНЕНИЕ]: Ликвидатор эвакуирован в Жилячейку. Спасено опыта: +${earnedXP} XP.`);
          }
          this._checkAchievements(p);
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'addTalonsReward': {
          if (!data) return;
          const amt = Math.max(0, Math.min(5000, Number(data.talons) || 0));
          if (amt > 0) {
            p.talons = (p.talons || 0) + amt;
            if (!p.notebook) p.notebook = [];
            if (data.reason) p.notebook.push(`[СНАБЖЕНИЕ]: ${data.reason} (+${amt} талонов).`);
            this._saveDB(true);
            this._broadcastGameState();
          }
          return;
        }

        case 'claimStoryReward': {
          if (!data) return;
          const amt = Math.max(0, Math.min(1000, Number(data.reward) || 0));
          if (amt > 0) {
            p.talons = (p.talons || 0) + amt;
            if (!p.notebook) p.notebook = [];
            p.notebook.push(`[С.С.Р.С.]: Симуляция «Хроники Гигахруща» пройдена (+${amt} талонов).`);
            this._saveDB(true);
            this._broadcastGameState();
          }
          return;
        }

        case 'claimTutorialReward': {
          if (p._tutorialRewardClaimed) return;
          p._tutorialRewardClaimed = true;
          p.talons = (p.talons || 0) + 100;
          p.xp = (p.xp || 0) + 50;
          this._processLevelUps(p);
          this._saveDB(true);
          this._broadcastGameState();
          return;
        }

        case 'rewardAdWatched': {
          p.talons = (p.talons || 0) + 50;
          if (!p.notebook) p.notebook = [];
          p.notebook.push('[СНАБЖЕНИЕ]: Получена гуманитарная помощь блока (+50 талонов).');
          this._saveDB(true);
          this._dispatchClient('terminalError', 'НАГРАДА ЗА ПРОСМОТР РЕКЛАМЫ: +50 ТАЛОНОВ!');
          this._dispatchClient('playSound', 'buy');
          this._broadcastGameState();
          return;
        }

        case 'terminalError': {
          this._dispatchClient('terminalError', data);
          return;
        }

        default: {
          // Ignore legacy multiplayer-only events cleanly
          return;
        }
      }
    }
  }

  let singletonSocket = null;
  global.io = function () {
    if (!singletonSocket) {
      singletonSocket = new LocalSocket();
      global.__offlineServer = singletonSocket;
    }
    return singletonSocket;
  };

  global.resetOfflineProgress = function () {
    if (singletonSocket) {
      singletonSocket.resetSave();
    } else if (global.localStorage) {
      global.localStorage.removeItem(STORAGE_KEY);
      global.location.reload();
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
