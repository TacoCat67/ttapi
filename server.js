const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

// Home page
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>TikTok Shop API Setup</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
        .success { color: green; background: #e8f5e9; padding: 15px; border-radius: 5px; }
        .info { background: #e3f2fd; padding: 15px; border-radius: 5px; margin: 20px 0; }
        code { background: #f5f5f5; padding: 10px; display: block; margin: 10px 0; border-left: 3px solid #1976d2; }
      </style>
    </head>
    <body>
      <h1>TikTok Shop API Redirect</h1>
      <div class="info">
        <p><strong>Your redirect URL is:</strong></p>
        <code>${process.env.REDIRECT_URL || 'https://your-app-name.onrender.com/callback'}</code>
        <p>Use this URL in the TikTok Shop API setup</p>
      </div>
      <div id="auth-info"></div>
    </body>
    </html>
  `);
});

// Redirect endpoint - receives authorization code from TikTok
app.get('/callback', (req, res) => {
  const authCode = req.query.code;
  const state = req.query.state;
  const error = req.query.error;

  if (error) {
    return res.send(`
      <html>
      <head><title>Authorization Error</title></head>
      <body style="font-family: Arial; margin: 50px;">
        <h2 style="color: red;">Authorization Failed</h2>
        <p><strong>Error:</strong> ${error}</p>
        <p><strong>Description:</strong> ${req.query.error_description || 'No details provided'}</p>
      </body>
      </html>
    `);
  }

  if (authCode) {
    return res.send(`
      <html>
      <head><title>Authorization Successful</title></head>
      <body style="font-family: Arial; margin: 50px;">
        <h2 style="color: green;">✓ Authorization Successful!</h2>
        <p><strong>Your Authorization Code:</strong></p>
        <code style="background: #f5f5f5; padding: 15px; display: block; word-break: break-all;">${authCode}</code>
        <p style="margin-top: 20px;"><strong>What's next:</strong></p>
        <ol>
          <li>Copy the authorization code above</li>
          <li>Use it in your TikTok Shop API integration</li>
          <li>Exchange it for an access token using your Client Secret</li>
        </ol>
        ${state ? `<p><strong>State:</strong> ${state}</p>` : ''}
      </body>
      </html>
    `);
  }

  res.send('<html><body><h2>No authorization code received</h2></body></html>');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Use this redirect URL: http://localhost:${PORT}/callback`);
});
