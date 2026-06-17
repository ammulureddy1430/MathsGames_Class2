import type { GameContent, Unit, World } from "../types";

export const worlds: World[] = [
  { id: "number-kingdom", title: { en: "Number Kingdom", te: "సంఖ్యల రాజ్యం" }, color: "bg-skyplay", unitIds: [1, 2, 3, 4] },
  { id: "addition-island", title: { en: "Addition Island", te: "కూడిక దీవి" }, color: "bg-mango", unitIds: [5, 6] },
  { id: "subtraction-valley", title: { en: "Subtraction Valley", te: "తీసివేత లోయ" }, color: "bg-clay", unitIds: [7, 8] },
  { id: "multiplication-forest", title: { en: "Multiplication Forest", te: "గుణకార అడవి" }, color: "bg-meadow", unitIds: [10, 11, 12] },
  { id: "division-village", title: { en: "Division Village", te: "భాగహార గ్రామం" }, color: "bg-berry", unitIds: [13] },
  { id: "measurement-city", title: { en: "Measurement City", te: "కొలతల నగరం" }, color: "bg-lotus", unitIds: [14, 15, 16] },
  { id: "life-skills-town", title: { en: "Life Skills Town", te: "జీవన నైపుణ్యాల పట్టణం" }, color: "bg-mango", unitIds: [9, 17, 18] },
  { id: "shape-data-land", title: { en: "Shape & Data Land", te: "ఆకారాలు, దత్తాంశం" }, color: "bg-skyplay", unitIds: [19, 20] },
];

