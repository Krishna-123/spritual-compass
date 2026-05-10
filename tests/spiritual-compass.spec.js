const { test, expect } = require('@playwright/test');

// Verify spiritual-compass frontend functionality
// Run with: npx playwright test tests/spiritual-compass.spec.js

test.describe('Spiritual Compass Frontend', () => {
  test('Loads content correctly', async ({ page }) => {
    await page.goto('http://localhost:8000/spiritual-compass.html');

    // Verify greeting is present
    const greeting = await page.textContent('#greeting');
    expect(greeting).toMatch(/Good (morning|afternoon|evening)/);

    // Verify quote is present
    const quote = await page.textContent('#quote');
    expect(quote).toBeTruthy();

    // Verify Hindi translations exist
    const reference = await page.textContent('#quote-reference');
    expect(reference).toContain(' | ');

    const imageMessage = await page.textContent('#image-message');
    expect(imageMessage).toContain(' | ');

    // Verify image source is valid SVG
    const imageSrc = await page.getAttribute('#image', 'src');
    expect(imageSrc).toMatch(/images\/(\w+\.svg)/);
  });

  test('Button interactions update content', async ({ page }) => {
    await page.goto('http://localhost:8000/spiritual-compass.html');

    const initialQuote = await page.textContent('#quote');
    await page.click('#new-quote');
    const newQuote = await page.textContent('#quote');
    expect(newQuote).not.toEqual(initialQuote);

    const initialImage = await page.getAttribute('#image', 'src');
    await page.click('#new-image');
    const newImage = await page.getAttribute('#image', 'src');
    expect(newImage).not.toEqual(initialImage);
  });
});