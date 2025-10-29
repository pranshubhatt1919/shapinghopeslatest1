# How to Run the Backend

## Quick Start

### Option 1: Run Everything Together (Easiest)

```bash
# 1. Install dependencies (if not done already)
npm install

# 2. Run both frontend and backend
npm run dev
```

This will start:
- **React Frontend** on http://localhost:3000
- **Express Backend** on http://localhost:3001

### Option 2: Run Backend Only

```bash
# Terminal - Run the backend server
npm run server
```

The backend will start on http://localhost:3001

## Verify Backend is Running

Once started, you should see in your terminal:
```
Server is running on port 3001
```

## Test the API

You can test the backend API using these methods:

### 1. Using Browser
Open: http://localhost:3001/api/messages

### 2. Using cURL
```bash
# Test GET endpoint
curl http://localhost:3001/api/messages

# Test POST endpoint
curl -X POST http://localhost:3001/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","message":"Test message"}'
```

### 3. Using the Contact Form
Go to http://localhost:3000/contact and submit a form!

## Troubleshooting

### Error: Port 3001 already in use

**Solution 1: Kill the process using the port (Quick Fix)**

On macOS/Linux:
```bash
# Find process using port 3001
lsof -ti:3001

# Kill the process (replace PID with actual number)
kill -9 <PID>

# Or kill all processes on that port
lsof -ti:3001 | xargs kill -9

# Same for port 3000
lsof -ti:3000 | xargs kill -9
```

On Windows:
```bash
# Find process
netstat -ano | findstr :3001

# Kill process (replace PID with actual number)
taskkill /PID <PID> /F
```

**Solution 2: Change the port**

Edit `server.js` and change:
```javascript
const PORT = process.env.PORT || 3002; // Change to 3002
```

### Error: Cannot find module 'express'

Install dependencies:
```bash
npm install
```

### Error: Module not found

Make sure you're in the correct directory and run:
```bash
npm install express cors concurrently
```

## API Endpoints

Once the backend is running, you can access:

- **POST** http://localhost:3001/api/contact
- **GET** http://localhost:3001/api/messages
- **DELETE** http://localhost:3001/api/messages/:id

## How to Submit a Contact Form

1. Make sure backend is running (`npm run server`)
2. Open http://localhost:3000/contact
3. Fill out the form
4. Click "Send Message"
5. Check the console for: "New contact form submission"
6. Check `messages.json` file to see stored messages

## Development Workflow

### Start Fresh
```bash
npm install
npm run dev
```

### Restart Backend Only
Stop the process (Ctrl+C) and run:
```bash
npm run server
```

### Check Messages
Messages are stored in `messages.json` in the project root.

## Production Build

```bash
# Build React app
npm run build

# Run production server
npm run server
```

This serves the built React app at http://localhost:3001

## Important Notes

1. **Backend must be running** for contact form to work
2. Messages are stored in `messages.json` file
3. API uses CORS to allow requests from frontend
4. File `messages.json` is created automatically on first submission

## Need Help?

- Check terminal for error messages
- Verify port 3001 is available
- Make sure `npm install` completed successfully
- Check that `node_modules` exists

