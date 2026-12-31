# Print Fit

**Wedding photographers with a real shortlist** · [Try a known-answer check](https://lenslift.comet-mink-8698.chatgpt.site/?utm_source=github&utm_campaign=print_fit#studio) or [compare two favorites lists](https://lenslift.comet-mink-8698.chatgpt.site/compare-wedding-album-favorites?utm_source=github&utm_campaign=print_fit). We make LensLift. Participation is optional. Use a completed job whose correct frame you know and keep all client details private.

[Wedding album checklist](WEDDING-ALBUM.md) · Check single pages and full spreads, including 10 × 20 and 12 × 24 inches.

[Which wedding frame goes to print?](burst-practice/README.md) Compare a compressed pick with two nearly identical JPEGs. Try once with the correct shot missing. Includes three synthetic files and an answer key.

If a couple sends renamed images instead of a favorites list, first identify the full-size files. Our [WhatsApp wedding picks guide](https://lenslift.comet-mink-8698.chatgpt.site/whatsapp-wedding-picks?utm_source=github&utm_campaign=print_fit) covers chat photos, screenshots and filenames. It includes three messages you can adapt before printing. The guide is free. Our optional LensLift matcher handles 10 picks per run for free and costs $9 for the full offline edition.

Check which small photos need larger copies before you print a family album. This standalone utility reads image dimensions in the browser. No dependencies, uploads, accounts or API keys.

Download the repository ZIP and extract it. Keep `index.html` and `print-fit.js` together. Open `index.html` in a current desktop Chrome or Edge browser, choose a print size, set your preferred pixels per inch, and select photos. You can change the target or print size without re-reading the pictures.

## How the estimate works

The local review list flags below-target prints, unreadable images, unusual control characters and repeated names, including case differences. Each row keeps its position in the table. A review flag is a reason to inspect the source. Never deliver based on the filename alone. The report stays on your device.

Assume the print fills the paper, the longer sides are aligned and excess area is cropped. Divide the long and short pixel counts by the matching print lengths in inches. The smaller ratio is the effective PPI. The cropped percentage estimates how much pixel area falls outside the print.

| File | Print | Effective PPI | Approximate area lost |
| --- | --- | ---: | ---: |
| 1800 × 1200 | 6 × 4 in | 300 | 0% |
| 800 × 600 | 6 × 4 in | 133 | 11% |
| 2400 × 1200 | 4 × 4 in | 300 | 50% |

The 300 PPI default is adjustable. For a specific job, use your lab’s recommended target. This cannot judge focus, compression, print margins or crop placement. Browser decoding support varies by format.

## Developer use

Run `node test.cjs` for the calculation checks. Or use the pure function in Node.

```js
const printFit = require('./print-fit.js')
console.log(printFit(1800, 1200, 4, 6, 300))
```

## Related work

We built this as a companion to [LensLift](https://lenslift.comet-mink-8698.chatgpt.site/demo?utm_source=github). If you have a compressed chat picture and a drive full of camera files, it compares pictures visually to suggest larger versions. You can try 10 picks per run for free. The larger batch version is a $9 download. Print Fit works independently.
