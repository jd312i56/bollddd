const express = require('express');
const path = require('path');
const app = express();

// Use the port provided by the online compiler, or default to 3000
const PORT = process.env.PORT || 3000;

// Read JSON data sent from the browser
app.use(express.json());

// Serve the index.html file automatically
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Backend API route to receive the form data
app.post('/api/signup', (req, res) => {
    const userEmail = req.body.email;
    
    if (!userEmail) {
        return res.status(400).json({ success: false, message: "Email is required!" });
    }

    // Look at your compiler's console logs tab to see this output!
    console.log(`New registration received: ${userEmail}`);

    res.json({ 
        success: true, 
        message: "Successfully registered on the backend server!" 
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
