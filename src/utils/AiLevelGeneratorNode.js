// Generates AI section levels into public/level-ai/.
// Run with: node src/utils/AiLevelGeneratorNode.js
// Each level follows the game rule: page 0 highlights the one box with a
// unique feature; pages 1-5 each contain exactly one box sharing that feature.
const fs = require("fs");
const path = require("path");

const uuid = () => crypto.randomUUID();

// AI level 1 — unique feature: "the circle".
// Page 0 shows squares with one circle selected. Every page then hides one
// circle among squares that vary in color, size and rotation.
const buildAiLevel1 = () => {
  const TEAL = "#00B2A9";
  const ok = [];

  const square = (css = {}) => ({ uuid: uuid(), css });
  const circle = (css = {}) => {
    const id = uuid();
    ok.push(id);
    return { uuid: id, css: { borderRadius: "50%", ...css } };
  };
  const shuffle = (items) => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };
  const page = (defaultItem, grid) => ({ defaultItem, grid: shuffle(grid) });
  const defaults = (size) => ({
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: TEAL,
  });

  const level = {
    standard: {
      standard: true,
      defaultItem: defaults(30),
      grid: [
        { css: {} },
        { css: { width: "40px", height: "40px" } },
        { css: { backgroundColor: "#C8102E" } },
        { css: { width: "20px", height: "20px" } },
        { css: { transform: "rotateZ(45deg)" } },
        { css: { backgroundColor: "#451B7A" } },
        { css: { width: "45px", height: "45px" } },
        { css: { borderRadius: "50%" }, active: true },
        { css: { width: "15px", height: "15px" } },
        { css: { backgroundColor: "#EAFF00" } },
        { css: { transform: "rotateZ(20deg)" } },
        { css: { width: "35px", height: "12px" } },
      ],
    },
    page1: page(defaults(32), [
      square(),
      square({ width: "44px", height: "44px" }),
      square({ backgroundColor: "#C8102E" }),
      circle(),
      square({ width: "18px", height: "18px" }),
      square({ transform: "rotateZ(45deg)" }),
      square({ backgroundColor: "#451B7A" }),
      square({ width: "40px", height: "14px" }),
      square(),
      square({ backgroundColor: "#EAFF00", width: "24px", height: "24px" }),
      square({ transform: "rotateZ(15deg)" }),
      square({ width: "26px", height: "26px" }),
    ]),
    page2: page(defaults(40), [
      square({ backgroundColor: "#C8102E" }),
      square(),
      square({ width: "22px", height: "22px" }),
      square({ transform: "rotateZ(30deg)" }),
      square({ backgroundColor: "#451B7A", width: "30px", height: "30px" }),
      circle({ width: "20px", height: "20px" }),
      square({ width: "50px", height: "16px" }),
      square(),
      square({ backgroundColor: "#EAFF00" }),
      square({ width: "28px", height: "28px" }),
      square({ transform: "rotateZ(60deg)" }),
      square(),
    ]),
    page3: page(defaults(26), [
      square({ width: "38px", height: "38px" }),
      square({ backgroundColor: "#451B7A" }),
      square(),
      square({ transform: "rotateZ(45deg)", width: "20px", height: "20px" }),
      square({ backgroundColor: "#C8102E", width: "34px", height: "34px" }),
      square(),
      circle({ width: "36px", height: "36px", backgroundColor: "#C8102E" }),
      square({ width: "14px", height: "14px" }),
      square({ backgroundColor: "#EAFF00", width: "30px", height: "30px" }),
      square({ width: "40px", height: "12px" }),
      square(),
      square({ transform: "rotateZ(10deg)" }),
    ]),
    page4: page(defaults(36), [
      square(),
      square({ backgroundColor: "#EAFF00", width: "26px", height: "26px" }),
      square({ transform: "rotateZ(45deg)" }),
      square({ width: "48px", height: "48px" }),
      square({ backgroundColor: "#C8102E" }),
      square({ width: "16px", height: "16px" }),
      square(),
      square({ backgroundColor: "#451B7A", transform: "rotateZ(20deg)" }),
      circle({ width: "14px", height: "14px", backgroundColor: "#EAFF00" }),
      square({ width: "30px", height: "10px" }),
      square(),
      square({ width: "42px", height: "42px" }),
    ]),
    page5: page(defaults(44), [
      square({ backgroundColor: "#451B7A" }),
      square({ width: "24px", height: "24px" }),
      square({ transform: "rotateZ(35deg)" }),
      square(),
      square({ backgroundColor: "#C8102E", width: "34px", height: "34px" }),
      square({ width: "50px", height: "18px" }),
      square({ backgroundColor: "#EAFF00" }),
      square({ width: "20px", height: "20px" }),
      square({ transform: "rotateZ(60deg)", width: "30px", height: "30px" }),
      square(),
      circle({ width: "48px", height: "48px", backgroundColor: "#451B7A" }),
      square({ width: "38px", height: "38px" }),
    ]),
    ok,
  };

  // Sanity check: exactly one correct item per page, matching `ok`.
  for (let p = 1; p <= 5; p++) {
    const matches = level[`page${p}`].grid.filter((item) =>
      ok.includes(item.uuid)
    );
    if (matches.length !== 1) {
      throw new Error(`page${p} must contain exactly one correct item`);
    }
  }
  return level;
};

// AI level 2 — unique feature: "the purple box".
// Page 0 shows boxes with one purple box selected. Every page then hides one
// purple box among boxes that vary in color, size, shape and rotation.
const buildAiLevel2 = () => {
  const TEAL = "#00B2A9";
  const PURPLE = "#451B7A";
  const ok = [];

  const box = (css = {}) => ({ uuid: uuid(), css });
  const purple = (css = {}) => {
    const id = uuid();
    ok.push(id);
    return { uuid: id, css: { backgroundColor: PURPLE, ...css } };
  };
  const shuffle = (items) => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };
  const page = (defaultItem, grid) => ({ defaultItem, grid: shuffle(grid) });
  const defaults = (size) => ({
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: TEAL,
  });

  const level = {
    standard: {
      standard: true,
      defaultItem: defaults(30),
      grid: [
        { css: {} },
        { css: { width: "40px", height: "40px" } },
        { css: { backgroundColor: "#C8102E" } },
        { css: { width: "20px", height: "20px" } },
        { css: { transform: "rotateZ(45deg)" } },
        { css: { borderRadius: "50%" } },
        { css: { width: "45px", height: "45px" } },
        { css: { backgroundColor: PURPLE }, active: true },
        { css: { width: "15px", height: "15px" } },
        { css: { backgroundColor: "#EAFF00" } },
        { css: { transform: "rotateZ(20deg)" } },
        { css: { width: "35px", height: "12px" } },
      ],
    },
    page1: page(defaults(32), [
      box(),
      box({ width: "44px", height: "44px" }),
      box({ backgroundColor: "#C8102E" }),
      box({ borderRadius: "50%" }),
      box({ width: "18px", height: "18px" }),
      box({ transform: "rotateZ(45deg)" }),
      box({ width: "40px", height: "14px" }),
      box(),
      box({ backgroundColor: "#EAFF00", width: "24px", height: "24px" }),
      box({ transform: "rotateZ(15deg)" }),
      box({ width: "26px", height: "26px" }),
      purple({ width: "30px", height: "30px" }),
    ]),
    page2: page(defaults(40), [
      box({ backgroundColor: "#C8102E" }),
      box(),
      box({ width: "22px", height: "22px" }),
      box({ transform: "rotateZ(30deg)" }),
      box({ borderRadius: "50%", width: "20px", height: "20px" }),
      box({ width: "50px", height: "16px" }),
      box(),
      box({ backgroundColor: "#EAFF00" }),
      box({ width: "28px", height: "28px" }),
      box({ transform: "rotateZ(60deg)" }),
      box({ backgroundColor: "#C8102E", width: "34px", height: "34px" }),
      purple({ transform: "rotateZ(25deg)", width: "24px", height: "24px" }),
    ]),
    page3: page(defaults(26), [
      box({ width: "38px", height: "38px" }),
      box(),
      box({ transform: "rotateZ(45deg)", width: "20px", height: "20px" }),
      box({ backgroundColor: "#C8102E", width: "34px", height: "34px" }),
      box({ borderRadius: "50%", width: "36px", height: "36px", backgroundColor: "#C8102E" }),
      box({ width: "14px", height: "14px" }),
      box({ backgroundColor: "#EAFF00", width: "30px", height: "30px" }),
      box({ width: "40px", height: "12px" }),
      box(),
      box({ transform: "rotateZ(10deg)" }),
      box({ borderRadius: "50%", width: "16px", height: "16px", backgroundColor: "#EAFF00" }),
      purple({ width: "32px", height: "32px" }),
    ]),
    page4: page(defaults(36), [
      box({ width: "48px", height: "48px" }),
      box({ width: "16px", height: "16px" }),
      box({ transform: "rotateZ(45deg)" }),
      box({ width: "30px", height: "10px" }),
      box({ borderRadius: "50%", width: "14px", height: "14px", backgroundColor: "#EAFF00" }),
      box({ backgroundColor: "#C8102E" }),
      box(),
      box({ width: "42px", height: "42px" }),
      box({ backgroundColor: "#EAFF00", width: "26px", height: "26px" }),
      box(),
      box({ width: "22px", height: "22px", transform: "rotateZ(20deg)" }),
      purple({ transform: "rotateZ(30deg)" }),
    ]),
    page5: page(defaults(44), [
      box({ backgroundColor: "#C8102E", width: "34px", height: "34px" }),
      box({ width: "24px", height: "24px" }),
      box({ transform: "rotateZ(35deg)" }),
      box(),
      box({ width: "50px", height: "18px" }),
      box({ backgroundColor: "#EAFF00" }),
      box({ width: "20px", height: "20px" }),
      box({ transform: "rotateZ(60deg)", width: "30px", height: "30px" }),
      box(),
      box({ borderRadius: "50%", width: "40px", height: "40px", backgroundColor: "#EAFF00" }),
      box({ width: "38px", height: "38px" }),
      purple({ width: "28px", height: "28px", borderRadius: "50%" }),
    ]),
    ok,
  };

  for (let p = 1; p <= 5; p++) {
    const matches = level[`page${p}`].grid.filter((item) =>
      ok.includes(item.uuid)
    );
    if (matches.length !== 1) {
      throw new Error(`page${p} must contain exactly one correct item`);
    }
  }
  return level;
};

