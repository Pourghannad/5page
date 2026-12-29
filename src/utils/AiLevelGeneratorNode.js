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

const outDir = path.join(__dirname, "../../public/level-ai");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFile(
  path.join(outDir, "3.json"),
  JSON.stringify(buildAiLevel3(), null, 2),
  (err) => {
    if (err) throw err;
    console.log("done: public/level-ai/3.json");
  }
);
