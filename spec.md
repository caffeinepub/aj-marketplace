# AJ Multi-Vendor Marketplace

## Current State
New project.

## Requested Changes (Diff)

### Add
- Multi-vendor marketplace where sellers can list products
- Product listing form: seller name, product name, price (₹), image URL
- Shop display showing all listed products in a grid (3 columns)
- "Buy" button per product that shows a confirmation message
- Product data persisted in backend

### Modify
N/A

### Remove
N/A

## Implementation Plan
- Backend: Store products with fields (id, productName, price, sellerName, category, imageUrl). CRUD operations: addProduct, getProducts.
- Frontend: Sell form panel (sidebar/drawer), product grid display with image, name, price, seller, buy button.
