# Azer Guides — azerguides.click

A static website (HTML, CSS and JavaScript only) for GitHub Pages, with Payhip handling the cart and checkout.

## Files

```
index.html               the page
assets/css/style.css     the design
assets/js/products.js    YOUR PRODUCTS AND SETTINGS (edit this one)
assets/js/main.js        animations, cart buttons, filters
assets/img/              logo and icons
CNAME                    tells GitHub Pages to use azerguides.click
.nojekyll                makes GitHub serve the files as they are
```

## 1. Connect your Payhip products

Open `assets/js/products.js`.

1. Set `storeUrl` to your Payhip store link, for example `https://payhip.com/AzerGuides`.
2. For each product, set `payhipKey` to the code at the end of its Payhip link.
   For the link `https://payhip.com/b/AbC1`, the key is `AbC1`.
3. Set `price`, for example `"$9.99"`, or leave it `""` to hide the price.
4. Check the Add to Cart class name once:
   go to Payhip > Products > Share / Embed > Embed Button, choose **Add to Cart**, then click **Get Your Embed Code**.
   If the `class="..."` value in that code differs from `cartButtonClass`, paste Payhip's value in.
5. Optional: add a cover image to `assets/img/covers/` and set `image: "assets/img/covers/name.jpg"`.

A product with an empty `payhipKey` shows "Coming soon", with its buttons turned off.

## 2. Upload to GitHub Pages

1. Create a repository on GitHub, for example `azerguides`.
2. Upload **everything in this folder**, including `CNAME` and `.nojekyll`, to the main branch.
   Note that `.nojekyll` is a hidden file. If the web upload skips it, create it on GitHub with **Add file > Create new file**, name it `.nojekyll` and leave it empty.
3. Go to **Settings > Pages**. Set Source to **Deploy from a branch**, and choose **main** with **/ (root)**.
4. The site appears at `https://YOUR-USERNAME.github.io/azerguides/`.

## 3. Point azerguides.click at GitHub (GoDaddy DNS)

In GoDaddy, open **My Products > azerguides.click > DNS**:

| Type  | Name | Value                     |
|-------|------|---------------------------|
| A     | @    | 185.199.108.153           |
| A     | @    | 185.199.109.153           |
| A     | @    | 185.199.110.153           |
| A     | @    | 185.199.111.153           |
| CNAME | www  | YOUR-USERNAME.github.io   |

Delete any old A record for `@` that points elsewhere, such as GoDaddy's parked page.

Then go to GitHub **Settings > Pages**, enter `azerguides.click` as the Custom domain, wait for the DNS check to pass, and tick **Enforce HTTPS**. DNS changes can take a few minutes, or up to 48 hours.

## Later: Firebase

This site is ready for a Firebase backend later on. Firebase Hosting can serve these same files, and you can add Firebase Auth or Firestore when you need them.
