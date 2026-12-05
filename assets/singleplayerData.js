// Автоматически сгенерированный файл игровых данных для оффлайн-сборки
(function (global) {
  'use strict';

function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}


function getSpeedMult(filter) { if (filter >= 65) return 1.25; if (filter >= 45) return 1.0; if (filter >= 20) return 0.8; return 0.5; }

const BASE_EQUIP = {
    weapon_wood: { name: "Деревяшка с гвоздями", type: "weapon", cost: 50, dmg: 5, def: 0, reqLevel: 1 },
    weapon_pipe: { name: "Тяжелый вентиль", type: "weapon", cost: 100, dmg: 8, def: 0, reqLevel: 3 },
    weapon_crowbar: { name: "Ржавая монтировка", type: "weapon", cost: 150, dmg: 14, def: 0, reqLevel: 6 },
    weapon_machete: { name: "Самодельный мачете", type: "weapon", cost: 250, dmg: 20, def: 0, reqLevel: 6 },
    weapon_axe: { name: "Пожарный топор", type: "weapon", cost: 350, dmg: 28, def: 0, reqLevel: 10 },
    weapon_spear: { name: "Арматурное копье", type: "weapon", cost: 450, dmg: 35, def: 0, reqLevel: 10 },
    weapon_chainsaw: { name: "Ржавая бензопила", type: "weapon", cost: 600, dmg: 48, def: 0, reqLevel: 12 },
    weapon_pistol: { name: "Пистолет Макарова", type: "weapon", cost: 900, dmg: 65, def: 0, reqLevel: 15 },
    weapon_shotgun: { name: "Дробовик КС-23", type: "weapon", cost: 1500, dmg: 90, def: 0, reqLevel: 18 },
    weapon_flamethrower: { name: "Огнемет Самосбора", type: "weapon", cost: 2500, dmg: 130, def: 0, reqLevel: 22 },
    clothes_robe: { name: "Тюремная роба", type: "clothes", cost: 20, dmg: 0, def: 2, reqLevel: 1 },
    clothes_worker: { name: "Спецовка сантехника", type: "clothes", cost: 50, dmg: 0, def: 5, reqLevel: 2 },
    clothes_ozk: { name: "Костюм химзащиты (ОЗК)", type: "clothes", cost: 80, dmg: 0, def: 10, reqLevel: 4 },
    clothes_guard: { name: "Форма ВОХР", type: "clothes", cost: 150, dmg: 0, def: 16, reqLevel: 6 },
    clothes_stalker: { name: "Плащ сталкера", type: "clothes", cost: 250, dmg: 0, def: 24, reqLevel: 8 },
    clothes_scout: { name: "Броня разведчика", type: "clothes", cost: 400, dmg: 0, def: 35, reqLevel: 11 },
    clothes_hazmat: { name: "Тяжелый хазмат", type: "clothes", cost: 600, dmg: 0, def: 48, reqLevel: 14 },
    clothes_kevlar: { name: "Кевларовый жилет", type: "clothes", cost: 900, dmg: 0, def: 65, reqLevel: 17 },
    clothes_exosuit: { name: "Экзоскелет грузчика", type: "clothes", cost: 1500, dmg: 0, def: 90, reqLevel: 20 },
    clothes_liquidator: { name: "Броня Ликвидатора", type: "clothes", cost: 3000, dmg: 0, def: 120, reqLevel: 25 },
    mask_cloth: { name: "Тряпичная маска", type: "mask", cost: 10, dmg: 0, def: 1, reqLevel: 1 },
    mask_respirator: { name: "Респиратор Лепесток", type: "mask", cost: 30, dmg: 0, def: 2, reqLevel: 2 },
    mask_gp5: { name: "Противогаз ГП-5", type: "mask", cost: 50, dmg: 0, def: 4, reqLevel: 4 },
    mask_tactical: { name: "Шлем Заслон", type: "mask", cost: 250, dmg: 0, def: 12, reqLevel: 10 },
    backpack_small: { name: "Вещмешок", type: "backpack", cost: 200, def: 0, reqLevel: 2, bonusCap: 4 },
    backpack_med: { name: "Рюкзак сталкера", type: "backpack", cost: 600, def: 0, reqLevel: 6, bonusCap: 8 },
    backpack_large: { name: "Тактический короб", type: "backpack", cost: 1500, def: 0, reqLevel: 12, bonusCap: 12 }
};

const RARITIES = [
    { id: 'common', name: '', mult: 1, color: '#aaaaaa', paperColor: '#333333', lvlBonus: 0 },
    { id: 'uncommon', name: 'Улучш. ', mult: 1.25, color: '#33ff33', paperColor: '#006600', lvlBonus: 1 },
    { id: 'rare', name: 'Редкий ', mult: 1.5, color: '#33aaff', paperColor: '#0033aa', lvlBonus: 2 },
    { id: 'epic', name: 'Эпич. ', mult: 2.0, color: '#aa33ff', paperColor: '#5500aa', lvlBonus: 4 },
    { id: 'legendary', name: 'ЛЕГЕНДАРНЫЙ ', mult: 3.0, color: '#ffaa00', paperColor: '#a65300', lvlBonus: 7 }
];

const ELEMENTS = [
    { id: '', suffix: '', dmgMult: 1 },
    { id: '_fire', suffix: ' 🔥', dmgMult: 1.15, isFire: true },
    { id: '_electro', suffix: ' ⚡', dmgMult: 1.10, isElectro: true },
    { id: '_bleed', suffix: ' 🩸', dmgMult: 1.05, isBleed: true }
];

let GAME_ITEMS = {
    food_ration: { name: "Брикет слизи", type: "consumable", cost: 10, restoreFilter: 0, restoreHp: 10, restoreHunger: 40, color: '#fff', paperColor: '#222' },
    food_pure: { name: "Биоконцентрат", type: "consumable", cost: 25, restoreFilter: 50, restoreHp: 30, restoreHunger: 100, color: '#fff', paperColor: '#222' },
    food_medkit: { name: "Военная аптечка", type: "consumable", cost: 60, restoreFilter: 0, restoreHp: 60, restoreHunger: 0, color: '#fff', paperColor: '#222' },
    food_energy: { name: "Энергетик", type: "consumable", cost: 40, restoreFilter: 80, restoreHp: 0, restoreHunger: 10, color: '#fff', paperColor: '#222' },
    special_knife: { name: "Метательный нож", type: "special", cost: 30, combatDmg: 20, color: '#ff3333', paperColor: '#880000' },
    special_shocker: { name: "Электрошокер", type: "special", cost: 60, combatDmg: 45, color: '#ff3333', paperColor: '#880000' },
    special_grenade: { name: "Граната Ф-1", type: "special", cost: 100, combatDmg: 90, color: '#ff3333', paperColor: '#880000' },
    mat_scrap: { name: "Кусок металла", type: "material", cost: 5, color: '#aaa', paperColor: '#444' },
    mat_tape: { name: "Изолента", type: "material", cost: 5, color: '#aaa', paperColor: '#444' },
    mat_chem: { name: "Химикаты", type: "material", cost: 10, color: '#33ff33', paperColor: '#006600', isCure: true },
    mat_electro: { name: "Электроника", type: "material", cost: 15, color: '#33aaff', paperColor: '#0033aa' },
    tool_scraper: { name: "Кустарный скребок", type: "tool", cost: 100, color: '#33ff33', paperColor: '#006600', desc: "+1 слизь" },
    tool_pump: { name: "Пневмонасос", type: "tool", cost: 400, color: '#33aaff', paperColor: '#0033aa', desc: "+3 слизи" },
    tool_harvester: { name: "Промо-экстрактор", type: "tool", cost: 1500, color: '#aa33ff', paperColor: '#5500aa', desc: "+7 слизи" },
    tool_robot: { name: "Автосборщик", type: "tool", cost: 500, color: '#ffaa00', paperColor: '#a65300', desc: "Добывает слизь автономно" },
    quest_boltcutter: { name: "Ржавый болторез", type: "quest", color: '#ffaa00', paperColor: '#a65300' },
    quest_battery: { name: "Топливный элемент", type: "quest", color: '#ffaa00', paperColor: '#a65300' },
    quest_red_card: { name: "Красная ключ-карта", type: "quest", color: '#ffaa00', paperColor: '#a65300' },
    quest_fuse: { name: "Предохранитель", type: "quest", color: '#ffaa00', paperColor: '#a65300' },
    quest_lift_repair: { name: "Ремкомплект лифта", type: "quest", color: '#ffaa00', paperColor: '#a65300' },
    quest_lift_buttons: { name: "Блок кнопок", type: "quest", color: '#ffaa00', paperColor: '#a65300' },
    quest_lift_wire: { name: "Провод генератора", type: "quest", color: '#ffaa00', paperColor: '#a65300' },

    // Сюжетные предметы Этажи 1-4 (Катакомбы ЖКХ)
    quest_wrench_heavy: { name: "Тяжелый разводной ключ", type: "quest", color: '#ffd27d', paperColor: '#a65300' },
    quest_pressure_valve: { name: "Клапан сброса давления", type: "quest", color: '#ffb03a', paperColor: '#a65300' },
    quest_coagulant: { name: "Канистра коагулянта", type: "quest", color: '#39ff14', paperColor: '#006600' },
    quest_pipe_patch: { name: "Свинцовая заплата", type: "quest", color: '#a8b5c2', paperColor: '#555' },
    quest_manometer: { name: "Манометр высокого давления", type: "quest", color: '#ffd84d', paperColor: '#a65300' },
    quest_boiler_crank: { name: "Вентильная рукоять", type: "quest", color: '#ff7733', paperColor: '#882200' },
    quest_slime_sample: { name: "Проба едкой слизи", type: "quest", color: '#c724e0', paperColor: '#660066' },
    quest_elevator_gear_1: { name: "Зубчатая шестерня лебедки", type: "quest", color: '#ffcc00', paperColor: '#a65300' },

    // Сюжетные предметы Этажи 5-9 (Спецархив и Бюрократия)
    quest_punchcard_secret: { name: "Секретная перфокарта", type: "quest", color: '#5ce1e6', paperColor: '#005577' },
    quest_cipher_disc: { name: "Диск шифратора «Энигма-Х»", type: "quest", color: '#ffc83b', paperColor: '#a65300' },
    quest_commissar_stamp: { name: "Печать комиссара", type: "quest", color: '#ff3333', paperColor: '#880000' },
    quest_magnetic_tape: { name: "Бобина спецвещания", type: "quest", color: '#40c4ff', paperColor: '#004488' },
    quest_archive_keycard: { name: "Ключ-карта Архивариуса", type: "quest", color: '#ff5252', paperColor: '#880000' },
    quest_elevator_cable_2: { name: "Бронированный трос", type: "quest", color: '#d0d8e0', paperColor: '#555' },

    // Сюжетные предметы Этажи 10-14 (Энергоблок и Реактор)
    quest_coolant_rod: { name: "Стержень охладителя", type: "quest", color: '#00e5ff', paperColor: '#006688' },
    quest_highvolt_relay: { name: "Высоковольтное реле", type: "quest", color: '#ffea00', paperColor: '#887700' },
    quest_copper_inductor: { name: "Медная катушка индуктивности", type: "quest", color: '#ff8533', paperColor: '#883300' },
    quest_dielectric_gloves: { name: "Диэлектрический изолятор", type: "quest", color: '#ff9100', paperColor: '#884400' },
    quest_lead_baffle: { name: "Свинцовая заслонка", type: "quest", color: '#ffd600', paperColor: '#666600' },
    quest_elevator_motor_3: { name: "Электропривод лифта", type: "quest", color: '#00e676', paperColor: '#006622' },

    // Сюжетные предметы Этажи 15-19 (Цитадель ВОХР)
    quest_vokhr_token: { name: "Жетон старшины ВОХР", type: "quest", color: '#ff3d00', paperColor: '#881100' },
    quest_officer_cipher: { name: "Блокнот с шифрами взвода", type: "quest", color: '#ff1744', paperColor: '#880011' },
    quest_decon_filter: { name: "Дегазационный фильтр", type: "quest", color: '#76ff03', paperColor: '#336600' },
    quest_brass_keys: { name: "Связка латунных ключей", type: "quest", color: '#ffc107', paperColor: '#775500' },
    quest_commandant_seal: { name: "Магнитная пломба коменданта", type: "quest", color: '#d50000', paperColor: '#660000' },
    quest_elevator_hydraulic_4: { name: "Гидроцилиндр клети", type: "quest", color: '#00b0ff', paperColor: '#004477' },

    // Сюжетные предметы Этажи 20-24 (Мясные Катакомбы и Культ)
    quest_meat_relic: { name: "Окаменевший мясной нарост", type: "quest", color: '#ff1744', paperColor: '#880011' },
    quest_bone_chisel: { name: "Костяное зубило сектантов", type: "quest", color: '#eceff1', paperColor: '#555' },
    quest_ritual_chalice: { name: "Чаша крови тумана", type: "quest", color: '#d500f9', paperColor: '#660077' },
    quest_cult_psalter: { name: "Псалтырь Неизбежного Тумана", type: "quest", color: '#aa00ff', paperColor: '#550077' },
    quest_flesh_key: { name: "Живой ключ-симбиот", type: "quest", color: '#ff4081', paperColor: '#770033' },
    quest_elevator_seal_5: { name: "Очистительный знак лифта", type: "quest", color: '#ff007f', paperColor: '#770033' },

    // Сюжетные предметы Этажи 25-29 (Чрево Чернобога)
    quest_singularity_core: { name: "Сгусток времени", type: "quest", color: '#7c4dff', paperColor: '#330088' },
    quest_black_prism: { name: "Призма черного стекла", type: "quest", color: '#b388ff', paperColor: '#441188' },
    quest_master_blueprint: { name: "Истинный чертеж Гигахрущевки", type: "quest", color: '#00e5ff', paperColor: '#005577' },
    quest_reality_anchor: { name: "Якорь реальности", type: "quest", color: '#ffab00', paperColor: '#885500' },
    quest_chernobog_key: { name: "Ключ разрыва цикла", type: "quest", color: '#ff1744', paperColor: '#880000' },
    quest_elevator_final_key: { name: "Ключ Бездны", type: "quest", color: '#ffffff', paperColor: '#222' }
};

for (let key in BASE_EQUIP) {
    RARITIES.forEach(r => {
        ELEMENTS.forEach(el => {
            if (BASE_EQUIP[key].type !== 'weapon' && el.id !== '') return;
            let rKey = r.id === 'common' ? key : `${key}_${r.id}`;
            let fullKey = rKey + el.id;
            GAME_ITEMS[fullKey] = {
                name: r.name + BASE_EQUIP[key].name + el.suffix,
                type: BASE_EQUIP[key].type,
                reqLevel: BASE_EQUIP[key].reqLevel + r.lvlBonus,
                cost: Math.floor(BASE_EQUIP[key].cost * r.mult * r.mult * (el.id ? 1.5 : 1)),
                dmg: Math.floor((BASE_EQUIP[key].dmg || 0) * r.mult * el.dmgMult),
                def: Math.floor((BASE_EQUIP[key].def || 0) * r.mult),
                color: r.color, paperColor: r.paperColor, iconId: key,
                bonusCap: BASE_EQUIP[key].bonusCap,
                isFire: el.isFire, isElectro: el.isElectro, isBleed: el.isBleed
            };
        });
    });
}

function rollItemWithRarity(baseId) {
    if (!BASE_EQUIP[baseId]) return baseId;
    let roll = Math.random();
    if (roll < 0.02) return baseId + '_legendary';
    if (roll < 0.08) return baseId + '_epic';
    if (roll < 0.20) return baseId + '_rare';
    if (roll < 0.45) return baseId + '_uncommon';
    return baseId;
}

function getMaxInv(player) {
    let cap = 12;
    if (player.equipment && player.equipment.backpack && GAME_ITEMS[player.equipment.backpack]) {
        cap += GAME_ITEMS[player.equipment.backpack].bonusCap || 0;
    }
    return cap;
}

const MUTATIONS = [
    { id: 'mut_thick_skin', name: 'Толстая кожа', desc: 'Урон от врагов снижен на 20%, но Фильтр тратится в 2 раза быстрее.' },
    { id: 'mut_adrenaline', name: 'Адреналиновая железа', desc: 'Ваш урон увеличен на 30%, но Голод растет быстрее.' },
    { id: 'mut_toxic_blood', name: 'Токсичная кровь', desc: 'Заражение больше не растет, но вы не можете лечиться Аптечками.' }
];

const GAME_PERKS = [
    { id: 'perk_health', name: 'Бычий Свинец', desc: '+25 к Максимальному HP.' },
    { id: 'perk_lungs', name: 'Луженые Легкие', desc: 'Расход фильтра в Тумне снижен до 7%.' },
    { id: 'perk_butcher', name: 'Мясник', desc: 'Урон от Прицельной атаки (Крита) увеличен на 30%.' },
    { id: 'perk_hoarder', name: 'Барахольщик', desc: 'Шанс выпадения лута с врагов увеличен.' },
    { id: 'perk_vampire', name: 'Вампиризм', desc: 'Восстанавливает 5 HP при убийстве врага.' }
];

// --- СИСТЕМА ДОСТИЖЕНИЙ (АЧИВКИ САМОСБОРА) ---
const ACHIEVEMENTS_LIST = [
    // 1. УБИЙСТВО МОНСТРОВ
    { id: 'ach_kill_1', category: 'combat', icon: '🩸', name: 'Первая кровь', name_en: 'First Blood', desc: 'Уничтожить первого монстра Самосбора в катакомбах.', desc_en: 'Slay your first Samosbor creature in the catacombs.', target: 1, stat: 'monstersKilled', rewardTalons: 50, rewardXp: 25 },
    { id: 'ach_kill_25', category: 'combat', icon: '⚔️', name: 'Ликвидатор слизи', name_en: 'Slime Liquidator', desc: 'Истребить 25 порождений Тумана.', desc_en: 'Exterminate 25 spawns of the Fog.', target: 25, stat: 'monstersKilled', rewardTalons: 200, rewardXp: 100 },
    { id: 'ach_kill_100', category: 'combat', icon: '💀', name: 'Чистильщик блоков', name_en: 'Sector Purifier', desc: 'Уничтожить 100 мутантов и тварей.', desc_en: 'Destroy 100 mutants and horrors.', target: 100, stat: 'monstersKilled', rewardTalons: 500, rewardXp: 300 },
    { id: 'ach_kill_500', category: 'combat', icon: '☠️', name: 'Бич Самосбора', name_en: 'Scourge of Samosbor', desc: 'Истребить 500 порождений Гигахрущевки.', desc_en: 'Wipe out 500 abominations of the Megastructure.', target: 500, stat: 'monstersKilled', rewardTalons: 1500, rewardXp: 1000 },

    // 2. УБИЙСТВО БОССОВ
    { id: 'ach_boss_1', category: 'boss', icon: '👹', name: 'Смерть титану', name_en: 'Titan Falls', desc: 'Сразить первого босса шахтного лифта.', desc_en: 'Defeat your first Elevator Guardian boss.', target: 1, stat: 'bossesKilled', rewardTalons: 300, rewardXp: 200 },
    { id: 'ach_boss_5', category: 'boss', icon: '🛡️', name: 'Усмиритель гигантов', name_en: 'Giant Subduer', desc: 'Победить 5 боссов в глубинах Хруща.', desc_en: 'Overcome 5 bosses in the depths of the complex.', target: 5, stat: 'bossesKilled', rewardTalons: 800, rewardXp: 600 },
    { id: 'ach_boss_10', category: 'boss', icon: '👑', name: 'Владыка глубин', name_en: 'Lord of the Deeps', desc: 'Одержать победу над 10 уникальными боссами этажей.', desc_en: 'Defeat 10 unique floor bosses.', target: 10, stat: 'bossesKilled', rewardTalons: 2000, rewardXp: 1500 },

    // 3. ПРОХОДКА ЭТАЖЕЙ
    { id: 'ach_floor_5', category: 'floor', icon: '🛗', name: 'Спуск в Спецархив', name_en: 'Descent to Archive', desc: 'Спуститься на 5-й этаж Гигахрущевки.', desc_en: 'Descend to Floor 5 of the Megastructure.', target: 5, stat: 'maxFloor', rewardTalons: 250, rewardXp: 150 },
    { id: 'ach_floor_10', category: 'floor', icon: '☢️', name: 'Зона Реактора', name_en: 'Reactor Core Zone', desc: 'Достичь 10-го этажа сквозь радиацию и распад.', desc_en: 'Reach Floor 10 through radiation and decay.', target: 10, stat: 'maxFloor', rewardTalons: 600, rewardXp: 400 },
    { id: 'ach_floor_20', category: 'floor', icon: '🌌', name: 'Врата Чернобога', name_en: 'Gates of Chernobog', desc: 'Пробиться сквозь плоть на 20-й горизонт.', desc_en: 'Break through flesh to Floor 20.', target: 20, stat: 'maxFloor', rewardTalons: 1200, rewardXp: 800 },
    { id: 'ach_floor_all', category: 'floor', icon: '🏆', name: 'Покоритель Хруща', name_en: 'Master of the Megastructure', desc: 'Достичь финального 30-го этажа Бездны.', desc_en: 'Reach the final 30th floor of the Abyss.', target: 30, stat: 'maxFloor', rewardTalons: 3000, rewardXp: 2500 },

    // 4. ОТКРЫТИЕ ДВЕРЕЙ И СЕКТОРОВ
    { id: 'ach_doors_10', category: 'explore', icon: '🚪', name: 'Взломщик', name_en: 'Breaker', desc: 'Взломать и открыть 10 заблокированных гермодверей.', desc_en: 'Breach and open 10 locked blast doors.', target: 10, stat: 'roomsCleared', rewardTalons: 150, rewardXp: 80 },
    { id: 'ach_doors_50', category: 'explore', icon: '🗝️', name: 'Ключник Самосбора', name_en: 'Master Locksmith', desc: 'Открыть 50 секторов и гермозатворов.', desc_en: 'Open 50 sectors and airlocks.', target: 50, stat: 'roomsCleared', rewardTalons: 500, rewardXp: 350 },
    { id: 'ach_doors_100', category: 'explore', icon: '🔓', name: 'Мастер деблокировки', name_en: 'Unstoppable Breacher', desc: 'Открыть 100 герметичных створок в Жилом Блоке.', desc_en: 'Open 100 sealed doors across the Complex.', target: 100, stat: 'roomsCleared', rewardTalons: 1200, rewardXp: 800 },
    { id: 'ach_floor_full', category: 'explore', icon: '🗺️', name: 'Полная зачистка', name_en: 'Total Cleansing', desc: 'Разблокировать все 25 секторов (A0–E4) на одном этаже.', desc_en: 'Unlock all 25 sectors (A0 through E4) on a single floor.', target: 1, stat: 'fullFloorsCleared', rewardTalons: 400, rewardXp: 300 },

    // 5. ОТКРЫТИЕ ЗАГАДОК И МИНИ-ИГР
    { id: 'ach_puzzle_1', category: 'puzzles', icon: '💡', name: 'Первая искра', name_en: 'First Spark', desc: 'Решить первую загадку, шифр или мини-игру коммутации.', desc_en: 'Solve your first riddle, cipher, or circuit minigame.', target: 1, stat: 'puzzlesSolved', rewardTalons: 100, rewardXp: 50 },
    { id: 'ach_puzzle_10', category: 'puzzles', icon: '🧩', name: 'Инженер-дешифровщик', name_en: 'Codebreaker Engineer', desc: 'Решить 10 головоломок с замками, проводами и цепями.', desc_en: 'Solve 10 puzzle challenges across the sectors.', target: 10, stat: 'puzzlesSolved', rewardTalons: 400, rewardXp: 250 },
    { id: 'ach_puzzle_30', category: 'puzzles', icon: '⚡', name: 'Тесла Самосбора', name_en: 'Tesla of the Complex', desc: 'Преодолеть 30 головоломок коммутации, шифров и замков.', desc_en: 'Master 30 circuit, cipher, and lock-cutting challenges.', target: 30, stat: 'puzzlesSolved', rewardTalons: 1000, rewardXp: 700 },

    // 6. ПОЛУЧЕНИЕ РЕДКИХ ПРЕДМЕТОВ
    { id: 'ach_rare_item', category: 'items', icon: '💎', name: 'Ценная находка', name_en: 'Valuable Find', desc: 'Получить предмет редкого (синего) качества.', desc_en: 'Acquire an item of Rare (Blue) quality.', target: 1, stat: 'hasRare', rewardTalons: 150, rewardXp: 100 },
    { id: 'ach_epic_item', category: 'items', icon: '🔮', name: 'Реликт Партии', name_en: 'Party Relic', desc: 'Найти эпический (фиолетовый) предмет экипировки.', desc_en: 'Obtain an Epic (Purple) quality gear piece.', target: 1, stat: 'hasEpic', rewardTalons: 400, rewardXp: 300 },
    { id: 'ach_legendary_item', category: 'items', icon: '⭐', name: 'Легенда Бетона', name_en: 'Concrete Legend', desc: 'Завладеть легендарным (золотым) снаряжением.', desc_en: 'Possess a Legendary (Gold) tier artifact.', target: 1, stat: 'hasLegendary', rewardTalons: 1000, rewardXp: 700 },
    { id: 'ach_full_gear', category: 'items', icon: '🪖', name: 'В полном снаряжении', name_en: 'Fully Equipped', desc: 'Экипировать сразу все 4 слота (Оружие, Респиратор, Костюм, Вещмешок).', desc_en: 'Equip all 4 equipment slots simultaneously.', target: 1, stat: 'isFullyEquipped', rewardTalons: 200, rewardXp: 150 }
];

function checkPlayerAchievements(p, socket) {
    if (!p) return [];
    if (!p.achievements || typeof p.achievements !== 'object' || Array.isArray(p.achievements)) {
        p.achievements = {};
    }

    let allItemIds = [...(p.inventory || []), ...(p.storage || [])];
    if (p.equipment) {
        if (p.equipment.weapon) allItemIds.push(p.equipment.weapon);
        if (p.equipment.mask) allItemIds.push(p.equipment.mask);
        if (p.equipment.suit) allItemIds.push(p.equipment.suit);
        if (p.equipment.backpack) allItemIds.push(p.equipment.backpack);
    }
    let hasRare = allItemIds.some(id => String(id).includes('_rare') || String(id).includes('_epic') || String(id).includes('_legendary')) ? 1 : 0;
    let hasEpic = allItemIds.some(id => String(id).includes('_epic') || String(id).includes('_legendary')) ? 1 : 0;
    let hasLegendary = allItemIds.some(id => String(id).includes('_legendary')) ? 1 : 0;
    let isFullyEquipped = (p.equipment && p.equipment.weapon && p.equipment.mask && p.equipment.suit && p.equipment.backpack) ? 1 : 0;

    let fullFloorsCleared = 0;
    if (p.unlockedSectors && typeof p.unlockedSectors === 'object') {
        for (let fl in p.unlockedSectors) {
            if (Array.isArray(p.unlockedSectors[fl]) && p.unlockedSectors[fl].length >= 25) {
                fullFloorsCleared = 1;
                break;
            }
        }
    }

    let bossesCount = Math.max(p.bossesKilled || 0, Object.keys(p.bossDefeated || {}).length);
    let puzzlesCount = Math.max(p.puzzlesSolved || 0, (p.solvedGames ? p.solvedGames.length : 0));

    const metrics = {
        monstersKilled: p.monstersKilled || 0,
        bossesKilled: bossesCount,
        maxFloor: Math.max(p.maxFloor || 0, p.floor || 0),
        roomsCleared: p.roomsCleared || 0,
        puzzlesSolved: puzzlesCount,
        fullFloorsCleared: fullFloorsCleared,
        hasRare: hasRare,
        hasEpic: hasEpic,
        hasLegendary: hasLegendary,
        isFullyEquipped: isFullyEquipped
    };

    let newlyUnlocked = [];
    ACHIEVEMENTS_LIST.forEach(ach => {
        if (!p.achievements[ach.id]) {
            let currentVal = metrics[ach.stat] || 0;
            if (currentVal >= ach.target) {
                p.achievements[ach.id] = { unlockedAt: Date.now() };
                p.talons = (p.talons || 0) + (ach.rewardTalons || 0);
                p.xp = (p.xp || 0) + (ach.rewardXp || 0);
                if (p.notebook) {
                    p.notebook.push(`[🏆 ДОСТИЖЕНИЕ]: Получено «${ach.name}»! (+${ach.rewardTalons} талонов, +${ach.rewardXp} XP)`);
                }
                newlyUnlocked.push(ach);
                if (socket) {
                    socket.emit('achievementUnlocked', ach);
                    socket.emit('playSound', 'victory');
                }
            }
        }
    });

    return newlyUnlocked;
}


// Реестр 150 загадок Самосбора для взлома терминалов, гермошлюзов и кодовых замков
const RIDDLES_150 = [
    // I. Порядок действий (1-15)
    {
        id: 'riddle_1', type: 'choice', title: 'ЗАГАДКА 1: ЩИТОК ГЕРМОЗОНЫ',
        text: 'Четыре рубильника: красный, синий, зелёный, жёлтый. Надпись мелом: «Небо раньше крови. Трава позже крови, но раньше золота».',
        options: [
            { text: 'Синий, красный, зелёный, жёлтый', correct: true },
            { text: 'Красный, синий, жёлтый, зелёный', correct: false },
            { text: 'Зелёный, красный, синий, жёлтый', correct: false }
        ]
    },
    {
        id: 'riddle_2', type: 'choice', title: 'ЗАГАДКА 2: ВЕНТИЛЯЦИОННАЯ ШАХТА',
        text: 'В журнале дегазации: «Сначала открыл тот затвор, что не левый и не правый, потом левый, последним правый».',
        options: [
            { text: 'Центральный, левый, правый', correct: true },
            { text: 'Левый, центральный, правый', correct: false },
            { text: 'Правый, центральный, левый', correct: false }
        ]
    },
    {
        id: 'riddle_3', type: 'choice', title: 'ЗАГАДКА 3: ОБХОД КЛЕТИ ЛИФТА',
        text: 'Панель этажей (Подвал, 1, 2, 3, 4). Памятка ликвидатора: «Обход снизу вверх, на 3-й этаж не заходить».',
        options: [
            { text: 'Подвал, 1, 2, 4', correct: true },
            { text: '1, 2, 4, Подвал', correct: false },
            { text: 'Подвал, 1, 2, 3, 4', correct: false }
        ]
    },
    {
        id: 'riddle_4', type: 'choice', title: 'ЗАГАДКА 4: БЛЭКАУТ В КОРИДОРЕ',
        text: 'Свечные огарки: красный 10 см, синий 25 см, белый 15 см, чёрный 5 см. Табличка: «Зажигай от высокого к низкому».',
        options: [
            { text: 'Синий, белый, красный, чёрный', correct: true },
            { text: 'Чёрный, красный, белый, синий', correct: false },
            { text: 'Синий, красный, белый, чёрный', correct: false }
        ]
    },
    {
        id: 'riddle_5', type: 'choice', title: 'ЗАГАДКА 5: СИЛОВАЯ ПОДСТАНЦИЯ',
        text: 'Рубильники A-E. Записки: «B раньше D», «A последний», «C сразу после B», «E первый».',
        options: [
            { text: 'E, B, C, D, A', correct: true },
            { text: 'E, C, B, D, A', correct: false },
            { text: 'B, C, D, E, A', correct: false }
        ]
    },
    {
        id: 'riddle_6', type: 'choice', title: 'ЗАГАДКА 6: ТРИ МЕТАЛЛИЧЕСКИХ КЛЮЧА',
        text: 'Три ключа (свинцовый, стальной, алюминиевый). Надпись на замочной скважине: «От тяжёлого к лёгкому».',
        options: [
            { text: 'Свинцовый, стальной, алюминиевый', correct: true },
            { text: 'Стальной, свинцовый, алюминиевый', correct: false },
            { text: 'Алюминиевый, стальной, свинцовый', correct: false }
        ]
    },
    {
        id: 'riddle_7', type: 'choice', title: 'ЗАГАДКА 7: ДАВЛЕНИЕ В КОТЕЛЬНОЙ',
        text: 'Котельная. Манометры показывают 40, 15 и 70 бар. Инструкция: «Давление растёт постепенно (от меньшего к большему)».',
        options: [
            { text: '15, 40, 70', correct: true },
            { text: '70, 40, 15', correct: false },
            { text: '40, 15, 70', correct: false }
        ]
    },
    {
        id: 'riddle_8', type: 'choice', title: 'ЗАГАДКА 8: СТОЛОВАЯ БЛОКА',
        text: 'Столовая блока. Три кружки: вода, сладкий чай, отвар со снотворным. На стене: «Жизнь, сладость, сон».',
        options: [
            { text: 'Вода, чай, отвар', correct: true },
            { text: 'Чай, вода, отвар', correct: false },
            { text: 'Отвар, чай, вода', correct: false }
        ]
    },
    {
        id: 'riddle_9', type: 'choice', title: 'ЗАГАДКА 9: НАСТЕННЫЕ ГРАФФИТИ',
        text: 'Панели с граффити (волк, орёл, змея, олень). Стишок: «Ступай там, где хищник без крыльев, затем где крылья, затем где ползёт. Оленя обходи».',
        options: [
            { text: 'Волк, орёл, змея', correct: true },
            { text: 'Орёл, волк, змея', correct: false },
            { text: 'Волк, змея, олень', correct: false }
        ]
    },
    {
        id: 'riddle_10', type: 'choice', title: 'ЗАГАДКА 10: РЕПРОДУКТОРЫ СИРЕНЫ',
        text: 'Три репродуктора на лестничной клетке (большой, средний, малый). Табличка: «Отец, мать, дитя».',
        options: [
            { text: 'Большой, средний, малый', correct: true },
            { text: 'Малый, средний, большой', correct: false },
            { text: 'Средний, большой, малый', correct: false }
        ]
    },
    {
        id: 'riddle_11', type: 'choice', title: 'ЗАГАДКА 11: АСТРОНОМИЧЕСКИЙ ДИСК',
        text: 'Диск с фазами луны на старом плакате. Подпись: «От тьмы к свету и обратно».',
        options: [
            { text: 'Новолуние, растущая, полнолуние, убывающая', correct: true },
            { text: 'Полнолуние, убывающая, новолуние, растущая', correct: false },
            { text: 'Растущая, полнолуние, новолуние, убывающая', correct: false }
        ]
    },
    {
        id: 'riddle_12', type: 'choice', title: 'ЗАГАДКА 12: ЦЕПОЧКА ГЕРМОДВЕРЕЙ',
        text: 'Четыре гермодвери. На двери 3: «Ключ от 1». На двери 1: «Ключ от 4». На двери 4: «Ключ от 2». На двери 2: «Выход».',
        options: [
            { text: '3, 1, 4, 2', correct: true },
            { text: '1, 2, 3, 4', correct: false },
            { text: '4, 3, 2, 1', correct: false }
        ]
    },
    {
        id: 'riddle_13', type: 'choice', title: 'ЗАГАДКА 13: СИМВОЛЫ СТИХИЙ',
        text: 'Знаки на гермодвери (огонь, вода, земля, воздух). «Огонь гасит вода, воду впитывает земля, землю сдувает воздух, воздух раздувает огонь».',
        options: [
            { text: 'Огонь, вода, земля, воздух', correct: true },
            { text: 'Вода, огонь, воздух, земля', correct: false },
            { text: 'Воздух, земля, вода, огонь', correct: false }
        ]
    },
    {
        id: 'riddle_14', type: 'choice', title: 'ЗАГАДКА 14: МОРГ САНИТАРНОЙ ЧАСТИ',
        text: 'Морг медпункта. Ящики: Утопленник, Ожог, Падение, Укус. Сводка: падение в понедельник, утопление в среду, укус на следующий день после утопления, ожог в воскресенье.',
        options: [
            { text: 'Падение, утопление, укус, ожог', correct: true },
            { text: 'Утопление, падение, укус, ожог', correct: false },
            { text: 'Ожог, укус, падение, утопление', correct: false }
        ]
    },
    {
        id: 'riddle_15', type: 'choice', title: 'ЗАГАДКА 15: КУПОЛЬНОЕ СОЛНЦЕ',
        text: 'Механизм «Искусственное солнце» в атриуме. Подпись: «Оно встаёт, поднимается и садится».',
        options: [
            { text: 'Восток, юг, запад', correct: true },
            { text: 'Запад, юг, восток', correct: false },
            { text: 'Север, юг, восток', correct: false }
        ]
    },

    // II. Расстановка предметов (16-30)
    {
        id: 'riddle_16', type: 'choice', title: 'ЗАГАДКА 16: БЮСТЫ В ВЕСТИБЮЛЕ',
        text: 'Четыре бюста: Комендант, Дворник, Ликвидатор, Инспектор. Дворник стоит между Комендантом и Инспектором, Ликвидатор крайний справа, Инспектор левее Коменданта. Слева направо:',
        options: [
            { text: 'Инспектор, Дворник, Комендант, Ликвидатор', correct: true },
            { text: 'Комендант, Дворник, Инспектор, Ликвидатор', correct: false },
            { text: 'Инспектор, Комендант, Дворник, Ликвидатор', correct: false }
        ]
    },
    {
        id: 'riddle_17', type: 'choice', title: 'ЗАГАДКА 17: ВОИНСКИЕ НАШИВКИ ВОХР',
        text: 'Нашивки: майор, рядовой, капитан, сержант, лейтенант. Порядок по возрастанию звания:',
        options: [
            { text: 'Рядовой, сержант, лейтенант, капитан, майор', correct: true },
            { text: 'Рядовой, лейтенант, сержант, капитан, майор', correct: false },
            { text: 'Сержант, рядовой, лейтенант, капитан, майор', correct: false }
        ]
    },
    {
        id: 'riddle_18', type: 'choice', title: 'ЗАГАДКА 18: ШКАЛА ТВЕРДОСТИ',
        text: 'Образцы в геологической лаборатории (кварц, алмаз, тальк, топаз, гипс). Порядок по возрастанию шкалы твёрдости:',
        options: [
            { text: 'Тальк, гипс, кварц, топаз, алмаз', correct: true },
            { text: 'Гипс, тальк, кварц, топаз, алмаз', correct: false },
            { text: 'Тальк, кварц, гипс, топаз, алмаз', correct: false }
        ]
    },
    {
        id: 'riddle_19', type: 'password', title: 'ЗАГАДКА 19: КНИЖНАЯ ПОЛКА',
        text: 'Книги в красном уголке («Лес», «Икона», «Фонарь», «Тень»). Подсказка: «Первые буквы названий откроют подъёмник».',
        answer: 'ЛИФТ'
    },
    {
        id: 'riddle_20', type: 'choice', title: 'ЗАГАДКА 20: АПТЕЧКА ФЕЛЬДШЕРА',
        text: 'Ампулы в аптечке (5 мг, 50 мкг, 0,5 г). Записка: «Дозы только по возрастанию массы вещества».',
        options: [
            { text: '50 мкг, 5 мг, 0,5 г', correct: true },
            { text: '5 мг, 50 мкг, 0,5 г', correct: false },
            { text: '0,5 г, 5 мг, 50 мкг', correct: false }
        ]
    },
    {
        id: 'riddle_21', type: 'choice', title: 'ЗАГАДКА 21: ИЕРАРХИЯ ДОЛЖНОСТЕЙ',
        text: 'Должностные таблички: начальник блока, староста этажа, комендант секции, куратор Партии. Порядок от низшей к высшей:',
        options: [
            { text: 'Староста этажа, комендант секции, начальник блока, куратор Партии', correct: true },
            { text: 'Комендант секции, староста этажа, начальник блока, куратор Партии', correct: false },
            { text: 'Начальник блока, староста этажа, комендант секции, куратор Партии', correct: false }
        ]
    },
    {
        id: 'riddle_22', type: 'choice', title: 'ЗАГАДКА 22: РЕДУКТОР ВЕНТИЛЯТОРА',
        text: 'Шестерни с 8, 12, 16 и 24 зубьями. Привод идёт от самой большой к самой малой:',
        options: [
            { text: '24, 16, 12, 8', correct: true },
            { text: '8, 12, 16, 24', correct: false },
            { text: '24, 12, 16, 8', correct: false }
        ]
    },
    {
        id: 'riddle_23', type: 'choice', title: 'ЗАГАДКА 23: АРХИВ БОТАНИКА',
        text: 'Последние фото дерева (пень, саженец, взрослое, молодое). Естественный порядок жизни дерева:',
        options: [
            { text: 'Саженец, молодое, взрослое, пень', correct: true },
            { text: 'Молодое, саженец, взрослое, пень', correct: false },
            { text: 'Саженец, взрослое, молодое, пень', correct: false }
        ]
    },
    {
        id: 'riddle_24', type: 'choice', title: 'ЗАГАДКА 24: НОМЕРА ЖИЛЯЧЕЕК',
        text: 'Римские цифры на табличках жилячеек: XL, IV, XIV, IX. Порядок по возрастанию:',
        options: [
            { text: 'IV, IX, XIV, XL', correct: true },
            { text: 'IV, XIV, IX, XL', correct: false },
            { text: 'IX, IV, XIV, XL', correct: false }
        ]
    },
    {
        id: 'riddle_25', type: 'choice', title: 'ЗАГАДКА 25: МАСКИ ТЕАТРА БЛОКА',
        text: 'Противогазы с нарисованными эмоциями (радость, гнев, страх, печаль). Афиша: «Пир, явление призрака, расправа, похороны».',
        options: [
            { text: 'Радость, страх, гнев, печаль', correct: true },
            { text: 'Радость, гнев, страх, печаль', correct: false },
            { text: 'Страх, радость, гнев, печаль', correct: false }
        ]
    },
    {
        id: 'riddle_26', type: 'choice', title: 'ЗАГАДКА 26: ТРИ СИЛУЭТА',
        text: 'Силуэты на постаменте (слева направо: ключ, свеча, нож). В каком порядке положить предметы по силуэтам?',
        options: [
            { text: 'Ключ, свеча, нож', correct: true },
            { text: 'Нож, свеча, ключ', correct: false },
            { text: 'Свеча, ключ, нож', correct: false }
        ]
    },
    {
        id: 'riddle_27', type: 'choice', title: 'ЗАГАДКА 27: ВОСТОЧНЫЙ ЦИКЛ',
        text: 'Китайский календарь на стене: тигр, крыса, кролик, бык. Восстановите порядок цикла:',
        options: [
            { text: 'Крыса, бык, тигр, кролик', correct: true },
            { text: 'Бык, крыса, тигр, кролик', correct: false },
            { text: 'Тигр, кролик, бык, крыса', correct: false }
        ]
    },
    {
        id: 'riddle_28', type: 'choice', title: 'ЗАГАДКА 28: ПЛАКАТ «КОСМОС»',
        text: 'Агитплакат «Космос» с планетами: Земля, Марс, Юпитер, Сатурн, Венера. Порядок от Солнца:',
        options: [
            { text: 'Венера, Земля, Марс, Юпитер, Сатурн', correct: true },
            { text: 'Земля, Венера, Марс, Юпитер, Сатурн', correct: false },
            { text: 'Венера, Марс, Земля, Юпитер, Сатурн', correct: false }
        ]
    },
    {
        id: 'riddle_29', type: 'choice', title: 'ЗАГАДКА 29: ИНСТРУМЕНТЫ СЛЕСАРЯ',
        text: 'Инструменты ремонтника (пила, линейка, отвёртка, карандаш). Подсказка: «Измерь, отметь, отпили, закрепи».',
        options: [
            { text: 'Линейка, карандаш, пила, отвёртка', correct: true },
            { text: 'Карандаш, линейка, пила, отвёртка', correct: false },
            { text: 'Линейка, пила, карандаш, отвёртка', correct: false }
        ]
    },
    {
        id: 'riddle_30', type: 'choice', title: 'ЗАГАДКА 30: ГРАДИЕНТ ПЛОТНОСТИ',
        text: 'Колбы в штативе: ртуть, спирт, вода, масло, эфир. Надпись: «Самое лёгкое сверху» (по плотности):',
        options: [
            { text: 'Эфир, спирт, масло, вода, ртуть', correct: true },
            { text: 'Спирт, эфир, масло, вода, ртуть', correct: false },
            { text: 'Ртуть, вода, масло, спирт, эфир', correct: false }
        ]
    },

    // III. Пароли и шифры (31-45)
    {
        id: 'riddle_31', type: 'password', title: 'ЗАГАДКА 31: ШИФР АРХИВА',
        text: 'Шифр на двери архива: «МЙХУ». Подсказка: «Каждая буква исходного слова смещена на шаг вперёд».',
        answer: 'ЛИФТ'
    },
    {
        id: 'riddle_32', type: 'password', title: 'ЗАГАДКА 32: АНАГРАММА СКЛАДА',
        text: 'Анаграмма букв К, О, М, А, З на двери кладовой. Подсказка: «То, что висит на каждой двери».',
        answer: 'ЗАМОК'
    },
    {
        id: 'riddle_33', type: 'password', title: 'ЗАГАДКА 33: СЕЙФ В ШТАБЕ',
        text: 'Сейф коменданта. Записка: «Самосбор был 14 июля. Код — дата спустя неделю (ДДММ)».',
        answer: '2107'
    },
    {
        id: 'riddle_34', type: 'password', title: 'ЗАГАДКА 34: СТЕРТЫЕ КЛАВИШИ',
        text: 'Стёртая клавиатура (цифры 2, 5, 8, 9). Сумма первых двух равна 7, вторая больше первой, последняя наибольшая.',
        answer: '2589'
    },
    {
        id: 'riddle_35', type: 'password', title: 'ЗАГАДКА 35: РИМСКИЙ ГОД',
        text: 'Дата на табличке завода: MCMLXXXVII. Введите этот год арабскими цифрами.',
        answer: '1987'
    },
    {
        id: 'riddle_36', type: 'password', title: 'ЗАГАДКА 36: АКРОСТИХ НА БЕТОНЕ',
        text: 'Акростих на стене: «Дым над крышей. / Окна тёмны. / Месяц тонок». Первые буквы строк:',
        answer: 'ДОМ'
    },
    {
        id: 'riddle_37', type: 'password', title: 'ЗАГАДКА 37: СТУК ПО ТРУБАМ',
        text: 'Стук по трубе: три коротких, три длинных, три коротких. Введите международный сигнал латиницей.',
        answer: 'SOS'
    },
    {
        id: 'riddle_38', type: 'password', title: 'ЗАГАДКА 38: ТЕЛЕФОННЫЙ КОД',
        text: 'Кнопочный телефон. Наберите слово WOLF по цифрам на клавиатуре (W=9, O=6, L=5, F=3).',
        answer: '9653'
    },
    {
        id: 'riddle_39', type: 'password', title: 'ЗАГАДКА 39: ИНВЕНТАРЬ КОМНАТЫ',
        text: 'Подсчёт в комнате (3 лампы, 4 стула, 1 камин, 2 картины). Записка: «Огонь, искусство, свет, отдых». Код:',
        answer: '1234'
    },
    {
        id: 'riddle_40', type: 'password', title: 'ЗАГАДКА 40: ШИФР АТБАШ',
        text: 'Атбаш в латинском алфавите: SVOK (A↔Z, B↔Y). Какое слово зашифровано?',
        answer: 'HELP'
    },
    {
        id: 'riddle_41', type: 'password', title: 'ЗАГАДКА 41: ДВОИЧНЫЕ ИНДИКАТОРЫ',
        text: 'Двоичные лампы на щитке: 0101, 0011, 0111. Переведите в три десятичные цифры.',
        answer: '537'
    },
    {
        id: 'riddle_42', type: 'password', title: 'ЗАГАДКА 42: УРАВНЕНИЕ НА ДОСКЕ',
        text: 'Уравнение: «Число X умножили на 3 и прибавили 7, получилось 52». Каково число X?',
        answer: '15'
    },
    {
        id: 'riddle_43', type: 'password', title: 'ЗАГАДКА 43: ЧИСЛОВОЙ РЯД',
        text: 'Последовательность на двери: 2, 6, 12, 20, ? Введите следующее число ряда.',
        answer: '30'
    },
    {
        id: 'riddle_44', type: 'password', title: 'ЗАГАДКА 44: ЧИСЛА ФИБОНАЧЧИ',
        text: 'Ряд Фибоначчи: 1, 1, 2, 3, 5, 8, ... Введите код из двух следующих чисел ряда слитно.',
        answer: '1321'
    },
    {
        id: 'riddle_45', type: 'password', title: 'ЗАГАДКА 45: ЗАГАДКА ТИШИНЫ',
        text: 'Загадка-пароль: «Что можно разбить в полумраке, даже не прикасаясь к нему?»',
        answer: 'ТИШИНА'
    },

    // IV. Механизмы и электрика (46-60)
    {
        id: 'riddle_46', type: 'choice', title: 'ЗАГАДКА 46: РАСПРЕДЕЛИТЕЛЬНЫЙ ЩИТ',
        text: 'Провода на щитке: Красный источник, жёлтый реле, зелёный выход. Порядок соединения:',
        options: [
            { text: 'Красный, жёлтый, зелёный', correct: true },
            { text: 'Зелёный, жёлтый, красный', correct: false },
            { text: 'Жёлтый, красный, зелёный', correct: false }
        ]
    },
    {
        id: 'riddle_47', type: 'choice', title: 'ЗАГАДКА 47: АВАРИЯ НА ПАРОПРОВОДЕ',
        text: 'Паропровод с пятью параллельными ветками. Ветка 3 прорвана. Пар должен дойти до котла без потерь:',
        options: [
            { text: 'Открыть 1, 2, 4, 5, закрыть 3', correct: true },
            { text: 'Открыть 3, закрыть остальные', correct: false },
            { text: 'Закрыть все клапаны', correct: false }
        ]
    },
    {
        id: 'riddle_48', type: 'choice', title: 'ЗАГАДКА 48: ЗАПУСК ДИЗЕЛЬ-ГЕНЕРАТОРА',
        text: 'Аварийный генератор: стартер, топливо, нагрузка, зажигание. «Стартер крутят, когда есть топливо и зажигание. Нагрузку подключают последней».',
        options: [
            { text: 'Топливо, зажигание, стартер, нагрузка', correct: true },
            { text: 'Стартер, топливо, зажигание, нагрузка', correct: false },
            { text: 'Зажигание, нагрузка, топливо, стартер', correct: false }
        ]
    },
    {
        id: 'riddle_49', type: 'choice', title: 'ЗАГАДКА 49: СЕРВЕРНАЯ ПАРТИИ',
        text: 'Серверная блока: «Охлаждение раньше питания, питание раньше серверов, сеть в самом конце».',
        options: [
            { text: 'Охлаждение, питание, серверы, сеть', correct: true },
            { text: 'Питание, серверы, охлаждение, сеть', correct: false },
            { text: 'Сеть, серверы, питание, охлаждение', correct: false }
        ]
    },
    {
        id: 'riddle_50', type: 'choice', title: 'ЗАГАДКА 50: ВЕСОВАЯ ПЛИТА',
        text: 'Нажимная плита срабатывает ровно при 40 кг. Есть ящики 20, 15 и 5 кг. Какие поставить на плиту?',
        options: [
            { text: 'Поставить все три ящика (20 + 15 + 5 = 40 кг)', correct: true },
            { text: 'Поставить ящики 20 и 15 кг', correct: false },
            { text: 'Поставить только ящик 20 кг', correct: false }
        ]
    },
    {
        id: 'riddle_51', type: 'choice', title: 'ЗАГАДКА 51: ГИДРАВЛИЧЕСКИЙ ШЛЮЗ',
        text: 'Шлюз водосброса (подъём клети вверх, уже внутри нижней камеры):',
        options: [
            { text: 'Закрыть нижний затвор, открыть заливной клапан, открыть верхний затвор', correct: true },
            { text: 'Открыть верхний затвор, открыть заливной клапан', correct: false },
            { text: 'Открыть заливной клапан без закрытия нижнего', correct: false }
        ]
    },
    {
        id: 'riddle_52', type: 'choice', title: 'ЗАГАДКА 52: ПУЛЬТ АВАРИЙНЫХ ВОРОТ',
        text: 'Пульт гермоворот. Введите сервисную комбинацию коменданта из ретро-архива:',
        options: [
            { text: '↑ ↑ ↓ ↓ ← → ← →', correct: true },
            { text: '↓ ↓ ↑ ↑ → ← → ←', correct: false },
            { text: '← → ← → ↑ ↓ ↑ ↓', correct: false }
        ]
    },
    {
        id: 'riddle_53', type: 'choice', title: 'ЗАГАДКА 53: ПУСК ГАЗОВОЙ ГОРЕЛКИ',
        text: 'Газовая линия котельной. Безопасная последовательность розжига:',
        options: [
            { text: 'Проветрить топку, открыть подачу, поджечь', correct: true },
            { text: 'Открыть подачу, подождать, поджечь', correct: false },
            { text: 'Поджечь, затем проветрить', correct: false }
        ]
    },
    {
        id: 'riddle_54', type: 'choice', title: 'ЗАГАДКА 54: МАГНИТНЫЙ ЗАМОК',
        text: 'Три магнитных диска. Соседние должны притягиваться. Первый обращён полюсом N, третий обращён полюсом S. Как повернуть центральный диск?',
        options: [
            { text: 'Стороной S к первому, стороной N к третьему', correct: true },
            { text: 'Стороной N к первому, стороной S к третьему', correct: false },
            { text: 'Обоими полюсами N наружу', correct: false }
        ]
    },
    {
        id: 'riddle_55', type: 'choice', title: 'ЗАГАДКА 55: ДЕМИНЕР ГЕРМОВОРОТ',
        text: 'Заряд на гермоворотах (провода: красный, синий, зелёный, жёлтый). «Красный только после синего, зелёный сразу после синего, жёлтый последний».',
        options: [
            { text: 'Синий, зелёный, красный, жёлтый', correct: true },
            { text: 'Красный, синий, зелёный, жёлтый', correct: false },
            { text: 'Синий, красный, зелёный, жёлтый', correct: false }
        ]
    },
    {
        id: 'riddle_56', type: 'choice', title: 'ЗАГАДКА 56: КАЛИБРОВОЧНЫЙ ГРУЗ',
        text: 'Плита срабатывает ровно на 10 кг. Есть гири 2, 4 и 8 кг. Какие гири положить?',
        options: [
            { text: '2 и 8 кг', correct: true },
            { text: '4 и 8 кг', correct: false },
            { text: 'Все три (2, 4 и 8 кг)', correct: false }
        ]
    },
    {
        id: 'riddle_57', type: 'choice', title: 'ЗАГАДКА 57: ТРИ ВЫКЛЮЧАТЕЛЯ',
        text: 'Три выключателя в коридоре, одна лампа в закрытой комнате. В комнату можно зайти лишь один раз. Как безошибочно узнать выключатель?',
        options: [
            { text: 'Включить 1 на пару минут, выключить, включить 2, войти: горит=2, тёплая=1, холодная=3', correct: true },
            { text: 'Включить все три сразу и зайти', correct: false },
            { text: 'Включить только 1 и надеяться на удачу', correct: false }
        ]
    },
    {
        id: 'riddle_58', type: 'choice', title: 'ЗАГАДКА 58: КАСКАД НАСОСОВ',
        text: 'Насосы 1, 2, 3 запускаются от дальнего к ближнему. Порядок пуска:',
        options: [
            { text: '3, 2, 1', correct: true },
            { text: '1, 2, 3', correct: false },
            { text: '2, 1, 3', correct: false }
        ]
    },
    {
        id: 'riddle_59', type: 'choice', title: 'ЗАГАДКА 59: СТЕРЖНИ АЗ-5',
        text: 'Стержни реактора (красный, зелёный, жёлтый). Подсказка: «Начни с самого холодного оптического цвета».',
        options: [
            { text: 'Зелёный, жёлтый, красный', correct: true },
            { text: 'Красный, жёлтый, зелёный', correct: false },
            { text: 'Жёлтый, зелёный, красный', correct: false }
        ]
    },
    {
        id: 'riddle_60', type: 'choice', title: 'ЗАГАДКА 60: МАТРИЦА СВЕТА 3х3',
        text: 'Панель ламп 3×3. Нужно зажечь букву «Х». Какие ячейки должны светиться?',
        options: [
            { text: 'Четыре угла и центр', correct: true },
            { text: 'Крест: верх, низ, лево, право и центр', correct: false },
            { text: 'Периметр матрицы', correct: false }
        ]
    },

    // V. Музыка и время (61-75)
    {
        id: 'riddle_61', type: 'choice', title: 'ЗАГАДКА 61: АККОРД КРАСНОГО УГОЛКА',
        text: 'Пианино в красном уголке. Подсказка: «Первая, третья, пятая ступени гаммы До-мажор»:',
        options: [
            { text: 'До, ми, соль', correct: true },
            { text: 'До, ре, ми', correct: false },
            { text: 'Фа, ля, до', correct: false }
        ]
    },
    {
        id: 'riddle_62', type: 'choice', title: 'ЗАГАДКА 62: НОТНЫЙ ШИФР',
        text: 'Колыбельная. Дата 3.1.4 (до=1, ре=2, ми=3, фа=4). Какие ноты сыграть?',
        options: [
            { text: 'Ми, до, фа', correct: true },
            { text: 'До, ми, фа', correct: false },
            { text: 'Фа, до, ми', correct: false }
        ]
    },
    {
        id: 'riddle_63', type: 'password', title: 'ЗАГАДКА 63: СОВПАДЕНИЕ СТРЕЛОК',
        text: 'Часы остановились, когда стрелки впервые совпали после полуночи. Введите время (Ч:ММ).',
        answer: '1:05', altAnswers: ['01:05', '1:05']
    },
    {
        id: 'riddle_64', type: 'choice', title: 'ЗАГАДКА 64: МУЗЫКАЛЬНАЯ ШКАТУЛКА',
        text: 'Лепестки шкатулки: роза 5, лилия 3, тюльпан 6. Надпись: «От большего к меньшему»:',
        options: [
            { text: 'Тюльпан, роза, лилия', correct: true },
            { text: 'Лилия, роза, тюльпан', correct: false },
            { text: 'Роза, тюльпан, лилия', correct: false }
        ]
    },
    {
        id: 'riddle_65', type: 'password', title: 'ЗАГАДКА 65: НАБАТ СИРЕНЫ',
        text: 'Колокол: «Три, пауза, один, пауза, четыре». Запишите прозвучавший код цифрами.',
        answer: '314'
    },
    {
        id: 'riddle_66', type: 'choice', title: 'ЗАГАДКА 66: ТРУБЫ ДЕЗАКТИВАЦИИ',
        text: 'Трубы органа разной длины. Играть от самого низкого звука к высокому:',
        options: [
            { text: 'От самой длинной к самой короткой', correct: true },
            { text: 'От самой короткой к самой длинной', correct: false },
            { text: 'Чередуя крайние', correct: false }
        ]
    },
    {
        id: 'riddle_67', type: 'choice', title: 'ЗАГАДКА 67: ЗВУКОВОЙ ЗАМОК',
        text: 'Дверной замок с нотами. Табличка: «Кто идёт? До-ре-ми-ре-до»:',
        options: [
            { text: 'До, ре, ми, ре, до', correct: true },
            { text: 'До, ми, соль, ми, до', correct: false },
            { text: 'Ре, ми, фа, ми, ре', correct: false }
        ]
    },
    {
        id: 'riddle_68', type: 'password', title: 'ЗАГАДКА 68: ПОЛУДЕННЫЙ НАБАТ',
        text: 'Куранты бьют. Рычаг нужно дёрнуть на последнем ударе полудня (12 часов). Номер удара?',
        answer: '12'
    },
    {
        id: 'riddle_69', type: 'choice', title: 'ЗАГАДКА 69: ПЕСОЧНЫЕ ЧАСЫ',
        text: 'Песочные часы 7 и 4 минуты. Как точно отмерить 9 минут?',
        options: [
            { text: 'Запустить оба. Через 4 мин перевернуть 4. Через 7 мин перевернуть 7 (в 4 осталась 1 мин). Когда 4 кончатся (8-я мин), снова перевернуть 7 (+1 мин = 9)', correct: true },
            { text: 'Запустить 7 дважды и вычесть 4', correct: false },
            { text: 'Запустить 4 дважды', correct: false }
        ]
    },
    {
        id: 'riddle_70', type: 'password', title: 'ЗАГАДКА 70: ЧАСЫ В ДИСПЕТЧЕРСКОЙ',
        text: 'Первые часы отстают на 10 мин и показывают 2:50, вторые спешат на 5 мин и показывают 3:05. Какое сейчас точное время (Ч:ММ)?',
        answer: '3:00', altAnswers: ['03:00', '3:00']
    },
    {
        id: 'riddle_71', type: 'choice', title: 'ЗАГАДКА 71: МЕТАЛЛОФОН',
        text: 'Ксилофон. Длинный брусок звучит ниже. Играть от самого низкого тона к высокому:',
        options: [
            { text: 'От самого длинного к самому короткому', correct: true },
            { text: 'От самого короткого к самому длинному', correct: false },
            { text: 'В случайном порядке', correct: false }
        ]
    },
    {
        id: 'riddle_72', type: 'password', title: 'ЗАГАДКА 72: МЕТРОНОМ ЛАБОРАТОРИИ',
        text: 'Метроном делает ровно 60 ударов в минуту. Сколько ударов он совершит за 2,5 минуты?',
        answer: '150'
    },
    {
        id: 'riddle_73', type: 'choice', title: 'ЗАГАДКА 73: ПЛАСТИНКИ ГРАММОФОНА',
        text: 'Граммофон. Пластинки A, B, C, D. Правила: «B перед A», «C после A», «D первая». Порядок:',
        options: [
            { text: 'D, B, A, C', correct: true },
            { text: 'D, A, B, C', correct: false },
            { text: 'B, A, C, D', correct: false }
        ]
    },
    {
        id: 'riddle_74', type: 'choice', title: 'ЗАГАДКА 74: СТАРЫЙ НОТНЫЙ СТАН',
        text: 'Три ноты на первой, второй и третьей линиях снизу в скрипичном ключе:',
        options: [
            { text: 'Ми, соль, си', correct: true },
            { text: 'Фа, ля, до', correct: false },
            { text: 'До, ре, ми', correct: false }
        ]
    },
    {
        id: 'riddle_75', type: 'password', title: 'ЗАГАДКА 75: БУДИЛЬНИК ВАХТЕРА',
        text: 'Будильник звонит каждые 15 минут, начиная с 6:00. Сколько звонков прозвучит до 7:00 включительно?',
        answer: '5'
    },

    // VI. Логика, вес, жидкости (76-90)
    {
        id: 'riddle_76', type: 'password', title: 'ЗАГАДКА 76: КАНИСТРЫ С ДИСТИЛЛЯТОМ',
        text: 'Канистры 5 и 3 литра. Сколько литров воды получится отмерить по инструкции (налить 5, отлить в 3, вылить 3, перелить 2, налить 5, долить 1)?',
        answer: '4'
    },
    {
        id: 'riddle_77', type: 'password', title: 'ЗАГАДКА 77: ЗАРАЖЕННАЯ ТУШЕНКА',
        text: '8 банок тушёнки, одна заражённая и тяжелее. Каково минимальное число взвешиваний на чашечных весах для 100% нахождения?',
        answer: '2'
    },
    {
        id: 'riddle_78', type: 'choice', title: 'ЗАГАДКА 78: ГРУЗОВОЙ ПОДЪЕМНИК',
        text: 'Лифт берёт одного пассажира (собака, кролик, морковь). Без присмотра собака съест кролика, кролик съест морковь. Кого перевезти первым?',
        options: [
            { text: 'Кролика', correct: true },
            { text: 'Собаку', correct: false },
            { text: 'Морковь', correct: false }
        ]
    },
    {
        id: 'riddle_79', type: 'password', title: 'ЗАГАДКА 79: ТРИ ЛЖИВЫХ ЯЩИКА',
        text: 'Три ящика, все надписи ложны. №1: «Золото здесь». №2: «Золото в ящике 1». №3: «Золото не здесь». В каком ящике золото (1, 2 или 3)?',
        answer: '3'
    },
    {
        id: 'riddle_80', type: 'choice', title: 'ЗАГАДКА 80: ЧАШЕЧНЫЕ ВЕСЫ И ГИРИ',
        text: 'Весы и гири 1, 3, 9 кг. Как точно отвесить 5 кг крупы?',
        options: [
            { text: 'Крупа и гири 3+1 на одну чашу, гиря 9 на другую (9 - 4 = 5 кг)', correct: true },
            { text: 'Гири 3 и 1 на одну чашу', correct: false },
            { text: 'Отмерить пять раз по 1 кг', correct: false }
        ]
    },
    {
        id: 'riddle_81', type: 'choice', title: 'ЗАГАДКА 81: ПЕРЕПУТАННЫЕ ЯЩИКИ',
        text: 'Три ящика (яблоки, апельсины, смесь), все бирки неверны. Из какого ящика достаточно достать один плод?',
        options: [
            { text: 'Из ящика с надписью «Смесь»', correct: true },
            { text: 'Из ящика «Яблоки»', correct: false },
            { text: 'Из ящика «Апельсины»', correct: false }
        ]
    },
    {
        id: 'riddle_82', type: 'choice', title: 'ЗАГАДКА 82: ПЕРЕПРАВА ЧЕРЕЗ РАЗЛОМ',
        text: 'Шаткий мостик, один фонарь. Идут четверо: 1, 2, 5 и 10 минут. Как перейти всем ровно за 17 минут?',
        options: [
            { text: '1+2 идут (2), 1 возвращается (3), 5+10 идут (13), 2 возвращается (15), 1+2 идут (17)', correct: true },
            { text: '1 переводит каждого по очереди', correct: false },
            { text: '10 идет первым с фонарем', correct: false }
        ]
    },
    {
        id: 'riddle_83', type: 'choice', title: 'ЗАГАДКА 83: СТРАЖИ ГЕРМОВОРОТ',
        text: 'Два стража у гермодвери (один всегда лжёт, второй всегда говорит правду). Какой вопрос гарантированно укажет спасение?',
        options: [
            { text: '«Какую дверь укажет другой страж?» (и пойти в противоположную)', correct: true },
            { text: '«Ты лжец?»', correct: false },
            { text: '«Где выход?»', correct: false }
        ]
    },
    {
        id: 'riddle_84', type: 'choice', title: 'ЗАГАДКА 84: ТЯЖЕСТЬ ЯЩИКОВ',
        text: 'Ящики по весу: A>B, C<B, D>A, E<C. Порядок от самого тяжёлого к лёгкому:',
        options: [
            { text: 'D, A, B, C, E', correct: true },
            { text: 'D, B, A, C, E', correct: false },
            { text: 'A, D, B, C, E', correct: false }
        ]
    },
    {
        id: 'riddle_85', type: 'choice', title: 'ЗАГАДКА 85: ТАЮЩИЕ СВЕЧИ',
        text: 'Две свечи горят ровно по часу. Как отмерить ровно 45 минут?',
        options: [
            { text: 'Первую зажечь с двух концов, вторую с одного. Через 30 мин зажечь второй конец второй (+15 мин = 45)', correct: true },
            { text: 'Отрезать четверть свечи', correct: false },
            { text: 'Зажечь обе с одного конца', correct: false }
        ]
    },
    {
        id: 'riddle_86', type: 'password', title: 'ЗАГАДКА 86: МАГИЧЕСКИЙ КВАДРАТ',
        text: 'Магический квадрат 3×3 с суммой 15: центр 5, вверху слева 2, вверху справа 6. Какое число вверху по центру (между 2 и 6)?',
        answer: '7'
    },
    {
        id: 'riddle_87', type: 'choice', title: 'ЗАГАДКА 87: ЛОГИЧЕСКОЕ РЕЛЕ',
        text: 'Реле: «Либо A, либо B, но не оба. Если включено C, то включено A. C включено». В каком состоянии реле B?',
        options: [
            { text: 'Реле B выключено', correct: true },
            { text: 'Реле B включено', correct: false },
            { text: 'Реле B мигает', correct: false }
        ]
    },
    {
        id: 'riddle_88', type: 'choice', title: 'ЗАГАДКА 88: МИННОЕ ПОЛЕ ПРОСТЫХ ЧИСЕЛ',
        text: 'Плиты пола: 4, 7, 9, 11, 15, 17. Безопасны только ПРОСТЫЕ числа:',
        options: [
            { text: '7, 11, 17', correct: true },
            { text: '4, 9, 15', correct: false },
            { text: '7, 9, 11', correct: false }
        ]
    },
    {
        id: 'riddle_89', type: 'choice', title: 'ЗАГАДКА 89: ШАГ КРАТНЫЙ ТРЕМ',
        text: 'Плиты: 5, 6, 9, 10, 12. Безопасны числа, кратные трём:',
        options: [
            { text: '6, 9, 12', correct: true },
            { text: '5, 10, 12', correct: false },
            { text: '6, 10, 12', correct: false }
        ]
    },
    {
        id: 'riddle_90', type: 'choice', title: 'ЗАГАДКА 90: ОРИЕНТИРОВАНИЕ В КАТАКОМБАХ',
        text: 'Шаги сталкера: 10 на север, 6 на восток, 10 на юг. Где находится точка выхода от старта?',
        options: [
            { text: 'В 6 шагах к востоку от старта', correct: true },
            { text: 'В точке старта', correct: false },
            { text: 'В 10 шагах на север', correct: false }
        ]
    },

    // VII. Свет, зеркала, символы (91-105)
    {
        id: 'riddle_91', type: 'choice', title: 'ЗАГАДКА 91: СВЕТОВОЙ СЕНСОР',
        text: 'Три прожектора (красный, зелёный, синий). Дверь реагирует на чистый белый свет:',
        options: [
            { text: 'Включить все три прожектора', correct: true },
            { text: 'Включить красный и синий', correct: false },
            { text: 'Включить только зелёный', correct: false }
        ]
    },
    {
        id: 'riddle_92', type: 'password', title: 'ЗАГАДКА 92: ЗЕРКАЛЬНОЕ ОТРАЖЕНИЕ',
        text: 'Зеркальная надпись на стене: «ИЧЮЛК». Какое слово зашифровано?',
        answer: 'КЛЮЧИ'
    },
    {
        id: 'riddle_93', type: 'choice', title: 'ЗАГАДКА 93: ЦВЕТНОЙ ВИТРАЖ',
        text: 'Витраж требует зелёного цвета. Какие стекла совместить?',
        options: [
            { text: 'Синее стекло плюс жёлтое', correct: true },
            { text: 'Красное стекло плюс синее', correct: false },
            { text: 'Красное стекло плюс жёлтое', correct: false }
        ]
    },
    {
        id: 'riddle_94', type: 'choice', title: 'ЗАГАДКА 94: ПОЛЯРНАЯ ЗВЕЗДА',
        text: 'Статуя должна смотреть туда, где на старом плакате указана Полярная звезда:',
        options: [
            { text: 'На север', correct: true },
            { text: 'На юг', correct: false },
            { text: 'На восток', correct: false }
        ]
    },
    {
        id: 'riddle_95', type: 'choice', title: 'ЗАГАДКА 95: ГЕОМЕТРИЧЕСКИЕ ДВЕРИ',
        text: 'Три двери (круг, треугольник, квадрат). Подсказка: «По возрастанию числа углов»:',
        options: [
            { text: 'Круг, треугольник, квадрат', correct: true },
            { text: 'Треугольник, квадрат, круг', correct: false },
            { text: 'Квадрат, треугольник, круг', correct: false }
        ]
    },
    {
        id: 'riddle_96', type: 'choice', title: 'ЗАГАДКА 96: ШАХМАТНЫЙ ПОЛ',
        text: 'Пол в чёрно-белую шашку. Одна плита нарушает цвет и порядок чередования:',
        options: [
            { text: 'Нажать на плитку, нарушающую порядок', correct: true },
            { text: 'Пройти только по белым плиткам', correct: false },
            { text: 'Разбить угловую плитку', correct: false }
        ]
    },
    {
        id: 'riddle_97', type: 'choice', title: 'ЗАГАДКА 97: ЛАМПЫ ИНДИКАЦИИ',
        text: 'Ряд ламп: К З К К З. Нужно строгое чередование (К З К З К). Какие лампы поменять местами?',
        options: [
            { text: '4-ю и 5-ю лампы', correct: true },
            { text: '1-ю и 2-ю лампы', correct: false },
            { text: '2-ю и 3-ю лампы', correct: false }
        ]
    },
    {
        id: 'riddle_98', type: 'choice', title: 'ЗАГАДКА 98: ВЗОРЫ ИСТУКАНОВ',
        text: 'Три статуи смотрят на плиты. Куда нажать?',
        options: [
            { text: 'На плиту на пересечении трёх линий взгляда', correct: true },
            { text: 'Перед центральной статуей', correct: false },
            { text: 'Под левую статую', correct: false }
        ]
    },
    {
        id: 'riddle_99', type: 'password', title: 'ЗАГАДКА 99: РАДУЖНЫЙ ПАРОЛЬ',
        text: 'Радужный мост (К О Ж З Г С Ф). Подсказка: «Каждый охотник желает знать, где сидит фазан». Первые буквы:',
        answer: 'КОЖЗГСФ'
    },
    {
        id: 'riddle_100', type: 'password', title: 'ЗАГАДКА 100: УЛЬТРАФИОЛЕТОВЫЙ СЛЕД',
        text: 'Ультрафиолет высвечивает на стене цифры 4, 7, 1. Код:',
        answer: '471'
    },
    {
        id: 'riddle_101', type: 'password', title: 'ЗАГАДКА 101: ЧЕТЫРЕ ФЕРЗЯ',
        text: 'Доска 4×4: расставить 4 ферзей без взаимного боя. По строкам сверху вниз номера столбцов (ст. 2, ст. 4, ст. 1, ст. 3):',
        answer: '2413'
    },
    {
        id: 'riddle_102', type: 'choice', title: 'ЗАГАДКА 102: ЛИМБ КОМПАСА',
        text: 'Компас на двери. Нажимать по часовой стрелке от севера:',
        options: [
            { text: 'Север, Восток, Юг, Запад (С, В, Ю, З)', correct: true },
            { text: 'Север, Запад, Юг, Восток', correct: false },
            { text: 'Юг, Восток, Север, Запад', correct: false }
        ]
    },
    {
        id: 'riddle_103', type: 'password', title: 'ЗАГАДКА 103: ТРИ КОДОВЫХ ДИСКА',
        text: 'Три диска с цифрами 1-4. Первая чётная, но не наибольшая (2), вторая наибольшая (4), третья наименьшая (1). Код:',
        answer: '241'
    },
    {
        id: 'riddle_104', type: 'choice', title: 'ЗАГАДКА 104: АВАРИЙНЫЙ СВЕТОФОР',
        text: 'Аварийный индикатор. Порядок сигналов как у светофора (разрешение, внимание, запрет):',
        options: [
            { text: 'Зелёный, жёлтый, красный', correct: true },
            { text: 'Красный, жёлтый, зелёный', correct: false },
            { text: 'Жёлтый, зелёный, красный', correct: false }
        ]
    },
    {
        id: 'riddle_105', type: 'choice', title: 'ЗАГАДКА 105: ТРЕЩИНЫ ПЛИТ 3х3',
        text: 'Пол 3×3. Старт A1, выход C3. Плиты B2 и C2 с трещинами. Безопасный путь:',
        options: [
            { text: 'A1, A2, A3, B3, C3', correct: true },
            { text: 'A1, B2, C3', correct: false },
            { text: 'A1, B1, C1, C2, C3', correct: false }
        ]
    },

    // VIII. Документы и подсказки (106-120)
    {
        id: 'riddle_106', type: 'password', title: 'ЗАГАДКА 106: ДНЕВНИК ЖИЛЬЦА',
        text: 'Дневник жильца: «В среду код был на 4 больше, чем в понедельник. В понедельник 1357». Код среды:',
        answer: '1361'
    },
    {
        id: 'riddle_107', type: 'password', title: 'ЗАГАДКА 107: ПОИСК КЛЮЧА',
        text: 'Записки: «Ключ не в кабинете и не в спальне. Он не на первом этаже». Комнаты: гараж (1), кухня (1), кабинет (2), спальня (2), чердак (3). В какой комнате ключ?',
        answer: 'ЧЕРДАК'
    },
    {
        id: 'riddle_108', type: 'password', title: 'ЗАГАДКА 108: ЖУРНАЛ ПОСЕЩЕНИЙ',
        text: 'Журнал посещений: Орлов и Громов отмечены в понедельник, Белов нет. Пароль — фамилия отсутствовавшего:',
        answer: 'БЕЛОВ'
    },
    {
        id: 'riddle_109', type: 'choice', title: 'ЗАГАДКА 109: ВАРКА АНТИДОТА',
        text: 'Рецепт противоядия: «Целый корень не растворить», «Нагревают только раствор», «Остужают в конце». Порядок:',
        options: [
            { text: 'Измельчить корень, растворить, нагреть, остудить', correct: true },
            { text: 'Растворить корень, нагреть, измельчить, остудить', correct: false },
            { text: 'Нагреть, растворить, остудить, измельчить', correct: false }
        ]
    },
    {
        id: 'riddle_110', type: 'choice', title: 'ЗАГАДКА 110: СТРАНИЦЫ ДНЕВНИКА',
        text: 'Страницы дневника с датами 12.03, 02.03, 20.03, 09.03. Хронологический порядок:',
        options: [
            { text: '02.03, 09.03, 12.03, 20.03', correct: true },
            { text: '02.03, 12.03, 09.03, 20.03', correct: false },
            { text: '20.03, 12.03, 09.03, 02.03', correct: false }
        ]
    },
    {
        id: 'riddle_111', type: 'password', title: 'ЗАГАДКА 111: ДЛИНА СЛОВ',
        text: 'Фраза: «Он спит в доме». Код по числу букв в словах:',
        answer: '2414'
    },
    {
        id: 'riddle_112', type: 'password', title: 'ЗАГАДКА 112: ТРИ ТАЙНЫЕ ЗАПИСКИ',
        text: 'Три записки: «Тёмный коридор ночью», «Ночью шаги слышны», «В вентиляции ночью холодно». Пароль — повторяющееся слово:',
        answer: 'НОЧЬЮ'
    },
    {
        id: 'riddle_113', type: 'password', title: 'ЗАГАДКА 113: СПИСОК ЖИЛЬЦОВ',
        text: 'Список жильцов: Артём, Борис, Ярослав, Зоя, Михаил. Инструкция: «Звони тому, чьё имя начинается на последнюю букву алфавита». Введите имя:',
        answer: 'ЯРОСЛАВ'
    },
    {
        id: 'riddle_114', type: 'password', title: 'ЗАГАДКА 114: ДНИ ДЕЗАКТИВАЦИИ',
        text: 'Календарь с обведёнными днями 3, 10, 17, 24. Какой следующий обведённый день?',
        answer: '31'
    },
    {
        id: 'riddle_115', type: 'password', title: 'ЗАГАДКА 115: ШИФР ПОЛИСА',
        text: 'Полис 7 3 X 9 Y 1. Известно: X+Y=10, оба чётные, X>3 и X<Y. Введите 6-значный номер полиса.',
        answer: '734961', altAnswers: ['46', '734961']
    },
    {
        id: 'riddle_116', type: 'password', title: 'ЗАГАДКА 116: ПАЛИНДРОМ ВРЕМЕНИ',
        text: 'Год между 1800 и 1900, палиндром, сумма цифр 18. Назовите этот год.',
        answer: '1881'
    },
    {
        id: 'riddle_117', type: 'password', title: 'ЗАГАДКА 117: НОМЕР ПАЛАТЫ ИЗОЛЯТОРА',
        text: 'Номер палаты: чётный, больше 200 и меньше 250, делится на 5 и 7. Введите номер:',
        answer: '210'
    },
    {
        id: 'riddle_118', type: 'password', title: 'ЗАГАДКА 118: ЧИСЛОВОЙ ШИФР СЛЕДОВАТЕЛЯ',
        text: 'Код: стороны треугольника (3), 12 месяцев ÷ 4 сезона (3), 7 дней − 5 будней (2). Введите 3-значный код.',
        answer: '332'
    },
    {
        id: 'riddle_119', type: 'choice', title: 'ЗАГАДКА 119: СЛОВА ИЗ КАРТОЧЕК',
        text: 'Пронумерованные слова: (1) тайник, (2) под, (3) лестницей. Сложите фразу в порядке 2-3-1:',
        options: [
            { text: 'Под лестницей тайник', correct: true },
            { text: 'Тайник под лестницей', correct: false },
            { text: 'Лестницей под тайник', correct: false }
        ]
    },
    {
        id: 'riddle_120', type: 'password', title: 'ЗАГАДКА 120: ГРАФИК ДЕЖУРСТВА',
        text: 'График смен: Иван до 8:00, Пётр 8:00-16:00, Олег ночью. Кто дежурит в 13:00?',
        answer: 'ПЕТР', altAnswers: ['ПЁТР', 'ПЕТР']
    },

    // IX. Многоэтапные головоломки (121-135)
    {
        id: 'riddle_121', type: 'choice', title: 'ЗАГАДКА 121: БАРЕЛЬЕФ В КАМИННОМ ЗАЛЕ',
        text: 'Барельеф льва с пустой глазницей. Рубиновая линза лежит в камине, огонь горит, в вазе вода. Порядок действий:',
        options: [
            { text: 'Залить огонь водой, взять линзу, вставить в глазницу, забрать ключ', correct: true },
            { text: 'Взять линзу голыми руками из пламени', correct: false },
            { text: 'Разбить барельеф вазой', correct: false }
        ]
    },
    {
        id: 'riddle_122', type: 'choice', title: 'ЗАГАДКА 122: ШАХТА МУСОРОПРОВОДА',
        text: 'Шахта мусоропровода, в которой застрял жетон. Трос на техэтаже, крюк в кладовой:',
        options: [
            { text: 'Взять трос и крюк, связать их и опустить в шахту', correct: true },
            { text: 'Прыгнуть в шахту целиком', correct: false },
            { text: 'Поджечь мусор в шахте', correct: false }
        ]
    },
    {
        id: 'riddle_123', type: 'choice', title: 'ЗАГАДКА 123: ОБЕСТОЧЕННЫЙ ПОДЪЕМНИК',
        text: 'Лифт без питания. Предохранитель в запертом кабинете, ключ в аквариуме:',
        options: [
            { text: 'Достать ключ из аквариума, отпереть кабинет, забрать предохранитель, вставить в щит лифта', correct: true },
            { text: 'Замкнуть контакты пальцем', correct: false },
            { text: 'Выбить бронедверь кабинета', correct: false }
        ]
    },
    {
        id: 'riddle_124', type: 'choice', title: 'ЗАГАДКА 124: ДВОЙНОЙ СЕЙФ КОМЕНДАНТА',
        text: 'Два сейфа. Большой открывается ключом из малого, шифр малого записан в дневнике:',
        options: [
            { text: 'Прочесть дневник, открыть малый сейф шифром, взять ключ, открыть большой сейф', correct: true },
            { text: 'Взорвать оба сейфа гранатой', correct: false },
            { text: 'Пытаться вскрыть ломиком', correct: false }
        ]
    },
    {
        id: 'riddle_125', type: 'choice', title: 'ЗАГАДКА 125: СЛУЖЕБНЫЙ ВЕЗДЕХОД',
        text: 'Технический вездеход не заводится. Порядок подготовки:',
        options: [
            { text: 'Установить аккумулятор, вкрутить свечи, залить топливо, повернуть ключ зажигания', correct: true },
            { text: 'Залить топливо, крутить ключ без аккумулятора', correct: false },
            { text: 'Повернуть ключ зажигания сразу', correct: false }
        ]
    },
    {
        id: 'riddle_126', type: 'choice', title: 'ЗАГАДКА 126: ХИМИЧЕСКИЙ РЕАКТИВ',
        text: 'Лаборатория: красная и синяя жидкости образуют реагент, который растворяет ржавую решётку:',
        options: [
            { text: 'Смешать красную и синюю жидкости, вылить на решётку', correct: true },
            { text: 'Выпить обе жидкости', correct: false },
            { text: 'Вылить жидкости на пол', correct: false }
        ]
    },
    {
        id: 'riddle_127', type: 'password', title: 'ЗАГАДКА 127: ТАЙНАЯ МОЗАИКА',
        text: 'Мозаика: фрагменты в трёх комнатах собираются в надпись. Введите найденное скрытое указание.',
        answer: 'ОТКРОЙ ПОЛ'
    },
    {
        id: 'riddle_128', type: 'password', title: 'ЗАГАДКА 128: ЗНАКИ ТРЕХ КОМНАТ',
        text: 'Три комнаты, три цифры. Картина: одна свеча (1). Пианино: две ноты (2). Часы: три удара (3). Код:',
        answer: '123'
    },
    {
        id: 'riddle_129', type: 'choice', title: 'ЗАГАДКА 129: ПОЖАР НА СКЛАДЕ',
        text: 'Горит склад. Огнетушитель в шкафу, ключ от шкафа у манекена, пропуск внутри шкафа:',
        options: [
            { text: 'Взять ключ у манекена, открыть шкаф, потушить пламя огнетушителем, забрать пропуск', correct: true },
            { text: 'Бежать через огонь без огнетушителя', correct: false },
            { text: 'Ждать ликвидаторов', correct: false }
        ]
    },
    {
        id: 'riddle_130', type: 'choice', title: 'ЗАГАДКА 130: СЛОМАННЫЙ КЛЮЧ ДОСТУПА',
        text: 'Ключ из двух половин: первая на кухне, вторая у статуи:',
        options: [
            { text: 'Обе половины отнести в мастерскую, соединить и открыть дверь', correct: true },
            { text: 'Вставлять обломки по одному', correct: false },
            { text: 'Выбросить обломки', correct: false }
        ]
    },
    {
        id: 'riddle_131', type: 'choice', title: 'ЗАГАДКА 131: ОБРЫВ СИЛОВОГО КАБЕЛЯ',
        text: 'Оборванный силовой кабель. Ремонт по технике безопасности:',
        options: [
            { text: 'Выключить рубильник, надеть диэлектрические перчатки, зачистить кусачками, заизолировать', correct: true },
            { text: 'Схватить провод голыми руками', correct: false },
            { text: 'Залить водой из ведра', correct: false }
        ]
    },
    {
        id: 'riddle_132', type: 'choice', title: 'ЗАГАДКА 132: ПРОРЫВ ГАЗОВ САМОСБОРА',
        text: 'Коридор после Самосбора. Код вентиляции записан в журнале дегазации:',
        options: [
            { text: 'Найти журнал, ввести код на панели, отключить вытяжку, безопасно пройти', correct: true },
            { text: 'Снять противогаз и бежать сквозь туман', correct: false },
            { text: 'Разбить пульт вентиляции', correct: false }
        ]
    },
    {
        id: 'riddle_133', type: 'choice', title: 'ЗАГАДКА 133: ТРИУМВИРАТ КАРТ-КЛЮЧЕЙ',
        text: 'Три карты-ключа: красная открывает синюю дверь, синяя открывает зелёную, зелёная ведёт к выходу. Порядок применения:',
        options: [
            { text: 'Красная, синяя, зелёная', correct: true },
            { text: 'Зелёная, синяя, красная', correct: false },
            { text: 'Синяя, красная, зелёная', correct: false }
        ]
    },
    {
        id: 'riddle_134', type: 'choice', title: 'ЗАГАДКА 134: КИНОПРОЕКТОР ПАРТИИ',
        text: 'Кинопроектор. Нужны плёнка, лампа и розетка. Лампа в сейфе, код на бобине с плёнкой:',
        options: [
            { text: 'Осмотреть плёнку, ввести код в сейф, взять лампу, вставить в проектор и включить', correct: true },
            { text: 'Включить пустой проектор без лампы', correct: false },
            { text: 'Сжечь плёнку', correct: false }
        ]
    },
    {
        id: 'riddle_135', type: 'choice', title: 'ЗАГАДКА 135: ТРИ АЛТАРЯ ВЛАСТИ',
        text: 'Финальный зал комендатуры. Три постамента требуют силу, знание и власть. Что возложить?',
        options: [
            { text: 'Табельное оружие (сила), Устав Партии (знание), Печать коменданта (власть)', correct: true },
            { text: 'Три пачки концентрата', correct: false },
            { text: 'Три разбитых фильтра', correct: false }
        ]
    },

    // X. Ловушки и время (136-150)
    {
        id: 'riddle_136', type: 'choice', title: 'ЗАГАДКА 136: ОПУСКАЮЩИЙСЯ ПОТОЛОК',
        text: 'Опускающийся потолок, 60 секунд. Предметы: подпорка, ломик, ключ. Ключ лежит в стальном щитке, замок выхода рядом:',
        options: [
            { text: 'Поставить подпорку, ломиком вскрыть щиток, повернуть ключ в замке', correct: true },
            { text: 'Держать потолок руками', correct: false },
            { text: 'Сесть на пол и ждать', correct: false }
        ]
    },
    {
        id: 'riddle_137', type: 'choice', title: 'ЗАГАДКА 137: КАМЕРА ГАЗОВОЙ ЛОВУШКИ',
        text: 'Камера с токсичным туманом Самосбора. Порядок спасения:',
        options: [
            { text: 'Открыть вентиляционную заслонку, включить вентилятор, затем искать выход', correct: true },
            { text: 'Закрыть лицо руками и уснуть', correct: false },
            { text: 'Стучать в бронедверь кулаками', correct: false }
        ]
    },
    {
        id: 'riddle_138', type: 'choice', title: 'ЗАГАДКА 138: ПЛИТЫ СВЕТА И ТЬМЫ',
        text: 'Смертоносный пол: плиты, на которые падает луч света, безопасны. Как идти?',
        options: [
            { text: 'Идти строго по освещённым плитам', correct: true },
            { text: 'Бежать по тёмным плитам', correct: false },
            { text: 'Ползти вдоль плинтуса', correct: false }
        ]
    },
    {
        id: 'riddle_139', type: 'choice', title: 'ЗАГАДКА 139: ОПТИЧЕСКИЙ БАРЬЕР',
        text: 'Лазерная сетка. Три зеркала на стойках, приёмник, рычаг (работает, только когда приёмник поймал луч):',
        options: [
            { text: 'Расставить зеркала, поймать луч приёмником, дёрнуть рычаг', correct: true },
            { text: 'Пройти сквозь лазеры напролом', correct: false },
            { text: 'Закрыть приёмник рукой', correct: false }
        ]
    },
    {
        id: 'riddle_140', type: 'choice', title: 'ЗАГАДКА 140: АВАРИЙНОЕ ЗАТОПЛЕНИЕ',
        text: 'Затопление шлюза. Открыты клапаны 1, 3, 5. Инструкция: «Закрывать строго по возрастанию номеров»:',
        options: [
            { text: '1, 3, 5', correct: true },
            { text: '5, 3, 1', correct: false },
            { text: '3, 1, 5', correct: false }
        ]
    },
    {
        id: 'riddle_141', type: 'password', title: 'ЗАГАДКА 141: ЛОВУШКА ЗА ТРЕМЯ ДВЕРЯМИ',
        text: 'Три двери, за одной ловушка. Надписи: №1 «Ловушка здесь», №2 «Ловушка здесь», №3 «Ловушка за дверью 2». Истинна ровно ОДНА надпись. За какой дверью ловушка (1, 2 или 3)?',
        answer: '1'
    },
    {
        id: 'riddle_142', type: 'choice', title: 'ЗАГАДКА 142: ПОЖАР В БЛОКЕ',
        text: 'Пожар в отсеке. Правильный порядок действий:',
        options: [
            { text: 'Закрыть дверь, перекрыть газ, взять огнетушитель', correct: true },
            { text: 'Открыть двери настежь в коридор', correct: false },
            { text: 'Залить масло водой', correct: false }
        ]
    },
    {
        id: 'riddle_143', type: 'choice', title: 'ЗАГАДКА 143: ВРАЩАЮЩИЙСЯ ОТСЕК',
        text: 'Вращающаяся комната. Выход нужно найти напротив неподвижной стрелки на потолке:',
        options: [
            { text: 'Встать на плиту, дождаться совпадения со стрелкой, выйти', correct: true },
            { text: 'Прыгать в зазор движущихся стен', correct: false },
            { text: 'Пытаться остановить стену плечом', correct: false }
        ]
    },
    {
        id: 'riddle_144', type: 'password', title: 'ЗАГАДКА 144: ТАЙМЕР САМОУНИЧТОЖЕНИЯ',
        text: 'Обратный отсчёт 3:00 (3 минуты). Код сброса записан в секундах. Введите число секунд.',
        answer: '180'
    },
    {
        id: 'riddle_145', type: 'choice', title: 'ЗАГАДКА 145: ОБВАЛИВАЮЩИЙСЯ НАСТИЛ',
        text: 'Обваливающийся мост через шахту Хруща. Инструкция сталкера: «Ступать только по тёмным доскам»:',
        options: [
            { text: 'Идти строго по тёмным доскам', correct: true },
            { text: 'Ступать только по светлым доскам', correct: false },
            { text: 'Прыгать через три доски сразу', correct: false }
        ]
    },
    {
        id: 'riddle_146', type: 'choice', title: 'ЗАГАДКА 146: БАК ДЕЗАКТИВАЦИИ',
        text: 'Заражённый бак дезактивации. Из трёх вёдер взять дезактиватор из того, где нет пены:',
        options: [
            { text: 'Взять ведро без пены', correct: true },
            { text: 'Взять ведро с обильной зелёной пеной', correct: false },
            { text: 'Смешать все три ведра', correct: false }
        ]
    },
    {
        id: 'riddle_147', type: 'password', title: 'ЗАГАДКА 147: СБРОС ПЕРЕНАПРЯЖЕНИЯ',
        text: 'Перегрузка подстанции. Красная лампа горит, пока не отключены два из трёх реле. Сколько реле нужно отключить?',
        answer: '2'
    },
    {
        id: 'riddle_148', type: 'choice', title: 'ЗАГАДКА 148: КИСЛОТНАЯ ЛУЖА',
        text: 'Кислота на полу. Стол с флаконами. Нейтрализатор под жёлтой крышкой. Какой флакон применить?',
        options: [
            { text: 'Использовать флакон с жёлтой крышкой', correct: true },
            { text: 'Использовать флакон с красной крышкой', correct: false },
            { text: 'Использовать флакон с чёрной крышкой', correct: false }
        ]
    },
    {
        id: 'riddle_149', type: 'choice', title: 'ЗАГАДКА 149: АКУСТИЧЕСКИЙ ЗАМОК',
        text: 'Дверь открывается только в тишине. Колокол звенел 3 раза, затем пауза 5 секунд. Когда нажимать рычаг?',
        options: [
            { text: 'Нажать во время 5-секундной паузы тишины', correct: true },
            { text: 'Нажать во время удара колокола', correct: false },
            { text: 'Нажимать непрерывно без остановки', correct: false }
        ]
    },
    {
        id: 'riddle_150', type: 'choice', title: 'ЗАГАДКА 150: АЛТАРЬ ЖЕРТВЫ БЕЗДНЕ',
        text: 'Финальная святыня. Подсказка: «Тот, кто вошёл, не выйдет, пока не оставит самое ценное»:',
        options: [
            { text: 'Положить на алтарь памятную вещь (семейное фото или пищевой талон)', correct: true },
            { text: 'Положить пустую гильзу от патрона', correct: false },
            { text: 'Ничего не оставлять и попытаться выбить дверь', correct: false }
        ]
    }
];




const PHYSICAL_MINIGAMES = [
    // 1. ПЕРЕПИЛИВАНИЕ / СРЕЗАНИЕ ЗАМКОВ (Кликайте/жмакайте по экрану/замку чтобы перепилить дужку!)
    {
        id: 'mg_cut_rust',
        type: 'lock_cut',
        title: 'РЖАВЫЙ НАВЕСНОЙ ЗАМОК',
        title_en: 'RUSTED PADLOCK',
        text: 'Створки гермозатвора скованы старым навесным замком «ЧАЗ». Металл источен сыростью. Нажимайте на экран или кнопку резки, чтобы перепилить дужку ножовкой!',
        text_en: 'The blast doors are locked with an old padlock. The metal is corroded by dampness. Tap or click rapidly on the screen to saw through the shackle!',
        clickPower: 8,
        target: 100
    },
    {
        id: 'mg_cut_chain',
        type: 'lock_cut',
        title: 'ТЯЖЕЛАЯ СТАЛЬНАЯ ЦЕПЬ',
        title_en: 'HEAVY STEEL CHAIN',
        text: 'Противопожарная решетка обмотана каленой якорной цепью. Быстро жмите на экран или кнопку, чтобы перекусить звенья гидравлическим болторезом!',
        text_en: 'The fire gate is wrapped in a heavy mooring chain. Rapidly tap or click to snap the chain links with bolt cutters!',
        clickPower: 7,
        target: 100
    },
    {
        id: 'mg_cut_vokhr',
        type: 'lock_cut',
        title: 'БРОНЕЗАМОК ВОХР',
        title_en: 'VOKHR ARMORED LOCK',
        text: 'Усиленный караульный замок с защитной титановой планкой. Требуется непрерывный распил ножовкой по металлу. Не сбавляйте темп!',
        text_en: 'Reinforced security lock with titanium guard plate. Continuous sawing required. Keep up the rapid pace!',
        clickPower: 6,
        target: 100
    },
    {
        id: 'mg_cut_cable',
        type: 'lock_cut',
        title: 'СИЛОВОЙ НАТЯЖНОЙ ТРОС',
        title_en: 'HIGH-TENSION CABLE',
        text: 'Гермозатвор заклинен сорванным тросом шахтного подъемника. Перепиливайте каленые стальные жилы быстрыми нажатиями!',
        text_en: 'The blast door is jammed by a snapped elevator winch cable. Saw through the hardened steel strands with rapid taps!',
        clickPower: 7,
        target: 100
    },
    {
        id: 'mg_cut_bio',
        type: 'lock_cut',
        title: 'ОКАМЕНЕВШИЙ НАРОСТ ПЛОТИ',
        title_en: 'PETRIFIED FLESH GROWTH',
        text: 'Хрящевая биомасса Самосбора залила ригели засова и окаменела. Наносите частые рубящие удары тесаком, чтобы расколоть нарост!',
        text_en: 'Samosbor cartilaginous biomass flooded the latch bolts and hardened. Deliver rapid slashing strikes to hack through the growth!',
        clickPower: 8,
        target: 100
    },

    // 2. ПЕРЕКУСЫВАНИЕ ПРОВОДОВ / РАЗМИНИРОВАНИЕ
    {
        id: 'mg_wire_solenoid',
        type: 'wire_cut',
        title: 'ЭЛЕКТРОМАГНИТНЫЙ ЗАМОК',
        title_en: 'ELECTROMAGNETIC LOCK',
        text: 'Инструкция электрика: «Питание соленоида идет по ЖЕЛТОМУ проводу. Красный активирует сирену, синий — детонатор разряда, зеленый — заземление». Перекусите провод соленоида!',
        text_en: 'Electrician manual: "Solenoid power runs through the YELLOW wire. Red triggers alarm siren, blue powers detonator, green is ground". Cut the solenoid wire!',
        wires: ['КРАСНЫЙ', 'СИНИЙ', 'ЖЕЛТЫЙ', 'ЗЕЛЕНЫЙ'],
        wires_en: ['RED', 'BLUE', 'YELLOW', 'GREEN'],
        destinations: ['СИРЕНА', 'ДЕТОНАТОР', 'СОЛЕНОИД (ЦЕЛЬ)', 'ЗАЗЕМЛЕНИЕ'],
        destinations_en: ['SIREN', 'DETONATOR', 'SOLENOID (TARGET)', 'GROUND'],
        correctWire: 2
    },
    {
        id: 'mg_wire_trap',
        type: 'wire_cut',
        title: 'РАСТЯЖКА СИСТЕМЫ ОХРАНЫ',
        title_en: 'DEFENSE TRIPWIRE',
        text: 'Схема разминирования: «Для безопасного обесточивания ловушки перекусите СИНИЙ провод деактивации. Красный замкнет запал!»',
        text_en: 'Defusal schematic: "To safely disarm the explosive latch, cut the BLUE bypass line. Red will trip the fuse!"',
        wires: ['КРАСНЫЙ', 'СИНИЙ', 'БЕЛЫЙ', 'ЧЕРНЫЙ'],
        wires_en: ['RED', 'BLUE', 'WHITE', 'BLACK'],
        destinations: ['ЗАПАЛ', 'ДЕАКТИВАЦИЯ (ЦЕЛЬ)', 'КОНДЕНСАТОР', 'КОРПУС'],
        destinations_en: ['FUSE', 'DISARM (TARGET)', 'CAPACITOR', 'CHASSIS'],
        correctWire: 1
    },
    {
        id: 'mg_wire_barrier',
        type: 'wire_cut',
        title: 'СИЛОВОЙ БАРЬЕР ШЛЮЗА',
        title_en: 'AIRLOCK FORCE BARRIER',
        text: 'Аварийный протокол: «Трансформатор барьера запитан через КРАСНЫЙ высоковольтный ввод. Перекусите его для отключения поля».',
        text_en: 'Emergency protocol: "The force field transformer is fed by the RED high-voltage input. Sever it to collapse the barrier".',
        wires: ['КРАСНЫЙ', 'ЖЕЛТЫЙ', 'ЗЕЛЕНЫЙ', 'СИНИЙ'],
        wires_en: ['RED', 'YELLOW', 'GREEN', 'BLUE'],
        destinations: ['ТРАНСФОРМАТОР (ЦЕЛЬ)', 'СИГНАЛИЗАТОР', 'РЕЗЕРВНАЯ ШИНА', 'ЗАЩИТНОЕ РЕЛЕ'],
        destinations_en: ['TRANSFORMER (TARGET)', 'ALARM', 'STANDBY BUS', 'SAFETY RELAY'],
        correctWire: 0
    },
    {
        id: 'mg_wire_relay',
        type: 'wire_cut',
        title: 'РЕЛЕ САМОСБОРА',
        title_en: 'SAMOSBOR RELAY JUNCTION',
        text: 'Журнал дежурного: «Контур аварийной герметизации шунтируется через ЗЕЛЕНУЮ шину. Разорвите ее кусачками».',
        text_en: 'Duty log: "Airlock sealing loop is shunted via the GREEN busbar. Snip it with wire cutters".',
        wires: ['СЕРЫЙ', 'ЗЕЛЕНЫЙ', 'КОРИЧНЕВЫЙ', 'СИНИЙ'],
        wires_en: ['GRAY', 'GREEN', 'BROWN', 'BLUE'],
        destinations: ['ДАТЧИК ДАВЛЕНИЯ', 'ШУНТ ГЕРМЕТИЗАЦИИ (ЦЕЛЬ)', 'ТЕРМОПАРА', 'СИЛОВОЙ КОНТАКТОР'],
        destinations_en: ['PRESSURE SENSOR', 'SEALING SHUNT (TARGET)', 'THERMOCOUPLE', 'POWER CONTACTOR'],
        correctWire: 1
    },

    // 3. ВЕНТИЛЬ СБРОСА ДАВЛЕНИЯ
    {
        id: 'mg_valve_steam',
        type: 'valve_turn',
        title: 'СБРОС ПЕРЕГРЕТОГО ПАРА',
        title_en: 'SUPERHEATED STEAM PURGE',
        text: 'Гидрозатвор заблокирован давлением 160 kPa. Вращайте маховик вентиля нажатиями, чтобы стравить пар до нуля!',
        text_en: 'Airlock is locked by 160 kPa pressure. Rotate the valve wheel with rapid turns to bleed steam down to 0 kPa!',
        startPressure: 160,
        step: 20
    },
    {
        id: 'mg_valve_chlorine',
        type: 'valve_turn',
        title: 'ПРОДУВКА ХЛОРНОЙ МАГИСТРАЛИ',
        title_en: 'CHLORINE LINE FLUSH',
        text: 'В шлюзе скопился тяжелый хлор. Откройте продувочный клапан быстрыми оборотами маховика до сброса давления!',
        text_en: 'Toxic chlorine gas trapped in airlock. Crank the purge valve open until pressure equalizes!',
        startPressure: 140,
        step: 20
    },
    {
        id: 'mg_valve_hydraulic',
        type: 'valve_turn',
        title: 'РУЧНОЙ ГИДРОНАСОС',
        title_en: 'HYDRAULIC MANUAL PUMP',
        text: 'Защитная бронеплита опущена. Вращайте вентиль насоса, чтобы сбросить гидрозамок затвора!',
        text_en: 'Blast plate is locked down. Rotate the hydraulic relief valve to release the deadbolts!',
        startPressure: 180,
        step: 25
    },

    // 4. НАСТРОЙКА РЕЗОНАНСНОЙ ЧАСТОТЫ
    {
        id: 'mg_freq_radio',
        type: 'frequency_tune',
        title: 'РАДИОМАЯК ВОХР',
        title_en: 'VOKHR RADIO BEACON',
        text: 'Поймайте несущую частоту радиоканала маяка (440 MHz). Подстройте сигнал кнопками [+/-] до точного совпадения!',
        text_en: 'Acquire carrier frequency of the beacon (440 MHz). Adjust tuning with [+/-] buttons until exact match!',
        targetFreq: 440,
        startFreq: 380,
        unit: 'MHz'
    },
    {
        id: 'mg_freq_sonar',
        type: 'frequency_tune',
        title: 'АКУСТИЧЕСКИЙ РЕЗОНАТОР',
        title_en: 'ACOUSTIC RESONATOR',
        text: 'Совместите частоту ультразвукового генератора (125 kHz) для разблокировки акустического пьезо-замка!',
        text_en: 'Align ultrasonic generator frequency (125 kHz) to unlock the acoustic piezo-latch!',
        targetFreq: 125,
        startFreq: 85,
        unit: 'kHz'
    }
];

// Логические шифры и калибровка напряжения
const LOGIC_MINIGAMES = [
    { id: 'mg_code_3', type: 'password', title: 'ШИФРОГРАММА ПАРТИИ', text: 'На терминале надпись: «Год великой закладки фундамента Жилого Блока №7». Код в архиве: 1984.', answer: '1984' },
    { id: 'mg_code_4', type: 'password', title: 'АВАРИЙНЫЙ ШЛЮЗ ГАЗА', text: 'Шифр замка: номера букв в слове Г-А-З (Г=4, А=1, З=9). Введите 4-значный код с ведущим нулем.', answer: '0419' },
    { id: 'mg_code_5', type: 'password', title: 'АРХИВНЫЙ КОД НКВД', text: 'Инструкция: «Первая цифра 7, каждая последующая на 2 меньше предыдущей (7, 5, 3, 1)».', answer: '7531' },
    { id: 'mg_code_6', type: 'password', title: 'ЯДЕРНЫЙ БЛОКИРАТОР', text: 'Умножьте 12 на 12 и прибавьте номер аварийного сектора (40). Введите 4-значный код (0184).', answer: '0184' },
    { id: 'mg_code_7', type: 'password', title: 'ПАСПОРТНЫЙ СТОЛ', text: 'Штамп на стене: «Прогрессия кратна трем: 3, 6, 9, затем 2 (остаток цикла)».', answer: '3692' },
    { id: 'mg_code_8', type: 'password', title: 'ШИФР КУЛЬТИСТОВ ПЛОТИ', text: 'Надпись кровью: «Число очей у трех пауков тумана и двух крыс (3*8 + 2*2 = 28)». Введите 4 цифры (0028).', answer: '0028' },
    { id: 'mg_code_9', type: 'password', title: 'ТЕЛЕТАЙП СВЯЗИ', text: 'В формуле резонанса: половина от 1000 минус 80. Полученное четырехзначное число (0420).', answer: '0420' },
    { id: 'mg_code_10', type: 'password', title: 'РЕАКТОРНЫЙ КОД', text: 'Шифр изотопа: 235 уран плюс номер этажа (15). Итоговое 4-значное число (0250).', answer: '0250' },
    { id: 'mg_code_11', type: 'password', title: 'ТЕРМИНАЛ ВОХР', text: 'Пароль караула: сумма квадратов 3 и 4 (9+16=25), повторенная дважды (2525).', answer: '2525' },
    { id: 'mg_code_12', type: 'password', title: 'ПЕЧАТЬ ЧЕРНОБОГА', text: 'Надпись на черном монолите: «Конец равен началу: 1, 0, 0, 1».', answer: '1001' },

    // Подстанции и калибровка напряжения
    { id: 'mg_9', type: 'voltage', title: 'ПОДСТАНЦИЯ: НИЗКИЙ ТОК', text: 'Откалибровать напряжение на 80W.', target: 80 },
    { id: 'mg_v_40', type: 'voltage', title: 'СЛАБОТОЧНЫЙ ЩИТОК', text: 'Откалибровать напряжение на 40W для запуска аварийного реле.', target: 40 },
    { id: 'mg_v_60', type: 'voltage', title: 'ОСВЕЩЕНИЕ СЕКТОРА', text: 'Откалибровать напряжение на 60W для включения прожекторов.', target: 60 },
    { id: 'mg_v_100', type: 'voltage', title: 'ТРАНСФОРМАТОР ТЕХБЛОКА', text: 'Откалибровать напряжение ровно на 100W.', target: 100 },
    { id: 'mg_v_120', type: 'voltage', title: 'СИЛОВАЯ МАГИСТРАЛЬ', text: 'Откалибровать напряжение на 120W для открытия электрогермодвери.', target: 120 }
];

// --- ГОЛОВОЛОМКИ ПОСТРОЕНИЯ ПУТИ А -> Б (ЭЛЕКТРИЧЕСТВО / ГАЗ / ЖИДКОСТЬ В СТИЛЕ ASCII) ---
const CIRCUIT_MINIGAMES = [
    // 1. ЭЛЕКТРИЧЕСТВО: СИЛОВАЯ ШИНА 380V (3x3)
    {
        id: 'mg_circuit_power_1',
        type: 'pipe_circuit',
        theme: 'power',
        title: 'КОММУТАЦИЯ СИЛОВОЙ ШИНЫ 380V',
        title_en: '380V POWER BUS COMMUTATION',
        text: 'Силовая цепь питания гермозатвора разомкнута. Вращайте блоки коммутатора нажатиями, чтобы соединить генератор [A] с соленоидом замка [B]!',
        text_en: 'The blast door power circuit is open. Click or tap commutator blocks to rotate them and connect Generator [A] to Lock Solenoid [B]!',
        startLabel: 'ГЕН-380V',
        startLabel_en: 'GEN-380V',
        endLabel: 'СОЛЕНОИД',
        endLabel_en: 'SOLENOID',
        R: 3, C: 3,
        startR: 0, startC: 0, startDir: 8,
        endR: 2, endC: 2, endDir: 2,
        solved: [
            [10, 12,  5],
            [ 5,  5,  6],
            [ 6,  3, 10]
        ]
    },
    // 2. ГАЗ: ДЕГАЗАЦИЯ ШЛЮЗА (3x3)
    {
        id: 'mg_circuit_gas_1',
        type: 'pipe_circuit',
        theme: 'gas',
        title: 'МАГИСТРАЛЬ ДЕГАЗАЦИИ ШЛЮЗА',
        title_en: 'AIRLOCK DECONTAMINATION GAS LINE',
        text: 'Шлюз блокирован датчиком токсичности. Поверните трубопроводы нажатиями, чтобы провести нейтрализующий газ от баллона [A] к форсункам шлюза [B]!',
        text_en: 'Airlock is locked by toxicity sensors. Rotate the pipelines to route decontaminant gas from Cylinder [A] to Sprinklers [B]!',
        startLabel: 'БАЛЛОН-ГАЗ',
        startLabel_en: 'CYLINDER',
        endLabel: 'ФОРСУНКИ',
        endLabel_en: 'NOZZLES',
        R: 3, C: 3,
        startR: 0, startC: 0, startDir: 8,
        endR: 2, endC: 2, endDir: 2,
        solved: [
            [10, 10, 12],
            [ 5,  6,  5],
            [ 3, 10,  3]
        ]
    },
    // 3. ЖИДКОСТЬ: ГИДРОПРИВОД ЗАТВОРА (3x3)
    {
        id: 'mg_circuit_fluid_1',
        type: 'pipe_circuit',
        theme: 'fluid',
        title: 'ГИДРОПРИВОД ГЕРМОЗАТВОРА',
        title_en: 'HYDRAULIC ACTUATOR LINE',
        text: 'Гидравлические цилиндры опечатаны без давления. Соберите замкнутый трубопровод от насоса высокого давления [A] к поршням затвора [B]!',
        text_en: 'Hydraulic rams lack pressure. Align the high-pressure pipeline from Hydraulic Pump [A] to Blast Pistons [B]!',
        startLabel: 'НАСОС',
        startLabel_en: 'PUMP',
        endLabel: 'ПОРШНИ',
        endLabel_en: 'PISTONS',
        R: 3, C: 3,
        startR: 0, startC: 0, startDir: 8,
        endR: 2, endC: 2, endDir: 2,
        solved: [
            [14, 10, 12],
            [ 5, 15,  5],
            [ 3, 11, 10]
        ]
    },
    // 4. ЭЛЕКТРИЧЕСТВО: РЕЗЕРВНЫЙ ТРАНСФОРМАТОР (3x3)
    {
        id: 'mg_circuit_power_2',
        type: 'pipe_circuit',
        theme: 'power',
        title: 'РЕЗЕРВНЫЙ ТРАНСФОРМАТОР ПОДСТАНЦИИ',
        title_en: 'SUBSTATION BACKUP TRANSFORMER',
        text: 'Реле освещения и привода аварийной секции обесточено. Вращайте распределительные клеммы, чтобы замкнуть контур от ввода [A] к реле [B]!',
        text_en: 'The backup power loop is severed. Rotate the terminal blocks to close the circuit from Feed [A] to Relay [B]!',
        startLabel: 'ВВОД-A',
        startLabel_en: 'FEED-A',
        endLabel: 'РЕЛЕ-B',
        endLabel_en: 'RELAY-B',
        R: 3, C: 3,
        startR: 0, startC: 0, startDir: 8,
        endR: 2, endC: 2, endDir: 2,
        solved: [
            [10, 12,  5],
            [ 5, 15, 12],
            [ 6,  3, 10]
        ]
    },
    // 5. ГАЗ: СБРОС ХЛОРА САМОСБОРА (3x3)
    {
        id: 'mg_circuit_gas_2',
        type: 'pipe_circuit',
        theme: 'gas',
        title: 'СБРОС ХЛОРА В ВЕНТШАХТУ',
        title_en: 'CHLORINE PURGE EXHAUST',
        text: 'Магистраль перегружена едким газом. Проложите аварийный обводной путь от аварийного клапана [A] к вытяжной вентшахте [B]!',
        text_en: 'Vent line clogged with caustic chlorine. Construct a bypass path from Relief Valve [A] to Exhaust Shaft [B]!',
        startLabel: 'КЛАПАН',
        startLabel_en: 'VALVE',
        endLabel: 'ШАХТА-B',
        endLabel_en: 'SHAFT-B',
        R: 3, C: 3,
        startR: 0, startC: 0, startDir: 8,
        endR: 2, endC: 2, endDir: 2,
        solved: [
            [10, 12,  5],
            [ 6,  9,  5],
            [ 3, 10, 10]
        ]
    },
    // 6. ЖИДКОСТЬ: ОХЛАДИТЕЛЬ РЕАКТОРА (4x3)
    {
        id: 'mg_circuit_fluid_2',
        type: 'pipe_circuit',
        theme: 'fluid',
        title: 'КОНТУР ОХЛАЖДЕНИЯ АКТИВНОЙ ЗОНЫ',
        title_en: 'REACTOR CORE COOLANT LOOP',
        text: 'Температура теплоносителя критическая. Соедините теплообменник [A] с рубашкой охлаждения [B] через секцию 4x3!',
        text_en: 'Coolant temperature critical. Route primary coolant from Exchanger [A] to Cooling Jacket [B] across the 4x3 grid!',
        startLabel: 'ОБМЕННИК',
        startLabel_en: 'EXCHANGER',
        endLabel: 'РЕАКТОР',
        endLabel_en: 'REACTOR',
        R: 3, C: 4,
        startR: 0, startC: 0, startDir: 8,
        endR: 2, endC: 3, endDir: 2,
        solved: [
            [10, 10, 12,  5],
            [ 5,  6,  9,  6],
            [ 3,  3, 10, 10]
        ]
    }
];

const MINIGAME_POOL = [
    ...CIRCUIT_MINIGAMES,
    ...PHYSICAL_MINIGAMES,
    ...LOGIC_MINIGAMES,
    ...RIDDLES_150
];

const BASE_MONSTERS = [
    { id: "m_1", minFloor: 0, name: "Плесень-ползун", hp: 10, dmg: 2, reward: 1, xp: 5, img: "m_mold.png", lore: "Простейшая форма жизни." },
    { id: "m_2", minFloor: 0, name: "Слизневик", hp: 14, dmg: 3, reward: 2, xp: 8, img: "m_slime.png", lore: "Сгусток токсичной слизи." },
    { id: "m_3", minFloor: 0, name: "Ржавый паразит", hp: 17, dmg: 4, reward: 3, xp: 12, img: "m_parasite.png", lore: "Насекомое-переросток из вентиляции." },
    { id: "m_rat", minFloor: 0, name: "Чумная крыса", hp: 12, dmg: 3, reward: 2, xp: 7, img: "m_pig.png", lore: "Переносит туманную заразу в катакомбах." },
    { id: "m_larva", minFloor: 0, name: "Личинка Самосбора", hp: 16, dmg: 4, reward: 3, xp: 10, img: "m_worm.png", lore: "Пульсирует в трещинах бетонных стен." },
    { id: "m_4", minFloor: 0, name: "Трубный трупоед", hp: 22, dmg: 5, reward: 4, xp: 15, img: "m_corpse.png", lore: "Питается останками сталкеров." },
    { id: "m_crazed", minFloor: 0, name: "Обезумевший жилец", hp: 26, dmg: 5, reward: 5, xp: 18, img: "m_madman.png", lore: "Разум уничтожен сыростью и туманом." },
    { id: "m_5", minFloor: 1, name: "Обезумевший ликвидатор", hp: 45, dmg: 10, reward: 8, xp: 20, img: "m_madman.png", lore: "Бродит по коридорам." },
    { id: "m_6", minFloor: 2, name: "Туманный утопленник", hp: 60, dmg: 12, reward: 10, xp: 25, img: "m_drowned.png", lore: "Пахнет хлоркой." },
    { id: "m_7", minFloor: 3, name: "Безглазый конвоир", hp: 80, dmg: 15, reward: 12, xp: 35, img: "m_guard.png", lore: "Бывший сотрудник Партии." },
    { id: "m_8", minFloor: 4, name: "Червеобразный нарост", hp: 90, dmg: 18, reward: 15, xp: 45, img: "m_worm.png", lore: "Пульсирующая биомасса." },
    { id: "m_9", minFloor: 5, name: "Мясной культист", hp: 110, dmg: 22, reward: 18, xp: 55, img: "m_cultist.png", lore: "Поклоняется Самосбору." },
    { id: "m_10", minFloor: 6, name: "Адепт Чернобога", hp: 130, dmg: 25, reward: 22, xp: 70, img: "m_adept.png", lore: "Общается с туманом." },
    { id: "m_11", minFloor: 7, name: "Паук-арматурщик", hp: 150, dmg: 30, reward: 25, xp: 85, img: "m_spider.png", lore: "Из бетона и стали." },
    { id: "m_12", minFloor: 8, name: "Гончая Тумана", hp: 180, dmg: 35, reward: 30, xp: 100, img: "m_hound.png", lore: "Быстрая тварь." },
    { id: "m_13", minFloor: 9, name: "Мутировавший сварщик", hp: 210, dmg: 40, reward: 35, xp: 120, img: "m_welder.png", lore: "Баллон в спине." },
    { id: "m_14", minFloor: 10, name: "Свинорыл", hp: 250, dmg: 45, reward: 40, xp: 140, img: "m_pig.png", lore: "Мутация повара." },
    { id: "m_15", minFloor: 11, name: "Некро-сантехник", hp: 280, dmg: 50, reward: 45, xp: 160, img: "m_plumber.png", lore: "С разводным ключом." },
    { id: "m_16", minFloor: 12, name: "Зараженный Ликвидатор", hp: 320, dmg: 55, reward: 55, xp: 180, img: "m_liquidator.png", lore: "Зачищал этажи." },
    { id: "m_17", minFloor: 13, name: "Токсичный плевун", hp: 350, dmg: 60, reward: 65, xp: 210, img: "m_spitter.png", lore: "Плюется слизью." },
    { id: "m_18", minFloor: 14, name: "Бронированный мясник", hp: 400, dmg: 65, reward: 75, xp: 240, img: "m_butcher.png", lore: "Панцирь из цемента." },
    { id: "m_19", minFloor: 15, name: "Ходячий улей слизи", hp: 450, dmg: 70, reward: 85, xp: 280, img: "m_hive.png", lore: "Улей паразитов." },
    { id: "m_20", minFloor: 16, name: "Проповедник Бетона", hp: 500, dmg: 80, reward: 100, xp: 320, img: "m_preacher.png", lore: "Читает мантры." },
    { id: "m_21", minFloor: 17, name: "Искаженный дезертир", hp: 550, dmg: 90, reward: 115, xp: 360, img: "m_deserter.png", lore: "Заблудился." },
    { id: "m_22", minFloor: 18, name: "Амальгама плоти", hp: 620, dmg: 100, reward: 130, xp: 400, img: "m_amalgam.png", lore: "Слияние тел." },
    { id: "m_23", minFloor: 19, name: "Гигантская сколопендра", hp: 700, dmg: 110, reward: 150, xp: 450, img: "m_centipede.png", lore: "Обитатель шахт." },
    { id: "m_24", minFloor: 20, name: "Биомеханический страж", hp: 800, dmg: 125, reward: 180, xp: 520, img: "m_biomech.png", lore: "Проект Партии." },
    { id: "m_25", minFloor: 21, name: "Пожиратель фильтров", hp: 900, dmg: 140, reward: 210, xp: 600, img: "m_eater.png", lore: "Охотится за углем." },
    { id: "m_26", minFloor: 22, name: "Тень Самосбора", hp: 1050, dmg: 160, reward: 250, xp: 700, img: "m_shadow.png", lore: "Поглощает свет." },
    { id: "m_27", minFloor: 23, name: "Сросшиеся близнецы", hp: 1200, dmg: 180, reward: 300, xp: 850, img: "m_twins.png", lore: "Два тела — разум один." },
    { id: "m_28", minFloor: 24, name: "Жрец Кровавого Цемента", hp: 1400, dmg: 210, reward: 350, xp: 1000, img: "m_priest.png", lore: "Шепот сводит с ума." },
    { id: "m_29", minFloor: 25, name: "Архитектор плоти", hp: 1650, dmg: 250, reward: 420, xp: 1250, img: "m_architect.png", lore: "Лепит стены из останков." },
    { id: "m_30", minFloor: 26, name: "Истинный обитатель Тумана", hp: 2000, dmg: 300, reward: 550, xp: 1600, img: "m_true.png", lore: "Абсолютный кошмар." }
];


function getBossForFloor(f) {
    const storyBosses = {
        0: { name: "СТРАЖ ШАХТЫ ЛИФТА [БОСС]", hp: 70, dmg: 7, reward: 80, xp: 150, img: "m_guard.png", lore: "[ДНЕВНИК]: Страж шахты лифта повержен (70 HP). Доступ к подъёмнику открыт." },
        1: { name: "ГИДРАВЛИЧЕСКИЙ ТРУПОРЕЗ [БОСС ЭТ.1]", hp: 800, dmg: 15, reward: 220, xp: 550, img: "m_rat.png", lore: "[ДНЕВНИК]: Гидравлический трупорез повержен (800 HP). Путь на 2-й этаж свободен." },
        2: { name: "КИСЛОТНЫЙ УТОПЛЕННИК [БОСС ЭТ.2]", hp: 950, dmg: 19, reward: 300, xp: 750, img: "m_slime.png", lore: "[ДНЕВНИК]: Кислотный утопленник повержен (950 HP). Стоки очищены." },
        3: { name: "КОТЕЛЬНЫЙ ИФРИТ [БОСС ЭТ.3]", hp: 1100, dmg: 23, reward: 400, xp: 1000, img: "m_hive.png", lore: "[ДНЕВНИК]: Котельный ифрит рассеян (1100 HP). Паровой коллектор пройден." },
        4: { name: "ОТСТОЙНЫЙ МЯСОРОД [БОСС ЭТ.4]", hp: 1300, dmg: 27, reward: 520, xp: 1300, img: "m_flesh.png", lore: "[ДНЕВНИК]: Отстойный мясород уничтожен (1300 HP). Доступ к логову Смотрителя открыт." },
        5: { name: "СМОТРИТЕЛЬ СЛИЗИ [РЕЙД-БОСС]", hp: 1500, dmg: 32, reward: 650, xp: 1600, img: "boss_slime.png", lore: "[ДНЕВНИК]: Смотритель пал (1500 HP)." },
        10: { name: "АРХИВАРИУС [РЕЙД-БОСС]", hp: 9000, dmg: 65, reward: 1400, xp: 3000, img: "boss_arch.png", lore: "[ДНЕВНИК]: Самосбор — обновление здания." },
        15: { name: "ЖИВОЙ РЕАКТОР [РЕЙД-БОСС]", hp: 15000, dmg: 110, reward: 2400, xp: 6000, img: "boss_reactor.png", lore: "[ДНЕВНИК]: Ядро остыло." },
        20: { name: "КОМЕНДАНТ БЛОКА [РЕЙД-БОСС]", hp: 24000, dmg: 160, reward: 4000, xp: 10000, img: "boss_com.png", lore: "[ДНЕВНИК]: Комендант мертв." },
        30: { name: "ЧЕРНОБОГ [ФИНАЛ]", hp: 45000, dmg: 350, reward: 10000, xp: 30000, img: "boss_final.png", lore: "[ДНЕВНИК]: Цикл разорван." }
    };
    if (storyBosses[f]) return storyBosses[f];
    return { name: `АНОМАЛИЯ [РЕЙД ЭТ.${f}]`, hp: 1500 + (f * 600), dmg: 25 + (f * 6), reward: 250 + (f * 20), xp: 600 + (f * 120), img: "m_hive.png", lore: `[ДНЕВНИК]: Путь на этаж ${f+1} очищен.` };
}

const FLOOR_CONFIGS = {
    0: {
        title: "Жилой Блок и Катакомбы",
        keys: ['quest_boltcutter', 'quest_battery', 'quest_red_card', 'quest_fuse'],
        elevatorKeys: ['quest_lift_repair', 'quest_lift_buttons', 'quest_lift_wire'],
        elevatorHint: "ЛИФТ РАЗБИТ. Нужны: Ремкомплект лифта, Блок кнопок, Провод генератора."
    },
    1: {
        title: "Технический шурф гидросистемы",
        keys: ['quest_wrench_heavy', 'quest_pressure_valve', 'quest_boltcutter', 'quest_fuse'],
        elevatorKeys: ['quest_wrench_heavy', 'quest_pressure_valve'],
        elevatorHint: "ПЕРЕКРЫТИЕ ГИДРАВЛИКИ. Нужны: Тяжелый разводной ключ и Клапан сброса давления."
    },
    2: {
        title: "Станция очистки стоков",
        keys: ['quest_coagulant', 'quest_pipe_patch', 'quest_wrench_heavy', 'quest_battery'],
        elevatorKeys: ['quest_coagulant', 'quest_pipe_patch'],
        elevatorHint: "ПРОРЫВ КИСЛОТНОГО СТОКА. Нужны: Канистра коагулянта и Свинцовая заплата."
    },
    3: {
        title: "Аварийный коллектор пара",
        keys: ['quest_manometer', 'quest_boiler_crank', 'quest_coagulant', 'quest_red_card'],
        elevatorKeys: ['quest_manometer', 'quest_boiler_crank'],
        elevatorHint: "КЛАПАН СВЕРХДАВЛЕНИЯ ЗАКРЫТ. Нужны: Манометр высокого давления и Вентильная рукоять."
    },
    4: {
        title: "Нижний отстойник биомассы",
        keys: ['quest_slime_sample', 'quest_elevator_gear_1', 'quest_manometer', 'quest_fuse'],
        elevatorKeys: ['quest_elevator_gear_1'],
        elevatorHint: "ПРИВОД ЛЕБЕДКИ СЛОМАН. Нужна: Зубчатая шестерня лебедки (к логову Смотрителя Слизи)."
    },
    5: {
        title: "Приемная Спецархива Партии",
        keys: ['quest_punchcard_secret', 'quest_cipher_disc', 'quest_battery', 'quest_red_card'],
        elevatorKeys: ['quest_punchcard_secret'],
        elevatorHint: "ДОСТУП ОГРАНИЧЕН ПАРТИЕЙ. Нужна: Секретная перфокарта."
    },
    6: {
        title: "Шифрокабинет Политотдела",
        keys: ['quest_cipher_disc', 'quest_commissar_stamp', 'quest_punchcard_secret', 'quest_fuse'],
        elevatorKeys: ['quest_cipher_disc'],
        elevatorHint: "ШИФРОВАННЫЙ ШЛЮЗ. Нужен: Диск шифратора «Энигма-Х»."
    },
    7: {
        title: "Архив протоколов Самосбора",
        keys: ['quest_commissar_stamp', 'quest_magnetic_tape', 'quest_cipher_disc', 'quest_wrench_heavy'],
        elevatorKeys: ['quest_commissar_stamp'],
        elevatorHint: "РЕЖИМ ЧП. Нужна: Печать комиссара."
    },
    8: {
        title: "Фонотека спецвещания",
        keys: ['quest_magnetic_tape', 'quest_archive_keycard', 'quest_commissar_stamp', 'quest_battery'],
        elevatorKeys: ['quest_magnetic_tape'],
        elevatorHint: "АКУСТИЧЕСКИЙ БЛОКИРАТОР. Нужна: Бобина спецвещания."
    },
    9: {
        title: "Преддверие Спецхрана",
        keys: ['quest_archive_keycard', 'quest_elevator_cable_2', 'quest_magnetic_tape', 'quest_red_card'],
        elevatorKeys: ['quest_elevator_cable_2'],
        elevatorHint: "ОБРЫВ ТРОСОВ ЛИФТА. Нужен: Бронированный трос (к чертогу Архивариуса)."
    },
    10: {
        title: "Высоковольтная распределительная",
        keys: ['quest_coolant_rod', 'quest_highvolt_relay', 'quest_archive_keycard', 'quest_fuse'],
        elevatorKeys: ['quest_coolant_rod'],
        elevatorHint: "КОНТУР ПЕРЕГРЕТ. Нужен: Стержень охладителя."
    },
    11: {
        title: "Трансформаторный лабиринт",
        keys: ['quest_highvolt_relay', 'quest_copper_inductor', 'quest_coolant_rod', 'quest_battery'],
        elevatorKeys: ['quest_highvolt_relay'],
        elevatorHint: "ОБРЫВ СИЛОВОЙ ЦЕПИ. Нужен: Высоковольтное реле."
    },
    12: {
        title: "Генераторный зал глубокого залегания",
        keys: ['quest_copper_inductor', 'quest_dielectric_gloves', 'quest_highvolt_relay', 'quest_wrench_heavy'],
        elevatorKeys: ['quest_copper_inductor'],
        elevatorHint: "МАГНИТНАЯ БЛОКИРОВКА. Нужна: Медная катушка индуктивности."
    },
    13: {
        title: "Охлаждающий контур жидкого свинца",
        keys: ['quest_dielectric_gloves', 'quest_lead_baffle', 'quest_copper_inductor', 'quest_red_card'],
        elevatorKeys: ['quest_dielectric_gloves'],
        elevatorHint: "УТЕЧКА ВЫСОКОГО ТОКА. Нужен: Диэлектрический изолятор."
    },
    14: {
        title: "Шахта Живого Реактора",
        keys: ['quest_lead_baffle', 'quest_elevator_motor_3', 'quest_dielectric_gloves', 'quest_coolant_rod'],
        elevatorKeys: ['quest_elevator_motor_3'],
        elevatorHint: "ДВИГАТЕЛЬ ЛИФТА СГОРЕЛ. Нужен: Электропривод лифта (к Живому Реактору)."
    },
    15: {
        title: "Передовой гарнизон ВОХР",
        keys: ['quest_vokhr_token', 'quest_officer_cipher', 'quest_lead_baffle', 'quest_fuse'],
        elevatorKeys: ['quest_vokhr_token'],
        elevatorHint: "КАРАУЛЬНЫЙ ПОСТ ВОХР. Нужен: Жетон старшины ВОХР."
    },
    16: {
        title: "Казарменный блокпост «Красный угол»",
        keys: ['quest_officer_cipher', 'quest_decon_filter', 'quest_vokhr_token', 'quest_battery'],
        elevatorKeys: ['quest_officer_cipher'],
        elevatorHint: "ШТАБНОЙ КОДОВЫЙ ЗАМОК. Нужен: Блокнот с шифрами взвода."
    },
    17: {
        title: "Станция армейской дегазации",
        keys: ['quest_decon_filter', 'quest_brass_keys', 'quest_officer_cipher', 'quest_red_card'],
        elevatorKeys: ['quest_decon_filter'],
        elevatorHint: "ЗОНА ЗАРАЖЕНИЯ ЗАБЛОКИРОВАНА. Нужен: Дегазационный фильтр."
    },
    18: {
        title: "Штрафной изолятор и карцеры",
        keys: ['quest_brass_keys', 'quest_commandant_seal', 'quest_decon_filter', 'quest_vokhr_token'],
        elevatorKeys: ['quest_brass_keys'],
        elevatorHint: "ТЮРЕМНЫЕ РЕШЕТКИ. Нужна: Связка латунных ключей."
    },
    19: {
        title: "Штаб Коменданта Блока",
        keys: ['quest_commandant_seal', 'quest_elevator_hydraulic_4', 'quest_brass_keys', 'quest_officer_cipher'],
        elevatorKeys: ['quest_elevator_hydraulic_4'],
        elevatorHint: "ГИДРАВЛИКА КЛЕТИ СОРВАНА. Нужен: Гидроцилиндр клети (к цитадели Коменданта)."
    },
    20: {
        title: "Мясные катакомбы первого круга",
        keys: ['quest_meat_relic', 'quest_bone_chisel', 'quest_commandant_seal', 'quest_fuse'],
        elevatorKeys: ['quest_meat_relic'],
        elevatorHint: "ПЛОТЬ СРОСЛАСЬ С ДВЕРЬЮ. Нужен: Окаменевший мясной нарост."
    },
    21: {
        title: "Костяная часовня",
        keys: ['quest_bone_chisel', 'quest_ritual_chalice', 'quest_meat_relic', 'quest_battery'],
        elevatorKeys: ['quest_bone_chisel'],
        elevatorHint: "РИТУАЛЬНАЯ ПЛОМБА. Нужен: Костяное зубило сектантов."
    },
    22: {
        title: "Колодец поглощения",
        keys: ['quest_ritual_chalice', 'quest_cult_psalter', 'quest_bone_chisel', 'quest_red_card'],
        elevatorKeys: ['quest_ritual_chalice'],
        elevatorHint: "ЖЕРТВЕННЫЙ АЛТАРЬ. Нужна: Чаша крови тумана."
    },
    23: {
        title: "Зал шепчущих стен",
        keys: ['quest_cult_psalter', 'quest_flesh_key', 'quest_ritual_chalice', 'quest_meat_relic'],
        elevatorKeys: ['quest_cult_psalter'],
        elevatorHint: "ГОЛОСА ТРЕБУЮТ СЛОВО. Нужен: Псалтырь Неизбежного Тумана."
    },
    24: {
        title: "Врата Преображения",
        keys: ['quest_flesh_key', 'quest_elevator_seal_5', 'quest_cult_psalter', 'quest_bone_chisel'],
        elevatorKeys: ['quest_elevator_seal_5'],
        elevatorHint: "ВРАТА ОПЛЕТЕНЫ МЯСОМ. Нужен: Очистительный знак лифта (к глубинам Бездны)."
    },
    25: {
        title: "Пространственный разлом",
        keys: ['quest_singularity_core', 'quest_black_prism', 'quest_flesh_key', 'quest_battery'],
        elevatorKeys: ['quest_singularity_core'],
        elevatorHint: "ВРЕМЕННОЙ ПАРАДОКС. Нужен: Сгусток времени."
    },
    26: {
        title: "Зеркальный лабиринт бетона",
        keys: ['quest_black_prism', 'quest_master_blueprint', 'quest_singularity_core', 'quest_red_card'],
        elevatorKeys: ['quest_black_prism'],
        elevatorHint: "ИСКАЖЕННОЕ ОТРАЖЕНИЕ. Нужна: Призма черного стекла."
    },
    27: {
        title: "Зал забытых строителей",
        keys: ['quest_master_blueprint', 'quest_reality_anchor', 'quest_black_prism', 'quest_fuse'],
        elevatorKeys: ['quest_master_blueprint'],
        elevatorHint: "ТАЙНА ЗОДЧИХ. Нужен: Истинный чертеж Гигахрущевки."
    },
    28: {
        title: "Сердцевина первородного Тумана",
        keys: ['quest_reality_anchor', 'quest_chernobog_key', 'quest_master_blueprint', 'quest_singularity_core'],
        elevatorKeys: ['quest_reality_anchor'],
        elevatorHint: "РАЗРУШЕНИЕ МАТЕРИИ. Нужен: Якорь реальности."
    },
    29: {
        title: "Врата в Чертог Чернобога",
        keys: ['quest_chernobog_key', 'quest_elevator_final_key', 'quest_reality_anchor', 'quest_black_prism'],
        elevatorKeys: ['quest_elevator_final_key'],
        elevatorHint: "ТОЧКА НЕВОЗВРАТА. Нужен: Ключ Бездны (для спуска к Чернобогу на 30 этаж)."
    }
};

const RANDOM_EVENTS = [
    // --- ОПАСНОСТИ ОКРУЖЕНИЯ ---
    {
        id: 'meat_smell',
        title: 'ЗАПАХ СЫРОГО МЯСА',
        text: 'Резкий запах озона бьет в нос. Из темноты коридора доносится влажное хлюпанье. Самосбор где-то рядом...',
        choices: [
            { id: 'run', text: '[РИСК] Бежать обратно к шлюзу', chance: 0.7, winHp: 0, winLog: '> Вы успели захлопнуть за собой гермодверь.', failHp: -25, failLog: '> Тварь из тумана зацепила вас когтями! (-25 HP)' },
            { id: 'hide', text: 'Затаиться в вентиляционной нише', chance: 0.85, winHp: 0, winLog: '> Существо проползло мимо, не заметив вас.', failHp: -15, failLog: '> Ядовитые испарения обожгли дыхательные пути. (-15 HP)' }
        ]
    },
    {
        id: 'toxic_steam',
        title: 'СВИСТЯЩИЙ ПАРОВОЙ КЛАПАН',
        text: 'Труба лопнула прямо над головой. Белый раскаленный пар с запахом аммиака заливает проход!',
        choices: [
            { id: 'rush_through', text: '[РИСК] Проскочить сквозь струю пара', chance: 0.6, winHp: 0, winLog: '> Вы пригнулись и проскочили без ожогов!', failHp: -30, failLog: '> Пар обжег плечи и повредил маску! (-30 HP)' },
            { id: 'crawl', text: 'Ползти по мокрому бетону у пола', chance: 0.9, winHp: 0, winLog: '> Вы благополучно проползли под облаком пара.', failHp: -10, failLog: '> Горячая вода залила сапоги. (-10 HP)' }
        ]
    },
    {
        id: 'whispering_concrete',
        title: 'ШЕПОТ ИЗ ТРЕЩИН БЕТОНА',
        text: 'Шероховатые плиты стен тихо вибрируют. Голоса десятков погибших жильцов шепчут в голове забытые имена и формулы...',
        choices: [
            { id: 'listen_carefully', text: '[РИСК] Вслушаться в голоса стен', chance: 0.55, winXp: 45, winNotebook: '[ШЕПОТ СТЕН]: «Самосбор не имеет конца. Бетон помнит каждого, кто оставил след на полу».', winLog: '> Вы уловили древние знания блока! (+45 XP, запись в блокнот)', failHp: -20, failLog: '> Разум помутился от безумного шепота! (-20 HP)' },
            { id: 'recite_hymn', text: 'Громко читать устав Партии', winHp: 0, winLog: '> Голоса в голове отступили перед твердым словом закона.' }
        ]
    },

    // --- ИНТЕРАКТИВНЫЕ ДИАЛОГИ С NPC (ПЕРЕДНИЙ ПЛАН) ---
    {
        id: 'npc_stalker',
        title: 'ВСТРЕЧА: СТАЛКЕР ГЛЕБ',
        npc: { name: 'Сталкер Глеб', role: 'Ветеран глубоких вылазок', portrait: 'npc_stalker.png' },
        text: 'У самодельной печурки греется сталкер в потертом кожаном плаще и противогазе ГП-5.\n«Здорово, заключенный. Подсаживайся к теплу, пока Самосбор не накрыл блок. О чем поговорить хочешь?»',
        choices: [
            { id: 'gleb_lore', text: '1. «Расскажи, что творится на этих этажах»', nextNode: 'node_gleb_lore' },
            { id: 'gleb_boss', text: '2. «Как пробиться через запертый лифт?»', nextNode: 'node_gleb_boss' },
            { id: 'gleb_trade', text: '3. «Нужен инструмент для дверей» (Обмен)', nextNode: 'node_gleb_trade' },
            { id: 'leave', text: '4. «Бывай, Глеб. Мне пора дальше.»', winLog: '> Вы попрощались со сталкером.' }
        ],
        nodes: {
            node_gleb_lore: {
                title: 'ГЛЕБ: БАЙКИ О ТУМАНЕ',
                text: 'Глеб негромко хрипит через фильтр: «Гигахрущевка не имеет дна. Чем глубже спускаешься, тем меньше бетона и больше сырой плоти. На 10-м этаже архивы Партии, где директивы оживают. А на 15-м реактор пульсирует как сердце. Не суйся туда без тяжелой брони!»',
                choices: [
                    { id: 'gleb_lore_rec', text: '«Запишу это в блокнот. Что еще посоветуешь?»', winXp: 30, winNotebook: '[СТАЛКЕР ГЛЕБ]: «Самосбор — дыхание Гигахрущевки. Документы на 10 этаже живые, а реактор на 15 этаже бьется как сердце».', nextNode: 'node_gleb_main' },
                    { id: 'leave', text: '«Спасибо за предупреждение. Мне пора.»', winLog: '> Вы покинули стоянку сталкера.' }
                ]
            },
            node_gleb_boss: {
                title: 'ГЛЕБ: СОВЕТ ПО ЛИФТУ',
                text: '«Лифт на каждом этаже заклинило или опечатано. Ищи ключи и детали в технических нишах. А когда запустишь клеть — готовься к бою. Твари тумана чуют пуск лебедки со всего горизонта!»',
                choices: [
                    { id: 'gleb_back', text: '«Понятно. Вернемся к разговору.»', nextNode: 'node_gleb_main' },
                    { id: 'leave', text: '«Я готов к схватке. Бывай.»', winLog: '> Вы продолжили путь.' }
                ]
            },
            node_gleb_trade: {
                title: 'ГЛЕБ: ОБМЕН ХАБАРОМ',
                text: '«Могу отдать Предохранитель или Разводной ключ. Но даром в тумане ничего не бывает — гони 1 Брикет слизи или 50 талонов на фильтры».',
                choices: [
                    { id: 'gleb_buy_fuse', text: 'Отдать Брикет слизи -> получить Предохранитель', reqItem: 'food_ration', winQuestItem: 'quest_fuse', nextNode: 'node_gleb_traded' },
                    { id: 'gleb_buy_wrench', text: 'Отдать 50 талонов -> получить Тяжелый ключ', reqCost: 50, winQuestItem: 'quest_wrench_heavy', nextNode: 'node_gleb_traded' },
                    { id: 'gleb_back', text: '«Пока ничего не нужно.»', nextNode: 'node_gleb_main' }
                ]
            },
            node_gleb_traded: {
                title: 'ГЛЕБ: СДЕЛКА СОВЕРШЕНА',
                text: '«Держи железо. Пусть послужит. Не забывай менять угольные патроны вовремя!»',
                choices: [
                    { id: 'gleb_back', text: '«Еще пара вопросов...»', nextNode: 'node_gleb_main' },
                    { id: 'leave', text: '«Спасибо за помощь. До встречи.»', winLog: '> Сделка со сталкером завершена.' }
                ]
            },
            node_gleb_main: {
                title: 'ВСТРЕЧА: СТАЛКЕР ГЛЕБ',
                text: 'Глеб ворошит угли прутом: «Что еще тебя интересует, заключенный?»',
                choices: [
                    { id: 'gleb_lore', text: '1. «Расскажи о нижних этажах»', nextNode: 'node_gleb_lore' },
                    { id: 'gleb_trade', text: '2. «Давай поторгуем»', nextNode: 'node_gleb_trade' },
                    { id: 'leave', text: '3. «Пора в путь.»', winLog: '> Вы двинулись дальше.' }
                ]
            }
        }
    },
    {
        id: 'npc_liquidator',
        title: 'ВСТРЕЧА: РАНЕНЫЙ ЛИКВИДАТОР',
        npc: { name: 'Ликвидатор Семен', role: 'Штурмовая группа зачистки', portrait: 'npc_liquidator.png' },
        text: 'Тяжелый боец в освинцованной броне сидит у переборки. Стекло гермошлема покрыто гарью и трещинами, дыхание с тяжелым хрипом:\n«Брат... Нашу группу накрыло кислотным выбросом. Промывочный состав кончился. Помоги нейтрализовать ожог — я в долгу не останусь!»',
        choices: [
            { id: 'cure_liquidator', text: '1. Отдать Химикаты для дегазации (нужны Химикаты)', reqItem: 'mat_chem', winQuestItem: 'quest_red_card', nextNode: 'node_liq_cured' },
            { id: 'liq_tactics', text: '2. «Как пробивать броню мутантов в нижних блоках?»', nextNode: 'node_liq_tactics' },
            { id: 'loot_liquidator', text: '3. [РИСК] Обыскать карманы бойца', chance: 0.65, winLoot: 'clothes_guard_rare', winTalons: 40, winLog: '> Вы забрали форму ВОХР и 40 талонов.', failHp: -30, failLog: '> Ликвидатор отбился прикладом и сбил маску! (-30 HP)' },
            { id: 'leave', text: '4. Оставить бойца', winLog: '> Вы тихо удалились.' }
        ],
        nodes: {
            node_liq_cured: {
                title: 'ЛИКВИДАТОР: БЛАГОДАРНОСТЬ',
                text: 'Семен жадно вводит щелочной нейтрализатор через клапан шлема. Хрип утихает:\n«Уф-ф... Легче стало. Забирай мою Красную ключ-карту от армейских шлюзов, мне уже не до штурма. Держись подальше от открытого огня!»',
                choices: [
                    { id: 'liq_more', text: '«Расскажи о тактике зачистки»', winXp: 40, nextNode: 'node_liq_tactics' },
                    { id: 'leave', text: '«Поправляйся, боец.»', winLog: '> Вы помогли ликвидатору и получили ключ-карту.' }
                ]
            },
            node_liq_tactics: {
                title: 'ЛИКВИДАТОР: ТАКТИКА БОЯ',
                text: '«Целься точно в сочленения плит и дыхала. Когда тварь замахивается — сразу уходи в сторону, контратака после уклонения бьет вдвое больнее! И держи фильтр полным, в тумане реакция падает вдвое».',
                choices: [
                    { id: 'leave', text: '«Понял. Буду начеку!»', winXp: 25, winLog: '> Вы усвоили армейскую тактику боя.' }
                ]
            }
        }
    },
    {
        id: 'npc_scientist',
        title: 'ВСТРЕЧА: ПРОФЕССОР ШУХОВ',
        npc: { name: 'Проф. Шухов', role: 'Сектор прикладной физики Тумана', portrait: 'npc_scientist.png' },
        text: 'Сутулый ученый в запятнанном халате и круглых очках над респиратором исступленно чертит мелом формулы прямо на стене:\n«Они думают, Самосбор случаен! Глупцы! Это гиперболическая геометрия пространства! Хочешь взглянуть на расчеты или испытать экспериментальную сыворотку?»',
        choices: [
            { id: 'sci_formula', text: '1. «Что значат эти формулы на стене?»', nextNode: 'node_sci_formula' },
            { id: 'take_stim', text: '2. [РИСК] Принять экспериментальную сыворотку', chance: 0.55, winHp: 50, winXp: 60, winLog: '> Прилив сил! Разум обострился, здоровье восстановлено! (+50 HP, +60 XP)', failHp: -25, failLog: '> Препарат вызвал токсический шок! (-25 HP)' },
            { id: 'sci_trade_elec', text: '3. Предложить Электронику (нужна 1 Электроника)', reqItem: 'mat_electro', winQuestItem: 'quest_highvolt_relay', nextNode: 'node_sci_traded' },
            { id: 'leave', text: '4. Пройти мимо сумасшедшего', winLog: '> Вы оставили ученого наедине с формулами.' }
        ],
        nodes: {
            node_sci_formula: {
                title: 'ПРОФЕССОР: ТАЙНА ГИГАХРУЩЕВКИ',
                text: '«Стены не параллельны! Здание растет внутрь самого себя! Внизу, на тридцатом горизонте, находится точка абсолютной энтропии — Чернобог. Если откалибровать частоту подстанции на 80 или 120 ватт, гермозатворы подчиняются алгоритму!»',
                choices: [
                    { id: 'sci_notes', text: '«Записать частоты подстанции в блокнот.»', winNotebook: '[ПРОФЕССОР ШУХОВ]: «Гигахрущевка бесконечна внутрь себя. Точка энтропии на 30 этаже. Частоты реле: 80W и 120W».', winXp: 35, nextNode: 'node_sci_main' },
                    { id: 'leave', text: '«Звучит безумно. Я пошел.»', winLog: '> Вы продолжили путь.' }
                ]
            },
            node_sci_traded: {
                title: 'ПРОФЕССОР: ЭКСПЕРИМЕНТ',
                text: '«О-о, кремниевые чипы! Прекрасно! Вот, забирай Высоковольтное реле — с ним ты запитаешь распределительный щит лифта!»',
                choices: [
                    { id: 'leave', text: '«Благодарю, профессор.»', winLog: '> Вы получили Высоковольтное реле.' }
                ]
            },
            node_sci_main: {
                title: 'ВСТРЕЧА: ПРОФЕССОР ШУХОВ',
                text: 'Шухов поправляет запотевшие очки: «Ну что, готов проникнуть глубже в суть феномена?»',
                choices: [
                    { id: 'sci_trade_elec', text: 'Предложить Электронику', reqItem: 'mat_electro', winQuestItem: 'quest_highvolt_relay', nextNode: 'node_sci_traded' },
                    { id: 'leave', text: '«Мне пора идти.»', winLog: '> Вы покинули профессора.' }
                ]
            }
        }
    },
    {
        id: 'npc_vokhr',
        title: 'ВСТРЕЧА: МАЙОР БОРИСОВ',
        npc: { name: 'Майор Борисов', role: 'Комендатура ВОХР 7-го блока', portrait: 'npc_vokhr.png' },
        text: 'Офицер ВОХР с тяжелым шрамом на скуле держит руку на кобуре. Его фуражка со звездой запылена бетонной крошкой:\n«Стоять! Руки на виду! В блоке объявлен режим ЧП. Предъяви документы или докажи, что ты не заражен туманом!»',
        choices: [
            { id: 'vokhr_report', text: '1. «Я выполняю работы по ремонту лифта блока.»', nextNode: 'node_vokhr_order' },
            { id: 'vokhr_buy_pass', text: '2. Выкупить Жетон старшины ВОХР (120 т.)', reqCost: 120, winQuestItem: 'quest_vokhr_token', nextNode: 'node_vokhr_deal' },
            { id: 'vokhr_threat', text: '3. [РИСК] Попытаться разоружить майора', chance: 0.45, winLoot: 'weapon_shotgun_rare', winTalons: 80, winLog: '> Вы перехватили оружие майора и забрали патроны!', failHp: -35, failLog: '> Майор ударил рукоятью пистолета в челюсть! (-35 HP)' },
            { id: 'leave', text: '4. Медленно отступить в тень', winLog: '> Вы благополучно разошлись с патрулем.' }
        ],
        nodes: {
            node_vokhr_order: {
                title: 'МАЙОР БОРИСОВ: ПРИКАЗ',
                text: '«Ремонт лифта? Комендатура одобряет. Нижние сектора захвачены мутантами, связь со штабом потеряна. Вот тебе Блокнот с шифрами взвода. Используй его на кодовых терминалах, но упаси Партия разгласить секрет!»',
                choices: [
                    { id: 'vokhr_take_cipher', text: 'Принять Блокнот с шифрами взвода', winQuestItem: 'quest_officer_cipher', winXp: 50, winLog: '> Получен Блокнот с шифрами взвода (+50 XP).' },
                    { id: 'leave', text: '«Служу народу Гигахрущевки!»', winLog: '> Вы получили доступ к армейским терминалам.' }
                ]
            },
            node_vokhr_deal: {
                title: 'МАЙОР БОРИСОВ: ПРОПУСК',
                text: 'Майор пересчитывает талоны: «Держи жетон. С ним караульные пулеметы на блокпосту не откроют огонь на поражение. И не попадайся конвоирам на глаза».',
                choices: [
                    { id: 'leave', text: '«Благодарю за содействие.»', winLog: '> Вы получили Жетон старшины ВОХР.' }
                ]
            }
        }
    },
    {
        id: 'npc_cultist',
        title: 'ВСТРЕЧА: БРАТ ИОНА',
        npc: { name: 'Брат Иона', role: 'Глас Мясного Святилища', portrait: 'npc_cultist.png' },
        text: 'Человек в грубой мешковине, с маской из кости и горящими безумием глазами, монотонно раскачивается у стены, покрытой венами:\n«Ты слышишь зов?.. Плоть зовет плоть... Самосбор не убивает — он соединяет разорванный мир в единое целое... Принеси жертву Святилищу!»',
        choices: [
            { id: 'cult_listen', text: '1. «Что ждет внизу, в Чертоге Чернобога?»', nextNode: 'node_cult_lore' },
            { id: 'cult_offer_meat', text: '2. Пожертвовать Брикет слизи Святилищу', reqItem: 'food_ration', winQuestItem: 'quest_meat_relic', nextNode: 'node_cult_blessed' },
            { id: 'cult_ritual_key', text: '3. Выменять Живой ключ-симбиот (150 т.)', reqCost: 150, winQuestItem: 'quest_flesh_key', nextNode: 'node_cult_key' },
            { id: 'leave', text: '4. Бежать прочь от сектанта', winLog: '> Вы скрылись в глубине коридора.' }
        ],
        nodes: {
            node_cult_lore: {
                title: 'БРАТ ИОНА: ПРОРОЧЕСТВО',
                text: 'Иона шепчет, касаясь стены: «Чернобог — это Сердце Гигахрущевки. Он спит на тридцатом круге. Когда цикл замкнется, стены сожмутся, и все жильцы станут одним телом. Возьми Псалтырь Неизбежного Тумана, читай его, когда дрогнет дух!»',
                choices: [
                    { id: 'cult_take_book', text: 'Забрать Псалтырь Тумана', winQuestItem: 'quest_cult_psalter', winNotebook: '[ПРОРОЧЕСТВО ИОНЫ]: «Чернобог спит на 30 этаже. Самосбор стремится слить весь мир в единое живое тело».', winXp: 50, nextNode: 'node_cult_main' },
                    { id: 'leave', text: '«Жуткая ересь. Я ухожу.»', winLog: '> Вы покинули сектанта.' }
                ]
            },
            node_cult_blessed: {
                title: 'БРАТ ИОНА: БЛАГОСЛОВЕНИЕ',
                text: 'Сектант прижимает слизь к пульсирующей стене, и бетон жадно впитывает ее:\n«Святилище довольно! Прими Окаменевший мясной нарост — он откроет врата нижнего круга!»',
                choices: [
                    { id: 'leave', text: '«Забираю и ухожу.»', winLog: '> Вы получили Окаменевший мясной нарост.' }
                ]
            },
            node_cult_key: {
                title: 'БРАТ ИОНА: ЖИВОЙ КЛЮЧ',
                text: '«Он чувствует твою кровь... Не бойся, он не укусит, пока ты служишь Туману...»',
                choices: [
                    { id: 'leave', text: '«Главное, чтобы открывал гермозатвор.»', winLog: '> Вы получили Живой ключ-симбиот.' }
                ]
            },
            node_cult_main: {
                title: 'ВСТРЕЧА: БРАТ ИОНА',
                text: '«Святилище ждет твоих решений, странник...»',
                choices: [
                    { id: 'cult_offer_meat', text: 'Пожертвовать Брикет слизи', reqItem: 'food_ration', winQuestItem: 'quest_meat_relic', nextNode: 'node_cult_blessed' },
                    { id: 'leave', text: '«Хватит разговоров.»', winLog: '> Вы ушли.' }
                ]
            }
        }
    },
    {
        id: 'npc_archivist',
        title: 'ВСТРЕЧА: ГЛАВНЫЙ АРХИВИСТ',
        npc: { name: 'Главный Архивист', role: 'Хранитель грифа «Секретно»', portrait: 'npc_archivist.png' },
        text: 'Бледный человек с латунным моноклем и механическими пальцами перебирает сотни перфокарт:\n«Дело №7749... Приговорен к исправительным работам в подвалах... Чего вам, гражданин? Архив Партии закрыт на дезинфекцию!»',
        choices: [
            { id: 'arch_ask_records', text: '1. «Где найти документы на запуск лифта?»', nextNode: 'node_arch_records' },
            { id: 'arch_buy_card', text: '2. Выкупить Ключ-карту Архивариуса (100 т.)', reqCost: 100, winQuestItem: 'quest_archive_keycard', nextNode: 'node_arch_deal' },
            { id: 'arch_give_paper', text: '3. Передать найденные формулы НИИ', winQuestItem: 'quest_punchcard_secret', winXp: 40, nextNode: 'node_arch_accepted' },
            { id: 'leave', text: '4. Не мешать работе бюрократа', winLog: '> Вы покинули архив.' }
        ],
        nodes: {
            node_arch_records: {
                title: 'АРХИВИСТ: СЕКРЕТНЫЙ РЕЕСТР',
                text: '«Лифты контролируются перфокартами серии "Х". На шестом этаже шифрокабинет, на восьмом — фонотека. Держи Диск шифратора, без него кодовые замки не расшифровать!»',
                choices: [
                    { id: 'arch_take_disc', text: 'Взять Диск шифратора «Энигма-Х»', winQuestItem: 'quest_cipher_disc', winNotebook: '[АРХИВИСТ]: «Шифры Партии расшифровываются диском "Энигма-Х". Без перфокарт доступ к лифтам заблокирован».', winXp: 40, nextNode: 'node_arch_main' },
                    { id: 'leave', text: '«Спасибо за справку.»', winLog: '> Вы записали указания архивиста.' }
                ]
            },
            node_arch_deal: {
                title: 'АРХИВИСТ: ПРОПУСК ВЫДАН',
                text: '«Штамп поставлен. Ключ-карта активирована. Соблюдайте тишину в читальном зале!»',
                choices: [
                    { id: 'leave', text: '«Понял.»', winLog: '> Получена Ключ-карта Архивариуса.' }
                ]
            },
            node_arch_accepted: {
                title: 'АРХИВИСТ: ДОКУМЕНТ ПРИНЯТ',
                text: '«Ценные сведения. Взамен выдаю Секретную перфокарту с директивами спуска».',
                choices: [
                    { id: 'leave', text: '«Благодарю.»', winLog: '> Получена Секретная перфокарта.' }
                ]
            },
            node_arch_main: {
                title: 'ВСТРЕЧА: ГЛАВНЫЙ АРХИВИСТ',
                text: '«Гражданин, регламент не терпит задержек. Что еще?»',
                choices: [
                    { id: 'arch_buy_card', text: 'Выкупить Ключ-карту (100 т.)', reqCost: 100, winQuestItem: 'quest_archive_keycard', nextNode: 'node_arch_deal' },
                    { id: 'leave', text: '«Я уже ухожу.»', winLog: '> Вы покинули архив.' }
                ]
            }
        }
    },
    {
        id: 'npc_trader',
        title: 'ВСТРЕЧА: БАРЫГА ИЗ ТУМАНА',
        text: 'Незнакомец в потертом плаще сталкера светит фонариком: «Есть редкий хабар, заключенный. Показывай талоны, пока конвоиры не засекли».',
        choices: [
            { id: 'buy_weapon', text: 'Купить Редкий пистолет (150 т.)', reqCost: 150, winLoot: 'weapon_pistol_rare', winLog: '> Вы купили Редкий Пистолет Макарова.' },
            { id: 'buy_medkit', text: 'Купить Военную аптечку (50 т.)', reqCost: 50, winLoot: 'food_medkit', winLog: '> Вы купили Военную аптечку.' },
            { id: 'leave', text: 'Пройти мимо', winLog: '> Вы разошлись в тумане.' }
        ]
    },
    {
        id: 'npc_lifter',
        title: 'ВСТРЕЧА: СЛЕПОЙ ЛИФТЁР МАКАР',
        npc: { name: 'Дед Макар', role: 'Слепой лифтёр шахты', portrait: 'npc_lifter.png' },
        text: 'В полумраке шахты у разбитой клети сидит седой старик в засаленной телогрейке и поцарапанных сварочных очках. Он медленно поворачивает слепое лицо на звук ваших шагов:\n«Слышу поступь... Ты живой? Я уж думал, никто живой сюда больше не доберётся. Я старый слепой лифтёр Макар. Всю жизнь эти тросы смазывал, пока клеть не сорвалась. Лифт наш разбит вдребезги. Чтобы его починить и пустить клеть на нижние этажи, мне нужны три вещи: Ремкомплект лифта, Блок кнопок и Силовой провод генератора. Обыщи этаж, они где-то раскиданы в складах и щитках. Если подвернётся что-то похожее — тащи всё мне, я налажу клеть!»',
        choices: [
            { id: 'makar_quest_info', text: '1. «Где именно искать детали на этаже, дед?»', nextNode: 'node_makar_info' },
            { id: 'makar_repair', text: '2. «Я принёс запчасти! Почини клеть.»', nextNode: 'node_makar_check' },
            { id: 'makar_lore', text: '3. «Как ты выжил здесь в слепоте во время Самосбора?»', nextNode: 'node_makar_lore' },
            { id: 'leave', text: '4. «Я пойду искать детали. Держись тут.»', winLog: '> Вы оставили слепого лифтёра у шахты.' }
        ],
        nodes: {
            node_makar_info: {
                title: 'МАКАР: ГДЕ ИСКАТЬ ЗАПЧАСТИ',
                text: 'Старик стучит сухим мозолистым пальцем по кожуху редуктора:\n«Слушай память слепого: Ремкомплект лифта обычно лежит в опечатанных ящиках аварийной службы на технических складах. Блок кнопок срывали с диспетчерских пультов в коридорах. А силовой провод генератора торчит прямо из распределительных щитов и дизельных установок этажа. Сделай вылазки в неизведанные сектора, обшарь тайники — если подвернётся что-то похожее, тащи мне!»',
                choices: [
                    { id: 'makar_back', text: '«Понял, вернусь к разговору.»', nextNode: 'node_makar_main' },
                    { id: 'leave', text: '«Пошёл на поиски.»', winLog: '> Вы отправились на поиски деталей для лифта.' }
                ]
            },
            node_makar_check: {
                title: 'МАКАР: ОСМОТР ДЕТАЛЕЙ',
                text: 'Дед Макар протягивает загрубевшие, перепачканные солидолом ладони:\n«Давай сюда, ощупаю... Нам нужны сразу три детали: Ремкомплект лифта, Блок кнопок и Провод генератора. Всё собрал, сынок?»',
                choices: [
                    { 
                        id: 'makar_submit_parts', 
                        text: 'Сдать детали: Ремкомплект + Блок кнопок + Провод',
                        reqItems: ['quest_lift_repair', 'quest_lift_buttons', 'quest_lift_wire'],
                        winNotebook: '[СЛЕПОЙ ЛИФТЁР МАКАР]: Старик починил клеть подъемника E4. Дорога на нижние этажи открыта!',
                        winXp: 100,
                        winTalons: 50,
                        activateElevator: true,
                        nextNode: 'node_makar_repaired'
                    },
                    { id: 'makar_back', text: '«У меня пока не всё собрано. Вернусь позже.»', nextNode: 'node_makar_main' }
                ]
            },
            node_makar_repaired: {
                title: 'МАКАР: ЛИФТ ЗАПУЩЕН!',
                text: 'Старик ловко на ощупь затягивает клеммы, спаивает кабели и со щелчком врубает рубильник. Стальные тросы со звоном натягиваются, в шахте вспыхивают желтые сигнальные огни подъемника!\n«Ай молодец, сынок! Слышишь этот ровный гул? Лебедка снова дышит! Теперь лифт готов к спуску. Но будь начеку: при пуске клети сюда сползутся твари из тумана, приготовь оружие!»',
                choices: [
                    { id: 'leave', text: '«Спасибо, дед Макар! Я готов к спуску.»', winLog: '> Лифт успешно отремонтирован дедом Макаром!' }
                ]
            },
            node_makar_lore: {
                title: 'МАКАР: СУДЬБА В ШАХТЕ',
                text: '«Глаза мне выжгло кислотной гарью Самосбора ещё тридцать смен назад. Зато уши стали чуткими — я по скрипу бетона слышу, как твари крадутся по вентиляции за два пролёта. Здесь, у шахты, сквозняк правильный, туман не застаивается. Главное — гермошторку вовремя захлопнуть.»',
                choices: [
                    { id: 'makar_back', text: '«Удивительно... Вернемся к лифту.»', nextNode: 'node_makar_main' },
                    { id: 'leave', text: '«Береги себя, дед.»', winLog: '> Вы попрощались с Макаром.' }
                ]
            },
            node_makar_main: {
                title: 'ВСТРЕЧА: СЛЕПОЙ ЛИФТЁР МАКАР',
                text: '«Ну что, сынок? Нашел детали? Ремкомплект лифта, блок кнопок и провод генератора — вот что нам нужно, чтобы запустить эту махину.»',
                choices: [
                    { id: 'makar_quest_info', text: '1. «Напомни, где искать детали?»', nextNode: 'node_makar_info' },
                    { id: 'makar_repair', text: '2. «Я принес запчасти! Почини клеть.»', nextNode: 'node_makar_check' },
                    { id: 'leave', text: '3. «Пока ищу. Бывай.»', winLog: '> Вы вернулись к осмотру сектора.' }
                ]
            }
        }
    },

    // ===== 10 НОВЫХ ИНТЕРАКТИВНЫХ NPC ГИГАХРУЩА С СЮЖЕТАМИ =====
    {
        id: 'npc_medic_klavdiya',
        title: 'ВСТРЕЧА: ФЕЛЬДШЕР КЛАВДИЯ СТЕПАНОВНА',
        npc: { name: 'Клавдия Степановна', role: 'Фельдшер 4-го медпункта', portrait: 'npc_medic_klavdiya.png' },
        text: 'Среди штабелей ящиков с физраствором сидит женщина в пожелтевшем белом халате поверх армейского ватника. Глаза усталые, но строгие:\n«Здорово, заключенный. Подставляй руку, гляну пульс и цвет вен. Черная плесень сейчас в вентиляции гуляет, если захватило легкие — сразу скажи, пока слизью кашлять не начал.»',
        choices: [
            { id: 'klav_heal', text: '1. «Окажи первую помощь, фельдшер! Перевяжи раны.»', winHp: 100, winLog: '> Фельдшер Клавдия промыла раны спиртом и наложила чистые повязки (+100 HP).' },
            { id: 'klav_buy_medkit', text: '2. Купить Военную аптечку (45 талонов)', reqCost: 45, winLoot: 'food_medkit', winLog: '> Вы приобрели Военную аптечку у фельдшера.' },
            { id: 'klav_buy_cure', text: '3. Купить Антидот от заражения (35 талонов)', reqCost: 35, winLoot: 'antidote_vial', winLog: '> Вы купили сыворотку-антидот.' },
            { id: 'klav_lore', text: '4. «Откуда здесь столько раненых после каждой сирены?»', nextNode: 'node_klav_lore' },
            { id: 'leave', text: '5. «Спасибо, я пойду дальше.»', winLog: '> Вы попрощались с фельдшером Клавдией.' }
        ],
        nodes: {
            node_klav_lore: {
                title: 'КЛАВДИЯ: ИНСТРУКЦИЯ НАРКОМАТА ЗДРАВООХРАНЕНИЯ',
                text: '«После третьей сирены в коридоры выносит фиолетовую пыль. Это не просто споры — это микроскопические частицы псевдоплоти. По инструкции Наркомата за номером 414 положено сжигать зараженных заживо. Но мы прячем людей в подсобках. Береги респиратор, сынок. Без фильтра здесь человек живет ровно семь вдохов.»',
                choices: [
                    { id: 'klav_note', text: 'Записать наставление фельдшера в блокнот (+50 XP)', winNotebook: '[ФЕЛЬДШЕР КЛАВДИЯ]: Фиолетовая пыль Самосбора несёт частицы псевдоплоти. Смерть наступает за 7 вдохов без фильтра.', winXp: 50, nextNode: 'node_klav_main' },
                    { id: 'leave', text: '«Буду начеку. Бывай.»', winLog: '> Вы покинули медпункт.' }
                ]
            },
            node_klav_main: {
                title: 'МЕДПУНКТ: КЛАВДИЯ СТЕПАНОВНА',
                text: '«Ну что еще? Раны затянулись? Держи строй и не шастай по нижним ярусам без аптечки.»',
                choices: [
                    { id: 'klav_heal_repeat', text: 'Подлечить здоровье (+40 HP)', winHp: 40, winLog: '> Клавдия дала стимулирующую таблетку.' },
                    { id: 'leave', text: '«Выдвигаюсь на пост.»', winLog: '> Вы покинули медпункт.' }
                ]
            }
        }
    },
    {
        id: 'npc_cook_valya',
        title: 'ВСТРЕЧА: ТЁТЯ ВАЛЯ «ПОВАРЁШКА»',
        npc: { name: 'Тётя Валя', role: 'Шеф-повар пищеблока П-46', portrait: 'npc_cook_valya.png' },
        text: 'Пар от громадного чана с похлебкой застилает кухню. Пышная женщина в фартуке цвета цемента уверенно машет алюминиевым черпаком:\n«А ну не толпись у раздачи, страдалец! Опять пайку недополучил? Сегодня у нас суповая масса номер два с добавлением сушеного гриба и протеинового шрота. Жрать будешь или харчами перебирать?»',
        choices: [
            { id: 'valya_eat_free', text: '1. «Налей тарелку горячей похлебки, тетя Валя!»', winHp: 50, winLog: '> Вы с аппетитом съели миску обжигающей густой похлебки (+50 HP).' },
            { id: 'valya_trade_slime', text: '2. Сдать 2 куска слизи в обмен на Питательный брикет (+40 XP)', reqLoot: 'mat_slime', winLoot: 'food_ration', winXp: 40, winLog: '> Тетя Валя забрала слизь на переработку и выдала плотный Питательный брикет!' },
            { id: 'valya_buy_pie', text: '3. Купить Сухой паек ВОХР (50 талонов)', reqCost: 50, winLoot: 'food_mre', winLog: '> Вы купили армейский сухпай.' },
            { id: 'valya_lore', text: '4. «Из чего на самом деле варят этот концентрат?»', nextNode: 'node_valya_lore' },
            { id: 'leave', text: '5. «Позже загляну на обед.»', winLog: '> Вы вышли из столовой блока.' }
        ],
        nodes: {
            node_valya_lore: {
                title: 'ТЁТЯ ВАЛЯ: ТАЙНА ПИЩЕВОГО КОМБИНАТА',
                text: 'Тетя Валя наклоняется ближе и понижает голос до свистящего шепота:\n«Синтезаторы белка на 12-м этаже накрылись еще до моего рождения. Всё, что мы едим — это очищенная белковая плесень, снятая со стен колодцев охлаждения. Главное — вываривать в щелочном растворе ровно сорок минут, чтобы жгутики не шевелились в желудке. Но сытно, сынок! Партия заботится о рабочем классе!»',
                choices: [
                    { id: 'valya_note', text: 'Внести секретный рецепт пищеблока в блокнот (+50 XP)', winNotebook: '[ТЁТЯ ВАЛЯ]: Пищевой концентрат производят из вываренной в щелочи стеновой плесени охлаждающих колодцев.', winXp: 50, nextNode: 'node_valya_main' },
                    { id: 'leave', text: '«Спасибо за правду, тетя Валя...»', winLog: '> Вы вернулись в коридор с полным желудком.' }
                ]
            },
            node_valya_main: {
                title: 'СТОЛОВАЯ: ТЁТЯ ВАЛЯ',
                text: '«Ложку оближи и тарелку сдай в мойку! На смене никто голодным не останется, пока Валя у плиты.»',
                choices: [
                    { id: 'leave', text: '«Так точно, выдвигаюсь.»', winLog: '> Вы покинули пищеблок.' }
                ]
            }
        }
    },
    {
        id: 'npc_radio_mayak',
        title: 'ВСТРЕЧА: РАДИСТ МАЯК',
        npc: { name: 'Радист Маяк', role: 'Дежурный связист эфира', portrait: 'npc_radio_mayak.png' },
        text: 'В тесной будке радиоузла пахнет озоном и паяльной канифолью. Худой парень с массивными наушниками лихорадочно крутит верньер лампового приемника «Ишим»:\n«Тише! Слышишь этот треск? На частоте 46.2 МГц пробивается сигнал... Но не из нашего блока. Передают координаты заброшенного склада на нижних перекрытиях. Ты как раз туда идешь?»',
        choices: [
            { id: 'mayak_coords', text: '1. «Запиши мне частоту и координаты тайника!»', winNotebook: '[РАДИСТ МАЯК]: Частота 46.2 МГц перехватила координаты схрона аварийной партии на технических этажах.', winXp: 65, winTalons: 35, winLog: '> Радист Маяк поделился перехваченными координатами (+35 талонов, +65 XP)!' },
            { id: 'mayak_battery', text: '2. Поделиться батарейками взамен на сигнальную ракету', reqQuestItem: 'quest_battery', winLoot: 'flare_gun', winXp: 50, winLog: '> Маяк отблагодарил вас надежным сигнальным фальшфейером!' },
            { id: 'mayak_lore', text: '3. «Что слышно в эфире за пределами нашего блока?»', nextNode: 'node_mayak_lore' },
            { id: 'leave', text: '4. «Не буду отвлекать от вахты.»', winLog: '> Вы оставили радиста слушать шипение ламп.' }
        ],
        nodes: {
            node_mayak_lore: {
                title: 'МАЯК: ГОЛОСА ИЗ ГЛУБИНЫ ГИГАХРУЩА',
                text: '«Иногда радио волны доносят голоса тех этажей, которые забетонировали еще при Брежневе. Там до сих пор работают автоответчики и метрономы. А в полночь в эфир выходит так называемый "Голос 0-го Этажа" — монотонно зачитывает списки фамилий жильцов, которые родятся только через сто лет. Мурашки по коже...»',
                choices: [
                    { id: 'mayak_note', text: 'Записать радио-аномалию в блокнот (+60 XP)', winNotebook: '[ЭФИР МАЯКА]: На нулевом канале автоматический передатчик читает имена еще не родившихся обитателей хруща.', winXp: 60, nextNode: 'node_mayak_main' },
                    { id: 'leave', text: '«Жуткие вещи... Береги уши, Маяк.»', winLog: '> Вы покинули радиоузел.' }
                ]
            },
            node_mayak_main: {
                title: 'РАДИОУЗЕЛ: МАЯК',
                text: '«Эфир чист на пять минут вперед. Если найдешь медную катушку или лампы 6П3С — неси мне, соберу усилитель дальнего перехвата!»',
                choices: [
                    { id: 'leave', text: '«Договорились, буду искать.»', winLog: '> Вы вернулись на маршрут.' }
                ]
            }
        }
    },
    {
        id: 'npc_smelter_kuzma',
        title: 'ВСТРЕЧА: СТАЛЕВАР КУЗЬМА ОГНЕННЫЙ',
        npc: { name: 'Кузьма Огненный', role: 'Бригадир доменного цеха', portrait: 'npc_smelter_kuzma.png' },
        text: 'Жар от открытой горловины плавильной печи обжигает даже сквозь защитное стекло респиратора. Могучий седобородый сталевар в брезентовой робе ловко орудует стальной пикой:\n«Стой где стоишь, обсыплешься окалиной! В такую топку сунься — за полсекунды в шлак обратишься. Металл нынче тугой пошел, с примесью био-массы. Но если ковать под прессом в три наката — броня держит когти тварей без единой царапины!»',
        choices: [
            { id: 'kuzma_temper', text: '1. «Закали моё снаряжение в доменном масле!»', winDef: 2, winHp: 30, winLog: '> Кузьма окунул ваши доспехи в закалочную ванну (+2 к постоянной Броне)!' },
            { id: 'kuzma_trade_metal', text: '2. Сдать металлолом на переплавку (обмен на 45 талонов)', reqLoot: 'mat_scrap', winTalons: 45, winXp: 40, winLog: '> Кузьма бросил металлолом в тигель и отсчитал вам 45 талонов!' },
            { id: 'kuzma_buy_machete', text: '3. Купить Закаленное мачете из рессорной стали (110 талонов)', reqCost: 110, winLoot: 'weapon_machete_steel', winLog: '> Вы приобрели тяжелое закаленное мачете мастера Кузьмы!' },
            { id: 'kuzma_lore', text: '4. «Как цех выдерживает наплыв биомассы во время тревоги?»', nextNode: 'node_kuzma_lore' },
            { id: 'leave', text: '5. «Пойду, пока не спекся от жара.»', winLog: '> Вы отошли от огненного жерла печи.' }
        ],
        nodes: {
            node_kuzma_lore: {
                title: 'КУЗЬМА: СТАЛЬНАЯ ГЕРМЕТИЗАЦИЯ',
                text: '«Огонь — единственное, чего боится эта живая слизь. Когда воет сирена, мы заливаем шлюзовые щели кипящим чугуном прямо из ковша. Металл застывает за минуту, намертво сваривая створки. Ни одна тварь не пролезет сквозь монолитную чугунную плиту. Вот так деды стояли, и мы стоим!»',
                choices: [
                    { id: 'kuzma_note', text: 'Записать метод чугунной обороны цеха (+50 XP)', winNotebook: '[СТАЛЕВАР КУЗЬМА]: Шлюзовые щели при Самосборе заливают жидким чугуном, создавая непреодолимый температурный барьер.', winXp: 50, nextNode: 'node_kuzma_main' },
                    { id: 'leave', text: '«Крепкая работа, Кузьма. Держи огонь!»', winLog: '> Вы оставили сталевара у печи.' }
                ]
            },
            node_kuzma_main: {
                title: 'ПЛАВИЛЬНЫЙ ЦЕХ: КУЗЬМА',
                text: '«Сталь ошибок не прощает. Оружие держи сухим, а дуло — чистым.»',
                choices: [
                    { id: 'leave', text: '«Принял к сведению.»', winLog: '> Вы вернулись в коридоры блока.' }
                ]
            }
        }
    },
    {
        id: 'npc_guide_erofey',
        title: 'ВСТРЕЧА: ПРОВОДНИК ЕРОФЕЙ СЛЕПОЙ',
        npc: { name: 'Ерофей Слепой', role: 'Следопыт вентиляционных шахт', portrait: 'npc_guide_erofey.png' },
        text: 'Из вентиляционной решетки бесшумно скользнула фигура в легком комбезе, увешанном крюками и веревками. Его веки затянуты шрамами, но голова поворачивается безошибочно на биение вашего пульса:\n«Не шуми подошвами, гражданский. Под нами сорок метров пустоты и гнездо многоножек. Я — Ерофей. Двадцать лет ползаю по техническим ходам Гигахруща. Знаю каждый лаз, каждую трубу, где можно пересидеть Самосбор без единой царапины.»',
        choices: [
            { id: 'erofey_train_dodge', text: '1. Пройти урок бесшумного шага (+60 XP, +10% шанс уклонения)', winXp: 60, winLog: '> Ерофей научил вас двигаться на полусогнутых без скрипа подошв (+60 XP)!' },
            { id: 'erofey_show_shortcut', text: '2. Спросить тайный проход в обход монстров сектора', winNotebook: '[ПРОВОДНИК ЕРОФЕЙ]: Открыт обходной вентиляционный коридор E-Вент, позволяющий срезать опасные участки этажа.', winXp: 75, winTalons: 25, winLog: '> Ерофей начертил на пыльной стене схему обходного лаза!' },
            { id: 'erofey_lore', text: '3. «Что находится в самом низу, за вентиляцией?»', nextNode: 'node_erofey_lore' },
            { id: 'leave', text: '4. «Счастливого пути по трубам, Ерофей.»', winLog: '> Проводник растворился в темноте воздуховода.' }
        ],
        nodes: {
            node_erofey_lore: {
                title: 'ЕРОФЕЙ: ПУСТОТЫ МЕЖДУ СТЕНАМИ',
                text: '«Гигахрущ не строили как обычный дом. Между жилыми блоками оставлены гигантские пустые колодцы шириной в сотни метров. Там висят сорвавшиеся лифтовые клети, обросшие фосфорным мхом, и гуляет сквозняк ледяного ветра. Никто не знает, где дно. Говорят, на самом дне спят строительные шагающие экскаваторы размером с пятиэтажку...»',
                choices: [
                    { id: 'erofey_note', text: 'Записать свидетельство о пустых шахтах (+70 XP)', winNotebook: '[ЕРОФЕЙ СЛЕПОЙ]: В колодцах между блоками обнаружены гигантские пустоты и брошенные титанические машины строителей.', winXp: 70, nextNode: 'node_erofey_main' },
                    { id: 'leave', text: '«Спасибо за предупреждение, Ерофей.»', winLog: '> Вы покинули вентиляционный ствол.' }
                ]
            },
            node_erofey_main: {
                title: 'ВЕНТИЛЯЦИОННЫЙ УЗЕЛ: ЕРОФЕЙ',
                text: '«Слушай гул воздуха. Если тяга пошла обратно — гермоклапан закрыт, ищи боковую шахту.»',
                choices: [
                    { id: 'leave', text: '«Понял, держу ухо востро.»', winLog: '> Вы продолжили путь.' }
                ]
            }
        }
    },
    {
        id: 'npc_inspector_kovalev',
        title: 'ВСТРЕЧА: ИНСПЕКТОР КОВАЛЁВ',
        npc: { name: 'Инспектор Ковалёв', role: 'Старший ревизор Спецархива', portrait: 'npc_inspector_kovalev.png' },
        text: 'За массивным канцелярским столом под лампой с зеленым абажуром сидит суровый человек в темно-синем кителе ревизора. На столе выстроились аккуратные стопки папок "СОВ. СЕКРЕТНО":\n«Гражданин, предъявите регистрационную карточку и трудовую книжку. В период действия аварийного протокола бесцельное перемещение карается направлением на очистку жироуловителей. Доложите цель нахождения в служебном секторе!»',
        choices: [
            { id: 'kovalev_report', text: '1. «Я выполняю приказ по зачистке мутантов блока!»', winXp: 80, winTalons: 40, winLog: '> Инспектор Ковалёв сверил рапорт и выдал талоны за примерное исполнение долга (+40 т., +80 XP)!' },
            { id: 'kovalev_permit', text: '2. Получить Спецпропуск с гербовой печатью (75 талонов)', reqCost: 75, winQuestItem: 'quest_vokhr_token', winLog: '> Инспектор припечатал формуляр фиолетовой мастикой: получен Спецпропуск ВОХР!' },
            { id: 'kovalev_lore', text: '3. «Какие тайны скрыты в папках Спецархива?»', nextNode: 'node_kovalev_lore' },
            { id: 'leave', text: '4. «Разрешите следовать по маршруту, товарищ инспектор.»', winLog: '> Ревизор сухо кивнул, не отрывая глаз от ведомости.' }
        ],
        nodes: {
            node_kovalev_lore: {
                title: 'КОВАЛЁВ: ДИРЕКТИВА НОМЕР 0',
                text: 'Инспектор снимает очки в роговой оправе и протирает их суконкой:\n«Согласно первоначальному плану 1974 года, Гигахрущ проектировался не как жилье, а как ковчег глубокого заложения на случай полной аннигиляции внешней биосферы. Самосбор — это не внешняя атака, а сбой внутренней системы самоочистки. Система считает нас чужеродным загрязнением, подлежащим смыву. Но Партия держит оборону уже сорок лет, и мы не отступим.»',
                choices: [
                    { id: 'kovalev_note', text: 'Записать засекреченную директиву ревизора (+90 XP)', winNotebook: '[ИНСПЕКТОР КОВАЛЁВ]: Самосбор — это аварийный цикл внутренней самоочистки гигахруща, принимающий людей за биологический сор.', winXp: 90, nextNode: 'node_kovalev_main' },
                    { id: 'leave', text: '«Это меняет всё... Честь имею, товарищ инспектор.»', winLog: '> Вы покинули кабинет архива.' }
                ]
            },
            node_kovalev_main: {
                title: 'СПЕЦАРХИВ: ИНСПЕКТОР КОВАЛЁВ',
                text: '«Соблюдайте регламент отчетности. Дисциплина — щит социалистического общежития.»',
                choices: [
                    { id: 'leave', text: '«Есть соблюдать регламент!»', winLog: '> Вы вышли в коридор.' }
                ]
            }
        }
    },
    {
        id: 'npc_engineer_zaslavsky',
        title: 'ВСТРЕЧА: ГЛАВЭНЕРГЕТИК ЗАСЛАВСКИЙ',
        npc: { name: 'Заславский В.П.', role: 'Главный энергетик подстанции', portrait: 'npc_engineer_zaslavsky.png' },
        text: 'Воздух гудит от низкочастотного напряжения 10 киловольт. Высокий жилистый инженер в диэлектрических перчатках до локтей проверяет показания амперметров на мраморной панели:\n«Не подходи к шинам, дурак, притянет дугой — пепла не соберут! Опять на третьем фидере просадка. Трансформаторы захлебываются, а насосы откачки слизи требуют тока! Если энергоблок ляжет — погаснут лампы дневного света по всему этажу, и вот тогда начнется настоящий кошмар.»',
        choices: [
            { id: 'zaslav_boost_filter', text: '1. «Запитай мой респиратор от аварийной клеммы!»', winFilter: 100, winLog: '> Заславский подключил ваш фильтр к электролизеру — ресурс фильтра восстановлен до 100%!' },
            { id: 'zaslav_give_fuse', text: '2. Передать найденный Предохранитель в щит (+85 XP, +50 талонов)', reqQuestItem: 'quest_fuse', winXp: 85, winTalons: 50, winLog: '> Заславский вогнал предохранитель в держатель: гул трансформаторов выровнялся (+50 т., +85 XP)!' },
            { id: 'zaslav_buy_gloves', text: '3. Купить Диэлектрические перчатки защиты (60 талонов)', reqCost: 60, winLoot: 'gloves_dielectric', winLog: '> Вы приобрели прочные диэлектрические краги.' },
            { id: 'zaslav_lore', text: '4. «Откуда подстанция берет столько мегаватт энергии?»', nextNode: 'node_zaslav_lore' },
            { id: 'leave', text: '5. «Осторожнее с высоким напряжением, товарищ инженер.»', winLog: '> Вы обошли шинный мост стороной.' }
        ],
        nodes: {
            node_zaslav_lore: {
                title: 'ЗАСЛАВСКИЙ: РЕАКТОР НУЛЕВОЙ ТОЧКИ',
                text: '«На минус 25-м этаже замурован геотермальный плазменный реактор проекта "Искра-9". Топливо туда загрузили при постройке на триста лет вперед. Но кабели с каждым десятилетием ветшают, медь окисляется от кислотных паров. Мы латаем пробои свинцом и асбестом. Пока горят зеленые лампы — блок живет. Если замигает красная — молись своему деду.»',
                choices: [
                    { id: 'zaslav_note', text: 'Записать схему энергоснабжения блока (+80 XP)', winNotebook: '[ГЛАВЭНЕРГЕТИК ЗАСЛАВСКИЙ]: На 25 этаже работает необслуживаемый плазменный реактор "Искра-9", питающий всю энергосеть сектора.', winXp: 80, nextNode: 'node_zaslav_main' },
                    { id: 'leave', text: '«Держи напряжение, инженер!»', winLog: '> Вы вернулись на маршрут патрулирования.' }
                ]
            },
            node_zaslav_main: {
                title: 'ПОДСТАНЦИЯ: ЗАСЛАВСКИЙ',
                text: '«Следи за фазировкой и не трогай оголенные провода. Работаем в штатном режиме.»',
                choices: [
                    { id: 'leave', text: '«Понял, ухожу.»', winLog: '> Вы покинули электрощитовую.' }
                ]
            }
        }
    },
    {
        id: 'npc_sergeant_tarasov',
        title: 'ВСТРЕЧА: СЕРЖАНТ ТАРАСОВ',
        npc: { name: 'Сержант Тарасов', role: 'Командир заслона ВОХР', portrait: 'npc_sergeant_tarasov.png' },
        text: 'За баррикадой из мешков с песком и колючей проволоки дежурят бойцы в тяжелых шлемах "Сфера". Сержант с огрубевшим лицом и шрамом через всю щеку осматривает вас сквозь прицел укороченного автомата:\n«Стой! Опусти оружие стволом в пол. Ты вошел в зону огневого контроля роты ВОХР. За спиной — мирный сектор с жилячейками, впереди — прорыв тумана. Кто такой? Готов встать к бойнице плечом к плечу?»',
        choices: [
            { id: 'tarasov_drill', text: '1. Пройти стрелковую подготовку у сержанта (+75 XP, +3 к урону)', winDmg: 3, winXp: 75, winLog: '> Сержант Тарасов отработал с вами хват и резкий укол штыком (+3 к постоянному урону)!' },
            { id: 'tarasov_ammo', text: '2. Получить комплект армейских патронов и бронепластину (80 талонов)', reqCost: 80, winDef: 2, winHp: 50, winLog: '> Сержант выдал вам титановую бронепластину для бронежилета (+2 Брони, +50 HP)!' },
            { id: 'tarasov_bounty', text: '3. Доложить об уничтожении босса сектора (награда 120 талонов)', reqDefeatedBoss: true, winTalons: 120, winXp: 100, winLog: '> Сержант зафиксировал ликвидацию мутанта и выдал премию от командования (+120 т., +100 XP)!' },
            { id: 'tarasov_lore', text: '4. «Как держится рубеж во время прорыва?»', nextNode: 'node_tarasov_lore' },
            { id: 'leave', text: '5. «Спокойного дежурства, сержант.»', winLog: '> Бойцы ВОХР проводили вас внимательными взглядами.' }
        ],
        nodes: {
            node_tarasov_lore: {
                title: 'ТАРАСОВ: ПРИКАЗ 227 БЛОККОМА',
                text: '«У нас простой приказ: ни шагу назад от гермоворот. Если шлюз взломают — твари хлынут в спальные ячейки, где спят женщины и дети. В прошлый Самосбор на нас перла трехметровая тварь из жира и проволоки. Мы сожгли три огнемета и выставили цепь из ручных гранат. Половина взвода осталась лежать на бетоне, но ворота мы отстояли. Вот что такое служба ВОХР.»',
                choices: [
                    { id: 'tarasov_note', text: 'Записать подвиг бойцов заслона ВОХР (+85 XP)', winNotebook: '[СЕРЖАНТ ТАРАСОВ]: Заслон ВОХР ценой жизни держит огневой рубеж перед спальными блоками жилячеек.', winXp: 85, nextNode: 'node_tarasov_main' },
                    { id: 'leave', text: '«Вечная слава павшим. Держитесь, ребята.»', winLog: '> Вы вернулись на внешнюю линию обороны.' }
                ]
            },
            node_tarasov_main: {
                title: 'ЗАСЛОН ВОХР: СЕРЖАНТ ТАРАСОВ',
                text: '«Оружие на предохранитель не ставь. В тумане промедление стоит жизни.»',
                choices: [
                    { id: 'leave', text: '«Так точно, сержант!»', winLog: '> Вы вышли в нейтральный коридор.' }
                ]
            }
        }
    },
    {
        id: 'npc_hermit_azariy',
        title: 'ВСТРЕЧА: ОТШЕЛЬНИК АЗАРИЙ',
        npc: { name: 'Старец Азарий', role: 'Отшельник плотевых разломов', portrait: 'npc_hermit_azariy.png' },
        text: 'Стены коридора здесь покрыты влажной, мерно пульсирующей багровой пленкой псевдоплоти. В нише среди оплывших стеариновых свечей сидит босой старец в рубище из грубой мешковины. В руках у него четки из позвонков мутантов:\n«Не бойся дрожи стен, странник... Бетон дышит. Он помнит каждого, кто сгинул в бездне за сотни смен. Ты слышишь этот зов? Это не сирена воет — это плачет сам Гигахрущ, замурованный в бесконечности.»',
        choices: [
            { id: 'azariy_bless', text: '1. «Помолись за спасение моей души в тумане, старец.»', winHp: 75, winFilter: 50, winLog: '> Старец Азарий осенил вас защитным знамением: дыхание стало чистым (+75 HP, +50% фильтр)!' },
            { id: 'azariy_relic', text: '2. Пожертвовать Кусок плоти в обмен на Древний оберег (+90 XP)', reqLoot: 'mat_meat', winLoot: 'charm_flesh_ward', winXp: 90, winLog: '> Азарий вручил вам костяной оберег, отпугивающий низших мутантов!' },
            { id: 'azariy_prophecy', text: '3. «Что ждет смельчака на тридцатом этаже?»', nextNode: 'node_azariy_lore' },
            { id: 'leave', text: '4. «Твои слова смущают разум, старик. Я иду дальше.»', winLog: '> Вы поспешили удалиться от мерно бьющихся багровых стен.' }
        ],
        nodes: {
            node_azariy_lore: {
                title: 'АЗАРИЙ: ТАЙНА ЧЕРНОБОГА',
                text: 'Старец поднимает пустые белесые глаза к пульсирующему потолку:\n«На тридцатом этаже спит Первичная Масса. Древние звали её Чернобогом. Она породила этот серый бетон, эти трубы, эти бесконечные коридоры. Сирена Самосбора — это биение её гигантского сердца. Тот, кто вонзит Ключ Разрыва в сердцевину монолита, либо разорвет вечный круг... либо сотрет Гигахрущ в пыль. Готов ли ты к такому выбору, путник?»',
                choices: [
                    { id: 'azariy_note', text: 'Записать пророчество о Чернобоге в блокнот (+100 XP)', winNotebook: '[ОТШЕЛЬНИК АЗАРИЙ]: На 30 этаже покоится Чернобог — первоисточник бетона и сирены Самосбора. Ключ Разрыва решает судьбу цикла.', winXp: 100, nextNode: 'node_azariy_main' },
                    { id: 'leave', text: '«Я найду ответ сам на нижних этажах.»', winLog: '> Вы оставили старца у восковых свечей.' }
                ]
            },
            node_azariy_main: {
                title: 'РАЗЛОМ ПЛОТИ: АЗАРИЙ',
                text: '«Иди с миром, и пусть бетон под твоими стопами не превратится в живую топь.»',
                choices: [
                    { id: 'leave', text: '«Прощай, старец.»', winLog: '> Вы покинули био-разлом.' }
                ]
            }
        }
    },
    {
        id: 'npc_mechanic_makar',
        title: 'ВСТРЕЧА: ДЕД МАКАР В РЕМЗОНЕ',
        npc: { name: 'Дед Макар', role: 'Старший механик ремзоны', portrait: 'npc_mechanic_makar.png' },
        text: 'В мастерской среди разобранных дизелей и стружки от токарного станка стучит молотком дед Макар. Поверх старой спецовки надет кожаный фартук с карманами под гаечные ключи:\n«Здорово, боец! Пришел инструмент подточить или шестеренки раздобыть? У меня здесь любая деталь найдется — от шплинта до коленвала. Главное — руки прямые иметь, тогда и монтировка в руках как лазер режет!»',
        choices: [
            { id: 'makar_hone_weapon', text: '1. «Наточи лезвие моего оружия на наждаке!»', winDmg: 2, winLog: '> Дед Макар снял фаску и довел лезвие на оселке (+2 к постоянному урону)!' },
            { id: 'makar_repair_armor', text: '2. Подлатать швы и заклепки бронежилета (35 талонов)', reqCost: 35, winDef: 2, winHp: 40, winLog: '> Макар заменил лопнувшие заклепки прочной медной проволокой (+2 Брони, +40 HP)!' },
            { id: 'makar_buy_crowbar', text: '3. Купить Усиленную стальную монтировку (70 талонов)', reqCost: 70, winLoot: 'weapon_crowbar_heavy', winLog: '> Вы приобрели увесистую кованую монтировку деда Макара!' },
            { id: 'makar_lore_shop', text: '4. «Как ты умудряешься чинить механизмы в такой разрухе?»', nextNode: 'node_makar_shop_lore' },
            { id: 'leave', text: '5. «Спасибо за работу, дед Макар!»', winLog: '> Вы попрощались с неутомимым механиком.' }
        ],
        nodes: {
            node_makar_shop_lore: {
                title: 'МАКАР: СОВЕТСКАЯ ЗАКАЛКА',
                text: '«Металл — он ласку любит и солидол. Еще до первого Самосбора нас на заводе учили: делай так, чтобы внукам служить осталось. Нынешние пластмассовые респираторы через три смены трескаются, а дедовский чугун и кислоту держит, и удар кувалды. Запомни: не выбрасывай старые болты. В Гигахруще каждый винтик — это чья-то спасенная жизнь.»',
                choices: [
                    { id: 'makar_shop_note', text: 'Записать наставление старого мастера (+60 XP)', winNotebook: '[МЕХАНИК МАКАР]: Чугунные узлы и советский металлопрокат выдерживают кислоту Самосбора лучше любого современного пластика.', winXp: 60, nextNode: 'node_makar_shop_main' },
                    { id: 'leave', text: '«Золотые слова, дед. Бывай!»', winLog: '> Вы вернулись в рабочий отсек.' }
                ]
            },
            node_makar_shop_main: {
                title: 'МАСТЕРСКАЯ: ДЕД МАКАР',
                text: '«Если заклинит замок или шестеренку сорвет — тащи ко мне, обстучим и смажем.»',
                choices: [
                    { id: 'leave', text: '«Обязательно, дед!»', winLog: '> Вы покинули мастерскую.' }
                ]
            }
        }
    },


    // ===== ВТОРАЯ ВОЛНА: 10 НОВЫХ ИНТЕРАКТИВНЫХ NPC ГИГАХРУЩА =====
    {
        id: 'npc_plumber_mikhalych',
        title: 'ВСТРЕЧА: КАПИТАН САНТЕХВЗВОДА МИХАЛЫЧ',
        npc: { name: 'Капитан Михалыч', role: 'Командир сантехнического заслона', portrait: 'npc_plumber_mikhalych.png' },
        text: 'Из сырого технического коллектора доносится глухой звон железа. Мужчина в резиновых броднях и вязаной шапочке со свистом затягивает тяжелый красный трубный ключ на фланце задвижки:\n«Стой, не наступай в эту лужу! Здесь сифон прорвало, живая слизь из стояка полезла. Мы со взводом уже пятый час стоки держим. Тебе куда, в жилые ячейки? Смотри под ноги: если труба вибрирует — сразу вали к сухому гермошлюзу!»',
        choices: [
            { id: 'mikh_reinforce', text: '1. «Обвари стыки моей брони и помоги с экипировкой!»', winDef: 2, winHp: 35, winLog: '> Михалыч затянул хомуты и промазал швы герметиком (+2 Брони, +35 HP)!' },
            { id: 'mikh_buy_wrench', text: '2. Купить Тяжелый сантехнический ключ №5 (80 талонов)', reqCost: 80, winLoot: 'weapon_pipe_wrench', winLog: '> Вы приобрели увесистый чугунный газовый ключ капитана Михалыча!' },
            { id: 'mikh_trade_slime', text: '3. Сдать 2 куска слизи в обмен на флягу очищенной воды', reqLoot: 'mat_slime', winHp: 80, winLog: '> Михалыч забрал слизь для анализа и выдал флягу кипяченой дистиллированной воды (+80 HP)!' },
            { id: 'mikh_lore', text: '4. «Куда на самом деле уходят сточные магистрали?»', nextNode: 'node_mikh_lore' },
            { id: 'leave', text: '5. «Держи напор, Михалыч!»', winLog: '> Вы оставили сантехников у ревущей магистрали.' }
        ],
        nodes: {
            node_mikh_lore: {
                title: 'МИХАЛЫЧ: КРУГОВОРОТ СТОКОВ В ГИГАХРУЩЕ',
                text: 'Михалыч сплевывает в ржавый желоб и вытирает лоб замасленной перчаткой:\n«Никуда они не уходят, парень. Гигахрущ — замкнутая колба. На минус шестидесятом этаже стоят седиментационные бассейны размером с целые города. Там ил с биомассой отстаивается, фильтруется через двадцать слоев гравия и снова подается в краны верхних этажей. Главное — чай без кипячения не пить, иначе в кишках полипы вырастут.»',
                choices: [
                    { id: 'mikh_note', text: 'Записать схему коллекторов в блокнот (+70 XP)', winNotebook: '[КАПИТАН МИХАЛЫЧ]: Сточные воды Гигахруща циркулируют по замкнутому циклу через гигантские подземные отстойники.', winXp: 70, nextNode: 'node_mikh_main' },
                    { id: 'leave', text: '«Понял... Чай буду кипятить трижды.»', winLog: '> Вы вернулись в коридор.' }
                ]
            },
            node_mikh_main: {
                title: 'САНТЕХНИЧЕСКИЙ ЗАСЛОН: МИХАЛЫЧ',
                text: '«Трубы не любят суеты. Держи давление в норме — и Самосбор пересидишь.»',
                choices: [
                    { id: 'leave', text: '«Бывай, капитан!»', winLog: '> Вы покинули коллектор.' }
                ]
            }
        }
    },
    {
        id: 'npc_librarian_zoya',
        title: 'ВСТРЕЧА: ЗОЯ ПАВЛОВНА ИЗ ТЕХБЮРО',
        npc: { name: 'Зоя Павловна', role: 'Хранитель перфокарт Техбюро', portrait: 'npc_librarian_zoya.png' },
        text: 'Среди уходящих под своды полок с перфокартами и катушками магнитных лент сидит пожилая женщина со строгим лицом и очками, замотанными синей изолентой:\n«Тише, гражданин! Вы находитесь в секторе учета технической документации. Каждая карточка здесь — это прочность бетонного перекрытия и ресурс лифтовой лебедки. Вы за чертежами или праздно шатаетесь по аварийному сектору?»',
        choices: [
            { id: 'zoya_study_plans', text: '1. Изучить строительные схемы блока (+90 XP, +30 талонов)', winXp: 90, winTalons: 30, winLog: '> Зоя Павловна показала вам засекреченные схемы перекрытий (+30 талонов, +90 XP)!' },
            { id: 'zoya_give_tape', text: '2. Сдать найденную магнитную ленту архива (+75 XP, +50 талонов)', reqQuestItem: 'quest_magnetic_tape', winXp: 75, winTalons: 50, winLog: '> Зоя Павловна бережно уложила ленту в несгораемый сейф (+50 т., +75 XP)!' },
            { id: 'zoya_buy_guide', text: '3. Купить Справочник инженера-строителя (65 талонов)', reqCost: 65, winLoot: 'quest_master_blueprint', winLog: '> Вы приобрели редкий технический справочник по узлам Гигахруща.' },
            { id: 'zoya_lore', text: '4. «Кто на самом деле возводил бесконечные этажи?»', nextNode: 'node_zoya_lore' },
            { id: 'leave', text: '5. «Извините за беспокойство, Зоя Павловна.»', winLog: '> Вы тихо прикрыли дубовую дверь архива.' }
        ],
        nodes: {
            node_zoya_lore: {
                title: 'ЗОЯ ПАВЛОВНА: ПЕРФОКАРТЫ ПЕРВОГО СТРОИТЕЛЬСТВА',
                text: 'Архивистка надевает белые хлопковые перчатки и извлекает пожелтевшую перфокарту с грифом "ОСОБАЯ ПАПКА":\n«В 1964 году строители запустили автоматический шагающий бетоноукладчик с самообучающимся контуром. Он должен был возвести ровно девять этажей типового блока. Но из-за скачка фазы в реле счетчик перешел в бесконечную рекурсию. Машина строила этаж за этажом, захватывая грунт, камень и воздух. Когда опомнились — над землей уже стояли километры бетона. И машина до сих пор где-то там... строит.»',
                choices: [
                    { id: 'zoya_note', text: 'Записать тайну бесконечной стройки (+85 XP)', winNotebook: '[ЗОЯ ПАВЛОВНА]: Гигахрущ порожден сбоем реле автоматического бетоноукладчика, ушедшего в бесконечную рекурсию строительства.', winXp: 85, nextNode: 'node_zoya_main' },
                    { id: 'leave', text: '«Это потрясающе и жутко... До свидания.»', winLog: '> Вы покинули архив Техбюро.' }
                ]
            },
            node_zoya_main: {
                title: 'ТЕХБЮРО: ЗОЯ ПАВЛОВНА',
                text: '«Берегите книги и формуляры. Бумага переживет и нас, и бетон.»',
                choices: [
                    { id: 'leave', text: '«Так точно.»', winLog: '> Вы вышли в коридор.' }
                ]
            }
        }
    },
    {
        id: 'npc_agronomist_serafima',
        title: 'ВСТРЕЧА: АГРОНОМ СЕРАФИМА',
        npc: { name: 'Серафима', role: 'Зав. оранжереей белковых культур', portrait: 'npc_agronomist_serafima.png' },
        text: 'Теплый влажный воздух гидропонной оранжереи пахнет сырой землей и озоном. Девушка с короткими темными волосами в резиновом фартуке аккуратно срезает светящиеся побеги фиолетового мха под ультрафиолетовыми лампами:\n«Осторожнее у стеллажей! Этот сорт мха поглощает тяжелые изотопы и очищает воздух. Если ты с нижних уровней — садись, я дам тебе настойку из очищенных спор. Она мгновенно выводит яды Самосбора из крови.»',
        choices: [
            { id: 'sera_heal_spores', text: '1. Выпить целебный отвар био-мха (исцеление +80 HP, снятие заражения)', winHp: 80, winLog: '> Отвар Серафимы приятно обжег горло: раны затянулись, слабость отступила (+80 HP)!' },
            { id: 'sera_buy_lichen', text: '2. Купить Сушеный антисептический лишайник (30 талонов)', reqCost: 30, winLoot: 'antidote_vial', winLog: '> Вы приобрели концентрированный растительный антисептик.' },
            { id: 'sera_trade_meat', text: '3. Сдать кусок плоти на питательный субстрат (+60 XP, +35 талонов)', reqLoot: 'mat_meat', winXp: 60, winTalons: 35, winLog: '> Серафима поместила биомассу в автоклав и отблагодарила вас талонами (+35 т., +60 XP)!' },
            { id: 'sera_lore', text: '4. «Как растения выживают под землей без солнца?»', nextNode: 'node_sera_lore' },
            { id: 'leave', text: '5. «Спасибо за заботу, Серафима!»', winLog: '> Вы покинули благоухающую оранжерею.' }
        ],
        nodes: {
            node_sera_lore: {
                title: 'СЕРАФИМА: БИОЛЮМИНЕСЦЕНТНАЯ ЖИЗНЬ',
                text: 'Серафима улыбается и подносит к свету колбу с пульсирующим изумрудным гелем:\n«Они не нуждаются в солнце. Эти культуры мутировали так, чтобы питаться электромагнитным полем бетонных плит и низкочастотным гулом силовых кабелей. Бетон Гигахруща — это живой минерал. Пока сквозь стены течет ток, наши оранжереи дают кислород и белок для целого сектора.»',
                choices: [
                    { id: 'sera_note', text: 'Записать ботаническое открытие в блокнот (+75 XP)', winNotebook: '[АГРОНОМ СЕРАФИМА]: Подземная флора питается электромагнитным полем бетона и питает кислородом жилые блоки.', winXp: 75, nextNode: 'node_sera_main' },
                    { id: 'leave', text: '«Удивительная природа... До встречи!»', winLog: '> Вы вернулись на холодный бетон коридора.' }
                ]
            },
            node_sera_main: {
                title: 'ОРАНЖЕРЕЯ: СЕРАФИМА',
                text: '«Если найдешь семена или споры в экспедициях — неси ко мне, высадим в инкубатор!»',
                choices: [
                    { id: 'leave', text: '«Договорились, буду собирать.»', winLog: '> Вы вышли в коридор.' }
                ]
            }
        }
    },
    {
        id: 'npc_projectionist_saveliy',
        title: 'ВСТРЕЧА: КИНОМЕХАНИК ДЕД САВЕЛИЙ',
        npc: { name: 'Дед Савелий', role: 'Старший киномеханик клуба «Маяк»', portrait: 'npc_projectionist_saveliy.png' },
        text: 'Среди рядов фанерных кресел в полутемном актовом зале мерно стрекочет объектив 35-мм кинопроектора "Украина". Седой старик в выцветшей жилетке с папиросой за ухом приветливо кивает на свободное место:\n«Заходи, боец, присаживайся. До смены еще двадцать минут. Я как раз зарядил учебную хронику ГО 1968 года. Посмотришь — узнаешь, как правильно герметизировать вентиляционный короб ветошью с суриком. Знание пленки жизнь бережет!»',
        choices: [
            { id: 'sav_watch_film', text: '1. Посмотреть учебную киноленту ГО (+85 XP, +15 к здоровью)', winHp: 50, winXp: 85, winLog: '> Просмотр учебного фильма укрепил ваш боевой дух (+15 макс. HP, +85 XP)!' },
            { id: 'sav_trade_bulb', text: '2. Передать найденный Предохранитель на ремонт проектора (+60 XP, +40 талонов)', reqQuestItem: 'quest_fuse', winXp: 60, winTalons: 40, winLog: '> Дед Савелий вставил предохранитель в блок питания киноаппарата (+40 т., +60 XP)!' },
            { id: 'sav_buy_poster', text: '3. Купить Агитационный плакат «Береги фильтр!» (25 талонов)', reqCost: 25, winFilter: 40, winLog: '> Плакат помог освежить правила ухода за противогазом (+40% к фильтру)!' },
            { id: 'sav_lore', text: '4. «Какие фильмы здесь крутили до первых тревог?»', nextNode: 'node_sav_lore' },
            { id: 'leave', text: '5. «Мне пора на пост, дед Савелий.»', winLog: '> Кинопроектор продолжил мерно шуршать в полумраке.' }
        ],
        nodes: {
            node_sav_lore: {
                title: 'САВЕЛИЙ: ХРОНИКИ ЗОЛОТОГО ВЕКА',
                text: 'Старик прикрывает объектив шторкой и затягивается дымком:\n«Крутили комедии Гайдая, "Белое солнце пустыни", выпуски киножурнала "Фитиль". Зал набивался до отказа — работяги после двенадцатичасовой смены сидели плечом к плечу, смеялись, лимонад пили. А потом впервые взвыла сирена... С тех пор крутим только инструктажи по ликвидации прорывов. Но я храню в ящике одну бобину с комедией. Когда-нибудь снова включим на весь блок.»',
                choices: [
                    { id: 'sav_note', text: 'Записать воспоминания киномеханика (+80 XP)', winNotebook: '[КИНОМЕХАНИК САВЕЛИЙ]: В клубе "Маяк" до сих пор хранится довоенная кинохроника, которую покажут после окончания Самосбора.', winXp: 80, nextNode: 'node_sav_main' },
                    { id: 'leave', text: '«Обязательно включим, дед. Держись!»', winLog: '> Вы вышли из зрительного зала.' }
                ]
            },
            node_sav_main: {
                title: 'КИНОБУДКА: ДЕД САВЕЛИЙ',
                text: '«Пленка не терпит пыли. Держи шаг ровно и береги глаза.»',
                choices: [
                    { id: 'leave', text: '«Спасибо, дед Савелий!»', winLog: '> Вы покинули клуб.' }
                ]
            }
        }
    },
    {
        id: 'npc_scavenger_syoma',
        title: 'ВСТРЕЧА: СЁМА «ШНИФЕР»',
        npc: { name: 'Сёма Шнифер', role: 'Скупщик артефактов катакомб', portrait: 'npc_scavenger_syoma.png' },
        text: 'В закутке за разобранным лифтовым противовесом разложена брезентовая скатерть. Щуплый вертлявый парень с ювелирными лупами на лбу протирает рукавом позеленевший вольтметр:\n«Та-а-ак, кто это у нас тут крадется? Сёма видит солидного человека с хабаром! Есть талоны — есть разговор. У Сёмы есть такое, чего даже комендант блока в глаза не видывал: довоенные реле, оптика, спецмонтировки. Интересуешься?»',
        choices: [
            { id: 'syoma_mystery_box', text: '1. Купить «Счастливый ящик утильщика» (55 талонов)', reqCost: 55, winLoot: 'food_medkit', winTalons: 30, winLog: '> В ящике утильщика оказалась армейская аптечка и 30 запечатанных талонов!' },
            { id: 'syoma_sell_scrap', text: '2. Сдать металлолом по выгодному курсу (обмен на 55 талонов)', reqLoot: 'mat_scrap', winTalons: 55, winXp: 45, winLog: '> Сёма ловко взвесил лом на безмене и отсчитал вам 55 талонов!' },
            { id: 'syoma_buy_crowbar', text: '3. Купить Заточенную монтировку с медной насечкой (45 талонов)', reqCost: 45, winLoot: 'weapon_crowbar_heavy', winLog: '> Вы приобрели отличную заточенную монтировку с балансиром!' },
            { id: 'syoma_lore', text: '4. «Откуда в заброшенных секторах берутся такие вещи?»', nextNode: 'node_syoma_lore' },
            { id: 'leave', text: '5. «В другой раз, Сёма.»', winLog: '> Сёма проводил вас прищуренным оценивающим взглядом.' }
        ],
        nodes: {
            node_syoma_lore: {
                title: 'СЁМА: СХРОНЫ В МЕЖЭТАЖНЫХ ПЕРЕКРЫТИЯХ',
                text: 'Сёма хитро подмигивает и наклоняется к самому уху:\n«Слушай сюда: строители в семидесятых годах оставляли технологические пустоты между этажами — "карманы". Туда сбрасывали неликвид: ящики с тушенкой, медный кабель, измерительные приборы. На картах их нет, а Сёма знает ходы через вентиляционные шахты. Главное — не шуметь, чтобы твари на запах меди не сползлись.»',
                choices: [
                    { id: 'syoma_note', text: 'Записать наводку на технологические карманы (+70 XP)', winNotebook: '[СЁМА ШНИФЕР]: Между этажами существуют скрытые технологические карманы с законсервированным советским оборудованием.', winXp: 70, nextNode: 'node_syoma_main' },
                    { id: 'leave', text: '«Ценные сведения, Сёма. Удачной торговли.»', winLog: '> Вы покинули барахолку.' }
                ]
            },
            node_syoma_main: {
                title: 'БАРАХОЛКА: СЁМА ШНИФЕР',
                text: '«Если найдешь что-то непонятное и блестящее — сразу тащи Сёме, сторгуемся!»',
                choices: [
                    { id: 'leave', text: '«Договорились!»', winLog: '> Вы вернулись на маршрут.' }
                ]
            }
        }
    },
    {
        id: 'npc_sniper_anna',
        title: 'ВСТРЕЧА: СНАЙПЕР АННА «СОВА»',
        npc: { name: 'Анна «Сова»', role: 'Снайпер смотровой башни ВОХР', portrait: 'npc_sniper_anna.png' },
        text: 'На высоком наблюдательном балконе сквозь узкую бронированную амбразуру смотрит в прицел девушка в камуфлированном шлеме с опущенной балаклавой. На парапете лежит тяжелая снайперская винтовка с длинным глушителем:\n«Не мельтеши в створе окна. Снаружи туман поднялся до 400-го уровня. Я держу сектор восточных воздухозаборников. Если оттуда полезет многоножка — сниму с одного выстрела в сочленение панциря. Зачем поднялся на вышку?»',
        choices: [
            { id: 'anna_marksmanship', text: '1. Пройти урок снайперской точности (+4 к постоянному Урону, +80 XP)', winDmg: 4, winXp: 80, winLog: '> Анна показала вам уязвимые сочленения мутантов (+4 к постоянному урону)!' },
            { id: 'anna_buy_scope', text: '2. Купить Снайперскую оптику ПСО-1 (70 талонов)', reqCost: 70, winLoot: 'weapon_pistol_rare', winLog: '> Вы приобрели прецизионный оптический прицел армейского образца!' },
            { id: 'anna_recon_data', text: '3. Запросить карту расположения гнезд тварей (+40 талонов, +60 XP)', winTalons: 40, winXp: 60, winLog: '> Анна отметила на вашей карте сектора скопления монстров (+40 т., +60 XP)!' },
            { id: 'anna_lore', text: '4. «Что ты видела за пределами внешних стен?»', nextNode: 'node_anna_lore' },
            { id: 'leave', text: '5. «Удачной охоты, Сова.»', winLog: '> Снайпер бесшумно вернулась к наблюдению за мглой.' }
        ],
        nodes: {
            node_anna_lore: {
                title: 'АННА: ВНЕШНЯЯ ПУСТОТА',
                text: 'Анна на секунду отрывается от окуляра и её серые глаза темнеют:\n«Земли нет. Леса нет. Неба нет. В оптику кратностью 24х видно только бесконечные серые циклопические башни, уходящие в свинцовый туман на сотни километров вокруг. Все одинаковые, все в окнах без стекол. Между ними в пустоте летают колонии фиолетовых спор размером с автобус. Наш блок — лишь одна песчинка в бесконечной бетонной пустыне.»',
                choices: [
                    { id: 'anna_note', text: 'Записать свидетельство о внешнем мире (+90 XP)', winNotebook: '[СНАЙПЕР АННА]: Снаружи Гигахруща нет земли — только бесконечные параллельные башни в фиолетовом тумане.', winXp: 90, nextNode: 'node_anna_main' },
                    { id: 'leave', text: '«Жуткое зрелище... Береги себя, Анна.»', winLog: '> Вы спустились с наблюдательного поста.' }
                ]
            },
            node_anna_main: {
                title: 'СМОТРОВАЯ БАШНЯ: АННА',
                text: '«Контролируй дыхание при спуске курка. Выстрел должен быть один.»',
                choices: [
                    { id: 'leave', text: '«Принял.»', winLog: '> Вы вышли в коридор.' }
                ]
            }
        }
    },
    {
        id: 'npc_flamethrower_boris',
        title: 'ВСТРЕЧА: ОГНЕМЁТЧИК БОРИС «ТОРЧ»',
        npc: { name: 'Борис «Торч»', role: 'Старший огнемётчик зачистки', portrait: 'npc_flamethrower_boris.png' },
        text: 'Лестничный пролет насквозь выжжен до черной стеклянной корки. Опершись на раскаленный ствол огнемета РОКС-3, стоит ликвидатор в закопченном асбестовом костюме:\n«Остынь, гражданский, здесь еще бетон дышит жаром. Мы только что выжгли гнездо слизневых пиявок на трех пролетах. Запах паленого белка режет глаза, но зато ни одна спора не шевелится. Хочешь, я твое оружие обработаю огневой закалкой?»',
        choices: [
            { id: 'boris_flame_temper', text: '1. Огневая закалка клинка (+3 к Урону, +70 XP)', winDmg: 3, winXp: 70, winLog: '> Борис прокалил ваше оружие направленной струей пламени (+3 к постоянному урону)!' },
            { id: 'boris_buy_napalm', text: '2. Купить Баллон с огнесмесью «Огонёк» (50 талонов)', reqCost: 50, winLoot: 'flare_gun', winLog: '> Вы приобрели мощный зажигательный баллон ликвидаторов!' },
            { id: 'boris_trade_scrap', text: '3. Сдать металлолом на обварку тепловых экранов (+3 Брони)', reqLoot: 'mat_scrap', winDef: 3, winLog: '> Борис наварил жаропрочные накладки на ваш бронежилет (+3 к Броне)!' },
            { id: 'boris_lore', text: '4. «Как слизь реагирует на огонь?»', nextNode: 'node_boris_lore' },
            { id: 'leave', text: '5. «Чистых коридоров, Борис!»', winLog: '> Ликвидатор поднял закопченную перчатку в прощальном салюте.' }
        ],
        nodes: {
            node_boris_lore: {
                title: 'БОРИС: ОГНЕВАЯ СТЕРИЛИЗАЦИЯ',
                text: 'Борис стучит стальной рукавицей по тяжелому соплу огнемета:\n«Обычные пули эту дрянь только дробят на куски — из одного ошметка через час три новых вырастает. Единственный способ — температура свыше тысячи двухсот градусов. Огнесмесь на основе фосфора и загущенного керосина выжигает псевдоплоть на клеточном уровне, оставляя только хрупкий шлак. В этом блоке закон один: где прошел огнемет — там снова советская власть.»',
                choices: [
                    { id: 'boris_note', text: 'Записать тактику огневой зачистки (+80 XP)', winNotebook: '[ОГНЕМЁТЧИК БОРИС]: Псевдоплоть Самосбора восстанавливается от пуль, но полностью уничтожается пламенем свыше 1200 градусов.', winXp: 80, nextNode: 'node_boris_main' },
                    { id: 'leave', text: '«Надежный метод. Спасибо, Борис.»', winLog: '> Вы вернулись на зачищенный этаж.' }
                ]
            },
            node_boris_main: {
                title: 'ЛЕСТНИЧНЫЙ ЗАСЛОН: БОРИС',
                text: '«Держи пламя в сердце, а палец — на спуске. Прорвемся!»',
                choices: [
                    { id: 'leave', text: '«Так точно!»', winLog: '> Вы покинули пожарный отсек.' }
                ]
            }
        }
    },
    {
        id: 'npc_clockmaker_arseniy',
        title: 'ВСТРЕЧА: ЧАСОВЩИК АРСЕНИЙ',
        npc: { name: 'Арсений Метролог', role: 'Мастер хронометров и реле времени', portrait: 'npc_clockmaker_arseniy.png' },
        text: 'В мастерской с тысячами тикающих маятников и бронзовых шестеренок сухощавый мужчина в белом халате тонким пинцетом выставляет стрелку на тяжелом циферблате:\n«Секунда... еще секунда... Время здесь — единственный абсолютный ориентир. В тумане теряется верх и низ, пропадает память о вчерашнем дне. Но хронометр не врет. Вы пришли настроить временное реле гермозатвора или проверить ход карманных часов?»',
        choices: [
            { id: 'arsen_tempo', text: '1. Калибровка тактического чувства времени (+80 XP, сокращение перезарядок)', winXp: 80, winLog: '> Арсений научил вас ловить тайминг между ударами монстров (+80 XP)!' },
            { id: 'arsen_buy_watch', text: '2. Купить Противоударный хронометр «Молния» (50 талонов)', reqCost: 50, winTalons: 20, winXp: 50, winLog: '> Вы приобрели точные противоударные часы аварийных служб!' },
            { id: 'arsen_repair_mech', text: '3. Ремонт и смазка часовым маслом механизмов (+2 урона, +2 брони)', winDmg: 2, winDef: 2, winLog: '> Механик очистил все подвижные узлы вашего оружия и брони (+2 Урона, +2 Брони)!' },
            { id: 'arsen_lore', text: '4. «Почему перед сиреной часы начинают спешить?»', nextNode: 'node_arsen_lore' },
            { id: 'leave', text: '5. «Точного хода вашим маятникам, мастер.»', winLog: '> Вы вышли под мерный перестук сотен хронометров.' }
        ],
        nodes: {
            node_arsen_lore: {
                title: 'АРСЕНИЙ: АНОМАЛИЯ ВРЕМЕННОЙ ДИЛАТАЦИИ',
                text: 'Часовщик опускает лупу и бережно протирает бархоткой латунный балансир:\n«Самосбор искажает не только пространство бетона, но и темпоральную ткань. За десять минут до сирены механические маятники начинают колебаться на 14% быстрее. Земная гравитация словно проседает, а время сгущается, как кисель. Если ваши часы вдруг побежали вперед — бросайте всё и бегите к ближайшей гермодвери. У вас осталось не более трехсот ударов пульса.»',
                choices: [
                    { id: 'arsen_note', text: 'Записать хронометрическую примету (+85 XP)', winNotebook: '[ЧАСОВЩИК АРСЕНИЙ]: За 10 минут до Самосбора механические часы ускоряют ход на 14% из-за гравитационного искажения.', winXp: 85, nextNode: 'node_arsen_main' },
                    { id: 'leave', text: '«Бесценное знание. Спасибо, Арсений!»', winLog: '> Вы покинули мастерскую времени.' }
                ]
            },
            node_arsen_main: {
                title: 'ЧАСОВАЯ МАСТЕРСКАЯ: АРСЕНИЙ',
                text: '«Каждая секунда на счету. Не тратьте время на пустые сомнения.»',
                choices: [
                    { id: 'leave', text: '«Принял к сведению.»', winLog: '> Вы вышли в коридор.' }
                ]
            }
        }
    },
    {
        id: 'npc_acoustician_gavrila',
        title: 'ВСТРЕЧА: СЛУХАЧ ГАВРИЛА',
        npc: { name: 'Слухач Гаврила', role: 'Акустик-настройщик гермомагистралей', portrait: 'npc_acoustician_gavrila.png' },
        text: 'У развилки гигантских паровых труб сидит человек с плотной черной повязкой на глазах. На голове — тяжелые медные наушники с витыми проводами. Он держит латунную воронку стетоскопа прямо у дрожащего металла:\n«Ш-ш-ш... Замри. Слышишь? На третьем горизонте плита просела на полмиллиметра. А по вентиляционной трубе в пятидесяти метрах перебирает лапами какая-то суставчатая тварь. Я Гаврила, слухач магистралей. Глаза мне без надобности, я ушами весь блок насквозь вижу.»',
        choices: [
            { id: 'gavr_listen_lair', text: '1. «Послушай трубу — где безопасный проход?» (+75 XP, +35 талонов)', winXp: 75, winTalons: 35, winLog: '> Гаврила указал на безопасный коридор в обход засады мутантов (+35 т., +75 XP)!' },
            { id: 'gavr_buy_padding', text: '2. Шумопоглощающая обмотка обуви (40 талонов, +10% к уклонению)', reqCost: 40, winLog: '> Гаврила обмотал ваши подошвы войлочной лентой — шаги стали абсолютно бесшумными!' },
            { id: 'gavr_give_wire', text: '3. Передать медный провод в обмен на звуковую гранату (+60 XP)', reqQuestItem: 'quest_lift_wire', winXp: 60, winLoot: 'antidote_vial', winLog: '> Гаврила собрал из провода и мембраны акустический резонатор (+60 XP)!' },
            { id: 'gavr_lore', text: '4. «О чем поет железобетон перед Самосбором?»', nextNode: 'node_gavr_lore' },
            { id: 'leave', text: '5. «Оставляю тебя наедине со звуками, Гаврила.»', winLog: '> Слухач снова припал ухом к вибрирующей трубе.' }
        ],
        nodes: {
            node_gavr_lore: {
                title: 'ГАВРИЛА: ИНФРАЗВУК БЕЗДНЫ',
                text: 'Слухач приподнимает край наушника и его лицо каменеет:\n«Перед самым началом сирены бетон начинает петь на частоте семь герц. Человеческое ухо этот звук не слышит, но его чует нутро: накатывает тошнота, волосы на затылке дыбом встают, а крысы в шахтах начинают в кровь разбивать морды о решетки. Это вибрирует вся несущая арматура Гигахруща. Так скрипит гигантский скелет нашего дома.»',
                choices: [
                    { id: 'gavr_note', text: 'Записать явление инфразвука бетона (+85 XP)', winNotebook: '[СЛУХАЧ ГАВРИЛА]: За 10 минут до Самосбора бетон вибрирует с частотой 7 Гц, вызывая животную панику и тошноту.', winXp: 85, nextNode: 'node_gavr_main' },
                    { id: 'leave', text: '«Спасибо за предупреждение, Гаврила.»', winLog: '> Вы тихо отошли от развилки труб.' }
                ]
            },
            node_gavr_main: {
                title: 'РАЗВИЛКА ТРУБ: ГАВРИЛА',
                text: '«Слушай тишину. Если в вентиляции смолк шум воздуха — ложись на пол и задраивай люк.»',
                choices: [
                    { id: 'leave', text: '«Понял.»', winLog: '> Вы покинули магистраль.' }
                ]
            }
        }
    },
    {
        id: 'npc_chemist_degas',
        title: 'ВСТРЕЧА: ХИМИК СТАНЦИИ ДЕГАЗАЦИИ СЕМЁН',
        npc: { name: 'Инженер Семён', role: 'Начальник станции дегазации', portrait: 'npc_chemist_degas.png' },
        text: 'Шлюзовая камера залита резким запахом хлорамина и щелочи. Мужчина в тяжелом герметичном комбинезоне с двумя массивными фильтрующими коробками переливает шипящую изумрудную жидкость в стеклянную колбу:\n«Стой в дезинфекционном лотке! Обувь в растворе сполосни, не разноси споры. Станция дегазации работает на полную мощность. Мы нейтрализуем кислотный осадок, который затягивает из вентиляционных шахт. Нужна дезактивация или свежий патрон для респиратора?»',
        choices: [
            { id: 'chem_decon_full', text: '1. Полная дегазация снаряжения (+100 HP, восстановление фильтра до 100%)', winHp: 100, winFilter: 100, winLog: '> Семён обработал вас горячей нейтрализующей пеной: фильтр и здоровье восстановлены до 100%!' },
            { id: 'chem_buy_filter', text: '2. Купить Угольный фильтрующий патрон повышенной емкости (35 талонов)', reqCost: 35, winFilter: 100, winLog: '> Вы приобрели свежий загерметизированный фильтр ГП-7!' },
            { id: 'chem_buy_cure', text: '3. Купить Флакон щелочного нейтрализатора био-слизи (40 талонов)', reqCost: 40, winLoot: 'antidote_vial', winLog: '> Вы приобрели концентрированный химический нейтрализатор слизи.' },
            { id: 'chem_lore', text: '4. «Из чего на самом деле состоит фиолетовый туман?»', nextNode: 'node_chem_lore' },
            { id: 'leave', text: '5. «Спасибо за очистку, инженер!»', winLog: '> Вы вышли из дезинфекционного шлюза в чистый коридор.' }
        ],
        nodes: {
            node_chem_lore: {
                title: 'СЕМЁН: ХИМИЧЕСКИЙ АНАЛИЗ САМОСБОРА',
                text: 'Семён ставит колбу в штатив и подкручивает регулировочный винт горелки:\n«Это не просто туман и не обычный газ. Наш спектрометр показывает полимерные белковые цепочки неизвестной структуры, насыщенные летучими энзимами. При контакте с воздухом они вызывают мгновенный некроз легочной ткани и растворяют железобетонную связку. Но концентрированный щелочной раствор разрывает эти связи за считанные секунды. Держи щелочь при себе — она спасает жизнь.»',
                choices: [
                    { id: 'chem_note', text: 'Записать химическую формулу нейтрализатора (+85 XP)', winNotebook: '[ХИМИК СЕМЁН]: Туман Самосбора состоит из полимерных белковых энзимов, которые мгновенно разрушаются щелочным раствором.', winXp: 85, nextNode: 'node_chem_main' },
                    { id: 'leave', text: '«Наука победит туман. Спасибо, Семён!»', winLog: '> Вы покинули станцию дегазации.' }
                ]
            },
            node_chem_main: {
                title: 'ДЕГАЗАЦИОННАЯ СТАНЦИЯ: СЕМЁН',
                text: '«Респиратор проверяй каждые полчаса на герметичность обтюратора. Чистого дыхания!»',
                choices: [
                    { id: 'leave', text: '«Так точно!»', winLog: '> Вы вышли в коридор.' }
                ]
            }
        }
    },


    // ===== 10 ЛОВУШЕК И ОПАСНЫХ НАХОДОК ГИГАХРУЩА =====
    {
        id: 'trap_tripwire_grenade',
        title: '⚠️ ЛОВУШКА: РАСТЯЖКА С ГРАНАТОЙ РГД-5',
        text: 'В полутемном проеме между стеллажами натянут тонкий стальной тросик. Внизу, замаскированная обломками кирпича, взведена осколочная граната РГД-5. Рядом лежит оброненная сумка ликвидатора с талонами.',
        choices: [
            { id: 'tripwire_disarm', text: '1. «Осторожно перекусить проволоку кусачками и обезвредить»', winLoot: 'special_grenade', winTalons: 60, winXp: 50, winLog: '> УСПЕХ! Вы сняли натяжение тросика и безопасно забрали боевую гранату и талоны (+60 т., +50 XP)!' },
            { id: 'tripwire_rush', text: '2. «Попытаться перешагнуть в темноте и выдернуть сумку»', loseHp: 45, winLog: '> ВЗРЫВ! Нога зацепила натянутый тросик, осколки гранаты пробили бронежилет!' },
            { id: 'leave', text: '3. Отойти назад и не рисковать', winLog: '> Вы благоразумно обошли заминированный проход.' }
        ]
    },
    {
        id: 'trap_electric_capacitor',
        title: '⚠️ ЛОВУШКА: ИСКРЯЩИЙ СИЛОВОЙ ЩИТ',
        text: 'В развороченном распределительном шкафу с гулом мерцает конденсаторная батарея. На оголенной медной шине лежит нетронутая запечатанная Военная аптечка и связка талонов.',
        choices: [
            { id: 'capac_isolate', text: '1. «Изолировать контакты диэлектрической планкой и достать аптечку»', winLoot: 'food_medkit', winTalons: 45, winXp: 45, winLog: '> УСПЕХ! Вы аккуратно сняли аптечку с контактов без замыкания (+45 т., +45 XP)!' },
            { id: 'capac_grab', text: '2. «Схватить аптечку резким движением руки»', loseHp: 40, winLog: '> УДАР ТОКОМ! Мощный разряд в 6000 вольт ударил через перчатку и отбросил вас на стену!' },
            { id: 'leave', text: '3. Обойти искрящий шкаф стороной', winLog: '> Вы решили не рисковать жизнью ради аптечки.' }
        ]
    },
    {
        id: 'trap_acid_pressure_pipe',
        title: '⚠️ ЛОВУШКА: КИСЛОТНЫЙ ПАРОПРОВОД',
        text: 'Из трещины в чугунной магистрали под давлением бьет струя едкого серного пара. За шипящей завесой виден стальной оружейный кейс с Закаленным мачете.',
        choices: [
            { id: 'acid_valve', text: '1. «Нащупать вентиль перекрытия ключом и стравить давление»', winLoot: 'weapon_machete_steel', winTalons: 50, winXp: 55, winLog: '> УСПЕХ! Вентиль затянут, струя угасла! В кейсе обнаружено отличное Закаленное мачете (+50 т.)!' },
            { id: 'acid_rush', text: '2. «Проскочить сквозь струю пара напролом»', loseHp: 40, winLog: '> КИСЛОТНЫЙ ОЖОГ! Концентрированный пар проел комбинезон и оставил глубокие ожоги кожи!' },
            { id: 'leave', text: '3. Отступить из загазованного отсека', winLog: '> Вы отошли в чистый коридор.' }
        ]
    },
    {
        id: 'trap_flesh_floor_maw',
        title: '⚠️ ЛОВУШКА: ПАСТЬ ПСЕВДОПЛОТИ В ПОЛУ',
        text: 'Бетонная плита пола разошлась живым разломом, в глубине которого часто дышит челюсть с зубами из острой арматуры. В глотке застрял кошелек с талонами.',
        choices: [
            { id: 'maw_brace', text: '1. «Забить стальную балку враспор челюстей и вытащить кошелек»', winTalons: 110, winXp: 60, winLog: '> УСПЕХ! Распорка выдержала бешеное смыкание пасти! Вы вытащили увесистый кошелек (+110 т., +60 XP)!' },
            { id: 'maw_grab', text: '2. «Быстро сунуть руку в пасть вслепую»', loseHp: 50, winLog: '> ХРУСТ КОСТЕЙ! Живая пасть мгновенно захлопнулась, вонзив зубы-арматуру в плечо!' },
            { id: 'leave', text: '3. Перепрыгнуть разлом и идти дальше', winLog: '> Вы поспешили удалиться от мерно дышащей дыры в бетоне.' }
        ]
    },
    {
        id: 'trap_infected_corpse',
        title: '⚠️ ЛОВУШКА: ЗАМИНИРОВАННЫЕ ОСТАНКИ',
        text: 'У стены сидит затихший конвоир в форме ВОХР. На поясе висит кобура с Редким пистолетом, но к спусковой скобе прикручена проволока натяжного взрывателя фугаса.',
        choices: [
            { id: 'corpse_cut', text: '1. «Осторожно срезать проволоку взрывателя скальпелем»', winLoot: 'weapon_pistol_rare', winTalons: 50, winXp: 50, winLog: '> УСПЕХ! Взрыватель деактивирован! Трофейный Редкий пистолет теперь ваш (+50 т., +50 XP)!' },
            { id: 'corpse_yank', text: '2. «Резко дернуть кобуру на себя»', loseHp: 45, winLog: '> ПОДРЫВ ФУГАСА! Взрывная волна и свинцовая шрапнель изрешетили ваше снаряжение!' },
            { id: 'leave', text: '3. Не трогать останки бойца', winLog: '> Вы оставили павшего конвоира в покое.' }
        ]
    },
    {
        id: 'trap_spore_container',
        title: '⚠️ ЛОВУШКА: КОНТЕЙНЕР СО СПОРАМИ «ШТАММ-14»',
        text: 'На столике заброшенной лаборатории стоит герметичный стеклянный цилиндр с надписью «ШТАММ-14. СМЕРТЕЛЬНО». Внутри покоится ценная ампула чистого Биоконцентрата.',
        choices: [
            { id: 'spore_drain', text: '1. «Открыть дренажный клапан и медленно стравить споры через фильтр»', winLoot: 'food_pure', winTalons: 70, winXp: 60, winLog: '> УСПЕХ! Штамм нейтрализован! Вы достали чистейший Биоконцентрат и талоны (+70 т., +60 XP)!' },
            { id: 'spore_smash', text: '2. «Разбить колбу рукоятью оружия»', loseHp: 35, winLog: '> ТОКСИЧЕСКИЙ ВЫБРОС! Ядовитые споры мгновенно обожгли дыхательные пути и разъели фильтр!' },
            { id: 'leave', text: '3. Оставить колбу на столике', winLog: '> Вы решили не связываться с биологическим оружием.' }
        ]
    },
    {
        id: 'trap_counterweight_cable',
        title: '⚠️ ЛОВУШКА: НАКРЕНИВШИЙСЯ ПРОТИВОВЕС',
        text: 'Многотонная чугунная болванка лифтового противовеса опасно накренилась на надорванном тросе. Под ней зажат выпавший армейский ящик со снабжением.',
        choices: [
            { id: 'weight_jack', text: '1. «Подпереть плиту стальным домкратом и извлечь ящик»', winLoot: 'food_mre', winTalons: 65, winXp: 50, winLog: '> УСПЕХ! Домкрат удержал вес! Вы вытащили армейский Сухпаек ВОХР и припасы (+65 т., +50 XP)!' },
            { id: 'weight_dive', text: '2. «Нырнуть под висящую махину и рвануть ящик»', loseHp: 50, winLog: '> ОБВАЛ! Трос лопнул с пушечным грохотом, чугунная плита сокрушила ваши плечи!' },
            { id: 'leave', text: '3. Обойти опасную балку', winLog: '> Вы благоразумно обошли висящую на волоске громадину.' }
        ]
    },
    {
        id: 'trap_auto_turret_motion',
        title: '⚠️ ЛОВУШКА: АВТОНОМНАЯ ТУРЕЛЬ ДИСПЕТЧЕРА',
        text: 'Под потолком коридора активировалась автоматическая турель с пулеметом. Её красный фотодиод медленно сканирует сектор. Рядом стоит брошенный сейф коменданта.',
        choices: [
            { id: 'turret_sneak', text: '1. «Обойти турель по вентиляционной балке сзади и перерезать кабель»', winTalons: 95, winLoot: 'food_medkit', winXp: 70, winLog: '> УСПЕХ! Турель обесточена! Сейф коменданта вскрыт: найдены талоны и аптечка (+95 т., +70 XP)!' },
            { id: 'turret_dash', text: '2. «Попытаться проскочить коридор зигзагом»', loseHp: 45, winLog: '> ПУЛЕМЕТНАЯ ОЧЕРЕДЬ! Бронебойные пули 7.62 нанесли тяжелые пулевые ранения!' },
            { id: 'leave', text: '3. Укрыться за гермодверью', winLog: '> Вы спрятались от прицела охранной турели.' }
        ]
    },
    {
        id: 'trap_radioactive_vent',
        title: '⚠️ ЛОВУШКА: ФОНЯЩИЙ ТЕПЛООБМЕННИК',
        text: 'Свинцовая крышка теплообменника сорвана, воздух дрожит от жара, а дозиметр надрывно верещит. В центре раскаленного узла лежит редкий Топливный элемент.',
        choices: [
            { id: 'rad_tongs', text: '1. «Извлечь элемент длинными свинцовыми клещами»', winQuestItem: 'quest_battery', winTalons: 80, winXp: 65, winLog: '> УСПЕХ! Топливный элемент извлечен без ожогов и помещен в контейнер (+80 т., +65 XP)!' },
            { id: 'rad_grab', text: '2. «Схватить элемент брезентовой рукавицей»', loseHp: 40, winLog: '> ТЕРМО-РАДИАЦИОННЫЙ УДАР! Рукавица вспыхнула, сильнейший лучевой ожог плоти!' },
            { id: 'leave', text: '3. Отойти от радиоактивной зоны', winLog: '> Вы поспешили уйти подальше от треска дозиметра.' }
        ]
    },
    {
        id: 'trap_suction_fan',
        title: '⚠️ ЛОВУШКА: ВАКУУМНЫЙ ВЕНТИЛЯТОР ОТКАЧКИ',
        text: 'Турбина дымоудаления бешено вращается за сорванной решеткой, создавая ураганную тягу. К лопастям присосало кожаный планшет офицера ВОХР с талонами.',
        choices: [
            { id: 'fan_jam', text: '1. «Забить стальной лом между зубьями крыльчатки и остановить вращение»', winTalons: 100, winLoot: 'antidote_vial', winXp: 60, winLog: '> УСПЕХ! Турбина заклинена со скрежетом! Планшет офицера с талонами и сывороткой у вас (+100 т.)!' },
            { id: 'fan_reach', text: '2. «Попытаться сорвать планшет голыми руками на лету»', loseHp: 45, winLog: '> ЛОПАСТИ ТУРБИНЫ! Пальцы затянуло во вращающиеся лезвия мясорубки!' },
            { id: 'leave', text: '3. Обойти гудящую шахту стороной', winLog: '> Вы оставили турбину завывать в темноте.' }
        ]
    },

    // --- ТАЙНИКИ И НАХОДКИ КВЕСТОВЫХ ПРЕДМЕТОВ (ЭТАЖИ 0-29) ---
    // Стартовые (Этаж 0)
    { id: 'cache_toolbox', title: 'НАХОДКА: РАЗБИТЫЙ ЯЩИК СЛЕСАРЯ', text: 'В технической нише валяется перевернутый ящик сантехников.', choices: [{ id: 'take_tools', text: 'Забрать Болторез', winQuestItem: 'quest_boltcutter', winTalons: 20, winLog: '> Найден Ржавый болторез!' }] },
    { id: 'cache_fusebox', title: 'НАХОДКА: РАСПРЕДЕЛИТЕЛЬНЫЙ ЩИТ', text: 'В обугленном щитке автоматики блестит керамический корпус.', choices: [{ id: 'take_fuse', text: 'Извлечь Предохранитель', winQuestItem: 'quest_fuse', winLog: '> Найден Предохранитель!' }] },
    { id: 'cache_corpse', title: 'НАХОДКА: ОСТАНКИ КОНВОИРА', text: 'У щитка лежат останки конвоира в разорванной шинели.', choices: [{ id: 'search_corpse', text: 'Осмотреть тело', winQuestItem: 'quest_battery', winLoot: 'special_knife', winLog: '> Найден Топливный элемент!' }] },
    { id: 'find_lift_repair', title: 'НАХОДКА: ЗАПЧАСТИ ЛИФТА', text: 'Опечатанный ящик со знаком службы главного лифта.', choices: [{ id: 'take_repair', text: 'Забрать Ремкомплект лифта', winQuestItem: 'quest_lift_repair', winLog: '> Найден Ремкомплект лифта!' }] },
    { id: 'find_lift_buttons', title: 'НАХОДКА: ПАНЕЛЬ УПРАВЛЕНИЯ', text: 'Сорванная панель диспетчера со связкой кнопок.', choices: [{ id: 'take_buttons', text: 'Снять Блок кнопок', winQuestItem: 'quest_lift_buttons', winLog: '> Найден Блок кнопок лифта!' }] },
    { id: 'find_lift_wire', title: 'НАХОДКА: СИЛОВОЙ КАБЕЛЬ', text: 'Из генератора торчит неповрежденный силовой кабель.', choices: [{ id: 'take_wire', text: 'Срезать Провод генератора', winQuestItem: 'quest_lift_wire', winLog: '> Найден Провод генератора!' }] },

    // Этажи 1-4 (Катакомбы ЖКХ)
    { id: 'cache_wrench_heavy', title: 'НАХОДКА: СЛЕСАРНЫЙ СТЕЛЛАЖ', text: 'На верстаке аварийной бригады лежит тяжелый разводной ключ.', choices: [{ id: 'take_wrench', text: 'Взять Разводной ключ', winQuestItem: 'quest_wrench_heavy', winLog: '> Найден Тяжелый разводной ключ!' }] },
    { id: 'cache_pressure_valve', title: 'НАХОДКА: ГИДРАВЛИЧЕСКИЙ УЗЕЛ', text: 'В разобранной трубе закреплен латунный клапан сброса давления.', choices: [{ id: 'take_valve', text: 'Скрутить Клапан сброса давления', winQuestItem: 'quest_pressure_valve', winLog: '> Найден Клапан сброса давления!' }] },
    { id: 'cache_coagulant', title: 'НАХОДКА: ХИМИЧЕСКИЙ СКЛАД', text: 'В герметичном контейнере сохранилась канистра реагента.', choices: [{ id: 'take_coag', text: 'Забрать Канистру коагулянта', winQuestItem: 'quest_coagulant', winLog: '> Найдена Канистра коагулянта!' }] },
    { id: 'cache_pipe_patch', title: 'НАХОДКА: АВАРИЙНЫЙ НАБОР', text: 'На полке лежит толстая свинцовая заплата для пробоин.', choices: [{ id: 'take_patch', text: 'Забрать Свинцовую заплату', winQuestItem: 'quest_pipe_patch', winLog: '> Найдена Свинцовая заплата!' }] },
    { id: 'cache_manometer', title: 'НАХОДКА: КОТЕЛЬНЫЙ ЩИТ', text: 'Среди осколков уцелел манометр сверхвысокого давления.', choices: [{ id: 'take_mano', text: 'Снять Манометр давления', winQuestItem: 'quest_manometer', winLog: '> Найден Манометр высокого давления!' }] },
    { id: 'cache_boiler_crank', title: 'НАХОДКА: МАГИСТРАЛЬНЫЙ ВЕНТИЛЬ', text: 'На полу валяется чугунный штурвал задвижки.', choices: [{ id: 'take_crank', text: 'Поднять Вентильную рукоять', winQuestItem: 'quest_boiler_crank', winLog: '> Найдена Вентильная рукоять!' }] },
    { id: 'cache_slime_sample', title: 'НАХОДКА: КОЛБА ИССЛЕДОВАТЕЛЯ', text: 'В сумке погибшего лаборанта лежит проба едкой слизи.', choices: [{ id: 'take_slime', text: 'Взять Пробу слизи', winQuestItem: 'quest_slime_sample', winLog: '> Найдена Проба едкой слизи!' }] },
    { id: 'find_elevator_gear_1', title: 'НАХОДКА: ЛЕБЕДОЧНЫЙ РЕДУКТОР', text: 'В разобранной лебедке блестит массивная зубчатая шестерня.', choices: [{ id: 'take_gear', text: 'Извлечь Зубчатую шестерню лебедки', winQuestItem: 'quest_elevator_gear_1', winLog: '> Найдена Зубчатая шестерня лебедки!' }] },

    // Этажи 5-9 (Спецархив и Бюрократия)
    { id: 'cache_punchcard', title: 'НАХОДКА: СЕЙФ ПЕРФОКАРТ', text: 'В стальном шкафу лежит секретная перфокарта с гербом.', choices: [{ id: 'take_pc', text: 'Забрать Секретную перфокарту', winQuestItem: 'quest_punchcard_secret', winLog: '> Найдена Секретная перфокарта!' }] },
    { id: 'cache_cipher_disc', title: 'НАХОДКА: ДЕШИФРАТОР НКВД', text: 'В тайнике машинистки спрятан латунный диск шифратора.', choices: [{ id: 'take_cd', text: 'Взять Диск шифратора', winQuestItem: 'quest_cipher_disc', winLog: '> Найден Диск шифратора!' }] },
    { id: 'cache_commissar_stamp', title: 'НАХОДКА: СТОЛ КОМИССАРА', text: 'На массивном столе лежит тяжелая печать политотдела.', choices: [{ id: 'take_stamp', text: 'Забрать Печать комиссара', winQuestItem: 'quest_commissar_stamp', winLog: '> Найдена Печать комиссара!' }] },
    { id: 'cache_magnetic_tape', title: 'НАХОДКА: БОБИНА СПЕЦВЕЩАНИЯ', text: 'В радиоаппаратной найдена пленка с записями директив.', choices: [{ id: 'take_tape', text: 'Забрать Бобину спецвещания', winQuestItem: 'quest_magnetic_tape', winLog: '> Найдена Бобина спецвещания!' }] },
    { id: 'cache_archive_keycard', title: 'НАХОДКА: КАРТА СПЕЦХРАНА', text: 'В опечатанном кейсе лежит карта доступа высшего уровня.', choices: [{ id: 'take_card', text: 'Забрать Ключ-карту Архивариуса', winQuestItem: 'quest_archive_keycard', winLog: '> Найдена Ключ-карта Архивариуса!' }] },
    { id: 'find_elevator_cable_2', title: 'НАХОДКА: БУХТА СТАЛЬНОГО ТРОСА', text: 'В шахте лежит неповрежденный бронированный трос.', choices: [{ id: 'take_cable', text: 'Срезать Бронированный трос', winQuestItem: 'quest_elevator_cable_2', winLog: '> Найден Бронированный трос!' }] },

    // Этажи 10-14 (Энергоблок и Реактор)
    { id: 'cache_coolant_rod', title: 'НАХОДКА: КАССЕТА ОХЛАДИТЕЛЯ', text: 'В защитном пенале светится стержень охладителя.', choices: [{ id: 'take_rod', text: 'Извлечь Стержень охладителя', winQuestItem: 'quest_coolant_rod', winLog: '> Найден Стержень охладителя!' }] },
    { id: 'cache_highvolt_relay', title: 'НАХОДКА: ВЫСОКОВОЛЬТНЫЙ ЩИТ', text: 'Среди оплавленных проводов уцелело мощное реле.', choices: [{ id: 'take_relay', text: 'Забрать Высоковольтное реле', winQuestItem: 'quest_highvolt_relay', winLog: '> Найдено Высоковольтное реле!' }] },
    { id: 'cache_copper_inductor', title: 'НАХОДКА: МЕДНЫЙ СТАТОР', text: 'В трансформаторе установлена массивная медная катушка.', choices: [{ id: 'take_ind', text: 'Снять Медную катушку', winQuestItem: 'quest_copper_inductor', winLog: '> Найдена Медная катушка индуктивности!' }] },
    { id: 'cache_dielectric_gloves', title: 'НАХОДКА: СТОЙКА ЭЛЕКТРИКА', text: 'На полке лежит надежный керамический диэлектрический изолятор.', choices: [{ id: 'take_iso', text: 'Взять Диэлектрический изолятор', winQuestItem: 'quest_dielectric_gloves', winLog: '> Найден Диэлектрический изолятор!' }] },
    { id: 'cache_lead_baffle', title: 'НАХОДКА: РАДИАЦИОННАЯ ЗАЩИТА', text: 'Тяжелая свинцовая заслонка с маркировкой радиации.', choices: [{ id: 'take_lead', text: 'Забрать Свинцовую заслонку', winQuestItem: 'quest_lead_baffle', winLog: '> Найдена Свинцовая заслонка!' }] },
    { id: 'find_elevator_motor_3', title: 'НАХОДКА: ТЯГОВЫЙ ПРИВОД', text: 'В технической нише лежит запасной электропривод клети.', choices: [{ id: 'take_motor', text: 'Погрузить Электропривод лифта', winQuestItem: 'quest_elevator_motor_3', winLog: '> Найден Электропривод лифта!' }] },

    // Этажи 15-19 (Цитадель ВОХР)
    { id: 'cache_vokhr_token', title: 'НАХОДКА: ЖЕТОН СТАРШИНЫ', text: 'На гильзах лежит стальной армейский личный жетон.', choices: [{ id: 'take_tok', text: 'Забрать Жетон старшины ВОХР', winQuestItem: 'quest_vokhr_token', winLog: '> Найден Жетон старшины ВОХР!' }] },
    { id: 'cache_officer_cipher', title: 'НАХОДКА: ПЛАНШЕТ ДЕЖУРНОГО', text: 'В командирской сумке лежит блокнот с кодами постов.', choices: [{ id: 'take_ciph', text: 'Взять Блокнот с шифрами взвода', winQuestItem: 'quest_officer_cipher', winLog: '> Найден Блокнот с шифрами взвода!' }] },
    { id: 'cache_decon_filter', title: 'НАХОДКА: АРМЕЙСКИЙ ФИЛЬТР', text: 'В ящике химзащиты лежит мощный дегазационный фильтр.', choices: [{ id: 'take_decon', text: 'Забрать Дегазационный фильтр', winQuestItem: 'quest_decon_filter', winLog: '> Найден Дегазационный фильтр!' }] },
    { id: 'cache_brass_keys', title: 'НАХОДКА: КЛЮЧИ НАДЗИРАТЕЛЯ', text: 'На поясе конвоира висит связка тяжелых латунных ключей.', choices: [{ id: 'take_bkeys', text: 'Снять Связку латунных ключей', winQuestItem: 'quest_brass_keys', winLog: '> Найдена Связка латунных ключей!' }] },
    { id: 'cache_commandant_seal', title: 'НАХОДКА: ПЛОМБА ШТАБА', text: 'Красная магнитная пломба с личной печатью Коменданта.', choices: [{ id: 'take_seal', text: 'Забрать Магнитную пломбу', winQuestItem: 'quest_commandant_seal', winLog: '> Найдена Магнитная пломба коменданта!' }] },
    { id: 'find_elevator_hydraulic_4', title: 'НАХОДКА: ГИДРАВЛИЧЕСКИЙ ПОРШЕНЬ', text: 'В ремонтной нише лежит гидроцилиндр подъемника.', choices: [{ id: 'take_hydra', text: 'Забрать Гидроцилиндр клети', winQuestItem: 'quest_elevator_hydraulic_4', winLog: '> Найден Гидроцилиндр клети!' }] },

    // Этажи 20-24 (Мясные Катакомбы)
    { id: 'cache_meat_relic', title: 'НАХОДКА: ОКАМЕНЕВШАЯ ПЛОТЬ', text: 'Кусок биомассы, затвердевший до прочности базальта.', choices: [{ id: 'take_mrelic', text: 'Взять Окаменевший мясной нарост', winQuestItem: 'quest_meat_relic', winLog: '> Найден Окаменевший мясной нарост!' }] },
    { id: 'cache_bone_chisel', title: 'НАХОДКА: РИТУАЛЬНЫЙ РЕЗЕЦ', text: 'Острое зубило, выточенное из бедренной кости мутанта.', choices: [{ id: 'take_chisel', text: 'Взять Костяное зубило', winQuestItem: 'quest_bone_chisel', winLog: '> Найдено Костяное зубило сектантов!' }] },
    { id: 'cache_ritual_chalice', title: 'НАХОДКА: ЧАША КРОВИ ТУМАНА', text: 'Медный кубок, наполненный темной шипящей влагой.', choices: [{ id: 'take_chalice', text: 'Взять Чашу крови тумана', winQuestItem: 'quest_ritual_chalice', winLog: '> Найдена Чаша крови тумана!' }] },
    { id: 'cache_cult_psalter', title: 'НАХОДКА: КНИГА ПСАЛМОВ', text: 'Переплетенный в сыромятную кожу псалтырь культа.', choices: [{ id: 'take_psalter', text: 'Забрать Псалтырь Тумана', winQuestItem: 'quest_cult_psalter', winLog: '> Найден Псалтырь Неизбежного Тумана!' }] },
    { id: 'cache_flesh_key', title: 'НАХОДКА: ЖИВОЙ КЛЮЧ-СИМБИОТ', text: 'Органический ключ с шевелящимися усиками на жале.', choices: [{ id: 'take_fkey', text: 'Взять Живой ключ-симбиот', winQuestItem: 'quest_flesh_key', winLog: '> Найден Живой ключ-симбиот!' }] },
    { id: 'find_elevator_seal_5', title: 'НАХОДКА: ОЧИСТИТЕЛЬНЫЙ ЗНАК', text: 'Свинцовая плита с вытравленной антибиотической руной.', choices: [{ id: 'take_seal5', text: 'Забрать Очистительный знак лифта', winQuestItem: 'quest_elevator_seal_5', winLog: '> Найден Очистительный знак лифта!' }] },

    // Этажи 25-29 (Чрево Чернобога)
    { id: 'cache_singularity_core', title: 'НАХОДКА: СГУСТОК ВРЕМЕНИ', text: 'В эпицентре пространственной воронки застыл сгусток времени.', choices: [{ id: 'take_core', text: 'Забрать Сгусток времени', winQuestItem: 'quest_singularity_core', winLog: '> Найден Сгусток времени!' }] },
    { id: 'cache_black_prism', title: 'НАХОДКА: ОБСИДИАНОВАЯ ПРИЗМА', text: 'Осколок зеркала из черного стекла, поглощающий свет.', choices: [{ id: 'take_prism', text: 'Взять Призму черного стекла', winQuestItem: 'quest_black_prism', winLog: '> Найдена Призма черного стекла!' }] },
    { id: 'cache_master_blueprint', title: 'НАХОДКА: ИСТИННЫЙ ЧЕРТЕЖ', text: 'Первородный свиток плана Гигахрущевки.', choices: [{ id: 'take_bp', text: 'Забрать Истинный чертеж', winQuestItem: 'quest_master_blueprint', winLog: '> Найден Истинный чертеж Гигахрущевки!' }] },
    { id: 'cache_reality_anchor', title: 'НАХОДКА: ЯКОРЬ РЕАЛЬНОСТИ', text: 'Латунный гироскоп, удерживающий границы материи.', choices: [{ id: 'take_anc', text: 'Забрать Якорь реальности', winQuestItem: 'quest_reality_anchor', winLog: '> Найден Якорь реальности!' }] },
    { id: 'cache_chernobog_key', title: 'НАХОДКА: КЛЮЧ РАЗРЫВА ЦИКЛА', text: 'Черный ключ, источающий темное пламя Самосбора.', choices: [{ id: 'take_ckey', text: 'Забрать Ключ разрыва цикла', winQuestItem: 'quest_chernobog_key', winLog: '> Найден Ключ разрыва цикла!' }] },
    { id: 'find_elevator_final_key', title: 'НАХОДКА: КЛЮЧ БЕЗДНЫ', text: 'Финальный ключ спуска в логово Чернобога на 30 этаж.', choices: [{ id: 'take_finkey', text: 'Принять Ключ Бездны', winQuestItem: 'quest_elevator_final_key', winLog: '> Найден Ключ Бездны!' }] }
];

function getRandomEventForPlayer(p, currentFloor) {
    let pool = [];
    let hasItem = (id) => (p.foundItems && p.foundItems.includes(id)) || (p.questItems && p.questItems.includes(id));
    const cfg = FLOOR_CONFIGS[currentFloor] || FLOOR_CONFIGS[0];

    // Приоритет: квестовые ключи текущего этажа и лифта
    const needed = [...(cfg.elevatorKeys || []), ...(cfg.keys || [])];
    const keyEventMap = {
        quest_lift_repair: 'find_lift_repair', quest_lift_buttons: 'find_lift_buttons', quest_lift_wire: 'find_lift_wire',
        quest_boltcutter: 'cache_toolbox', quest_fuse: 'cache_fusebox', quest_battery: 'cache_corpse', quest_red_card: 'cache_corpse',
        quest_wrench_heavy: 'cache_wrench_heavy', quest_pressure_valve: 'cache_pressure_valve', quest_coagulant: 'cache_coagulant',
        quest_pipe_patch: 'cache_pipe_patch', quest_manometer: 'cache_manometer', quest_boiler_crank: 'cache_boiler_crank',
        quest_slime_sample: 'cache_slime_sample', quest_elevator_gear_1: 'find_elevator_gear_1',
        quest_punchcard_secret: 'cache_punchcard', quest_cipher_disc: 'cache_cipher_disc', quest_commissar_stamp: 'cache_commissar_stamp',
        quest_magnetic_tape: 'cache_magnetic_tape', quest_archive_keycard: 'cache_archive_keycard', quest_elevator_cable_2: 'find_elevator_cable_2',
        quest_coolant_rod: 'cache_coolant_rod', quest_highvolt_relay: 'cache_highvolt_relay', quest_copper_inductor: 'cache_copper_inductor',
        quest_dielectric_gloves: 'cache_dielectric_gloves', quest_lead_baffle: 'cache_lead_baffle', quest_elevator_motor_3: 'find_elevator_motor_3',
        quest_vokhr_token: 'cache_vokhr_token', quest_officer_cipher: 'cache_officer_cipher', quest_decon_filter: 'cache_decon_filter',
        quest_brass_keys: 'cache_brass_keys', quest_commandant_seal: 'cache_commandant_seal', quest_elevator_hydraulic_4: 'find_elevator_hydraulic_4',
        quest_meat_relic: 'cache_meat_relic', quest_bone_chisel: 'cache_bone_chisel', quest_ritual_chalice: 'cache_ritual_chalice',
        quest_cult_psalter: 'cache_cult_psalter', quest_flesh_key: 'cache_flesh_key', quest_elevator_seal_5: 'find_elevator_seal_5',
        quest_singularity_core: 'cache_singularity_core', quest_black_prism: 'cache_black_prism', quest_master_blueprint: 'cache_master_blueprint',
        quest_reality_anchor: 'cache_reality_anchor', quest_chernobog_key: 'cache_chernobog_key', quest_elevator_final_key: 'find_elevator_final_key'
    };

    for (let k of needed) {
        if (!hasItem(k) && keyEventMap[k]) {
            let ev = RANDOM_EVENTS.find(e => e.id === keyEventMap[k]);
            if (ev) pool.push(ev);
        }
    }

    // NPC в зависимости от яруса этажей (полный ансамбль из 20 уникальных сюжетных персонажей)
    if (currentFloor <= 4) {
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_plumber_mikhalych'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_medic_klavdiya'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_cook_valya'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_projectionist_saveliy'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_mechanic_makar'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_scavenger_syoma'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_stalker'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'trap_tripwire_grenade'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'trap_electric_capacitor'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'meat_smell'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'toxic_steam'));
    } else if (currentFloor <= 9) {
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_librarian_zoya'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_radio_mayak'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_agronomist_serafima'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_inspector_kovalev'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_clockmaker_arseniy'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_archivist'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_scientist'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'trap_acid_pressure_pipe'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'trap_spore_container'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'whispering_concrete'));
    } else if (currentFloor <= 14) {
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_smelter_kuzma'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_flamethrower_boris'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_engineer_zaslavsky'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_plumber_mikhalych'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_chemist_degas'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_liquidator'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'trap_counterweight_cable'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'trap_radioactive_vent'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'toxic_steam'));
    } else if (currentFloor <= 19) {
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_sergeant_tarasov'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_sniper_anna'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_guide_erofey'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_acoustician_gavrila'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_flamethrower_boris'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_vokhr'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'trap_infected_corpse'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'trap_auto_turret_motion'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'whispering_concrete'));
    } else if (currentFloor <= 24) {
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_hermit_azariy'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_acoustician_gavrila'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_chemist_degas'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_clockmaker_arseniy'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_sniper_anna'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_cultist'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'trap_flesh_floor_maw'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'trap_suction_fan'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'meat_smell'));
    } else {
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_hermit_azariy'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_sniper_anna'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_acoustician_gavrila'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_flamethrower_boris'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_chemist_degas'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_cultist'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'trap_flesh_floor_maw'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'trap_auto_turret_motion'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'whispering_concrete'));
        pool.push(RANDOM_EVENTS.find(e => e.id === 'meat_smell'));
    }

    pool.push(RANDOM_EVENTS.find(e => e.id === 'npc_trader'));
    pool = pool.filter(Boolean);
    return pool[Math.floor(Math.random() * pool.length)];
}