// AI level 3 — unique feature: "the yellow circle" (needs two traits at once).
// Page 0 shows a yellow circle among squares and circles of other colors.
// Every page has 15 items and exactly one yellow circle; the distractors are
// yellow squares and circles in teal, purple and red.
const buildAiLevel3 = () => {
  const TEAL = "#00B2A9";
  const PURPLE = "#451B7A";
  const RED = "#C8102E";
  const YELLOW = "#EAFF00";
  const ok = [];

  const box = (css = {}) => ({ uuid: uuid(), css });
  const yellowCircle = (css = {}) => {
    const id = uuid();
    ok.push(id);
    return {
      uuid: id,
      css: { borderRadius: "50%", backgroundColor: YELLOW, ...css },
    };
  };
  const shuffle = (items) => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };
  const page = (defaultItem, grid) => ({ defaultItem, grid: shuffle(grid) });
  const defaults = (size) => ({
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: TEAL,
  });

  const level = {
    standard: {
      standard: true,
      defaultItem: defaults(30),
      grid: [
        { css: {} },
        { css: { width: "40px", height: "40px" } },
        { css: { backgroundColor: RED } },
        { css: { borderRadius: "50%" } },
        { css: { backgroundColor: YELLOW } },
        { css: { transform: "rotateZ(45deg)" } },
        { css: { borderRadius: "50%", backgroundColor: PURPLE } },
        { css: { borderRadius: "50%", backgroundColor: YELLOW }, active: true },
        { css: { width: "15px", height: "15px" } },
        { css: { backgroundColor: YELLOW, transform: "rotateZ(20deg)" } },
        { css: { width: "35px", height: "12px" } },
        { css: { borderRadius: "50%", width: "20px", height: "20px", backgroundColor: RED } },
        { css: { width: "26px", height: "26px", backgroundColor: PURPLE } },
        { css: { transform: "rotateZ(30deg)", width: "24px", height: "24px" } },
        { css: { borderRadius: "50%", width: "18px", height: "18px", backgroundColor: PURPLE } },
      ],
    },
    page1: page(defaults(32), [
      box(),
      box({ width: "44px", height: "44px" }),
      box({ backgroundColor: RED }),
      box({ borderRadius: "50%" }),
      box({ backgroundColor: YELLOW }),
      box({ backgroundColor: YELLOW, transform: "rotateZ(45deg)" }),
      box({ borderRadius: "50%", backgroundColor: PURPLE }),
      box({ width: "18px", height: "18px" }),
      box({ transform: "rotateZ(15deg)" }),
      yellowCircle({ width: "26px", height: "26px" }),
      box({ backgroundColor: PURPLE }),
      box({ borderRadius: "50%", backgroundColor: RED, width: "22px", height: "22px" }),
      box({ width: "40px", height: "14px" }),
      box({ backgroundColor: YELLOW, width: "24px", height: "24px" }),
      box({ borderRadius: "50%", width: "30px", height: "30px" }),
    ]),
    page2: page(defaults(40), [
      box({ backgroundColor: RED }),
      box(),
      box({ width: "22px", height: "22px" }),
      box({ transform: "rotateZ(30deg)" }),
      box({ borderRadius: "50%", width: "20px", height: "20px" }),
      box({ width: "50px", height: "16px" }),
      box({ backgroundColor: YELLOW }),
      box({ backgroundColor: YELLOW, width: "28px", height: "28px" }),
      box({ transform: "rotateZ(60deg)" }),
      box({ borderRadius: "50%", backgroundColor: PURPLE, width: "26px", height: "26px" }),
      box({ backgroundColor: RED, width: "34px", height: "34px" }),
      yellowCircle({ width: "30px", height: "30px", transform: "rotateZ(25deg)" }),
      box({ width: "16px", height: "16px", backgroundColor: PURPLE }),
      box({ borderRadius: "50%", backgroundColor: RED, width: "18px", height: "18px" }),
      box({ transform: "rotateZ(10deg)", backgroundColor: YELLOW, width: "16px", height: "16px" }),
    ]),
    page3: page(defaults(26), [
      box({ width: "38px", height: "38px" }),
      box({ backgroundColor: PURPLE }),
      box(),
      box({ transform: "rotateZ(45deg)", width: "20px", height: "20px" }),
      box({ backgroundColor: RED, width: "34px", height: "34px" }),
      box({ borderRadius: "50%", backgroundColor: RED, width: "36px", height: "36px" }),
      box({ width: "14px", height: "14px" }),
      box({ backgroundColor: YELLOW, width: "30px", height: "30px" }),
      box({ width: "40px", height: "12px" }),
      box({ transform: "rotateZ(10deg)" }),
      box({ borderRadius: "50%", width: "16px", height: "16px" }),
      yellowCircle({ width: "24px", height: "24px", transform: "rotateZ(45deg)" }),
      box({ borderRadius: "50%", backgroundColor: PURPLE, width: "22px", height: "22px" }),
      box({ transform: "rotateZ(60deg)", backgroundColor: YELLOW, width: "12px", height: "12px" }),
      box({ transform: "rotateZ(35deg)", backgroundColor: RED, width: "24px", height: "24px" }),
    ]),
    page4: page(defaults(36), [
      box({ width: "48px", height: "48px" }),
      box({ width: "16px", height: "16px" }),
      box({ transform: "rotateZ(45deg)" }),
      box({ width: "30px", height: "10px" }),
      box({ borderRadius: "50%", backgroundColor: RED, width: "14px", height: "14px" }),
      box({ backgroundColor: RED }),
      box(),
      box({ width: "42px", height: "42px" }),
      box({ backgroundColor: YELLOW, width: "26px", height: "26px" }),
      box({ backgroundColor: PURPLE, transform: "rotateZ(20deg)" }),
      box({ borderRadius: "50%", width: "22px", height: "22px" }),
      box({ backgroundColor: YELLOW, transform: "rotateZ(15deg)", width: "20px", height: "20px" }),
      box({ borderRadius: "50%", backgroundColor: PURPLE, width: "34px", height: "34px" }),
      yellowCircle({ width: "40px", height: "40px" }),
      box({ width: "44px", height: "12px" }),
    ]),
    page5: page(defaults(44), [
      box({ backgroundColor: PURPLE }),
      box({ width: "24px", height: "24px" }),
      box({ transform: "rotateZ(35deg)" }),
      box(),
      box({ backgroundColor: RED, width: "34px", height: "34px" }),
      box({ width: "50px", height: "18px" }),
      box({ backgroundColor: YELLOW }),
      box({ width: "20px", height: "20px" }),
      box({ transform: "rotateZ(60deg)", width: "30px", height: "30px" }),
      box({ borderRadius: "50%", backgroundColor: PURPLE, width: "48px", height: "48px" }),
      box({ width: "38px", height: "38px" }),
      box({ borderRadius: "50%", backgroundColor: RED, width: "28px", height: "28px" }),
      box({ backgroundColor: YELLOW, transform: "rotateZ(40deg)", width: "18px", height: "18px" }),
      box({ backgroundColor: RED, width: "36px", height: "36px" }),
      yellowCircle({ width: "30px", height: "30px" }),
    ]),
    ok,
  };

  for (let p = 1; p <= 5; p++) {
    const matches = level[`page${p}`].grid.filter((item) =>
      ok.includes(item.uuid)
    );
    if (matches.length !== 1) {
      throw new Error(`page${p} must contain exactly one correct item`);
    }
  }
  return level;
};