const unitSeed: Array<Omit<Unit, "gameIds" | "topics" | "examples"> & { games: string[] }> = [
  { id: 1, title: { en: "Numbers from 1 to 20", te: "1 నుండి 20 వరకు సంఖ్యలు" }, skills: ["Counting", "Number Recognition", "Number Writing"], games: ["Number Garden", "Count the Fruits", "Number Balloon Pop", "Find the Missing Number"] },
  { id: 2, title: { en: "Numbers from 10 to 99", te: "10 నుండి 99 వరకు సంఖ్యలు" }, skills: ["Two-Digit Numbers", "Tens and Ones", "Place Value"], games: ["Tens and Ones Factory", "Number Train", "Build the Number", "Number Puzzle"] },
  { id: 3, title: { en: "Numbers with Three Digits", te: "మూడు అంకెల సంఖ్యలు" }, skills: ["Hundreds", "Tens", "Ones", "Number Formation"], games: ["Number Builder", "Hundred House", "Place Value Blocks", "Treasure Number Quest"] },
  { id: 4, title: { en: "Comparing Three-Digit Numbers", te: "మూడు అంకెల సంఖ్యల పోలిక" }, skills: ["Greater Than", "Less Than", "Equal To"], games: ["Number Race", "Crocodile Comparison", "Bigger Number Challenge", "Number Mountain"] },
  { id: 5, title: { en: "Addition of Numbers", te: "సంఖ్యల కూడిక" }, skills: ["Addition", "Number Bonds", "Mental Math"], games: ["Fruit Basket Addition", "Toy Shop Addition", "Number Line Jump", "Addition Adventure"] },
  { id: 6, title: { en: "Addition with Carry Over", te: "క్యారీతో కూడిక" }, skills: ["Regrouping", "Place Value"], games: ["Carry Over Castle", "Robot Calculator", "Treasure Addition", "Number Blocks Builder"] },
  { id: 7, title: { en: "Subtraction", te: "తీసివేత" }, skills: ["Taking Away", "Difference"], games: ["Jungle Adventure", "Balloon Pop", "Birds Fly Away", "Remove the Toys"] },
  { id: 8, title: { en: "Advanced Subtraction", te: "ఉన్నత తీసివేత" }, skills: ["Two-Digit Subtraction", "Three-Digit Subtraction"], games: ["Number Rescue", "Rocket Subtraction", "Missing Objects", "Subtraction Quest"] },
  { id: 9, title: { en: "Digital Literacy", te: "డిజిటల్ పరిజ్ఞానం" }, skills: ["Device Awareness", "Digital Navigation"], games: ["Device Explorer", "Smart Screen Adventure", "Click and Learn", "Digital Detective"] },
  { id: 10, title: { en: "Multiplication (Part I)", te: "గుణకారం భాగం 1" }, skills: ["Repeated Addition", "Equal Groups"], games: ["Group the Apples", "Monkey Banana Groups", "Multiplication Garden", "Jump Counting"] },
  { id: 11, title: { en: "Multiplication Tables (1-10)", te: "గుణకార పట్టికలు 1-10" }, skills: ["Tables", "Skip Counting", "Recall"], games: ["Table Race", "Multiplication Rocket", "Treasure Hunt", "Speed Challenge"] },
  { id: 12, title: { en: "Multiplication (Part II)", te: "గుణకారం భాగం 2" }, skills: ["Multi-Digit Multiplication"], games: ["Multiplication Factory", "Market Math", "Product Builder", "Treasure Multiplication"] },
  { id: 13, title: { en: "Division", te: "భాగహారం" }, skills: ["Equal Sharing", "Grouping"], games: ["Share the Chocolates", "Divide the Fruits", "Equal Groups Challenge", "Pirate Treasure Sharing"] },
  { id: 14, title: { en: "Length of Things", te: "వస్తువుల పొడవు" }, skills: ["Longer", "Shorter", "Measurement"], games: ["Long Snake", "Measure the Road", "Tall Tower", "Length Explorer"] },
  { id: 15, title: { en: "Weight of Things", te: "వస్తువుల బరువు" }, skills: ["Heavy", "Light", "Weight Comparison"], games: ["Heavy Basket", "Weight Race", "Balance Scale Challenge", "Market Weighing"] },
  { id: 16, title: { en: "Measure of Liquids", te: "ద్రవాల కొలత" }, skills: ["Capacity", "Full", "Empty", "More", "Less"], games: ["Water Fill Challenge", "Juice Factory", "Bucket Balance", "Liquid Explorer"] },
  { id: 17, title: { en: "Time", te: "సమయం" }, skills: ["Time Awareness", "Daily Routine", "Days and Months"], games: ["Time Town", "Clock Adventure", "Daily Routine Match", "Day and Night Challenge"] },
  { id: 18, title: { en: "Money", te: "డబ్బు" }, skills: ["Coin Recognition", "Currency", "Buying and Selling"], games: ["Toy Shop", "Coin Match", "Shopping Adventure", "Market Challenge"] },
  { id: 19, title: { en: "Shapes", te: "ఆకారాలు" }, skills: ["Shape Recognition", "Geometry Readiness"], games: ["Shape Hunt", "Shape Puzzle", "Build the City", "Shape Match"] },
  { id: 20, title: { en: "Data Handling", te: "దత్తాంశ నిర్వహణ" }, skills: ["Recording Data", "Counting", "Graph Interpretation"], games: ["Fruit Survey", "Animal Count", "Graph Builder", "Data Detective"] },
];

