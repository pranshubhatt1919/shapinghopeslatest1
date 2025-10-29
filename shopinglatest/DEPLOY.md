# Deploying to Hostinger

This guide will help you deploy your Dr. Wellness website to Hostinger.

## Option 1: Deploy with Node.js (Recommended)

If you have Hostinger VPS or Node.js hosting:

### Step 1: Build Your React App

```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Step 2: Prepare for Deployment

1. **Compress your files:**
```bash
# Create a zip file of necessary files
zip -r deploy.zip server.js package.json build/ src/ public/
```

### Step 3: Upload to Hostinger

1. Login to Hostinger control panel
2. Go to File Manager
3. Upload the deploy.zip file
4. Extract it in your domain's root directory

### Step 4: Install Dependencies on Server

SSH into your Hostinger account and run:

```bash
cd /home/your-domain/public_html
npm install --production
```

### Step 5: Start Your Application

```bash
node server.js
```

Or use PM2 for process management:

```bash
npm install -g pm2
pm2 start server.js --name drwellness
pm2 save
pm2 startup
```

### Step 6: Configure Your Domain

In Hostinger control panel:
- Point your domain to the correct directory
- Ensure Node.js is enabled (if using Node.js hosting)

### Environment Variables (Optional)

Create a `.env` file with:
```
PORT=3001
NODE_ENV=production
```

## Option 2: Static Hosting (For Shared Hosting)

If you only have shared hosting without Node.js:

### Step 1: Build the React App

```bash
npm run build
```

### Step 2: Upload Build Folder

1. Compress the `build` folder contents
2. Upload to Hostinger via FTP/cPanel
3. Extract in `public_html` directory

**Note:** With this option, you won't have the backend contact form functionality, only the static website.

## Option 3: Hybrid Approach (Best for Shared Hosting)

### Step 1: Deploy Frontend to Hostinger

```bash
npm run build
# Upload build folder contents to public_html
```

### Step 2: Use External Backend

Deploy the Express backend separately to:
- Heroku (Free)
- Railway (Free tier)
- Render.com (Free tier)
- Any Node.js hosting

Then update the Contact.js fetch URL:

```javascript
const response = await fetch('https://your-backend-url.com/api/contact', {
```

## Quick Deployment Commands

### For Production Build:

```bash
# Build React app
npm run build

# The server.js is already configured to serve the build folder
# Just run the server on Hostinger
node server.js
```

### Files to Upload:

Required files:
- `server.js`
- `package.json`
- `build/` (entire folder)
- `messages.json` (will be created automatically)

## Server Configuration

Your server.js is already configured to:
- Serve the React build in production
- Handle API routes
- Store messages in messages.json

## Environment Setup on Hostinger

### Using SSH:

```bash
# Navigate to your directory
cd public_html

# Install Node modules
npm install

# Start with PM2 (keeps running)
pm2 start server.js --name drwellness
pm2 save
```

### Using cPanel Terminal:

```bash
cd public_html
npm install
node server.js
```

## Troubleshooting

### Issue: Port already in use
Solution: Change port in server.js or use PM2

### Issue: Module not found
Solution: Run `npm install` on the server

### Issue: Permission denied
Solution: `chmod +x server.js`

### Issue: Can't access website
Solution: Check if port is open in Hostinger firewall

## Security Checklist

Before deploying:

1. ✅ Change admin password in Reviews.js (line 117)
2. ✅ Use environment variables for sensitive data
3. ✅ Enable HTTPS (SSL certificate)
4. ✅ Restrict access to /messages endpoint (add authentication)

## Post-Deployment

1. Test your contact form
2. Check messages at: `https://yourdomain.com/messages`
3. Monitor logs with: `pm2 logs drwellness`
4. Set up auto-restart on server reboot

## Need Help?

Check Hostinger documentation:
- [Hostinger Node.js Guide](https://www.hostinger.com/tutorials/nodejs)
- [Deploy Node.js Apps](https://support.hostinger.com/en/articles/installing-node-js-on-shared-hosting)