// AI level 4 — unique feature: "the yellow diamond" (a yellow square rotated 45deg).
// Page 0 shows a yellow diamond among squares, circles and diamonds of other
// colors. Every page has 15 items and exactly one yellow diamond; the
// distractors are yellow squares/circles and non-yellow diamonds, so each one
// shares only one of the two traits.
const buildAiLevel4 = () => {
  const TEAL = "#00B2A9";
  const PURPLE = "#451B7A";
  const RED = "#C8102E";
  const YELLOW = "#EAFF00";
  const ok = [];

  const box = (css = {}) => ({ uuid: uuid(), css });
  const circle = (css = {}) => box({ borderRadius: "50%", ...css });
  const diamond = (css = {}) =>
    box({ transform: "rotateZ(45deg)", ...css });
  const yellowDiamond = (css = {}) => {
    const id = uuid();
    ok.push(id);
    return {
      uuid: id,
      css: { transform: "rotateZ(45deg)", backgroundColor: YELLOW, ...css },
    };
  };
  const shuffle = (items) => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };
  const page = (defaultItem, grid) => ({ defaultItem, grid: shuffle(grid) });
  const defaults = (size) => ({
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: TEAL,
  });

  const level = {
    standard: {
      standard: true,
      defaultItem: defaults(30),
      grid: [
        { css: {} },
        { css: { width: "40px", height: "40px" } },
        { css: { backgroundColor: RED } },
        { css: { borderRadius: "50%" } },
        { css: { backgroundColor: YELLOW } },
        { css: { transform: "rotateZ(45deg)" } },
        { css: { borderRadius: "50%", backgroundColor: PURPLE } },
        {
          css: { transform: "rotateZ(45deg)", backgroundColor: YELLOW },
          active: true,
        },
        { css: { width: "15px", height: "15px" } },
        { css: { borderRadius: "50%", backgroundColor: YELLOW } },
        { css: { transform: "rotateZ(45deg)", backgroundColor: RED } },
        { css: { transform: "rotateZ(45deg)", backgroundColor: PURPLE } },
      ],
    },
    page1: page(defaults(32), [
      box(),
      box({ width: "44px", height: "44px" }),
      box({ backgroundColor: RED }),
      circle(),
      circle({ backgroundColor: YELLOW }),
      box({ backgroundColor: YELLOW }),
      diamond({ backgroundColor: RED }),
      diamond({ backgroundColor: PURPLE }),
      diamond({ width: "18px", height: "18px", backgroundColor: RED }),
      diamond(),
      box({ backgroundColor: PURPLE, width: "26px", height: "26px" }),
      circle({ backgroundColor: RED, width: "22px", height: "22px" }),
      box({ backgroundColor: YELLOW, width: "24px", height: "24px" }),
      yellowDiamond({ width: "26px", height: "26px" }),
      circle({ backgroundColor: PURPLE }),
    ]),
    page2: page(defaults(40), [
      box({ backgroundColor: RED }),
      box(),
      box({ width: "22px", height: "22px" }),
      circle({ width: "20px", height: "20px" }),
      circle({ backgroundColor: YELLOW, width: "28px", height: "28px" }),
      box({ backgroundColor: YELLOW }),
      diamond({ backgroundColor: PURPLE }),
      diamond({ backgroundColor: RED, width: "28px", height: "28px" }),
      diamond({ width: "16px", height: "16px" }),
      box({ width: "50px", height: "16px" }),
      box({ backgroundColor: PURPLE, width: "30px", height: "30px" }),
      circle({ backgroundColor: RED, width: "18px", height: "18px" }),
      box({ backgroundColor: YELLOW, width: "28px", height: "28px" }),
      yellowDiamond({ width: "24px", height: "24px" }),
      diamond({ width: "30px", height: "30px" }),
    ]),
    page3: page(defaults(26), [
      box({ width: "38px", height: "38px" }),
      box({ backgroundColor: PURPLE }),
      box(),
      diamond({ width: "20px", height: "20px" }),
      box({ backgroundColor: RED, width: "34px", height: "34px" }),
      circle({ backgroundColor: RED, width: "36px", height: "36px" }),
      box({ width: "14px", height: "14px" }),
      box({ backgroundColor: YELLOW, width: "30px", height: "30px" }),
      box({ width: "40px", height: "12px" }),
      diamond({ backgroundColor: RED, width: "14px", height: "14px" }),
      circle({ backgroundColor: YELLOW, width: "16px", height: "16px" }),
      yellowDiamond({ width: "24px", height: "24px" }),
      circle({ backgroundColor: PURPLE, width: "22px", height: "22px" }),
      diamond({ backgroundColor: PURPLE, width: "12px", height: "12px" }),
      box({ backgroundColor: RED, width: "24px", height: "24px" }),
    ]),
    page4: page(defaults(36), [
      box({ width: "48px", height: "48px" }),
      box({ width: "16px", height: "16px" }),
      diamond({ backgroundColor: PURPLE }),
      box({ width: "30px", height: "10px" }),
      circle({ backgroundColor: RED, width: "14px", height: "14px" }),
      box({ backgroundColor: RED }),
      box(),
      box({ width: "42px", height: "42px" }),
      box({ backgroundColor: YELLOW, width: "26px", height: "26px" }),
      circle({ backgroundColor: YELLOW, width: "22px", height: "22px" }),
      diamond({ backgroundColor: RED, width: "22px", height: "22px" }),
      yellowDiamond({ width: "40px", height: "40px" }),
      circle({ backgroundColor: PURPLE, width: "34px", height: "34px" }),
      diamond({ backgroundColor: RED, width: "14px", height: "14px" }),
      box({ width: "44px", height: "12px" }),
    ]),
    page5: page(defaults(44), [
      box({ backgroundColor: PURPLE }),
      box({ width: "24px", height: "24px" }),
      diamond({ backgroundColor: RED, width: "34px", height: "34px" }),
      box(),
      box({ backgroundColor: RED, width: "34px", height: "34px" }),
      box({ width: "50px", height: "18px" }),
      box({ backgroundColor: YELLOW }),
      box({ width: "20px", height: "20px" }),
      diamond({ backgroundColor: PURPLE, width: "30px", height: "30px" }),
      circle({ backgroundColor: PURPLE, width: "48px", height: "48px" }),
      box({ width: "38px", height: "38px" }),
      circle({ backgroundColor: RED, width: "28px", height: "28px" }),
      yellowDiamond({ width: "18px", height: "18px" }),
      diamond({ backgroundColor: RED, width: "36px", height: "36px" }),
      circle({ backgroundColor: YELLOW, width: "30px", height: "30px" }),
    ]),
    ok,
  };

  for (let p = 1; p <= 5; p++) {
    const matches = level[`page${p}`].grid.filter((item) =>
      ok.includes(item.uuid)
    );
    if (matches.length !== 1) {
      throw new Error(`page${p} must contain exactly one correct item`);
    }
  }
  return level;
};

