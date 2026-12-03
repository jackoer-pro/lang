const { chromium } = require('playwright');
const [,, htmlPath, pdfPath, pngDir] = process.argv;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: 1 });
  await p.goto('file://' + htmlPath);
  await p.pdf({ path: pdfPath, preferCSSPageSize: true, printBackground: true });
  // flat previews of each face for a visual check
  for (const side of ['front', 'back']) {
    await p.goto(`file://${pngDir}/card-${side}.svg`);
    await p.setViewportSize({ width: 1200, height: 1832 });
    await p.screenshot({ path: `${pngDir}/check-${side}.png` });
  }
  await b.close();
})();
