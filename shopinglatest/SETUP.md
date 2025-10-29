# Setup Instructions

## Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install:
- Frontend dependencies (React, React Router, etc.)
- Backend dependencies (Express, CORS, etc.)
- Development dependencies (Concurrently for running both servers)

### 2. Run the Application

#### Option A: Run Both Frontend + Backend (Recommended)

```bash
npm run dev
```

This starts:
- **React app** on http://localhost:3000
- **Express API** on http://localhost:3001

#### Option B: Run Separately

**Terminal 1 - Frontend:**
```bash
npm start
```

**Terminal 2 - Backend:**
```bash
npm run server
```

### 3. Build for Production

```bash
# Build the React app
npm run build

# Start the production server
npm run server
```

## Features

### Contact Form Backend
- ✅ Form submissions are stored in `messages.json`
- ✅ Email validation
- ✅ Success/Error status messages
- ✅ Loading states on form submission
- ✅ Auto-clears form on successful submission

### Backend API
- **POST** `/api/contact` - Submit contact form
- **GET** `/api/messages` - Retrieve all messages (for future admin dashboard)
- **DELETE** `/api/messages/:id` - Delete a specific message

## Contact Form Features

### User Experience:
- Real-time form validation
- Loading spinner while submitting
- Success message with auto-hide (5 seconds)
- Error messages for validation failures
- Form clears after successful submission

### Data Storage:
- Messages saved to `messages.json`
- Includes: name, email, phone, message, timestamp
- Unique ID for each submission

## Testing the Contact Form

1. Navigate to http://localhost:3000/contact
2. Fill out the form
3. Click "Send Message"
4. You should see a success message
5. Check `messages.json` file to see the stored submission

## Troubleshooting

### Port Already in Use
If port 3000 or 3001 is already in use:
- Change the port in `package.json` scripts
- Or use environment variables to set different ports

### Backend Not Connecting
- Make sure both servers are running
- Check that `npm install` ran successfully
- Verify Express dependencies are installed

## Next Steps

### Email Integration (Optional)
To add email notifications when forms are submitted:

1. Install nodemailer:
```bash
npm install nodemailer
```

2. Add email configuration in `server.js`
3. Uncomment the email sending code

### Database Integration (Optional)
For production, consider replacing `messages.json` with:
- MongoDB
- PostgreSQL
- MySQL
- Firebase

## Environment Variables

Create a `.env` file for sensitive data:
```
PORT=3001
EMAIL_USER=your-email@example.com
EMAIL_PASS=your-password
```

## Deployment

### Deploy to Heroku:
1. Create a Heroku account
2. Install Heroku CLI
3. Run: `heroku create your-app-name`
4. Run: `git push heroku main`

### Deploy to Vercel:
1. Install Vercel CLI
2. Run: `vercel`
3. Follow the prompts

## Support

For issues or questions, please check:
- README.md for general information
- API endpoints documentation above
- Check browser console for errors
- Check server terminal for backend errors