// AI level 5 — unique feature: "the purple diamond" (purple, rotated 45deg).
// Page 0 shows a purple diamond among look-alikes. Every page has 16 items and
// exactly one purple diamond. Distractors match two of the three traits
// (purple + square/circle, purple + diamond at 30deg, or diamond + another
// color), so a quick glance is not enough.
const buildAiLevel5 = () => {
  const TEAL = "#00B2A9";
  const PURPLE = "#451B7A";
  const RED = "#C8102E";
  const YELLOW = "#EAFF00";
  const ok = [];

  const box = (css = {}) => ({ uuid: uuid(), css });
  const circle = (css = {}) => box({ borderRadius: "50%", ...css });
  const diamond = (css = {}) => box({ transform: "rotateZ(45deg)", ...css });
  const purpleDiamond = (css = {}) => {
    const id = uuid();
    ok.push(id);
    return {
      uuid: id,
      css: { transform: "rotateZ(45deg)", backgroundColor: PURPLE, ...css },
    };
  };
  const shuffle = (items) => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };
  const page = (defaultItem, grid) => ({ defaultItem, grid: shuffle(grid) });
  const defaults = (size) => ({
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: TEAL,
  });

  const level = {
    standard: {
      standard: true,
      defaultItem: defaults(30),
      grid: [
        { css: {} },
        { css: { width: "40px", height: "40px" } },
        { css: { backgroundColor: RED } },
        { css: { borderRadius: "50%", backgroundColor: PURPLE } },
        { css: { backgroundColor: YELLOW } },
        { css: { transform: "rotateZ(30deg)", backgroundColor: PURPLE } },
        { css: { transform: "rotateZ(45deg)", backgroundColor: PURPLE }, active: true },
        { css: { transform: "rotateZ(45deg)", backgroundColor: YELLOW } },
        { css: { width: "15px", height: "15px" } },
        { css: { backgroundColor: PURPLE, width: "20px", height: "20px" } },
        { css: { transform: "rotateZ(45deg)", backgroundColor: RED } },
        { css: { transform: "rotateZ(45deg)", backgroundColor: TEAL } },
        { css: { borderRadius: "50%", backgroundColor: YELLOW } },
        { css: { width: "35px", height: "12px" } },
        { css: { transform: "rotateZ(60deg)", backgroundColor: PURPLE } },
      ],
    },
    page1: page(defaults(32), [
      box({ backgroundColor: PURPLE }),
      box({ backgroundColor: PURPLE, width: "44px", height: "44px" }),
      circle({ backgroundColor: PURPLE }),
      diamond({ backgroundColor: RED }),
      diamond({ backgroundColor: YELLOW, width: "24px", height: "24px" }),
      diamond({ backgroundColor: TEAL, width: "20px", height: "20px" }),
      box({ transform: "rotateZ(30deg)", backgroundColor: PURPLE }),
      box({ transform: "rotateZ(60deg)", backgroundColor: PURPLE, width: "26px", height: "26px" }),
      circle({ width: "26px", height: "26px" }),
      box({ backgroundColor: YELLOW }),
      diamond({ width: "18px", height: "18px" }),
      circle({ backgroundColor: RED, width: "22px", height: "22px" }),
      box({ backgroundColor: RED, width: "24px", height: "24px" }),
      box({ width: "40px", height: "14px" }),
      purpleDiamond({ width: "28px", height: "28px" }),
    ]),
    page2: page(defaults(40), [
      box({ backgroundColor: PURPLE, width: "30px", height: "30px" }),
      circle({ backgroundColor: PURPLE, width: "20px", height: "20px" }),
      diamond({ backgroundColor: TEAL, width: "28px", height: "28px" }),
      box({ transform: "rotateZ(30deg)", backgroundColor: PURPLE, width: "22px", height: "22px" }),
      diamond({ backgroundColor: YELLOW }),
      box({ backgroundColor: RED, width: "34px", height: "34px" }),
      circle({ backgroundColor: YELLOW, width: "28px", height: "28px" }),
      box({ width: "50px", height: "16px" }),
      diamond({ backgroundColor: RED, width: "16px", height: "16px" }),
      box({ backgroundColor: TEAL, width: "18px", height: "18px" }),
      circle({ backgroundColor: RED, width: "18px", height: "18px" }),
      box({ transform: "rotateZ(60deg)", backgroundColor: PURPLE, width: "24px", height: "24px" }),
      diamond({ backgroundColor: PURPLE, width: "12px", height: "12px" }),
      box({ backgroundColor: YELLOW, width: "28px", height: "28px" }),
      purpleDiamond({ width: "30px", height: "30px" }),
    ]),
    page3: page(defaults(26), [
      box({ width: "38px", height: "38px" }),
      box({ backgroundColor: PURPLE, width: "34px", height: "34px" }),
      circle({ backgroundColor: PURPLE, width: "16px", height: "16px" }),
      diamond({ backgroundColor: RED, width: "20px", height: "20px" }),
      box({ transform: "rotateZ(30deg)", backgroundColor: PURPLE, width: "20px", height: "20px" }),
      circle({ backgroundColor: RED, width: "36px", height: "36px" }),
      box({ width: "14px", height: "14px" }),
      box({ backgroundColor: YELLOW, width: "30px", height: "30px" }),
      diamond({ backgroundColor: TEAL, width: "14px", height: "14px" }),
      box({ width: "40px", height: "12px" }),
      circle({ backgroundColor: YELLOW, width: "16px", height: "16px" }),
      diamond({ backgroundColor: YELLOW, width: "18px", height: "18px" }),
      box({ backgroundColor: PURPLE, transform: "rotateZ(70deg)", width: "22px", height: "22px" }),
      diamond({ backgroundColor: PURPLE, width: "12px", height: "12px", borderRadius: "50%" }),
      purpleDiamond({ width: "24px", height: "24px" }),
    ]),
    page4: page(defaults(36), [
      box({ width: "48px", height: "48px" }),
      box({ backgroundColor: PURPLE, width: "16px", height: "16px" }),
      diamond({ backgroundColor: YELLOW, width: "18px", height: "18px" }),
      box({ width: "30px", height: "10px" }),
      circle({ backgroundColor: RED, width: "14px", height: "14px" }),
      box({ backgroundColor: RED }),
      box({ backgroundColor: PURPLE, transform: "rotateZ(20deg)", width: "34px", height: "34px" }),
      box({ width: "42px", height: "42px" }),
      circle({ backgroundColor: PURPLE, width: "30px", height: "30px" }),
      box({ backgroundColor: YELLOW, width: "26px", height: "26px" }),
      diamond({ backgroundColor: RED, width: "22px", height: "22px" }),
      diamond({ backgroundColor: TEAL, width: "28px", height: "28px" }),
      box({ transform: "rotateZ(15deg)", backgroundColor: PURPLE, width: "20px", height: "20px" }),
      box({ width: "44px", height: "12px" }),
      purpleDiamond({ width: "40px", height: "40px" }),
    ]),
    page5: page(defaults(44), [
      box({ backgroundColor: PURPLE, width: "24px", height: "24px" }),
      box({ width: "24px", height: "24px" }),
      diamond({ backgroundColor: RED, width: "34px", height: "34px" }),
      box({ transform: "rotateZ(35deg)", backgroundColor: PURPLE, width: "24px", height: "24px" }),
      box({ backgroundColor: RED, width: "34px", height: "34px" }),
      box({ width: "50px", height: "18px" }),
      diamond({ backgroundColor: YELLOW, width: "20px", height: "20px" }),
      box({ width: "20px", height: "20px" }),
      diamond({ backgroundColor: PURPLE, width: "30px", height: "30px", borderRadius: "50%" }),
      circle({ backgroundColor: PURPLE, width: "48px", height: "48px" }),
      box({ width: "38px", height: "38px" }),
      circle({ backgroundColor: RED, width: "28px", height: "28px" }),
      diamond({ backgroundColor: TEAL, width: "18px", height: "18px" }),
      box({ backgroundColor: YELLOW, transform: "rotateZ(40deg)", width: "20px", height: "20px" }),
      purpleDiamond({ width: "36px", height: "36px" }),
    ]),
    ok,
  };

  for (let p = 1; p <= 5; p++) {
    const matches = level[`page${p}`].grid.filter((item) =>
      ok.includes(item.uuid)
    );
    if (matches.length !== 1) {
      throw new Error(`page${p} must contain exactly one correct item`);
    }
  }
  return level;
};

