PAXO DELIVERY PWA - FILES AND INSTALLATION

FILES
- index.html: main app page
- styles.css: design and layout
- app.js: booking estimate, Enibot FAQ, and device GPS
- manifest.webmanifest: installable app information
- service-worker.js: basic offline caching
- paxo-icon.svg: app icon

UPLOAD TO GITHUB
1. Open https://github.com/estherarabambi98-dot/paxo-delivery
2. Open the main branch and upload ALL six files above into the repository root.
3. If GitHub asks whether to replace existing files, replace them with these versions.
4. Commit the changes.
5. Open Settings > Pages. Keep Source = Deploy from a branch, Branch = main, Folder = /(root).
6. Wait for the deployment to finish.
7. Visit https://estherarabambi98-dot.github.io/paxo-delivery/

IMPORTANT LIMITATIONS
- The booking form prepares a WhatsApp message. It does not store orders in an online database.
- The distance fare is distance (km) multiplied by the rate per km. Enter the rate agreed by the PAXO owner; no rate has been assumed in this starter app.
- GPS reads the current phone's location while the page is open. It does not yet transmit a courier's live location to customers.
- Enibot in this version answers basic built-in PAXO questions. It is not connected to an online AI service.
- Use HTTPS (GitHub Pages provides this) and allow location permission for GPS.
