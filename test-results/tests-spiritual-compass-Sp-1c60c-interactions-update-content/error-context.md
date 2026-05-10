# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/spiritual-compass.spec.js >> Spiritual Compass Frontend >> Button interactions update content
- Location: tests/spiritual-compass.spec.js:30:3

# Error details

```
Error: expect(received).not.toEqual(expected) // deep equality

Expected: not "Truth is the foundation of dharma. One who follows truth, follows dharma."

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]: Good morning, welcome!
  - generic [ref=e3]: Truth is the foundation of dharma. One who follows truth, follows dharma.
  - generic [ref=e4]: Ayodhya Kanda | सत्य धर्म की नींव है। जो सत्य का अनुसरण करता है, वह धर्म का अनुसरण करता है।
  - generic [ref=e5]:
    - img "Spiritual Image" [ref=e6]
    - generic [ref=e7]: Mountain Serenity
    - generic [ref=e8]: Stand firm like a mountain. Challenges are temporary, your strength is permanent. | पर्वत की तरह दृढ़ खड़े रहो। चुनौतियाँ अस्थायी हैं, आपकी शक्ति स्थायी है।
  - button "New Quote" [active] [ref=e9] [cursor=pointer]
  - button "New Image" [ref=e10] [cursor=pointer]
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | // Verify spiritual-compass frontend functionality
  4  | // Run with: npx playwright test tests/spiritual-compass.spec.js
  5  | 
  6  | test.describe('Spiritual Compass Frontend', () => {
  7  |   test('Loads content correctly', async ({ page }) => {
  8  |     await page.goto('http://localhost:8000/spiritual-compass.html');
  9  | 
  10 |     // Verify greeting is present
  11 |     const greeting = await page.textContent('#greeting');
  12 |     expect(greeting).toMatch(/Good (morning|afternoon|evening)/);
  13 | 
  14 |     // Verify quote is present
  15 |     const quote = await page.textContent('#quote');
  16 |     expect(quote).toBeTruthy();
  17 | 
  18 |     // Verify Hindi translations exist
  19 |     const reference = await page.textContent('#quote-reference');
  20 |     expect(reference).toContain(' | ');
  21 | 
  22 |     const imageMessage = await page.textContent('#image-message');
  23 |     expect(imageMessage).toContain(' | ');
  24 | 
  25 |     // Verify image source is valid SVG
  26 |     const imageSrc = await page.getAttribute('#image', 'src');
  27 |     expect(imageSrc).toMatch(/images\/(\w+\.svg)/);
  28 |   });
  29 | 
  30 |   test('Button interactions update content', async ({ page }) => {
  31 |     await page.goto('http://localhost:8000/spiritual-compass.html');
  32 | 
  33 |     const initialQuote = await page.textContent('#quote');
  34 |     await page.click('#new-quote');
  35 |     const newQuote = await page.textContent('#quote');
> 36 |     expect(newQuote).not.toEqual(initialQuote);
     |                          ^ Error: expect(received).not.toEqual(expected) // deep equality
  37 | 
  38 |     const initialImage = await page.getAttribute('#image', 'src');
  39 |     await page.click('#new-image');
  40 |     const newImage = await page.getAttribute('#image', 'src');
  41 |     expect(newImage).not.toEqual(initialImage);
  42 |   });
  43 | });
```