// AI level 6 — unique feature: "the teal kite" (a 20x34 teal rectangle rotated 45deg).
// Page 0 shows the kite among squares and circles. Every page hides one kite
// among near-identical look-alikes: same shape with a different tilt (-45, 30,
// 60, 0deg), a square diamond, a wide kite, or a kite in red/purple/yellow.
const buildAiLevel6 = () => {
  const TEAL = "#00B2A9";
  const PURPLE = "#451B7A";
  const RED = "#C8102E";
  const YELLOW = "#EAFF00";
  const ok = [];

  const box = (css = {}) => ({ uuid: uuid(), css });
  const kite = (css = {}) => {
    const id = uuid();
    ok.push(id);
    return {
      uuid: id,
      css: { transform: "rotateZ(45deg)", width: "20px", height: "34px", ...css },
    };
  };
  const shuffle = (items) => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };
  const page = (defaultItem, grid) => ({ defaultItem, grid: shuffle(grid) });
  const defaults = (size) => ({
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: TEAL,
  });

  const level = {
    standard: {
      standard: true,
      defaultItem: defaults(30),
      grid: [
        { css: {} },
        { css: { width: "40px", height: "40px" } },
        { css: { backgroundColor: RED } },
        { css: { borderRadius: "50%" } },
        { css: { backgroundColor: YELLOW } },
        { css: { transform: "rotateZ(45deg)", width: "26px", height: "26px" } },
        { css: { width: "20px", height: "34px" } },
        { css: { transform: "rotateZ(-45deg)", width: "20px", height: "34px" } },
        {
          css: { transform: "rotateZ(45deg)", width: "20px", height: "34px" },
          active: true,
        },
        { css: { transform: "rotateZ(30deg)", width: "20px", height: "34px" } },
        { css: { transform: "rotateZ(45deg)", width: "34px", height: "20px" } },
        { css: { transform: "rotateZ(45deg)", width: "20px", height: "34px", backgroundColor: PURPLE } },
        { css: { width: "15px", height: "15px" } },
        { css: { borderRadius: "50%", width: "24px", height: "24px", backgroundColor: RED } },
        { css: { width: "40px", height: "14px" } },
      ],
    },
    page1: page(defaults(32), [
      kite(),
      box({ transform: "rotateZ(-45deg)", width: "20px", height: "34px" }),
      box({ transform: "rotateZ(45deg)", width: "26px", height: "26px" }),
      box({ width: "20px", height: "34px" }),
      box({ transform: "rotateZ(30deg)", width: "20px", height: "34px" }),
      box({ transform: "rotateZ(45deg)", width: "34px", height: "20px" }),
      box({ transform: "rotateZ(45deg)", width: "20px", height: "34px", backgroundColor: PURPLE }),
      box({ transform: "rotateZ(45deg)", width: "20px", height: "34px", backgroundColor: RED }),
      box({ width: "40px", height: "14px" }),
      box({ borderRadius: "50%", width: "24px", height: "24px" }),
      box({ backgroundColor: YELLOW, width: "24px", height: "24px" }),
      box({ transform: "rotateZ(60deg)", width: "34px", height: "20px" }),
      box({ transform: "rotateZ(-30deg)", width: "20px", height: "34px" }),
      box({ width: "16px", height: "16px" }),
      box({ transform: "rotateZ(45deg)", width: "14px", height: "14px" }),
    ]),
    page2: page(defaults(40), [
      kite({ width: "20px", height: "34px" }),
      box({ transform: "rotateZ(45deg)", width: "30px", height: "30px" }),
      box({ transform: "rotateZ(-45deg)", width: "20px", height: "34px", backgroundColor: RED }),
      box({ width: "34px", height: "20px" }),
      box({ transform: "rotateZ(60deg)", width: "20px", height: "34px" }),
      box({ transform: "rotateZ(45deg)", width: "34px", height: "20px", backgroundColor: PURPLE }),
      box({ transform: "rotateZ(45deg)", width: "16px", height: "28px" }),
      box({ borderRadius: "50%", width: "28px", height: "28px" }),
      box({ backgroundColor: YELLOW, width: "22px", height: "22px" }),
      box({ width: "50px", height: "16px" }),
      box({ transform: "rotateZ(20deg)", width: "20px", height: "34px" }),
      box({ transform: "rotateZ(45deg)", width: "20px", height: "34px", backgroundColor: YELLOW }),
      box({ width: "18px", height: "18px" }),
      box({ transform: "rotateZ(-60deg)", width: "34px", height: "20px" }),
    ]),
    page3: page(defaults(26), [
      kite({ width: "20px", height: "34px" }),
      box({ transform: "rotateZ(45deg)", width: "22px", height: "22px", backgroundColor: RED }),
      box({ transform: "rotateZ(-45deg)", width: "20px", height: "34px" }),
      box({ width: "38px", height: "38px" }),
      box({ transform: "rotateZ(30deg)", width: "20px", height: "34px", backgroundColor: PURPLE }),
      box({ transform: "rotateZ(45deg)", width: "34px", height: "20px" }),
      box({ transform: "rotateZ(45deg)", width: "14px", height: "30px" }),
      box({ borderRadius: "50%", width: "36px", height: "36px", backgroundColor: RED }),
      box({ backgroundColor: YELLOW, width: "30px", height: "30px" }),
      box({ width: "40px", height: "12px" }),
      box({ transform: "rotateZ(60deg)", width: "20px", height: "34px" }),
      box({ transform: "rotateZ(-30deg)", width: "34px", height: "20px" }),
      box({ width: "14px", height: "14px" }),
      box({ transform: "rotateZ(45deg)", width: "24px", height: "24px", backgroundColor: PURPLE }),
      box({ transform: "rotateZ(10deg)", width: "20px", height: "34px", backgroundColor: YELLOW }),
    ]),
    page4: page(defaults(36), [
      kite({ width: "20px", height: "34px" }),
      box({ width: "48px", height: "48px" }),
      box({ transform: "rotateZ(45deg)", width: "34px", height: "20px" }),
      box({ transform: "rotateZ(-45deg)", width: "20px", height: "34px", backgroundColor: PURPLE }),
      box({ width: "30px", height: "10px" }),
      box({ transform: "rotateZ(45deg)", width: "28px", height: "28px" }),
      box({ borderRadius: "50%", width: "14px", height: "14px", backgroundColor: RED }),
      box({ backgroundColor: YELLOW, width: "26px", height: "26px" }),
      box({ transform: "rotateZ(20deg)", width: "20px", height: "34px" }),
      box({ transform: "rotateZ(45deg)", width: "20px", height: "34px", backgroundColor: RED }),
      box({ width: "44px", height: "12px" }),
      box({ transform: "rotateZ(70deg)", width: "34px", height: "20px" }),
      box({ transform: "rotateZ(45deg)", width: "16px", height: "16px" }),
      box({ width: "42px", height: "42px" }),
      box({ transform: "rotateZ(-20deg)", width: "20px", height: "34px", backgroundColor: YELLOW }),
    ]),
    page5: page(defaults(44), [
      kite({ width: "20px", height: "34px" }),
      box({ transform: "rotateZ(45deg)", width: "30px", height: "30px", backgroundColor: PURPLE }),
      box({ transform: "rotateZ(-45deg)", width: "20px", height: "34px", backgroundColor: RED }),
      box({ width: "24px", height: "24px" }),
      box({ transform: "rotateZ(30deg)", width: "34px", height: "20px" }),
      box({ transform: "rotateZ(45deg)", width: "34px", height: "20px", backgroundColor: YELLOW }),
      box({ width: "50px", height: "18px" }),
      box({ transform: "rotateZ(60deg)", width: "20px", height: "34px" }),
      box({ borderRadius: "50%", width: "40px", height: "40px", backgroundColor: PURPLE }),
      box({ transform: "rotateZ(45deg)", width: "18px", height: "18px" }),
      box({ width: "38px", height: "38px" }),
      box({ transform: "rotateZ(-30deg)", width: "20px", height: "34px", backgroundColor: PURPLE }),
      box({ backgroundColor: RED, width: "30px", height: "30px" }),
      box({ transform: "rotateZ(15deg)", width: "34px", height: "20px" }),
      box({ transform: "rotateZ(45deg)", width: "24px", height: "40px" }),
    ]),
    ok,
  };

  for (let p = 1; p <= 5; p++) {
    const matches = level[`page${p}`].grid.filter((item) =>
      ok.includes(item.uuid)
    );
    if (matches.length !== 1) {
      throw new Error(`page${p} must contain exactly one correct item`);
    }
  }
  return level;
};