const chapterCoverage: Record<number, Pick<Unit, "topics" | "examples">> = {
  1: {
    topics: ["Counting 1-20", "Number names", "Before and after", "Missing numbers", "Object counting"],
    examples: ["Count 14 mangoes", "Tap the number after 17", "Fill the missing number: 8, 9, __"],
  },
  2: {
    topics: ["Numbers 10-99", "Tens and ones", "Expanded form", "Number order", "Two-digit recognition"],
    examples: ["Make 46 with 4 tens and 6 ones", "Tap seventy two", "Order 38, 52, 49"],
  },
  3: {
    topics: ["Hundreds", "Tens", "Ones", "Three-digit formation", "Expanded form"],
    examples: ["Build 324 with blocks", "Match 500 + 30 + 6", "Tap the hundreds digit in 782"],
  },
  4: {
    topics: ["Greater than", "Less than", "Equal to", "Comparing hundreds", "Ordering numbers"],
    examples: ["Compare 428 and 398", "Pick the biggest: 516, 561, 506", "Put 231, 312, 213 in order"],
  },
  5: {
    topics: ["Addition facts", "Number bonds", "Adding on number line", "Mental addition", "Word problems"],
    examples: ["12 fruits plus 5 fruits", "Jump from 18 by 4", "A shop has 23 toys and gets 14 more"],
  },
  6: {
    topics: ["Carry over", "Regrouping ones", "Tens and ones addition", "Column addition", "Place value checking"],
    examples: ["24 + 18 with carry", "Regroup 10 ones as 1 ten", "Add 56 + 27"],
  },
  7: {
    topics: ["Taking away", "Difference", "Subtraction facts", "Backward counting", "Object removal"],
    examples: ["9 balloons, 3 pop", "Find 18 - 6", "Count back from 25 by 4"],
  },
  8: {
    topics: ["Two-digit subtraction", "Three-digit subtraction", "Missing part", "Subtraction word problems", "Checking answers"],
    examples: ["64 - 28", "305 - 120", "There are 45 birds, 18 fly away"],
  },
  9: {
    topics: ["Computer parts", "Smart devices", "Tap and click", "Screen icons", "Safe device use"],
    examples: ["Tap the tablet", "Match mouse to pointer", "Choose the safe screen action"],
  },
  10: {
    topics: ["Equal groups", "Repeated addition", "Skip counting", "Arrays", "Making groups"],
    examples: ["3 groups of 4 apples", "2 + 2 + 2 + 2", "Skip count by 5"],
  },
  11: {
    topics: ["Tables 1-10", "Skip counting", "Fast recall", "Table patterns", "Multiplication facts"],
    examples: ["6 x 4", "Count by 3s to 30", "Find the missing table fact"],
  },
  12: {
    topics: ["Multi-digit multiplication", "Tens times ones", "Arrays with larger numbers", "Market multiplication", "Product building"],
    examples: ["12 groups of 3", "Buy 4 packs with 10 pencils each", "Build 24 as 6 x 4"],
  },
  13: {
    topics: ["Equal sharing", "Grouping", "Division as sharing", "Remainder readiness", "Checking equal groups"],
    examples: ["Share 12 chocolates among 4 friends", "Make groups of 3", "Divide 20 fruits equally"],
  },
  14: {
    topics: ["Longer", "Shorter", "Taller", "Near and far", "Measuring with objects"],
    examples: ["Pick the longer pencil", "Measure a road with steps", "Build the tallest tower"],
  },
  15: {
    topics: ["Heavy", "Light", "Balance scale", "Weight comparison", "Market weighing"],
    examples: ["Which basket is heavier?", "Balance mangoes and stones", "Pick the light object"],
  },
  16: {
    topics: ["Full", "Empty", "More", "Less", "Capacity comparison"],
    examples: ["Fill the bucket", "Which glass has more juice?", "Tap the empty bottle"],
  },
  17: {
    topics: ["Day and night", "Daily routine", "Clock awareness", "Days of week", "Months"],
    examples: ["Breakfast happens in the morning", "Match school time", "Sort day and night activities"],
  },
  18: {
    topics: ["Coins", "Rupees", "Buying", "Selling", "Simple change"],
    examples: ["Pay Rs 15 for a toy", "Match coins to price", "Choose what you can buy with Rs 20"],
  },
  19: {
    topics: ["Circle", "Square", "Triangle", "Rectangle", "Shapes in objects"],
    examples: ["Find the circle", "Build a house with shapes", "Match ball to circle"],
  },
  20: {
    topics: ["Counting data", "Recording answers", "Picture graphs", "Most and least", "Reading simple charts"],
    examples: ["Count fruit votes", "Which animal appears most?", "Build a picture graph"],
  },
};

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const modeForUnit = (unitId: number): GameContent["mode"] => {
  if ([1].includes(unitId)) return "counting";
  if ([2, 3, 6].includes(unitId)) return "place-value";
  if ([4].includes(unitId)) return "comparison";
  if ([5, 7, 8, 11, 12].includes(unitId)) return unitId === 5 ? "number-line" : "choice";
  if ([10, 13].includes(unitId)) return "grouping";
  if ([14, 15, 16].includes(unitId)) return "measurement";
  if ([9, 17].includes(unitId)) return "routine";
  if ([18].includes(unitId)) return "money";
  if ([19].includes(unitId)) return "shape";
  return "data";
};

