# Mahi Hair Saloon

Frontend-only React + Vite website with Tailwind CSS, Framer Motion and Lucide icons.

## Start

```sh
npm install
npm run dev
```

Local URL: http://127.0.0.1:5173

```sh
npm run lint
npm run build
npm run dev -- --port 5173
```

Edit all business data in `src/config.js`. Phone and WhatsApp must be international-format numbers with country code (optional leading +). Contact and booking submission stay disabled until valid numbers are set. Set the verified Google Maps URL and social URLs to enable those links. Service and package prices are owner-requested starter rates in Indian rupees, editable as numeric values in config. Package availability must be confirmed by the salon.

Images are illustrative remote demo photographs from Unsplash (https://unsplash.com/license), not representations of the actual salon. Replace the image URLs in config with licensed salon photographs before launch. Google Fonts and remote images require internet access. No backend, database, payments, analytics or storage are used. Booking opens a WhatsApp request and requires salon confirmation; it does not reserve a slot automatically.