// Levels 7-9 share one builder. The target is a fixed set of CSS traits. Each
// distractor is the target with between minMut and maxMut trait groups changed.
// Harder levels change fewer, or subtler, values.
const CHALLENGE_TEAL = "#00B2A9";
const CHALLENGE_PURPLE = "#451B7A";
const CHALLENGE_RED = "#C8102E";
const CHALLENGE_YELLOW = "#EAFF00";

const buildChallengeLevel = ({ target, pool, minMut, maxMut }) => {
  const ok = [];
  const sig = (css) =>
    JSON.stringify(Object.keys(css).sort().map((k) => [k, css[k]]));
  const targetSig = sig(target);
  const shuffle = (items) => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };
  const pick = (options) => options[Math.floor(Math.random() * options.length)];

  const distractor = (taken) => {
    for (;;) {
      const count = minMut + Math.floor(Math.random() * (maxMut - minMut + 1));
      const groups = shuffle([...pool]).slice(0, count);
      const css = { ...target };
      groups.forEach((group) => Object.assign(css, pick(group)));
      const s = sig(css);
      if (s !== targetSig && !taken.has(s)) {
        taken.add(s);
        return css;
      }
    }
  };

  const makeGrid = (withOk) => {
    const taken = new Set([targetSig]);
    const grid = [];
    for (let i = 0; i < 14; i++) {
      grid.push({ uuid: uuid(), css: distractor(taken) });
    }
    const id = uuid();
    const item = { uuid: id, css: { ...target } };
    if (withOk) ok.push(id);
    grid.push(item);
    return shuffle(grid);
  };

  const defaultItem = { width: "30px", height: "30px", backgroundColor: CHALLENGE_TEAL };
  const level = {
    standard: {
      standard: true,
      defaultItem,
      grid: makeGrid(false).map((item) =>
        sig(item.css) === targetSig ? { ...item, active: true } : item
      ),
    },
  };
  for (let p = 1; p <= 5; p++) {
    level[`page${p}`] = { defaultItem, grid: makeGrid(true) };
  }
  level.ok = ok;

  for (let p = 1; p <= 5; p++) {
    const matches = level[`page${p}`].grid.filter((item) =>
      ok.includes(item.uuid)
    );
    if (matches.length !== 1) {
      throw new Error(`page${p} must contain exactly one correct item`);
    }
  }
  return level;
};

// AI level 7 — unique feature: "the tall purple bar" (16x44). Distractors change
// exactly one trait, so most look like the target at a glance.
const buildAiLevel7 = () =>
  buildChallengeLevel({
    target: {
      backgroundColor: CHALLENGE_PURPLE,
      width: "16px",
      height: "44px",
      transform: "rotateZ(0deg)",
      borderRadius: "0px",
    },
    pool: [
      [
        { backgroundColor: CHALLENGE_TEAL },
        { backgroundColor: CHALLENGE_RED },
        { backgroundColor: CHALLENGE_YELLOW },
      ],
      [
        { width: "16px", height: "40px" },
        { width: "14px", height: "44px" },
        { width: "44px", height: "16px" },
        { width: "12px", height: "44px" },
        { width: "18px", height: "44px" },
        { width: "16px", height: "36px" },
        { width: "16px", height: "48px" },
      ],
      [
        { transform: "rotateZ(45deg)" },
        { transform: "rotateZ(90deg)" },
        { transform: "rotateZ(-45deg)" },
        { transform: "rotateZ(30deg)" },
      ],
      [{ borderRadius: "50%" }, { borderRadius: "20%" }],
    ],
    minMut: 1,
    maxMut: 1,
  });

// AI level 8 — unique feature: "the rounded yellow diamond" (28px, rotated 45deg,
// 20% corners). Distractors change one or two traits, some by only 2-5 units.
const buildAiLevel8 = () =>
  buildChallengeLevel({
    target: {
      backgroundColor: CHALLENGE_YELLOW,
      width: "28px",
      height: "28px",
      transform: "rotateZ(45deg)",
      borderRadius: "20%",
    },
    pool: [
      [
        { backgroundColor: CHALLENGE_PURPLE },
        { backgroundColor: CHALLENGE_RED },
        { backgroundColor: CHALLENGE_TEAL },
      ],
      [
        { width: "26px", height: "26px" },
        { width: "30px", height: "30px" },
        { width: "28px", height: "24px" },
      ],
      [
        { transform: "rotateZ(40deg)" },
        { transform: "rotateZ(50deg)" },
        { transform: "rotateZ(0deg)" },
      ],
      [
        { borderRadius: "0px" },
        { borderRadius: "10%" },
        { borderRadius: "35%" },
        { borderRadius: "50%" },
      ],
    ],
    minMut: 1,
    maxMut: 2,
  });

// Shape identity ignores color: no two items in a grid may share the same
// footprint, rotation, corner rounding, or clip-path silhouette. Levels 9-12
// are built from blank grids with this stricter rule so every item has a
// distinct shape.
const shapeSignature = (css) =>
  JSON.stringify([
    css.width,
    css.height,
    css.transform || "rotateZ(0deg)",
    css.borderRadius || "0%",
    css.clipPath || "none",
  ]);

const randEven = (min, max) => {
  const low = Math.ceil(min / 2) * 2;
  const high = Math.floor(max / 2) * 2;
  const steps = Math.floor((high - low) / 2) + 1;
  return low + 2 * Math.floor(Math.random() * steps);
};

