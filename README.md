# Secure PDF Viewer

A secure, lightweight PDF viewer built with Node.js and PDF.js that displays PDF documents in a web browser with enhanced security features.

## Features

- 🔒 **Secure PDF Viewing**: Displays PDFs inline with right-click protection
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🚀 **Fast Loading**: Uses CDN-hosted PDF.js for optimal performance
- 🎨 **Clean Interface**: Modern, minimalist UI design
- 🛡️ **Security**: Disabled right-click context menu for content protection

## Quick Start

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd onlyicanwatch
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
node server.js
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Project Structure

```
onlyicanwatch/
├── public/
│   ├── index.html          # Main viewer interface
│   ├── viewer.js           # PDF rendering logic
│   ├── clientebook.pdf     # Sample PDF file
│   └── pdf.js-master/      # PDF.js library files
├── server.js               # Express server
├── package.json            # Project dependencies
└── README.md              # This file
```

## How It Works

1. **Server**: Express.js serves static files and handles PDF requests
2. **Frontend**: HTML/CSS/JavaScript interface using PDF.js
3. **PDF Rendering**: PDF.js library renders PDF pages as canvas elements
4. **Security**: Right-click disabled to prevent content extraction

## Customization

### Adding Your Own PDF

1. Place your PDF file in the `public/` directory
2. Update the `url` variable in `public/viewer.js`:
```javascript
const url = 'your-pdf-file.pdf';
```

### Changing the Port

Modify the `PORT` variable in `server.js`:
```javascript
const PORT = 3000; // Change to your preferred port
```

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript
- **PDF Library**: PDF.js (Mozilla)
- **Styling**: Custom CSS with modern design principles

## Security Features

- Right-click context menu disabled
- PDF served with inline content disposition
- No download buttons or print functionality
- Content displayed as canvas elements

## License

This project is licensed under the ISC License.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

If you encounter any issues or have questions, please open an issue on GitHub. # onlyicanwatch
