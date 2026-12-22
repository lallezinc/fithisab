const fs = require('fs');
const path = require('path');

const INPUT_FILE = path.join(__dirname, 'catalogue-raw.txt');
const OUTPUT_FILE = path.join(__dirname, 'foods-indian.json');

const REGION_MAP = {
  'Andhra Pradesh': 'South',
  'Arunachal Pradesh': 'Northeast',
  'Assam': 'Northeast',
  'Bihar': 'East',
  'Chhattisgarh': 'Central',
  'Goa': 'West',
  'Gujarat': 'West',
  'Haryana': 'North',
  'Himachal Pradesh': 'North',
  'Jharkhand': 'East',
  'Karnataka': 'South',
  'Kerala': 'South',
  'Madhya Pradesh': 'Central',
  'Maharashtra': 'West',
  'Manipur': 'Northeast',
  'Meghalaya': 'Northeast',
  'Mizoram': 'Northeast',
  'Nagaland': 'Northeast',
  'Odisha': 'East',
  'Punjab': 'North',
  'Rajasthan': 'North/West',
  'Sikkim': 'Northeast',
  'Tamil Nadu': 'South',
  'Telangana': 'South',
  'Tripura': 'Northeast',
  'Uttar Pradesh': 'North',
  'Uttarakhand': 'North',
  'West Bengal': 'East',
  'Andaman and Nicobar Islands': 'UT',
  'Chandigarh': 'UT',
  'Dadra and Nagar Haveli and Daman and Diu': 'UT',
  'Delhi': 'UT',
  'Jammu and Kashmir': 'UT',
  'Ladakh': 'UT',
  'Lakshadweep': 'UT',
  'Puducherry': 'UT'
};