const LOCATION_TYPES = {
    elevator: { name: "Резервный лифт", bg: "bg_elevator.png", icon: "icon_elevator.png" },
    airlock: { name: "Гермошлюз", bg: "bg_airlock.png", icon: "icon_airlock.png" },
    vent: { name: "Вентшахта", bg: "bg_vent.png", icon: "icon_vent.png" },
    workshop: { name: "Цех", bg: "bg_workshop.png", icon: "icon_workshop.png" },
    corridor: { name: "Техкоридор", bg: "bg_corridor.png", icon: "icon_corridor.png" },
    comm: { name: "Узел связи", bg: "bg_comm.png", icon: "icon_comm.png" },
    pump: { name: "Насосная", bg: "bg_pump.png", icon: "icon_pump.png" },
    warehouse: { name: "Склад", bg: "bg_warehouse.png", icon: "icon_warehouse.png" },
    reservoir: { name: "Резервуар", bg: "bg_reservoir.png", icon: "icon_reservoir.png" },
    medbay: { name: "Медблок", bg: "bg_medbay.png", icon: "icon_medbay.png" },
    quarantine: { name: "Карантин", bg: "bg_quarantine.png", icon: "icon_quarantine.png" },
    boiler: { name: "Бойлерная", bg: "bg_boiler.png", icon: "icon_boiler.png" },
    generator: { name: "Генераторная", bg: "bg_generator.png", icon: "icon_generator.png" },
    cafeteria: { name: "Столовая", bg: "bg_cafeteria.png", icon: "icon_cafeteria.png" },
    freezer: { name: "Морозильники", bg: "bg_freezer.png", icon: "icon_freezer.png" },
    hydroponics: { name: "Гидропоника", bg: "bg_hydroponics.png", icon: "icon_hydroponics.png" },
    treatment: { name: "Очистные", bg: "bg_treatment.png", icon: "icon_treatment.png" },
    archive: { name: "Спецархив", bg: "bg_archive.png", icon: "icon_archive.png" },
    substation: { name: "Подстанция", bg: "bg_substation.png", icon: "icon_substation.png" },
    reactor: { name: "Реакторный зал", bg: "bg_reactor.png", icon: "icon_reactor.png" },
    armory: { name: "Арсенал ВОХР", bg: "bg_armory.png", icon: "icon_armory.png" },
    flesh_corridor: { name: "Мясной тоннель", bg: "bg_flesh_corridor.png", icon: "icon_flesh_corridor.png" },
    abyss_rift: { name: "Чертог Чернобога", bg: "bg_abyss_rift.png", icon: "icon_abyss_rift.png" }
};
const RANDOM_LOC_KEYS = Object.keys(LOCATION_TYPES).filter(k => k !== 'elevator' && k !== 'airlock');


