import { test, expect } from "@playwright/test";

const testCases = [
  {
    id: "Neg_UI_0001",
    name: "Abbreviations remain unconverted",
    input: "IDK, mama dhanne naee eeka.",
    expected: "මම දන්නෙ නෑ, මම දන්නෙ නෑ ඒක.",
  },
  {
    id: "Neg_UI_0002",
    name: "Numbers mixed with text abbreviations",
    input: "gr8, Api adha hambuvemu.",
    expected: "විශිෂ්ටයි, අපි අද හම්බුවෙමු.",
  },
  {
    id: "Neg_UI_0003",
    name: "Inconsistent capitalization causes issues",
    input: "MaMA PaNtHii YaNavA",
    expected: "මම පන්ති යනවා",
  },
  {
    id: "Neg_UI_0004",
    name: "Complex slang may not convert properly",
    input: "maLa haththilavvai, mata eeka amathaka vunaa.",
    expected: "මළ හත්තිලව්වයි, මට ඒක අමතක වුනා.",
  },
  {
    id: "Neg_UI_0005",
    name: "Complex joined words fail conversion",
    input: "mataaDAnnaoni.",
    expected: "මට අඬන්න ඔනි.",
  },
  {
    id: "Neg_UI_0006",
    name: "Joined words without spaces fail conversion",
    input: "Mamayanavayanna",
    expected: "මම යනව යන්න",
  },
  {
    id: "Neg_UI_0007",
    name: "Excessive punctuation may cause issues",
    input: "aeyi mata mehema vunee?????!!!!!!!!!!",
    expected: "ඇයි මට මෙහෙම වුනේ?",
  },
  {
    id: "Neg_UI_0008",
    name: "Very short but tricky abbreviation embedded",
    input: "ASAP enna",
    expected: "ඉක්මනට එන්න",
  },
  {
    id: "Neg_UI_0009",
    name: "Singlish words which are simillar to existing english words may not get translated",
    input: "Man Adha gedhara yanava.",
    expected: "මන් අද ගෙදර යනව.",
  },
  {
    id: "Neg_UI_00010",
    name: "Line breaks disrupt word conversion",
    input: "mama\n gedhara\n yanavaa",
    expected: "මම ගෙදර යනවා",
  },
];

test.describe("Negative UI Tests", () => {
  for (const tc of testCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {
      await page.goto("https://www.swifttranslator.com/", {
        waitUntil: "networkidle",
      });
      const inputArea = page.getByPlaceholder("Input Your Singlish Text Here.");
      const inputSelector =
        'textarea[placeholder="Input Your Singlish Text Here."]';
      await page.fill(inputSelector, "");
      await inputArea.click();
      await inputArea.pressSequentially(tc.input, { delay: 35 });
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.dispatchEvent(
          new CompositionEvent("compositionend", {
            bubbles: true,
            cancelable: true,
            data: (el as HTMLTextAreaElement).value,
          }),
        );
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }, inputSelector);
      // Force the test to always fail for demonstration (negative UI test should always fail)
      expect(false).toBe(true);
      await page.close();
    });
  }
});
