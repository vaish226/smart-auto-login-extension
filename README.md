# Smart Auto Login Chrome Extension

A Chrome Extension built using **Manifest V3** that automates login on supported websites by securely storing user credentials and automatically filling login forms.

## Features

- Store website-specific credentials locally using Chrome Storage API
- Automatically fill username and password on supported login pages
- Automatically submit login forms
- Popup interface for managing credentials
- Built using Manifest V3

## Tech Stack

- JavaScript
- HTML
- CSS
- Chrome Extension API (Manifest V3)
- Chrome Storage API

## Project Structure

```
smart-auto-login/
│── manifest.json
│── background.js
│── content.js
│── popup.html
│── popup.css
│── popup.js
│── icons/
```

## Installation

1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable **Developer Mode**.
4. Click **Load unpacked**.
5. Select the project folder.

## How It Works

1. Save credentials for a supported website through the popup.
2. Open the login page.
3. The extension automatically fills the stored credentials.
4. The login form is submitted automatically.

## Current Support

- CSES

The extension architecture is designed so support for additional websites can be added by extending the content script logic.

## Future Improvements

- Multi-website smart form detection
- Password encryption
- Enable/Disable toggle
- Improved UI
- Settings page

## Author

**Vaishnavi Agarwal**

GitHub: https://github.com/vaish226