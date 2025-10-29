#!/bin/bash

echo "🚀 Dr. Wellness - Deployment to Hostinger"
echo "=========================================="

# Step 1: Build the React app
echo "📦 Building React app for production..."
npm run build

# Step 2: Create deployment package
echo "📁 Creating deployment package..."
mkdir -p deploy
cp server.js deploy/
cp package.json deploy/
cp -r build deploy/
echo "messages.json" > deploy/.gitignore

# Step 3: Create deployment instructions
cat > deploy/README-DEPLOY.txt << 'EOF'
DEPLOYMENT INSTRUCTIONS FOR HOSTINGER
======================================

1. Upload all files in this folder to your Hostinger public_html directory

2. SSH into your server and run:
   cd public_html
   npm install
   node server.js

3. Or use PM2 to keep it running:
   npm install -g pm2
   pm2 start server.js --name drwellness
   pm2 save

4. Access your site:
   - Website: https://yourdomain.com
   - Messages: https://yourdomain.com/messages

TROUBLESHOOTING:
- If module errors: Run 'npm install' on server
- If port error: Check PORT in server.js
- If not starting: Check Node.js is enabled in Hostinger

IMPORTANT:
- Change admin password in src/pages/Reviews.js before deploying
- Enable SSL certificate in Hostinger
- Back up your messages.json regularly
EOF

echo "✅ Deployment package created!"
echo ""
echo "📝 Next steps:"
echo "1. Upload the 'deploy' folder to Hostinger"
echo "2. SSH into your server"
echo "3. Run: cd public_html && npm install && node server.js"
echo ""
echo "📄 See deploy/README-DEPLOY.txt for detailed instructions"

