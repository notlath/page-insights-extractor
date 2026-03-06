# PageSpeed JSON Extractor

A clean, minimalist web application that fetches and displays raw [PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about) data in JSON format. Built for developers who need quick access to performance metrics without navigating the Google PageSpeed Insights UI.

![PageSpeed Insights Extractor](https://img.shields.io/badge/PageSpeed-Insights-blue?style=flat-square)
![License](https://img.shields.io/badge/license-ISC-green?style=flat-square)

## Features

- **Instant JSON Extraction** – Fetch complete PageSpeed Insights data with a single click
- **Dual Strategy Support** – Test both mobile and desktop performance
- **Copy & Download** – Export results as JSON file or copy to clipboard
- **Syntax Highlighting** – Readable JSON output with color-coded syntax
- **Modern UI** – Clean, professional interface built with vanilla JavaScript and CSS
- **No Backend Required** – Runs entirely in the browser using the PageSpeed API

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- npm or yarn

### Installation

1. Clone or download this repository:

   ```bash
   cd imedia-insights-extractor
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with your Google PageSpeed Insights API key:

   ```env
   VITE_API_KEY=your_api_key_here
   ```

   > **Note:** Get your free API key from the [Google Cloud Console](https://console.cloud.google.com/apis/credentials).

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open your browser and navigate to:

   ```
   http://localhost:5173
   ```

## Usage

1. **Enter a URL** – Type or paste the website URL you want to analyze (e.g., `https://example.com`)
2. **Select Strategy** – Choose between **Mobile** or **Desktop** testing
3. **Click "Extract JSON"** – Fetch the PageSpeed Insights data
4. **View Results** – The complete JSON response will display in a syntax-highlighted code block
5. **Export** – Use the **Copy** button to copy to clipboard or **Download** to save as a `.json` file

### Example Output

The tool returns the full PageSpeed Insights API response, including:

- Lighthouse audit results
- Performance scores
- Metrics (FCP, LCP, CLS, TBT, etc.)
- Opportunities and diagnostics
- Loading experience data

## Project Structure

```
imedia-insights-extractor/
├── index.html          # Main HTML structure
├── style.css           # Minimalist CSS styling
├── script.js           # Form handling and API logic
├── main.js             # Application entry point
├── vite.config.js      # Vite configuration
├── package.json        # Project dependencies
└── .env                # Environment variables (API key)
```

## API Reference

This application uses the [PageSpeed Insights API v5](https://developers.google.com/speed/docs/insights/v5/get-started).

### Request Format

```
GET https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url={URL}&strategy={STRATEGY}&key={API_KEY}
```

| Parameter  | Type   | Description                          |
|------------|--------|--------------------------------------|
| `url`      | string | The URL to analyze (URL-encoded)     |
| `strategy` | string | `MOBILE` or `DESKTOP`                |
| `key`      | string | Your Google API key (optional\*)     |

\* API key is recommended for higher rate limits.

### Response

The full Lighthouse audit report in JSON format. See the [API documentation](https://developers.google.com/speed/docs/insights/v5/get-started#example) for response structure.

## Development

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Technologies

- **Vite** – Fast build tool and dev server
- **Vanilla JavaScript** – No frameworks, pure ES6+ modules
- **CSS3** – Custom properties, flexbox, modern layout
- **Google Fonts** – Inter (UI) + JetBrains Mono (code)

## Rate Limits

The PageSpeed Insights API has the following default quotas:

- **Without API key:** 100 requests per day
- **With API key:** 25,000 requests per day

For higher limits, enable billing on your Google Cloud project.

## Common Issues

### "Failed to fetch PageSpeed data"

- Ensure the URL includes `http://` or `https://`
- Check that the website is publicly accessible
- Verify your API key is valid and has quotas remaining

### API Key Not Working

- Confirm the `.env` file exists and contains `VITE_API_KEY`
- Restart the dev server after changing `.env`
- Check that the API key has PageSpeed Insights API enabled

## License

ISC License – See [LICENSE](LICENSE) file for details.

## Resources

- [PageSpeed Insights Documentation](https://developers.google.com/speed/docs/insights/v5/about)
- [Lighthouse Scoring Guide](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring/)
- [Google API Console](https://console.cloud.google.com/apis/credentials)
