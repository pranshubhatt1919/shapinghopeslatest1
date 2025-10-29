# Dr. Wellness - Occupational Therapy Center

A modern, professional website for an occupational therapy practice built with React.

## Features

- 🏥 **Home Page**: Comprehensive overview of services, facility, and testimonials
- 📋 **About Us**: Detailed information about the practice, team, and therapeutic approach
- 💬 **Reviews**: Patient testimonials and success stories
- 📞 **Contact**: Easy-to-use contact form and office information
- 📱 **Responsive Design**: Mobile-friendly across all devices
- 🎨 **Modern UI/UX**: Clean, professional design with smooth animations

## Technologies Used

- React 18.2.0
- React Router DOM 6.20.0
- Font Awesome 6.4.0
- CSS3 with modern design patterns
- Create React App

## Installation

1. Install dependencies:
```bash
npm install
```

This will install both frontend and backend dependencies.

## Running the Application

### Development Mode (Frontend + Backend)

To run both the React frontend and Express backend together:

```bash
npm run dev
```

This will start:
- React app on [http://localhost:3000](http://localhost:3000)
- Express API on [http://localhost:3001](http://localhost:3001)

### Frontend Only

To run only the React frontend:

```bash
npm start
```

Opens on [http://localhost:3000](http://localhost:3000)

### Backend Only

To run only the Express server:

```bash
npm run server
```

Runs on [http://localhost:3001](http://localhost:3001)

### Production Build

```bash
npm run build
npm run server
```

This builds the React app and serves it with the Express server.

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## API Endpoints

### Contact Form
- **POST** `/api/contact` - Submit contact form
  - Body: `{ name, email, phone, message }`
  - Returns: `{ success: boolean, message: string }`

### Messages (Admin)
- **GET** `/api/messages` - Get all messages
- **DELETE** `/api/messages/:id` - Delete a message

All messages are stored in `messages.json` file.

## Project Structure

```
dr-wellness-occupational-therapy/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── Footer.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── About.js
│   │   ├── Contact.js
│   │   └── Reviews.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── server.js (Express backend)
├── messages.json (stored form submissions)
└── package.json
```

## Services Highlighted

- Rehabilitation Therapy
- Pediatric Therapy
- Cognitive Rehabilitation
- Assistive Technology
- Hand & Upper Extremity Therapy
- Mental Health Support

## Features

- ✅ Add reviews directly - reviews appear immediately on the website
- 🔐 Admin system - Login to remove inappropriate reviews
- 💾 Persistent storage - All reviews are saved in browser localStorage

## Admin Access

**Admin Password**: `admin123`

To access admin features:
1. Go to the Reviews page
2. Look for a small settings icon (gear) in the top-right corner
3. Click on it to open the admin login modal
4. Enter password: `admin123`
5. Once logged in, you'll see:
   - A green "Admin" badge indicating admin mode is active
   - Delete buttons (trash icon) on all reviews in the top-right corner of each review card
6. Click the trash icon to remove any review
7. Click the logout button to exit admin mode

**Note**: Reviews are stored in localStorage, so they persist across page refreshes.

## Deployment

### Deploy to Hostinger

1. **Build for production:**
```bash
npm run build
```

2. **Create deployment package:**
```bash
./deploy-hostinger.sh
```

3. **Upload to Hostinger:**
   - Upload the `deploy` folder to your Hostinger public_html
   - SSH into your server
   - Run: `npm install && node server.js`

See `DEPLOY.md` for detailed deployment instructions.

### Alternative: Deploy with PM2 (Recommended)

```bash
npm install -g pm2
pm2 start server.js --name drwellness
pm2 save
```

## License

This project is created for Dr. Wellness Occupational Therapy Center.