function getPlayerStats(player) {
    let stats = { hp: player.hp, maxHp: player.maxHp, filter: player.filter, dmg: 1, def: 0 };
    if (player.equipment) {
        if (player.equipment.weapon && GAME_ITEMS[player.equipment.weapon]) stats.dmg += GAME_ITEMS[player.equipment.weapon].dmg || 0;
        if (player.equipment.clothes && GAME_ITEMS[player.equipment.clothes]) stats.def += GAME_ITEMS[player.equipment.clothes].def || 0;
        if (player.equipment.mask && GAME_ITEMS[player.equipment.mask]) stats.def += GAME_ITEMS[player.equipment.mask].def || 0;
        if (player.equipment.backpack && GAME_ITEMS[player.equipment.backpack]) stats.def += GAME_ITEMS[player.equipment.backpack].def || 0;
    }
    if (player.mutations && player.mutations.includes('mut_adrenaline')) stats.dmg = Math.floor(stats.dmg * 1.3);
    return stats;
}


function getLifterIdForFloor(floor) {
    let f = parseInt(floor, 10) || 0;
    if (f >= 25) return 'npc_lifter_abyss';
    if (f >= 20) return 'npc_lifter_cult';
    if (f >= 15) return 'npc_lifter_vokhr';
    if (f >= 10) return 'npc_lifter_reactor';
    if (f >= 5) return 'npc_lifter_archive';
    return 'npc_lifter';
}



  global.SAMOSBOR_DATA = {
    shuffleArray,
    getSpeedMult,
    BASE_EQUIP,
    RARITIES,
    ELEMENTS,
    GAME_ITEMS,
    rollItemWithRarity,
    getMaxInv,
    MUTATIONS,
    GAME_PERKS,
    ACHIEVEMENTS_LIST,
    RIDDLES_150,
    PHYSICAL_MINIGAMES,
    LOGIC_MINIGAMES,
    CIRCUIT_MINIGAMES,
    MINIGAME_POOL,
    BASE_MONSTERS,
    getBossForFloor,
    FLOOR_CONFIGS,
    RANDOM_EVENTS,
    getRandomEventForPlayer,
    LOCATION_TYPES,
    RANDOM_LOC_KEYS,
    getPlayerStats,
    getLifterIdForFloor
  };
})(typeof window !== 'undefined' ? window : globalThis);
