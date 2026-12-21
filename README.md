# Smartwell — Educational Consultancy & Multiservices

A responsive, enquiry-focused website concept for Smartwell.

## What's included

- Responsive landing page with the Smartwell logo and blue/green visual identity
- About, services, process, FAQ, contact and location sections
- Mobile navigation and interactive FAQ accordions
- Enquiry form that prepares a WhatsApp message
- WhatsApp floating contact shortcut
- Google Maps embed (currently a generic Pune-area preview; exact office pin must be confirmed)
- Demo-safe placeholder contact details and content

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server.

## Before publishing — required owner updates

1. **WhatsApp:** In `script.js`, replace `SMARTWELL_WHATSAPP_NUMBER` with the real number in international digits-only format (example: `919876543210`). The current placeholder deliberately prevents a message being sent to an unknown number.
2. **Email:** Replace `hello@smartwell.example` in `index.html` with the official monitored email.
3. **Address and map:** Replace the Google Maps iframe query and Maps search URL with the confirmed office location. The current map is only a generic Pune-area preview.
4. **Services:** Confirm the exact multiservices offered, eligibility, pricing and operating terms.
5. **Claims:** Add only verified staff details, institutional affiliations, outcomes, reviews and testimonials. The current site does not claim guaranteed admission, visa or scholarship outcomes.
6. **Brand spelling:** The supplied logo image reads “Samrtwell” / “Multisurvises”; the site copy uses the requested spelling “Smartwell” / “Multiservices”. Confirm the final official spelling and provide a corrected high-resolution logo if needed.

## Demo data

All marketing copy is starter/demo content. The enquiry form does not save submissions to a database. It opens WhatsApp after the real business number is configured. No student portal, admin dashboard, lead CRM or backend storage is included in this static website.


## Student guidance content and demo assets

The homepage is focused on students in Classes 11 and 12 exploring medical and engineering pathways. The two handbook images were cropped from user-provided reference screenshots and are labelled as sample reference artwork on the website; replace them with Smartwell-owned or properly authorised material before publication.

The visible "100+ students guided" metric is an illustrative demo figure requested for the prototype. Confirm the actual number before publishing it as a factual claim. Service descriptions and pathway labels are demo copy and should be checked against Smartwell's real services.


## Latest user-supplied assets

- `assets/Medical Pathway_ NEET UG 2026.png` and `assets/Engineering Admission Pathway 2026.png` are now used as the live pathway-card and enquiry-popup artwork.
- `assets/POPUP.png` was uploaded as a 2-byte file and is not a valid image; the website uses a responsive HTML popup built from the two valid pathway images instead.
- The popup appears once per browser tab after a short delay and can be dismissed with the close button, Escape, or by choosing a pathway.
