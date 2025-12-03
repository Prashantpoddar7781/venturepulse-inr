# Access Your App from Any Network (Mobile Data, Other Networks)

By default, your local development server is only accessible on the same WiFi network. To access it from mobile data or other networks, you have two options:

## Option 1: Use LocalTunnel (Free, No Signup Required) ⭐ Recommended

LocalTunnel creates a public URL that tunnels to your local server.

### Setup:

1. Make sure your dev server is running:
   ```bash
   npm run dev
   ```

2. In a **new terminal window**, run:
   ```bash
   npm run tunnel
   ```

3. You'll see output like:
   ```
   your url is: https://random-name-1234.loca.lt
   ```

4. **Access from anywhere:**
   - Open that URL on your mobile device (even on mobile data)
   - Share it with others on different networks
   - The URL will work as long as the tunnel is running

**Note:** 
- The URL changes each time you restart the tunnel
- First-time visitors may see a warning page - click "Continue" to proceed
- Keep both terminals running (dev server + tunnel)

## Option 2: Use ngrok (More Features, Requires Signup)

ngrok provides more features like custom domains, password protection, and request inspection.

### Setup:

1. Sign up at [ngrok.com](https://ngrok.com) (free account)

2. Install ngrok:
   ```bash
   npm install -g ngrok
   ```
   Or download from [ngrok.com/download](https://ngrok.com/download)

3. Authenticate (after signup):
   ```bash
   ngrok config add-authtoken YOUR_AUTH_TOKEN
   ```

4. Start your dev server:
   ```bash
   npm run dev
   ```

5. In a new terminal, start ngrok:
   ```bash
   ngrok http 3000
   ```

6. You'll get a public URL like:
   ```
   Forwarding: https://abc123.ngrok-free.app -> http://localhost:3000
   ```

7. Access from anywhere using that ngrok URL!

## Option 3: Deploy to Vercel (Permanent Public Access) 🌐

For a permanent, always-available solution, deploy to Vercel:

1. Follow the Vercel deployment instructions in README.md
2. Your app will be live at a permanent URL like: `https://your-app.vercel.app`
3. Accessible from anywhere, anytime
4. No need to keep your laptop running

**This is the best option for:**
- Sharing with clients/team members
- Testing on real devices
- Production-like environment
- Always-on availability

## Quick Comparison

| Solution | Setup Time | Cost | URL Stability | Best For |
|----------|-----------|------|---------------|----------|
| LocalTunnel | 1 min | Free | Changes each time | Quick testing |
| ngrok | 5 min | Free/Paid | Changes each time* | Development |
| Vercel | 10 min | Free | Permanent | Production/Sharing |

*ngrok paid plans offer static domains

---

**Recommendation:** Use LocalTunnel for quick testing, deploy to Vercel for permanent access!

