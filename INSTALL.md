# FITHISAB — Complete Setup Guide (PC, Android & iPhone)

This guide explains step-by-step how to set up **FITHISAB** on your computer and phone so it runs safely, shows the right icon, has no licensing trouble, and stays synced—even if you are setting up a self-hosted app for the very first time.

---

## 0. Is It Free & Allowed to Use? (No Licensing Trouble)
- **Yes.** This project uses the **MIT License** (see the `LICENSE` file in this repository).
- You can download it, use it for yourself, change it, and share it for free as long as you keep the license notice.
- You do **not** need to pay for a subscription, API key, or cloud account.
- **Privacy rule:** Do **not** upload your personal `data.json` (your food/gym history) or `server.log` if you share your own copy online.

---

## 1. Computer Setup (Windows PC) — Step by Step

### Step 1A: Download the app files
1. Go to the **FITHISAB** GitHub page.
2. Click the green **Code** button.
3. Click **Download ZIP**.
4. Open your **Downloads** folder.
5. Right-click the ZIP file → click **Extract All...** → click **Extract**.
6. You now have a normal folder containing `index.html`, `server.js`, `manifest.json`, and `icon.png`.

### Step 1B: Install Node.js (the engine that runs the app)
1. Open your browser and go to `https://nodejs.org/`.
2. Click the **LTS** download button and run the installer.
3. Click **Next** → **Next** → **Install** → **Finish**.

### Step 1C: Start FITHISAB on your PC
1. Open your extracted **FITHISAB** folder.
2. Click the address bar at the top of the folder window, type `cmd`, and press **Enter**. A black box opens.
3. Type this and press **Enter**:
   ```text
   node server.js
4. Leave that black box open for now.
5. Open Chrome or Edge and go to:
   ```text
   http://localhost:3000
   ```
6. You should see **FITHISAB**.

### Step 1D: Put a FITHISAB icon on your PC Desktop
1. Right-click an empty spot on your Desktop → **New** → **Shortcut**.
2. Paste this line (if Chrome is installed in the default location):
   ```text
   "C:\Program Files\Google\Chrome\Application\chrome.exe" --app=http://localhost:3000
   ```
3. Click **Next**, name it **FITHISAB**, and click **Finish**.

### Step 1E: Make it start silently without a black box (Optional)
1. Inside your FITHISAB folder, right-click → **New** → **Text Document**.
2. Paste these 3 lines (change `D:\FITHISAB` to your real folder path):
   ```vbscript
   Set WshShell = CreateObject("WScript.Shell")
   WshShell.CurrentDirectory = "D:\FITHISAB"
   WshShell.Run "cmd /c node server.js >> server.log 2>&1", 0, False
   ```
3. Click **File** → **Save As**, change **Save as type** to **All Files**, name it `start-fit.vbs`, and click **Save**.
4. Press **Windows Key + R**, type `shell:startup`, and press **Enter**.
5. Right-click inside that Startup folder → **New** → **Shortcut** → browse to `start-fit.vbs` → **Finish**.

---

## 2. How Tailscale Works With FITHISAB (Important Concept)
You do **not** download Node.js or `server.js` onto your phone.
- **Your PC** runs the app server (`node server.js` or `start-fit.vbs`) and stores `data.json`.
- **Tailscale** creates a free, encrypted private `https://` link between your PC and your phone so they can talk safely—even when you are on mobile data away from home—and removes the *"Connection is not secure"* warning.
- **Your phone** opens that `https://` link in the browser and saves **FITHISAB** as a full-screen app icon.

---

## 3. Set Up Tailscale on Your PC
1. Go to `[https://tailscale.com/](https://tailscale.com/)`, download the **Windows** installer, and run it.
2. Open **Tailscale** from the Start menu and sign in (for example, with your Google account).
3. Open the **Tailscale Admin Console** in your browser and click **DNS** on the left menu.
4. Turn **ON** **MagicDNS** (gives your PC a `.ts.net` web address).
5. Turn **ON** **HTTPS Certificates** (fixes the *"Connection is not secure"* browser warning).
6. Open **PowerShell** (click Start, type `PowerShell`, press **Enter**), type:
   ```text
   tailscale serve --bg 3000
   ```
7. Copy the `https://` address shown in the output (it looks like `https://<your-pc>.<tailnet>.ts.net/`).
8. You can close PowerShell—`--bg` keeps the proxy running in the background.
9. Check your Tailscale menu and make sure **Exit Node** is set to **None**.

---

## 4. Set Up Tailscale on Your Phone (Android & iPhone)
1. **Android:** Open the **Google Play Store**, search for **Tailscale**, and tap **Install**.  
   **iPhone:** Open the **App Store**, search for **Tailscale**, and tap **Get**.
2. Open **Tailscale** and sign in with the **exact same account** you used on your PC.
3. Tap the toggle switch at the top to turn Tailscale **ON** (approve the VPN permission prompt if asked).
4. Confirm **Exit Node** is **None**.

### If a Banking, UPI, or Streaming App Refuses to Open
- Turn Tailscale **OFF** from Quick Settings or the Tailscale app, open the restricted app, and turn Tailscale **ON** again when you want to sync **FITHISAB**.
- On Android, check Tailscale's settings for **App split tunneling** / app exclusions if you want specific apps to bypass Tailscale automatically.

---

## 5. Run & Install FITHISAB on Your Phone

### Android (Google Chrome)
1. Confirm your PC is turned on, `node server.js` (or `start-fit.vbs`) is running, and **Tailscale** is **ON** on both PC and phone.
2. Open **Google Chrome** on your phone.
3. Paste your PC's `https://<your-pc>.<tailnet>.ts.net/` link into the address bar and open it.
4. Tap the **three dots (`⋮`)** in the top-right corner.
5. Tap **Install app** (or **Add to Home screen** → **Install**).
6. Tap **Install** to confirm. **FITHISAB** now opens full-screen from your app drawer without a Chrome address bar.

### iPhone (Safari)
1. Confirm your PC is turned on, the server is running, and **Tailscale** is **ON** on both PC and iPhone.
2. Open **Safari** on your iPhone and go to `https://<your-pc>.<tailnet>.ts.net/`.
3. Tap the **Share** icon (square with an up arrow).
4. Scroll down and tap **Add to Home Screen**, then tap **Add**.
5. Tap **FITHISAB** on your Home Screen to launch it.

---

## 6. How to Make the Right Icon Show (No White Ring)
1. Keep a square image named `icon.png` (512×512 pixels works well) inside the same folder as `server.js`.
2. Make sure `manifest.json` includes both `"any"` and `"maskable"` entries pointing to `icon.png`:
   ```json
   {
     "name": "FITHISAB — Your complete fitness hisaab",
     "short_name": "FITHISAB",
     "description": "Every Bite. Every Rep. Every Result.",
     "start_url": "/",
     "display": "standalone",
     "background_color": "#09090b",
     "theme_color": "#09090b",
     "icons": [
       { "src": "icon.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
       { "src": "icon.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
     ]
   }
   ```
3. Check that `index.html` has `<link rel="manifest" href="/manifest.json" />` near the top and `<img src="/icon.png" ... />` in the header.
4. **If you change `icon.png` later:** Uninstall the FITHISAB icon on your phone, refresh the page in your browser, and install it again so your phone clears the old cached icon.
