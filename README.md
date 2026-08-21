# Al Hayat Islamic Caps v1.1

Premium one-page ecommerce storefront for Karachi customers, with a persistent bag, product details, validated checkout, Easypaisa instructions and structured WhatsApp ordering.

## Editable store data

All customer-facing business configuration is centralized in `store-config.js`:

- products, prices, variants, images and stock
- WhatsApp and Easypaisa details
- payment method enablement
- Karachi delivery charge and first-order rule
- material, fit, care and comfort fields
- FAQ, policies, reviews and social URLs
- canonical site URL

Unconfirmed business facts use neutral owner-editable copy. Disabled payment methods and empty reviews/social links are not displayed.

## Commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

Vercel detects Vite automatically and publishes `dist`.
