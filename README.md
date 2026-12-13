# TravelGo

A responsive travel discovery website built with React and Vite.

## Features

- Indian destination search and filtering, with route search from the Explore page
- Bus, train and flight demo availability with up to six seats per booking, traveller details, a calculated fare and downloadable TravelGo tickets
- Hotel listings, bookings and travel guidance
- Nearby OpenStreetMap results, location search and GPS lookup
- Separate admin portal at `/admin` for managing bus, train, flight and hotel listings
- Responsive navigation, demo traveller login, saved destinations and checklists

The admin portal is a browser-only prototype: credentials and inventory are stored locally in the browser. Do not use it to protect real data; production access control requires a server-side authentication and database implementation. Transport and hotel availability is sample data unless entered by an admin.

## Local development

```powershell
npm install
npm run dev
```

Open the URL shown by Vite, usually `http://localhost:5173`.

## Production build

```powershell
npm run build
npm run preview
```
