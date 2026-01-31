const { test, expect } = require("@playwright/test");

// Configuration
const CONFIG = {
  url: "https://www.swifttranslator.com/",
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000,
  },
  selectors: {
    inputField: "Input Your Singlish Text Here.",
    outputContainer:
      "div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap",
  },
};

// ===================== TEST DATA =====================
const TEST_DATA = {
  positive: [
    {
      tcId: "Pos_Fun_001",
      name: "Simple present tense statement",
      input: "mama iskoolee inna",
      expected: "මම ඉස්කෝලේ ඉන්න",
      category: "Daily",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Pos_Fun_002",
      name: "Simple food request",
      input: "mata kiri oonee",
      expected: "මට කිරි ඕනේ",
      category: "Daily",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Pos_Fun_003",
      name: "Going home statement",
      input: "api gedhara yanavaa",
      expected: "අපි ගෙදර යනවා",
      category: "Daily",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Pos_Fun_004",
      name: "Two activities connected",
      input: "mama kaeema kannam saha passe naaginnam",
      expected: "මම කෑම කන්නම් සහ පස්සෙ නාගින්නම්",
      category: "Daily",
      grammar: "Compound",
      length: "S",
    },
    {
      tcId: "Pos_Fun_005",
      name: "Weather condition compound",
      input: "vaessa yanavanam api yannee naee",
      expected: "වැස්ස යනවනම් අපි යන්නේ නෑ",
      category: "Daily",
      grammar: "Compound",
      length: "S",
    },
    {
      tcId: "Pos_Fun_006",
      name: "Conditional complex sentence",
      input: "oyaa enavaanam mama innaanam kaeema laeesthi karannam",
      expected: "ඔයා එනවානම් මම ඉන්නානම් කෑම ලෑස්ති කරන්නම්",
      category: "Daily",
      grammar: "Complex",
      length: "M",
    },
    {
      tcId: "Pos_Fun_007",
      name: "Simple question",
      input: "oyaa kohedha innee",
      expected: "ඔයා කොහෙද ඉන්නේ",
      category: "Daily",
      grammar: "Question",
      length: "S",
    },
    {
      tcId: "Pos_Fun_008",
      name: "Question about time",
      input: "kiiyatadha bas eka ennee",
      expected: "කීයටද බස් එක එන්නේ",
      category: "Daily",
      grammar: "Question",
      length: "S",
    },
    {
      tcId: "Pos_Fun_009",
      name: "Polite request",
      input: "oyaata mata eeka kiyanna puluvandha",
      expected: "ඔයාට මට ඒක කියන්න පුලුවන්ද",
      category: "Request",
      grammar: "Question",
      length: "S",
    },
    {
      tcId: "Pos_Fun_010",
      name: "Direct command",
      input: "laga enna gaman",
      expected: "ලග එන්න ගමන්",
      category: "Command",
      grammar: "Imperative",
      length: "S",
    },
    {
      tcId: "Pos_Fun_011",
      name: "Polite command",
      input: "karuNaakaralaa poddak thissee balanna",
      expected: "කරුණාකරලා පොඩ්ඩක් තිස්සේ බලන්න",
      category: "Request",
      grammar: "Imperative",
      length: "S",
    },
    {
      tcId: "Pos_Fun_012",
      name: "Greeting",
      input: "suba udhaeesanak",
      expected: "සුබ උදෑසනක්",
      category: "Greeting",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Pos_Fun_013",
      name: "Affirmative response",
      input: "ov hari",
      expected: "ඔව් හරි",
      category: "Response",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Pos_Fun_014",
      name: "Past tense",
      input: "mama iiyee gedhara giyaa",
      expected: "මම ඊයේ ගෙදර ගියා",
      category: "Daily",
      grammar: "Past",
      length: "S",
    },
    {
      tcId: "Pos_Fun_015",
      name: "Future tense",
      input: "api heta gaalle yamu",
      expected: "අපි හෙට ගාල්ලෙ යමු",
      category: "Daily",
      grammar: "Future",
      length: "S",
    },
    {
      tcId: "Pos_Fun_016",
      name: "Negation",
      input: "mata epaa eeka",
      expected: "මට එපා ඒක",
      category: "Daily",
      grammar: "Negation",
      length: "S",
    },
    {
      tcId: "Pos_Fun_017",
      name: "Cannot statement",
      input: "mata eeka karanna baee",
      expected: "මට ඒක කරන්න බෑ",
      category: "Daily",
      grammar: "Negation",
      length: "S",
    },
    {
      tcId: "Pos_Fun_018",
      name: "Plural pronoun",
      input: "eyaalaa heta enavaa",
      expected: "එයාලා හෙට එනවා",
      category: "Daily",
      grammar: "Plural",
      length: "S",
    },
    {
      tcId: "Pos_Fun_019",
      name: "Phrase pattern",
      input: "poddak innako mama ennam",
      expected: "පොඩ්ඩක් ඉන්නකො මම එන්නම්",
      category: "Phrase",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Pos_Fun_020",
      name: "Mixed English",
      input: "mata Facebook account eka login karanna baee",
      expected: "මට Facebook account එක login කරන්න බෑ",
      category: "Mixed",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Pos_Fun_021",
      name: "Place name",
      input: "nimeelaa Kandy giyaa",
      expected: "නිමේලා Kandy ගියා",
      category: "Names",
      grammar: "Past",
      length: "S",
    },
    {
      tcId: "Pos_Fun_022",
      name: "Exclamation",
      input: "supiri!",
      expected: "සුපිරි!",
      category: "Punctuation",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Pos_Fun_023",
      name: "Currency",
      input: "mata Rs. 500k oonee",
      expected: "මට Rs. 500ක් ඕනේ",
      category: "Numbers",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Pos_Fun_024",
      name: "Medium sentence",
      input:
        "mama heta office yanavaa ee hindhaa mama adha kalin nidhaa ganna yannee. oyath gihillaa nidha ganna",
      expected:
        "මම හෙට office යනවා ඒ හින්දා මම අද කලින් නිදා ගන්න යන්නේ. ඔයත් ගිහිල්ලා නිද ගන්න",
      category: "Daily",
      grammar: "Compound",
      length: "M",
    },
    {
      tcId: "Pos_Fun_025",
      name: "Long polite request",
      input: "karuNaakaralaa oyaa heta magee gedharata enna puluvandha",
      expected: "කරුණාකරලා ඔයා හෙට මගේ ගෙදරට එන්න පුලුවන්ද",
      category: "Request",
      grammar: "Question",
      length: "M",
    },
  ],

  negative: [
    {
      tcId: "Neg_Fun_001",
      name: "Missing space",
      input: "mamagedharainnee",
      expected: "මම ගෙදර ඉන්නේ",
      category: "Typo",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Neg_Fun_002",
      name: "Joined words",
      input: "apipassekathakaramu",
      expected: "අපි පස්සේ කතා කරමු",
      category: "Typo",
      grammar: "Future",
      length: "S",
    },
    {
      tcId: "Neg_Fun_003",
      name: "Extra spaces",
      input: "mata     oonee  eeka",
      expected: "මට ඕනෑ ඒක",
      category: "Formatting",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Neg_Fun_004",
      name: "Line break",
      input: "mama\ngedhara yannavaa",
      expected: "මම ගෙදර යනවා",
      category: "Formatting",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Neg_Fun_005",
      name: "Slang",
      input: "mchn supiri ane",
      expected: "මචාන්ග් සුපිරි අනෙ",
      category: "Slang",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Neg_Fun_006",
      name: "Colloquial",
      input: "adooo mokakkdha mee",
      expected: "අඩෝඕ මොකක්ද මේ",
      category: "Slang",
      grammar: "Question",
      length: "S",
    },
    {
      tcId: "Neg_Fun_007",
      name: "Mixed English typo",
      input: "mamaWhatsAppekagiyaa",
      expected: "මම WhatsApp එක ගියා",
      category: "Mixed",
      grammar: "Past",
      length: "S",
    },
    {
      tcId: "Neg_Fun_008",
      name: "Abbreviation",
      input: "mata ASAP eeka oonee",
      expected: "මට ASAP ඒක ඕනෑ",
      category: "Abbrev",
      grammar: "Simple",
      length: "S",
    },
    {
      tcId: "Neg_Fun_009",
      name: "No spacing question",
      input: "oyaakohedhainnee",
      expected: "ඔයා කොහෙද ඉන්නේ",
      category: "Typo",
      grammar: "Question",
      length: "S",
    },
    {
      tcId: "Neg_Fun_010",
      name: "Complex slang",
      input: "eyi bro eeka set karala denna",
      expected: "එයි bro ඒක set කරල දෙන්න",
      category: "Slang",
      grammar: "Command",
      length: "S",
    },
  ],

  ui: {
    tcId: "Pos_UI_001",
    name: "Real-time translation updates as typing",
    fullInput: "mama kaeema kannavaa",
    partialInput: "mama kae",
    expectedFull: "මම කෑම කන්නවා",
    category: "Usability flow",
    grammar: "Present tense",
    length: "S",
  },
};

// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole("textbox", {
      name: CONFIG.selectors.inputField,
    });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator("textarea") })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    await this.page.waitForFunction(
      () => {
        const elements = Array.from(
          document.querySelectorAll(
            ".w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap",
          ),
        );
        const output = elements.find((el) => {
          const isInputField =
            el.tagName === "TEXTAREA" || el.getAttribute("role") === "textbox";
          return (
            !isInputField && el.textContent && el.textContent.trim().length > 0
          );
        });
        return output !== undefined;
      },
      { timeout: 10000 },
    );
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

// Test Suite
test.describe("SwiftTranslator - Singlish to Sinhala Conversion Tests", () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests
  test.describe("Positive Functional Tests", () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(
          testCase.input,
        );
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests
  test.describe("Negative Functional Tests", () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(
          testCase.input,
        );
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // UI Test
  test.describe("UI Functionality Tests", () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();

      // Type partial input
      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });

      // Wait for partial output
      await page.waitForTimeout(1500);

      // Verify partial translation appears
      let outputText = await output.textContent();
      expect(outputText.trim().length).toBeGreaterThan(0);

      // Complete typing
      await input.pressSequentially(
        TEST_DATA.ui.fullInput.substring(TEST_DATA.ui.partialInput.length),
        { delay: 150 },
      );

      // Wait for full translation
      await translator.waitForOutput();

      // Verify full translation
      outputText = await translator.getOutputText();
      expect(outputText).toBe(TEST_DATA.ui.expectedFull);

      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});
