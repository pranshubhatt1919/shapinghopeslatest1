const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('build'));

// Store messages (in production, use a database)
const messagesFile = path.join(__dirname, 'messages.json');

// Ensure messages file exists
if (!fs.existsSync(messagesFile)) {
  fs.writeFileSync(messagesFile, JSON.stringify([], null, 2));
}

// API Route to handle contact form submissions
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, email, and message are required' 
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid email address' 
      });
    }

    // Create message object
    const newMessage = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      phone: phone ? phone.trim() : '',
      message: message.trim(),
      date: new Date().toISOString(),
      status: 'new'
    };

    // Read existing messages
    let messages = [];
    try {
      const data = fs.readFileSync(messagesFile, 'utf8');
      messages = JSON.parse(data);
    } catch (err) {
      console.error('Error reading messages file:', err);
      messages = [];
    }

    // Add new message
    messages.push(newMessage);

    // Write back to file
    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));

    console.log('New contact form submission:', {
      name: newMessage.name,
      email: newMessage.email,
      timestamp: newMessage.date
    });

    // In production, you could send an email here using nodemailer or similar service

    res.status(200).json({ 
      success: true, 
      message: 'Thank you for your message! We will contact you soon.' 
    });

  } catch (error) {
    console.error('Error processing contact form:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error. Please try again later.' 
    });
  }
});

// API Route to get all messages (for admin dashboard)
app.get('/api/messages', (req, res) => {
  try {
    const data = fs.readFileSync(messagesFile, 'utf8');
    const messages = JSON.parse(data);
    // Sort by date (newest first)
    messages.sort((a, b) => new Date(b.date) - new Date(a.date));
    res.status(200).json({ success: true, messages });
  } catch (error) {
    console.error('Error reading messages:', error);
    res.status(500).json({ success: false, message: 'Error retrieving messages' });
  }
});

// API Route to mark message as read
app.patch('/api/messages/:id/read', (req, res) => {
  try {
    const messageId = parseInt(req.params.id);
    
    const data = fs.readFileSync(messagesFile, 'utf8');
    let messages = JSON.parse(data);
    
    const message = messages.find(msg => msg.id === messageId);
    if (!message) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }
    
    message.status = 'read';
    message.readAt = new Date().toISOString();
    
    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));
    
    res.status(200).json({ success: true, message: 'Message marked as read', data: message });
  } catch (error) {
    console.error('Error updating message:', error);
    res.status(500).json({ success: false, message: 'Error updating message' });
  }
});