function slugify(str) {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function stripMarkdown(str) {
  return String(str).replace(/[*#`]+/g, '').trim();
}

function parseMeals(text) {
  const match = text.match(/\(([B/L/D/S/DS]+)\)\s*$/i);
  if (!match) return { cleanName: text.trim(), meals: ['L', 'D'] };
  const meals = match[1].toUpperCase().split('/').filter(Boolean);
  const cleanName = text.replace(/\s*\([B/L/D/S/DS]+\)\s*$/i, '').trim();
  return { cleanName, meals: meals.length ? meals : ['L', 'D'] };
}

function estimateMacros(name, diet, meals) {
  const lower = name.toLowerCase();
  const isDessert =
    meals.includes('DS') ||
    /halwa|ladoo|kheer|payasam|payesh|peda|barfi|jalebi|imarti|gulab|rasgulla|rasogolla|rosogolla|rasmalai|sandesh|mysore pak|kulfi|rabri|modak|malpua|bal mithai|bebinca|dodol|shrikhand|basundi|mishti doi|falooda|ghevar|soan papdi|kaju katli|chhena poda|chhena jhili/.test(lower);
  const isDrink = /chai|kahwa|lassi|shikanji|sharbat|drink|soup/.test(lower);
  const isBread = /roti|chapati|phulka|naan|kulcha|parotta|paratha|bhakri|thepla|puri|luchi|bhatura|appam|idiyappam|dosa|idli|uttapam|pesarattu|khakhra|khakra/.test(lower);
  const isFriedSnack =
    meals.includes('S') &&
    /pakora|bhaji|bhajiya|samosa|kachori|vada|chips|murukku|chakli|roll|cutlet|kabab|kebab|tikka|momos|chop|singara|beguni|peyaji|frankie|dabeli|bhujia|sev|chivda|namkeen|popcorn|lollipop/.test(lower);
  const isSeafood = /fish|prawn|crab|lobster|squid|octopus|tuna|ilish|macher|machha|rohu|katla|pomfret|surmai|bhetki|chingri|chingudi|bombil|karimeen|vanjaram|anjal|kane/.test(lower);
  const isMeat = /chicken|mutton|pork|beef|keema|gosht|lamb|duck|yak|pigeon|kodi|natu|kozhi|meat|egg|omelette|bhurji|muttai|dimer|haleem|nihari|paya|biryani/.test(lower);

  if (isDessert) {
    return { pieceGrams: 80, cal: 310, pro: 5.5, carb: 44.0, fat: 12.5, fiber: 1.2, sugar: 28.0, satFat: 5.5, chol: 18, sodium: 90 };
  }
  if (isDrink) {
    return { pieceGrams: 200, cal: 65, pro: 2.0, carb: 9.0, fat: 2.2, fiber: 0.4, sugar: 6.5, satFat: 1.2, chol: 6, sodium: 180 };
  }
  if (isFriedSnack) {
    return { pieceGrams: 90, cal: 245, pro: 7.5, carb: 24.0, fat: 13.0, fiber: 2.2, sugar: 1.5, satFat: 3.5, chol: diet === 'non-veg' ? 35 : 0, sodium: 390 };
  }
  if (diet === 'non-veg' && (isSeafood || isMeat)) {
    return { pieceGrams: 180, cal: 170, pro: 16.5, carb: 5.0, fat: 9.2, fiber: 0.9, sugar: 1.2, satFat: 2.6, chol: 58, sodium: 410 };
  }
  if (isBread) {
    return { pieceGrams: 70, cal: 225, pro: 6.2, carb: 38.0, fat: 5.2, fiber: 3.5, sugar: 1.5, satFat: 1.5, chol: 0, sodium: 260 };
  }
  return { pieceGrams: 180, cal: 145, pro: 5.2, carb: 21.0, fat: 4.5, fiber: 3.0, sugar: 1.8, satFat: 1.2, chol: 0, sodium: 330 };
}

const raw = fs.readFileSync(INPUT_FILE, 'utf8');
const lines = raw.split(/\r?\n/);

let currentPlace = 'Common Indian';
let currentDiet = 'veg';
let currentSection = 'general';
const items = [];
const seenIds = new Set();

function addFood(rawName, rawMeals, place, section, diet) {
  const { cleanName, meals } = rawMeals
    ? { cleanName: rawName.trim(), meals: rawMeals }
    : parseMeals(rawName);
  if (!cleanName || cleanName.length < 2) return;

  const id = `${slugify(place)}_${slugify(cleanName)}`;
  if (seenIds.has(id)) return;
  seenIds.add(id);

  const displayName = section === 'state_or_ut' ? `${cleanName} – ${place}` : cleanName;
  const macros = estimateMacros(cleanName, diet, meals);

  items.push({
    id,
    name: displayName,
    place,
    region: REGION_MAP[place] || 'Pan-India',
    diet,
    meals,
    nutritionEstimated: true,
    ...macros
  });
}

for (const rawLine of lines) {
  const line = rawLine.trim();
  if (!line) continue;

  const plain = stripMarkdown(line);

  // Stop at Part 6 rules
  if (/^Part 6/i.test(plain)) break;

  // Detect Part 4 & Part 5 sections
  if (/^Part 4/i.test(plain)) {
    currentPlace = 'Common Indian';
    currentSection = 'common';
    currentDiet = 'veg';
    continue;
  }
  if (/^Part 5/i.test(plain)) {
    currentPlace = 'Category Extras';
    currentSection = 'category';
    currentDiet = 'veg';
    continue;
  }

  // Detect state/UT headings: "1. Andhra Pradesh" or "## **1. Andhra Pradesh**"
  const stateMatch = plain.match(/^(?:[1-9]|[12]\d|3[0-6])\.\s+(.+)$/);
  if (stateMatch && REGION_MAP[stateMatch[1].trim()]) {
    currentPlace = stateMatch[1].trim();
    currentSection = 'state_or_ut';
    continue;
  }

  // Detect Part 4 sub-section diet automatically
  if (/^[A-G]\.\s+Common Indian non-vegetarian/i.test(plain)) {
    currentDiet = 'non-veg';
    continue;
  }
  if (/^[A-G]\.\s+Common Indian/i.test(plain)) {
    currentDiet = 'veg';
    continue;
  }

  // Detect VEG / NON-VEG markers
  if (/^VEGETARIAN$/i.test(plain)) {
    currentDiet = 'veg';
    continue;
  }
  if (/^NON-VEGETARIAN$/i.test(plain)) {
    currentDiet = 'non-veg';
    continue;
  }

  // 1) Bullet items: "- Pesarattu (B)"
  if (/^[-*]\s+/.test(line)) {
    const content = line.replace(/^[-*]\s+/, '').trim();
    if (content.startsWith('(') || currentSection === 'general') continue;
    addFood(content, null, currentPlace, currentSection, currentDiet);
    continue;
  }

  // 2) Part 4 / Part 5 table rows: "| Poha | (B) |" or "Poha\t(B)"
  if ((currentSection === 'common' || currentSection === 'category') && (line.includes('|') || line.includes('\t'))) {
    const cols = line.includes('|')
      ? line.split('|').map(c => stripMarkdown(c)).filter(Boolean)
      : line.split('\t').map(c => stripMarkdown(c)).filter(Boolean);

    if (cols.length >= 2) {
      const col1 = cols[0];
      const col2 = cols[1];
      if (/^(:?-+:?|Food dish|Category|No\.)$/i.test(col1)) continue;

      if (currentSection === 'category') {
        // Comma-separated examples in Part 5
        const examples = col2.split(',').map(s => s.trim()).filter(Boolean);
        for (const ex of examples) {
          const dietGuess = /chicken|mutton|fish|prawn|crab|lobster|squid|octopus|egg|omelette|bhurji|meat/i.test(ex) ? 'non-veg' : 'veg';
          const capitalized = ex.charAt(0).toUpperCase() + ex.slice(1);
          addFood(capitalized, ['L', 'D'], col1, 'category', dietGuess);
        }
      } else {
        const dietGuess = /chicken|mutton|beef|pork|fish|prawn|crab|lobster|squid|egg|omelette|bhurji|keema|kaleji/i.test(col1)
          ? 'non-veg'
          : currentDiet;
        const { meals } = parseMeals(col2);
        addFood(col1, meals, 'Common Indian', 'common', dietGuess);
      }
    }
  }
}

fs.writeFileSync(OUTPUT_FILE, JSON.stringify(items, null, 2), 'utf8');
console.log(`Done! Wrote ${items.length} unique food entries to ${OUTPUT_FILE}`);