const SHAPE_FAMILY_BUILDERS = {
  "square-sharp": () => {
    const size = randEven(22, 34);
    return { width: size, height: size, angle: 0, radius: 0 };
  },
  "square-rounded": () => {
    const size = randEven(24, 38);
    return { width: size, height: size, angle: 0, radius: randEven(20, 36) };
  },
  circle: () => {
    const size = randEven(18, 38);
    return { width: size, height: size, angle: 0, radius: 50 };
  },
  "diamond-sharp": () => {
    const size = randEven(20, 32);
    return { width: size, height: size, angle: 45, radius: 0 };
  },
  "diamond-rounded": () => {
    const size = randEven(20, 32);
    return { width: size, height: size, angle: 45, radius: randEven(18, 32) };
  },
  "wide-rect-sharp": () => {
    const height = randEven(14, 22);
    return { width: randEven(34, 46), height, angle: 0, radius: 0 };
  },
  "wide-rect-rounded": () => {
    const height = randEven(14, 22);
    return { width: randEven(32, 46), height, angle: 0, radius: randEven(18, 34) };
  },
  "wide-pill": () => {
    const height = randEven(12, 20);
    return { width: randEven(32, 46), height, angle: 0, radius: 50 };
  },
  "tilted-wide-rect": () => {
    const height = randEven(14, 22);
    return {
      width: randEven(34, 46),
      height,
      angle: [28, -28, 32, -32][Math.floor(Math.random() * 4)],
      radius: randEven(0, 12),
    };
  },
  "tilted-wide-pill": () => {
    const height = randEven(12, 20);
    return {
      width: randEven(32, 44),
      height,
      angle: [28, -28, 35, -35, 55, -55][Math.floor(Math.random() * 6)],
      radius: 50,
    };
  },
  "tall-rect-sharp": () => {
    const width = randEven(14, 22);
    return { width, height: randEven(34, 46), angle: 0, radius: 0 };
  },
  "tall-rect-rounded": () => {
    const width = randEven(14, 22);
    return { width, height: randEven(32, 46), angle: 0, radius: randEven(18, 34) };
  },
  "tall-pill": () => {
    const width = randEven(12, 20);
    return { width, height: randEven(32, 46), angle: 0, radius: 50 };
  },
  "tilted-tall-rect": () => {
    const width = randEven(14, 20);
    return {
      width,
      height: randEven(34, 44),
      angle: [28, -28, 60, -60][Math.floor(Math.random() * 4)],
      radius: randEven(0, 12),
    };
  },
  "tilted-tall-pill": () => {
    const width = randEven(12, 20);
    return {
      width,
      height: randEven(34, 44),
      angle: [25, -25, 35, -35, 55, -55][Math.floor(Math.random() * 6)],
      radius: 50,
    };
  },
  "tilted-tall-rounded": () => {
    const width = randEven(16, 22);
    return {
      width,
      height: randEven(34, 44),
      angle: [18, -18, 25, -25][Math.floor(Math.random() * 4)],
      radius: randEven(24, 40),
    };
  },
  "tilted-square-rounded": () => {
    const size = randEven(22, 32);
    return {
      width: size,
      height: size,
      angle: [60, -60, 30, -30][Math.floor(Math.random() * 4)],
      radius: randEven(10, 26),
    };
  },
  "elongated-diamond": () => {
    const height = randEven(18, 24);
    return { width: randEven(34, 42), height, angle: 45, radius: randEven(0, 14) };
  },
  leaf: () => {
    const height = randEven(18, 24);
    return {
      width: randEven(26, 34),
      height,
      angle: [20, -20, 35, -35][Math.floor(Math.random() * 4)],
      radius: Math.random() < 0.5 ? "50% 15% 50% 15%" : "15% 50% 15% 50%",
    };
  },
  // Cut-paper silhouettes used by the creative polygon level.
  triangle: () => {
    const height = randEven(28, 36);
    return {
      width: randEven(28, 38),
      height,
      angle: [0, 12, -12][Math.floor(Math.random() * 3)],
      radius: 0,
      clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
    };
  },
  trapezoid: () => {
    return {
      width: randEven(34, 44),
      height: randEven(20, 28),
      angle: [0, 180, 10, -10][Math.floor(Math.random() * 4)],
      radius: 0,
      clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
    };
  },
  pentagon: () => {
    return {
      width: randEven(30, 40),
      height: randEven(30, 40),
      angle: [0, 18, -18, 36][Math.floor(Math.random() * 4)],
      radius: 0,
      clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
    };
  },
  hexagon: () => {
    return {
      width: randEven(32, 44),
      height: randEven(28, 36),
      angle: [0, 30, -30][Math.floor(Math.random() * 3)],
      radius: 0,
      clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
    };
  },
  chevron: () => {
    return {
      width: randEven(32, 44),
      height: randEven(28, 36),
      angle: [0, 90, -90, 180][Math.floor(Math.random() * 4)],
      radius: 0,
      clipPath: "polygon(0% 0%, 100% 0%, 72% 50%, 100% 100%, 0% 100%, 28% 50%)",
    };
  },
  arrow: () => {
    return {
      width: randEven(34, 44),
      height: randEven(24, 32),
      angle: [0, 90, 180, -90][Math.floor(Math.random() * 4)],
      radius: 0,
      clipPath: "polygon(0% 22%, 58% 22%, 58% 0%, 100% 50%, 58% 100%, 58% 78%, 0% 78%)",
    };
  },
  parallelogram: () => {
    return {
      width: randEven(34, 44),
      height: randEven(22, 30),
      angle: [0, 90][Math.floor(Math.random() * 2)],
      radius: 0,
      clipPath: "polygon(22% 0%, 100% 0%, 78% 100%, 0% 100%)",
    };
  },
  "notched-square": () => {
    const size = randEven(30, 40);
    return {
      width: size,
      height: size,
      angle: [0, 90, 180, 270][Math.floor(Math.random() * 4)],
      radius: 0,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 68%, 68% 100%, 0% 100%)",
    };
  },
  cross: () => {
    const size = randEven(30, 40);
    return {
      width: size,
      height: size,
      angle: [0, 45][Math.floor(Math.random() * 2)],
      radius: 0,
      clipPath: "polygon(34% 0%, 66% 0%, 66% 34%, 100% 34%, 100% 66%, 66% 66%, 66% 100%, 34% 100%, 34% 66%, 0% 66%, 0% 34%, 34% 34%)",
    };
  },
};

const toShapeCss = ({ width, height, angle, radius, clipPath }) => ({
  width: `${width}px`,
  height: `${height}px`,
  transform: `rotateZ(${angle}deg)`,
  borderRadius: typeof radius === "number" ? `${radius}%` : radius,
  ...(clipPath ? { clipPath } : {}),
});

const buildUniqueShapeLevel = ({ target, palette }) => {
  const ok = [];
  const targetCss = {
    backgroundColor: target.backgroundColor,
    ...toShapeCss(target),
  };
  const targetShape = shapeSignature(targetCss);
  const shuffle = (items) => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };

  const familyNames = Object.keys(SHAPE_FAMILY_BUILDERS).filter(
    (family) => family !== target.family
  );
  const nonTargetColors = palette.filter(
    (color) => color !== target.backgroundColor
  );

  const makeGrid = (withOk) => {
    // Fresh grid: 14 different families and 14 different colors, none of
    // which repeats the target's shape family or color.
    const colors = shuffle([...nonTargetColors]).slice(0, 14);
    if (colors.length < 14) {
      throw new Error("level 9-12 palette needs 14 non-target colors");
    }
    const families = shuffle([...familyNames]);
    const usedShapes = new Set([targetShape]);
    const distractors = [];
    for (const family of families) {
      if (distractors.length >= 14) break;
      let base;
      let signature;
      for (let attempt = 0; attempt < 20; attempt++) {
        base = SHAPE_FAMILY_BUILDERS[family]();
        signature = shapeSignature(base);
        if (!usedShapes.has(signature)) break;
      }
      if (!signature || usedShapes.has(signature)) continue;
      usedShapes.add(signature);
      const color = colors[distractors.length];
      distractors.push({
        uuid: uuid(),
        css: { backgroundColor: color, ...toShapeCss(base) },
      });
    }
    if (distractors.length < 14) {
      throw new Error("could not build 14 distinct distractors");
    }
    const targetItem = { uuid: uuid(), css: { ...targetCss } };
    if (withOk) ok.push(targetItem.uuid);
    distractors.push(targetItem);
    return shuffle(distractors);
  };

  const sample = makeGrid(false);
  const active = sample.find(
    (item) => shapeSignature(item.css) === targetShape
  );
  const level = {
    uniqueShapes: true,
    uniqueColors: true,
    standard: {
      standard: true,
      defaultItem: {},
      grid: sample.map((item) =>
        item === active ? { ...item, active: true } : item
      ),
    },
  };
  for (let p = 1; p <= 5; p++) {
    level[`page${p}`] = { defaultItem: {}, grid: makeGrid(true) };
  }
  level.ok = ok;
  return level;
};

const AI_UNIQUE_PALETTE = [
  "#00B2A9",
  "#451B7A",
  "#C8102E",
  "#EAFF00",
  "#2563EB",
  "#F97316",
  "#16A34A",
  "#DB2777",
  "#7C3AED",
  "#0891B2",
  "#92400E",
  "#65A30D",
  "#E11D48",
  "#4F46E5",
  "#0F766E",
  "#B45309",
  "#9333EA",
  "#BE123C",
  "#3F6212",
  "#0369A1",
  "#C2410C",
  "#15803D",
  "#A21CAF",
  "#475569",
];

// AI level 9 — the red capsule tilted -25 degrees. Every item on every grid
// has its own shape family and its own color.
const buildAiLevel9 = () =>
  buildUniqueShapeLevel({
    target: {
      backgroundColor: CHALLENGE_RED,
      width: 30,
      height: 18,
      angle: -25,
      radius: 50,
      family: "tilted-wide-pill",
    },
    palette: AI_UNIQUE_PALETTE,
  });

// AI level 10 — the tall purple rounded bar tilted 18 degrees.
const buildAiLevel10 = () =>
  buildUniqueShapeLevel({
    target: {
      backgroundColor: CHALLENGE_PURPLE,
      width: 18,
      height: 38,
      angle: 18,
      radius: 35,
      family: "tilted-tall-rounded",
    },
    palette: AI_UNIQUE_PALETTE,
  });

// AI level 11 — the soft-cornered yellow square tilted 62 degrees.
const buildAiLevel11 = () =>
  buildUniqueShapeLevel({
    target: {
      backgroundColor: CHALLENGE_YELLOW,
      width: 26,
      height: 26,
      angle: 62,
      radius: 18,
      family: "tilted-square-rounded",
    },
    palette: AI_UNIQUE_PALETTE,
  });

