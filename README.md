# Offline QR Code Generator

A lightweight, privacy-first web app for generating QR codes directly in your browser. It has zero external dependencies, makes no network requests, and works completely offline.

## Features

- **100% Offline:** Includes a built-in vanilla JavaScript QR encoder—no CDN links or external libraries required.
- **Link, Text & Wi-Fi Support:** Quickly switch between plain text/URLs and Wi-Fi network credentials.
- **Customizable Output:** Pick foreground/background colors, PNG resolution (256px, 512px, 1024px), and error correction level (L, M, Q, H).
- **Export Options:** Download as PNG or crisp vector SVG, or copy the QR image straight to your clipboard.
- **Light & Dark Mode:** Clean, responsive interface with automatic and manual theme switching.

## Project Structure

```text
offline-qr-generator/
├── index.html      # App layout and controls
├── style.css       # Modern responsive styling + dark mode
├── qrcode.js       # Zero-dependency QR Code Model 2 encoder
├── script.js       # UI logic, downloads, and theme toggle
├── LICENSE         # MIT License
├── .gitignore      # Standard ignore rules
└── README.md       # Documentation
```

## How to Use Locally

1. Clone or download this repository.
2. Open `index.html` in any modern web browser.

No build step, Node.js, or local server is required.

## Deploy on GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Your live QR code generator will be available at `https://<your-username>.github.io/<repo-name>/`.

## License

This project is licensed under the [MIT License](LICENSE).
