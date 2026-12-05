PAXO PWA — STARTER PROJECT
==========================

WHAT IS INCLUDED
- Customer parcel booking demo
- Delivery fee calculator
- Tracking status demo
- ENIBOT FAQ-style assistant (not connected to an AI model)
- Sample admin and rider status controls
- Click-to-call support link: 08101823020
- PWA manifest and offline service worker

PRICING RULES IN THIS STARTER
- ₦12 per kilometre
- Add ₦200 only when package weight is MORE THAN 20 kg
- Fee = (distance × 12) + applicable weight surcharge

IMPORTANT LIMITATIONS
This is a front-end prototype. It stores demo bookings in the browser on the current device only.
It does NOT include:
- A secure online database or account authentication
- Real customer-to-staff booking transmission
- Live GPS or real-time map tracking
- Payment collection or receipts
- A real AI service for ENIBOT
- A production-ready admin or rider portal

SAFETY AND LAUNCH
Before real operation, an adult/guardian and qualified developer should arrange secure hosting,
server-side validation, privacy protections, authorised staff accounts, suitable delivery vehicles,
and applicable courier/business requirements. Do not use this demo to collect sensitive customer
information or manage actual deliveries. Do not assign heavy parcels to a bicycle beyond its safe
carrying capacity.

HOW TO PREVIEW ON ANDROID
1. Extract the ZIP file.
2. Upload the contents to a static web host that supports HTTPS (for example, a static-site hosting
   service). A PWA service worker generally will not work from a file:// link or a plain local file.
3. Open the hosted HTTPS website in Chrome on Android.
4. Use Chrome's menu and choose "Install app" or "Add to Home screen" when offered.
5. Test with sample details only.

The PWA is not an APK. To make an APK later, package the hosted PWA using an Android packaging
workflow and test it before distribution.