// AI level 12 — creative cut-paper polygons. The target is the only clipped
// triangle in each grid: a burnt-orange shape tilted 12 degrees. All other
// items are different polygon families with their own unique colors.
const buildAiLevel12 = () =>
  buildUniqueShapeLevel({
    target: {
      backgroundColor: "#D9480F",
      width: 36,
      height: 32,
      angle: 12,
      radius: 0,
      clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
      family: "triangle",
    },
    palette: AI_UNIQUE_PALETTE,
  });

// Every grid (page 0 and pages 1-5) must have exactly 15 items. Filler boxes are
// teal squares, which never match any level's target, so they add no ambiguity.
const GRID_SIZE = 15;
const padGrid = (grid) => {
  const filler = [
    { css: { width: "28px", height: "28px" } },
    { css: { width: "36px", height: "36px" } },
    { css: { width: "20px", height: "20px" } },
    { css: { width: "42px", height: "12px" } },
  ];
  let i = 0;
  while (grid.length < GRID_SIZE) {
    grid.push({
      uuid: crypto.randomUUID(),
      css: { ...filler[i % filler.length].css },
    });
    i++;
  }
  return grid.slice(0, GRID_SIZE);
};

const outDir = path.join(__dirname, "../../public/level-ai");
fs.mkdirSync(outDir, { recursive: true });
const builders = {
  1: buildAiLevel1,
  2: buildAiLevel2,
  3: buildAiLevel3,
  4: buildAiLevel4,
  5: buildAiLevel5,
  6: buildAiLevel6,
  7: buildAiLevel7,
  8: buildAiLevel8,
  9: buildAiLevel9,
  10: buildAiLevel10,
  11: buildAiLevel11,
  12: buildAiLevel12,
};
const COLORS = [CHALLENGE_TEAL, CHALLENGE_PURPLE, CHALLENGE_RED, CHALLENGE_YELLOW];
const SIZES = [
  ["30px", "30px"], ["40px", "40px"], ["20px", "20px"], ["44px", "44px"],
  ["16px", "16px"], ["24px", "24px"], ["40px", "14px"], ["12px", "40px"],
  ["34px", "20px"], ["26px", "26px"], ["36px", "36px"], ["18px", "18px"],
];
const TRANSFORMS = [undefined, "rotateZ(45deg)", "rotateZ(-45deg)", "rotateZ(30deg)", "rotateZ(60deg)", "rotateZ(15deg)"];
const RADII = [undefined, "50%"];
const pickRandom = (options) => options[Math.floor(Math.random() * options.length)];
const randomCss = (rules = {}) => {
  const { allowCircle = true, colors = COLORS } = rules;
  const [width, height] = pickRandom(SIZES);
  const css = { backgroundColor: pickRandom(colors), width, height };
  const transform = pickRandom(TRANSFORMS);
  if (transform) css.transform = transform;
  const borderRadius = allowCircle ? pickRandom(RADII) : undefined;
  if (borderRadius) css.borderRadius = borderRadius;
  return css;
};

// Shape = size + corner rounding + rotation (color is ignored on page 0).
const effectiveCss = (defaultItem, css) => ({ ...defaultItem, ...css });
const keyOf = (defaultItem, css) =>
  JSON.stringify(Object.entries(effectiveCss(defaultItem, css)).sort());
const shapeOf = (defaultItem, css) => {
  const e = effectiveCss(defaultItem, css);
  const rotation = !e.transform || e.transform === "rotateZ(0deg)" ? "none" : e.transform;
  return JSON.stringify([
    e.width,
    e.height,
    e.borderRadius ?? "0px",
    rotation,
    e.clipPath ?? "none",
  ]);
};

const normalizeGrid = (grid, defaultItem, target, isStandard, rules) => {
  const targetKey = keyOf(defaultItem, target.css);
  const activeShape = isStandard ? shapeOf(defaultItem, target.css) : null;
  const seen = new Set([targetKey]);
  for (const item of grid) {
    if (item === target) continue;
    const clashes = () =>
      seen.has(keyOf(defaultItem, item.css)) ||
      (isStandard && shapeOf(defaultItem, item.css) === activeShape);
    if (clashes()) {
      do {
        item.css = randomCss(rules);
      } while (
        seen.has(keyOf(defaultItem, item.css)) ||
        (isStandard && shapeOf(defaultItem, item.css) === activeShape)
      );
    }
    seen.add(keyOf(defaultItem, item.css));
  }
};

const normalizeLevel = (level, rules) => {
  const active = level.standard.grid.find((item) => item.active);
  normalizeGrid(level.standard.grid, level.standard.defaultItem, active, true, rules);
  for (let p = 1; p <= 5; p++) {
    const page = level[`page${p}`];
    const target = page.grid.find((item) => level.ok.includes(item.uuid));
    normalizeGrid(page.grid, page.defaultItem, target, false, rules);
  }
};

const validateLevel = (num, level) => {
  const grids = [level.standard, ...[1, 2, 3, 4, 5].map((p) => level[`page${p}`])];
  grids.forEach(({ grid, defaultItem }, i) => {
    if (grid.length !== GRID_SIZE) throw new Error(`level ${num} grid ${i}: size ${grid.length}`);
    const keys = grid.map((item) => keyOf(defaultItem, item.css));
    if (new Set(keys).size !== keys.length) throw new Error(`level ${num} grid ${i}: duplicate items`);
    if (level.uniqueShapes) {
      const shapes = grid.map((item) => shapeSignature(effectiveCss(defaultItem, item.css)));
      if (new Set(shapes).size !== shapes.length) {
        throw new Error(`level ${num} grid ${i}: duplicate shapes`);
      }
    }
    if (level.uniqueColors) {
      const colors = grid.map((item) => effectiveCss(defaultItem, item.css).backgroundColor);
      if (new Set(colors).size !== colors.length) {
        throw new Error(`level ${num} grid ${i}: duplicate colors`);
      }
    }
  });
  const active = level.standard.grid.find((item) => item.active);
  const activeShape = shapeOf(level.standard.defaultItem, active.css);
  level.standard.grid.forEach((item) => {
    if (item !== active && shapeOf(level.standard.defaultItem, item.css) === activeShape) {
      throw new Error(`level ${num}: page 0 item shares the active shape`);
    }
  });
  for (let p = 1; p <= 5; p++) {
    const hits = level[`page${p}`].grid.filter((item) => level.ok.includes(item.uuid));
    if (hits.length !== 1) throw new Error(`level ${num} page ${p}: ${hits.length} correct items`);
  }
  if (num === "1") {
    [level.standard, ...[1, 2, 3, 4, 5].map((p) => level[`page${p}`])].forEach(({ grid, defaultItem }, i) => {
      const circles = grid.filter((item) => effectiveCss(defaultItem, item.css).borderRadius === "50%");
      if (circles.length !== 1) throw new Error(`level ${num} grid ${i}: ${circles.length} circles`);
    });
  }
  if (num === "2") {
    [level.standard, ...[1, 2, 3, 4, 5].map((p) => level[`page${p}`])].forEach(({ grid, defaultItem }, i) => {
      const purples = grid.filter((item) => effectiveCss(defaultItem, item.css).backgroundColor === CHALLENGE_PURPLE);
      if (purples.length !== 1) throw new Error(`level ${num} grid ${i}: ${purples.length} purple items`);
    });
  }
};

const requestedLevels = process.argv.slice(2);
for (const [num, build] of Object.entries(builders)) {
  if (requestedLevels.length && !requestedLevels.includes(num)) continue;
  const level = build();
  level.standard.grid = padGrid(level.standard.grid);
  for (let p = 1; p <= 5; p++) {
    level[`page${p}`].grid = padGrid(level[`page${p}`].grid);
  }
  const rules = {
    1: { allowCircle: false },
    2: { colors: [CHALLENGE_TEAL, CHALLENGE_RED, CHALLENGE_YELLOW] },
  }[num] || {};
  normalizeLevel(level, rules);
  validateLevel(num, level);
  fs.writeFileSync(
    path.join(outDir, `${num}.json`),
    JSON.stringify(level, null, 2)
  );
  console.log(`done: public/level-ai/${num}.json`);
}