// HTML View for messages
app.get('/messages', (req, res) => {
  try {
    const data = fs.readFileSync(messagesFile, 'utf8');
    let messages = JSON.parse(data);
    // Sort by date (newest first)
    messages.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Contact Messages - Shaping Hopes</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem;
          min-height: 100vh;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          padding: 2rem;
        }
        h1 {
          color: #1e293b;
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        h1 i {
          color: #2563eb;
        }
        .subtitle {
          color: #64748b;
          margin-bottom: 2rem;
        }
        .stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }
        .stat-card {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 1.5rem;
          border-radius: 15px;
          text-align: center;
        }
        .stat-card h3 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }
        .message-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .message-card {
          background: #f8fafc;
          padding: 1.5rem;
          border-radius: 15px;
          border-left: 5px solid #2563eb;
          transition: all 0.3s ease;
          position: relative;
        }
        .message-card.read {
          background: #ffffff;
          border-left-color: #94a3b8;
          opacity: 0.8;
        }
        .message-card:hover {
          transform: translateX(5px);
          box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        }
        .message-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }
        .message-info {
          flex: 1;
        }
        .message-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.5rem;
        }
        .message-name {
          font-size: 1.2rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 0.25rem;
        }
        .message-email {
          color: #2563eb;
          font-size: 0.9rem;
          text-decoration: none;
        }
        .message-email:hover {
          text-decoration: underline;
        }
        .message-date {
          color: #64748b;
          font-size: 0.85rem;
          margin-top: 0.25rem;
        }
        .message-text {
          color: #475569;
          line-height: 1.6;
          margin: 1rem 0;
          padding: 1rem;
          background: white;
          border-radius: 8px;
        }
        .message-phone {
          color: #64748b;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }
        .badge {
          display: inline-block;
          padding: 0.35rem 0.85rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .badge-new {
          background: #10b981;
          color: white;
          animation: pulse 2s ease-in-out infinite;
        }
        .badge-read {
          background: #e2e8f0;
          color: #64748b;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        .btn {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 0.85rem;
          font-weight: 600;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }
        .btn-mark-read {
          background: #3b82f6;
          color: white;
        }
        .btn-mark-read:hover {
          background: #2563eb;
          transform: translateY(-2px);
        }
        .btn-delete {
          background: #ef4444;
          color: white;
          margin-top: 0.5rem;
        }
        .btn-delete:hover {
          background: #dc2626;
          transform: translateY(-2px);
        }
        .btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .empty {
          text-align: center;
          padding: 3rem;
          color: #64748b;
        }
        .empty i {
          font-size: 4rem;
          margin-bottom: 1rem;
          color: #cbd5e1;
        }
        @media (max-width: 768px) {
          .container {
            padding: 1rem;
          }
          .message-header {
            flex-direction: column;
          }
          .message-actions {
            align-items: flex-start;
            margin-top: 1rem;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1><i class="fas fa-inbox"></i> Contact Messages</h1>
        <p class="subtitle">View all submissions from the contact form</p>
        
        <div class="stats">
          <div class="stat-card">
            <h3>${messages.length}</h3>
            <p>Total Messages</p>
          </div>
          <div class="stat-card">
            <h3>${messages.filter(m => m.status === 'new').length}</h3>
            <p>New Messages</p>
          </div>
          <div class="stat-card">
            <h3>${messages.filter(m => m.status === 'read').length}</h3>
            <p>Read Messages</p>
          </div>
        </div>
        
        ${messages.length === 0 ? `
          <div class="empty">
            <i class="fas fa-inbox"></i>
            <h3>No messages yet</h3>
            <p>Submissions will appear here</p>
          </div>
        ` : `
          <div class="message-list">
            ${messages.map(msg => `
              <div class="message-card ${msg.status === 'read' ? 'read' : ''}" data-id="${msg.id}">
                <div class="message-header">
                  <div class="message-info">
                    <div class="message-name">${msg.name}</div>
                    <a href="mailto:${msg.email}" class="message-email"><i class="fas fa-envelope"></i> ${msg.email}</a>
                    ${msg.phone ? `<div class="message-phone"><i class="fas fa-phone"></i> ${msg.phone}</div>` : ''}
                    <div class="message-date"><i class="far fa-clock"></i> ${new Date(msg.date).toLocaleString()}</div>
                  </div>
                  <div class="message-actions">
                    <span class="badge ${msg.status === 'new' ? 'badge-new' : 'badge-read'}">
                      ${msg.status === 'new' ? '🔔 NEW' : '✓ READ'}
                    </span>
                    ${msg.status === 'new' ? `
                      <button class="btn btn-mark-read" onclick="markAsRead(${msg.id})">
                        <i class="fas fa-check"></i> Mark as Read
                      </button>
                    ` : ''}
                    <button class="btn btn-delete" onclick="deleteMessage(${msg.id})">
                      <i class="fas fa-trash"></i> Delete
                    </button>
                  </div>
                </div>
                <div class="message-text">${msg.message}</div>
                ${msg.readAt ? `<div class="message-date"><i class="fas fa-check-double"></i> Read at: ${new Date(msg.readAt).toLocaleString()}</div>` : ''}
              </div>
            `).join('')}
          </div>
        `}
      </div>
      
      <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/js/all.min.js"></script>
      <script>
        async function markAsRead(id) {
          if (!confirm('Mark this message as read?')) return;
          
          try {
            const response = await fetch(\`/api/messages/\${id}/read\`, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' }
            });
            
            const data = await response.json();
            
            if (data.success) {
              location.reload();
            } else {
              alert('Error: ' + data.message);
            }
          } catch (error) {
            alert('Failed to mark as read: ' + error.message);
          }
        }
        
        async function deleteMessage(id) {
          if (!confirm('Are you sure you want to delete this message?')) return;
          
          try {
            const response = await fetch(\`/api/messages/\${id}\`, {
              method: 'DELETE',
              headers: { 'Content-Type': 'application/json' }
            });
            
            const data = await response.json();
            
            if (data.success) {
              location.reload();
            } else {
              alert('Error: ' + data.message);
            }
          } catch (error) {
            alert('Failed to delete message: ' + error.message);
          }
        }
      </script>
    </body>
    </html>
    `;
    
    res.send(html);
  } catch (error) {
    console.error('Error reading messages:', error);
    res.status(500).send('<h1>Error loading messages</h1>');
  }
});

// API Route to delete a message
app.delete('/api/messages/:id', (req, res) => {
  try {
    const messageId = parseInt(req.params.id);
    
    const data = fs.readFileSync(messagesFile, 'utf8');
    let messages = JSON.parse(data);
    
    messages = messages.filter(msg => msg.id !== messageId);
    
    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));
    
    res.status(200).json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    console.error('Error deleting message:', error);
    res.status(500).json({ success: false, message: 'Error deleting message' });
  }
});

// Serve React app (only in production)
const buildPath = path.join(__dirname, 'build', 'index.html');
if (fs.existsSync(buildPath)) {
  app.get('*', (req, res) => {
    res.sendFile(buildPath);
  });
} else {
  // In development, just return a message for non-API routes
  app.get('*', (req, res) => {
    res.json({ message: 'Development mode - React app runs on port 3000' });
  });
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
