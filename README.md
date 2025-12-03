<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally or deploy it to Vercel.

View your app in AI Studio: https://ai.studio/apps/drive/1uAPVn6EQncEU5Lzwrk6R09NpAB2icdNu

## Run Locally

**Prerequisites:** Node.js (v18 or higher)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env.local` file in the root directory and add your Gemini API key:
   ```bash
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   Get your API key from: https://aistudio.google.com/apikey

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   - **On your laptop:** `http://localhost:3000`
   - **On mobile/other devices:** `http://YOUR_LAPTOP_IP:3000`
     - Find your laptop's IP address by running: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
     - Look for "IPv4 Address" - typically something like `192.168.1.x`
     - Make sure your mobile device is on the same Wi-Fi network
     - Example: `http://192.168.1.8:3000`

**Note:** If you can't access from mobile, Windows Firewall might be blocking the connection. You can allow it by running (as Administrator):
```bash
netsh advfirewall firewall add rule name="Vite Dev Server" dir=in action=allow protocol=TCP localport=3000
```

### Access from Mobile Data or Other Networks

The local server only works on the same WiFi network. To access from mobile data or other networks, see **[TUNNEL_SETUP.md](TUNNEL_SETUP.md)** for options:

- **Quick Solution:** Use LocalTunnel (free, no signup) - run `npm run tunnel` in a separate terminal
- **Best Solution:** Deploy to Vercel for permanent public access (see Deploy to Vercel section below)

## Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Add your environment variable:
   - Go to your project settings on Vercel dashboard
   - Navigate to "Environment Variables"
   - Add `GEMINI_API_KEY` with your API key value
   - Redeploy the project

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub (if not already done)

2. Go to [vercel.com](https://vercel.com) and sign in

3. Click "Add New Project"

4. Import your GitHub repository

5. Vercel will auto-detect Vite settings. Configure:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

6. Add Environment Variable:
   - In the "Environment Variables" section
   - Add `GEMINI_API_KEY` with your Gemini API key value

7. Click "Deploy"

### After Deployment

- Your app will be live at `https://your-project-name.vercel.app`
- All features including AI Portfolio Intelligence will work once the `GEMINI_API_KEY` environment variable is set
- The app will automatically redeploy on every push to your main branch

## Build for Production

To build the app locally:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```
