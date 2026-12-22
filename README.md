# FITHISAB — Your complete fitness hisaab
*Every Bite. Every Rep. Every Result.*

## What This App Is & Why It Exists
The intention behind **FITHISAB** is to give you a single, zero-subscription fitness tracker that respects Indian eating habits and keeps your data under your own control. Many mainstream trackers either miss everyday Indian meals, lock exports behind paywalls, or force all your logs into a third-party cloud.

**FITHISAB** is both a **web app** and an **installable Android app (PWA)** backed by a lightweight Node.js server (`server.js`):
- **On your PC:** Runs locally (for example at `http://localhost:3000`) and saves your logs to `data.json` inside your project folder.
- **On your Android phone:** Opens in Chrome and can be installed to your home screen/app drawer for a full-screen app experience.
- **PC ↔ Phone sync:** Syncs `/api/data` between your PC and phone over your local network or Tailscale so entries stay aligned across both devices (keep `SETUP.md` handy if you want silent background startup or free Tailscale HTTPS).

---

## Indian Food Database (1,519 Entries)

FITHISAB includes an expanded Indian food catalogue covering all **28 states, 8 Union Territories, common everyday foods, and regional/category extras** (`foods-indian.json`), merged automatically into both `DEFAULT_FOODS` and the live `state.foods` array on page load so cached `data.json` sessions still get the full search list.

### How It Works
- **Raw source (local only):** `catalogue-raw.txt` (kept out of Git)
- **Generator script:** `build-foods-json.js` parses and deduplicates entries into `foods-indian.json`
- **Frontend loader:** `index.html` fetches `/foods-indian.json` (`cache: 'no-store'`) on `window.load`, deduplicates by `id`, merges into `DEFAULT_FOODS` and `state.foods`, and re-triggers the search dropdown if a query is already typed.

### Rebuilding the Database
node build-foods-json.js

> **Macro & Serving Note:** Entries in `foods-indian.json` use **estimated per-100g macro baselines**. Double-check portion weights and macros for foods you log frequently, and enable the **Restaurant Oil/Butter Buffer** when logging outside/restaurant meals.

---

## Complete User Manual

### 1. Navigating the App & Switching Dates
- **Top / Bottom Navigation:** Switch between **Food**, **Gym**, and **Reports**.
- **Date Controls:** Use **<**, **Today**, **>**, or the calendar picker to jump across days (history is retained for 90 days) and review or edit past entries.

### 2. Setting Calorie & Macro Targets
1. Open the **Food** tab.
2. In **Daily Calorie Calculator**, enter your **Height (cm)**, **Weight (kg)**, **Age (yrs)**, **Gender**, **Goal** (`Lose Weight (-400)`, `Maintain`, or `Gain Muscle (+300)`), and **Working Out Today?** level.
3. Click **Apply Today's Target** to update calories, macros, and secondary targets for the active day.
4. For manual overrides, click **Edit Targets** on the Daily Calories card, adjust any field (calories, protein, carbs, fat, fiber, sugar, saturated fat, cholesterol, sodium, or daily water ml), and click **Save Targets**.

### 3. How to Add Food & Calories
1. Stay on the **Food** tab under **Log Indian Food**.
2. Choose the **Meal** (**Breakfast**, **Lunch**, **Dinner**, or **Snacks**).
3. Type in **Food Item** and pick a match from the dropdown.
4. Enter **Qty** and pick a **Unit**:
   - `grams (g)`
   - `piece / srv`
   - `bowl` (choose **Small**, **Medium**, or **Large** and adjust the gram preset if needed)
5. Toggle **Restaurant Oil/Butter Buffer** (`+40`, `+80`, or `+120 kcal`) if cooking/eating out added extra oil or ghee.
6. Check the live macro preview, then click **+ Log Food**.
7. **Adding a custom food:** Click **+ Add Custom Food**, enter the name, per-100g or per-piece values, and click **Save Food**.
8. **Deleting a meal entry:** Click the **`×`** icon on the right side of any logged item.

### 4. Logging Water Intake
- Tap **+1 Glass (250ml)**, **+500ml**, **+1 L**, or **+3 L** on the **Water Intake** card.
- Tap **Undo** to remove the most recent water entry for the selected day.

### 5. Logging Workouts (Gym Tab)
1. Open the **Gym** tab.
2. Filter by **Category**, search by name, or pick from the **Exercise** dropdown.
3. For strength movements, choose **Side** (`Both`, `Left`, or `Right`), enter **Weight (kg)** and **Reps**, optionally mark **Warmup Set**, and click **+ Log Set** (or **Copy Last Set** to repeat).
4. For cardio, enter **Duration (min)** plus optional distance, incline/resistance, and speed, then click **+ Log Cardio**.
5. Use the **Rest Timer** (`30s`, `60s`, `90s`, `120s`, **Start**, **Pause**, **Reset**) between sets, or click **+ Exercise** to save a custom movement.

### 6. Viewing Reports
1. Open the **Reports** tab.
2. Review the **7-Day Calorie Intake vs Target**, **7-Day Daily Protein Intake**, and **7-Day Water Intake** charts.
3. In **Exercise Progression**, select an exercise and switch between **Total Volume (kg)** and **Max Weight (kg)**.
4. Use **Load Sample 7-Day Demo Data** if you want to preview charts before logging a full week.

### 7. Exporting & Importing Files (Backups)
In **Reports → Data Backup & Sync**, use any of these actions:
- **Export JSON Backup:** Downloads a full `fithisab-backup-YYYY-MM-DD.json` snapshot.
- **Export 3-Month PDF Report:** Opens a printable 90-day summary sheet so you can save it as a PDF.
- **Export Nutrition CSV:** Downloads `fithisab-food-YYYY-MM-DD.csv` with meals, macros, and secondary nutrients.
- **Export Workouts CSV:** Downloads `fithisab-workouts-YYYY-MM-DD.csv` with strength sets and cardio logs.
- **Import JSON Backup:** Restores a previously exported JSON backup file.
- **Clear All Data:** Wipes logged meals, water, and workouts after confirmation.