const worldForUnit = (unitId: number) => worlds.find((world) => world.unitIds.includes(unitId))?.id ?? "number-kingdom";

const createQuestion = (unitId: number, index: number) => {
  const base = unitId * 4 + index + 3;
  if (unitId === 1) return { question: `Count ${base % 12 + 4} fruits`, answer: base % 12 + 4, options: [base % 12 + 4, base % 12 + 3, base % 12 + 5, base % 12 + 2] };
  if ([2, 3, 6].includes(unitId)) return { question: `${unitId === 3 ? 300 + base : 40 + base}`, answer: unitId === 3 ? 300 + base : 40 + base, options: [unitId === 3 ? 300 + base : 40 + base, 20 + base, 50 + base, 70 + index] };
  if (unitId === 4) return { question: `${420 + base} __ ${390 + base}`, answer: ">", options: [">", "<", "="] };
  if (unitId === 5) return { question: `${12 + index} + ${5 + index}`, answer: 17 + index * 2, options: [17 + index * 2, 18 + index, 15 + index, 20 + index] };
  if ([7, 8].includes(unitId)) return { question: `${55 + base} - ${12 + index}`, answer: 43 + base - index, options: [43 + base - index, 41 + base, 39 + base, 45 + base] };
  if ([10, 11, 12].includes(unitId)) return { question: `${index + 2} groups of ${unitId === 12 ? 12 : 4}`, answer: (index + 2) * (unitId === 12 ? 12 : 4), options: [(index + 2) * (unitId === 12 ? 12 : 4), 12 + index, 16 + index, 20 + index] };
  if (unitId === 13) return { question: `Share ${12 + index * 4} equally into 4 groups`, answer: 3 + index, options: [3 + index, 2 + index, 4 + index, 5 + index] };
  if ([14, 15, 16].includes(unitId)) return { question: "Pick the better match", answer: index % 2 === 0 ? "more" : "less", options: ["more", "less", "same"] };
  if (unitId === 17) return { question: "When do we eat breakfast?", answer: "morning", options: ["morning", "night", "afternoon"] };
  if (unitId === 18) return { question: `Buy a toy for Rs ${10 + index * 5}`, answer: 10 + index * 5, options: [10 + index * 5, 5, 20, 50] };
  if (unitId === 19) return { question: "Find the circle", answer: "circle", options: ["circle", "square", "triangle", "rectangle"] };
  if (unitId === 20) return { question: "Which fruit has the most votes?", answer: "mango", options: ["mango", "guava", "banana"] };
  return { question: "Tap the smart device", answer: "tablet", options: ["tablet", "shoe", "cup"] };
};

export const games: GameContent[] = unitSeed.flatMap((unit) =>
  unit.games.map((gameName, index) => {
    const question = createQuestion(unit.id, index);
    return {
      gameId: slug(gameName),
      title: { en: gameName, te: gameName },
      unitId: unit.id,
      worldId: worldForUnit(unit.id),
      skill: unit.skills[index % unit.skills.length],
      difficulty: (index === 0 ? 1 : index < 3 ? 2 : 3) as 1 | 2 | 3,
      mode: modeForUnit(unit.id),
      interaction: index % 4 === 0 ? "tap" : index % 4 === 1 ? "drag" : index % 4 === 2 ? "match" : "number-line",
      instruction: { en: "Tap the correct answer.", te: "సరైన జవాబును తాకండి." },
      visualModel: unit.id <= 3 ? "base10blocks" : unit.id <= 8 ? "numberline" : unit.id <= 13 ? "groups" : "daily-objects",
      rewardCoins: 5 + index,
      ...question,
    };
  }),
);

export const units: Unit[] = unitSeed.map((unit) => ({
  id: unit.id,
  title: unit.title,
  skills: unit.skills,
  topics: chapterCoverage[unit.id].topics,
  examples: chapterCoverage[unit.id].examples,
  gameIds: unit.games.map(slug),
}));

export const featuredGames = games.filter((game) => [1, 5, 6, 10, 13, 17, 18, 19, 20].includes(game.unitId)).slice(0, 12);
