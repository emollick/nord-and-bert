import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";
import { chapters, preMayorIds, getChapter, isCorrectAnswer, sourceScoreTotal } from "../app/game-data.ts";

test("ships seven edited, scored, and mechanically distinct chapters", () => {
  assert.equal(chapters.length, 7);
  assert.equal(sourceScoreTotal, 102);
  assert.deepEqual(chapters.map((chapter) => chapter.sourceMaxScore), [22, 11, 16, 10, 7, 22, 14]);
  for (const chapter of chapters) {
    assert.equal(chapter.steps.reduce((sum, step) => sum + step.points, 0), chapter.sourceMaxScore);
  }
  assert.equal(new Set(chapters.map((chapter) => chapter.format)).size, 7);
  assert.deepEqual(chapters.map((chapter) => chapter.id), [
    "shopping", "jacks", "farm", "comedy", "manor", "tower", "mayor",
  ]);
  assert.deepEqual(chapters.map((chapter) => chapter.password), [
    "SUPER SAVER", "JACKSTER", "SODBUSTER", "KING OF COMEDY",
    "HONORED GUEST", "KINKERING CONG", "HERO OF PUNSTER",
  ]);
  assert.deepEqual(preMayorIds, chapters.slice(0, 6).map((chapter) => chapter.id));
  assert.equal(getChapter("mayor")?.number, 7);
  assert.equal(getChapter("restaurant"), undefined);
});

test("every canonical path uses discovery input instead of full-answer choices", () => {
  for (const chapter of chapters) {
    assert.ok(chapter.steps.length >= 12, `${chapter.id} must contain a substantial puzzle path`);
    let solved = 0;
    for (const [index, step] of chapter.steps.entries()) {
      assert.ok(step.prompt.length > 12, `${chapter.id} step ${index + 1} needs a visual prompt`);
      assert.ok(step.result.length > 12, `${chapter.id} step ${index + 1} needs outcome feedback`);
      assert.ok(["transform", "action", "reply", "machine", "spoonerism"].includes(step.mode));
      assert.equal("options" in step, false, `${chapter.id} step ${index + 1} must not expose full answers`);
      assert.ok(isCorrectAnswer(step, step.answer));
      assert.ok(step.accepted.every((answer) => isCorrectAnswer(step, answer)));
      assert.ok(Number.isInteger(step.points) && step.points >= 0);
      const promptWords = ` ${step.prompt.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim()} `;
      const answerWords = ` ${step.answer.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim()} `;
      assert.ok(!promptWords.includes(answerWords), `${chapter.id} step ${index + 1} prints its full answer in the prompt`);
      solved += 1;
    }
    assert.equal(solved, chapter.steps.length);
    assert.ok(chapter.password.length > 3);
  }
});

test("natural player phrasing is accepted without allowing vague partial guesses", () => {
  const step = (chapterId, answer) => {
    const found = getChapter(chapterId)?.steps.find((candidate) => candidate.answer === answer);
    assert.ok(found, `${chapterId} is missing ${answer}`);
    return found;
  };

  const oldDog = step("farm", "TEACH OLD DOG NEW TRICKS");
  for (const phrasing of [
    "I TEACH DOG NEW TRICK",
    "Please teach the old dog a new trick",
    "Can I teach dog new tricks?",
    "I will teach the old dog new tricks",
  ]) assert.ok(isCorrectAnswer(oldDog, phrasing), `rejected natural phrasing: ${phrasing}`);
  assert.equal(isCorrectAnswer(oldDog, "teach dog"), false);
  assert.equal(isCorrectAnswer(oldDog, "do new tricks"), false);

  assert.ok(isCorrectAnswer(step("shopping", "GIVE MINTS TO VAMPIRE"), "I give the mints to the vampire"));
  assert.ok(isCorrectAnswer(step("jacks", "JACK FROST"), "I say Jack Frost"));
  assert.ok(isCorrectAnswer(step("comedy", "BOB WHO"), "I answer Bob who?"));
  assert.ok(isCorrectAnswer(step("manor", "TAKE OLD BOTTLE"), "Please take the old bottle"));
  assert.ok(isCorrectAnswer(step("tower", "TAKE OFF YOUR SHOES"), "I take off my shoe"));
  assert.ok(isCorrectAnswer(step("mayor", "LAME DUCK"), "It is a lame duck"));
});

test("natural-language tolerance does not make other puzzle answers collide", () => {
  for (const chapter of chapters) {
    for (const current of chapter.steps) {
      for (const other of chapter.steps) {
        if (current === other || current.answer === other.answer) continue;
        assert.equal(
          isCorrectAnswer(current, other.answer),
          false,
          `${chapter.id}: ${other.answer} incorrectly solves ${current.answer}`,
        );
      }
    }
  }
});

test("the Shopping Bizarre preserves the original dependencies and jokes", () => {
  const shopping = getChapter("shopping");
  assert.ok(shopping);
  const answers = shopping.steps.map((step) => step.answer);
  for (const answer of [
    "BEAR CLAWS", "PUDDING SECTION", "GIVE WORST BRAT TO AUNTS",
    "KNOCK DOWN THE QUARTS", "REMOVE THE LOX", "GIVE MINTS TO VAMPIRE",
    "KILL VAMPIRE WITH STAKE", "PUT PIE ON SALE", "BUY PIE",
  ]) assert.ok(answers.includes(answer), `missing source action: ${answer}`);
  const seller = shopping.steps.find((step) => step.answer === "SELLER");
  assert.equal(seller?.seed, "CELLAR");
  assert.match(seller?.prompt || "", /bare CELLAR/i);
  assert.doesNotMatch(seller?.prompt || "", /seller|clerk|checkout/i);
  assert.ok(answers.indexOf("QUARTS") < answers.indexOf("KNOCK DOWN THE QUARTS"));
  assert.ok(answers.indexOf("LOX") < answers.indexOf("REMOVE THE LOX"));
  assert.ok(answers.indexOf("GIVE MINTS TO VAMPIRE") < answers.indexOf("KILL VAMPIRE WITH STAKE"));
  const mints = shopping.steps.find((step) => step.answer === "MINTS");
  assert.match(mints?.prompt || "", /MINCE/i);
  assert.doesNotMatch(mints?.prompt || "", /cereal|breath|fang|vampire|candy|mints/i);
  assert.match(mints?.result || "", /breath mints/i);
  const stake = shopping.steps.find((step) => step.answer === "STAKE");
  assert.match(stake?.prompt || "", /STEAK/i);
  assert.doesNotMatch(stake?.prompt || "", /fang|vampire|pointed|wooden|weapon/i);
  const spoilerPatterns = new Map([
    ["FLOWER", /stem|sprout|plant|blossom/i],
    ["CENT", /checkout|exact change|coin|penny|money/i],
    ["STATIONERY", /paper|ream/i],
    ["TAX", /government|receipt|checkout/i],
    ["SALE", /price|money|register|afford/i],
    ["MUSCLES", /bodybuild|poster|flex|reflection/i],
  ]);
  for (const [answer, pattern] of spoilerPatterns) {
    const step = shopping.steps.find((candidate) => candidate.answer === answer);
    assert.ok(step, `missing ${answer}`);
    assert.doesNotMatch(step.prompt, pattern, `${answer} is pre-clued by its setup`);
  }
  for (const [index, step] of shopping.steps.entries()) {
    if (step.mode !== "transform") continue;
    const promptWords = ` ${step.prompt.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim()} `;
    const answerWords = ` ${step.answer.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim()} `;
    assert.ok(!promptWords.includes(answerWords), `shopping step ${index + 1} prints its answer in the prompt`);
  }
  assert.match(shopping.steps.find((step) => step.answer === "LOX")?.result || "", /loxed/i);
  assert.match(shopping.steps.find((step) => step.answer === "MUSCLES")?.result || "", /Hulkian/i);
});

test("comedy setups retain their punchlines", () => {
  const comedy = getChapter("comedy");
  assert.ok(comedy);
  assert.match(comedy.steps.find((step) => step.answer === "BOB WHO")?.result || "", /ba ba ba/i);
  assert.match(comedy.steps.find((step) => step.answer === "GORILLA WHO")?.result || "", /Girl of your dreams/i);
  assert.match(comedy.steps.find((step) => step.answer === "DWAYNE WHO")?.result || "", /Dwayne the bathtub/i);
  assert.match(comedy.steps.find((step) => step.answer === "PUT BOTTLE UNDER SEAT CUSHION")?.result || "", /Bbbthppp/i);
  assert.match(comedy.steps.find((step) => step.answer === "GIVE BOB A FRONTAL LOBOTOMY")?.result || "", /bottle in front of me/i);
  assert.equal(comedy.steps.filter((step) => step.answer === "WHO'S THERE").length, 3);
  assert.ok(comedy.steps.filter((step) => step.answer === "WHO'S THERE").every((step) => step.points === 0));
  const answers = comedy.steps.map((step) => step.answer);
  assert.ok(answers.indexOf("WEAR GLOVES AND PICK UP WIRE") < answers.indexOf("SHAKE HANDS WITH BOB"));
  assert.ok(answers.indexOf("LIGHT MATCH") < answers.indexOf("PUT MATCH IN BOB'S SHOE"));
  assert.match(comedy.steps.at(-1).result, /audience dies laughing/i);
});

test("each surviving chapter has a visible objective and a paid-off ending", () => {
  const jacks = getChapter("jacks");
  assert.match(jacks.steps[0].prompt, /jack of all traits/i);
  assert.match(jacks.steps[0].result, /north trail/i);
  assert.match(jacks.steps.at(-1).result, /mermaid smiles|swims free|dives/i);
  assert.equal(jacks.steps.length, 12);
  assert.ok(!jacks.steps.some((step) => ["CLOSE BLADE", "CLOSE LID", "TURN OFF SWITCH", "PULL PLUG"].includes(step.answer)));

  const farm = getChapter("farm");
  assert.match(farm.steps[0].prompt, /inspector arrives at sundown|foreclosure/i);
  assert.match(farm.steps.at(-1).result, /foreclosure notice VOID|keeps the farm/i);

  const manor = getChapter("manor");
  assert.match(manor.steps[0].prompt, /front door|attic/i);
  assert.match(manor.steps.at(-1).result, /front door opens/i);

  const tower = getChapter("tower");
  assert.match(tower.steps[0].prompt, /identity|locked way home/i);
  assert.ok(tower.steps.some((step) => step.answer === "OLD SELF"));
  assert.match(tower.steps.at(-1).result, /door opens onto Punster/i);

  const mayor = getChapter("mayor");
  assert.match(mayor.steps[0].prompt, /six recovered passwords/i);
  assert.match(mayor.steps.at(-1).result, /Punster names you/i);
});

test("multi-step jokes preserve the source setup before the punchline", () => {
  const answerIndex = (chapterId, answer) => {
    const chapter = getChapter(chapterId);
    assert.ok(chapter);
    const index = chapter.steps.findIndex((step) => step.answer === answer);
    assert.notEqual(index, -1, `${chapterId} is missing ${answer}`);
    return index;
  };
  const before = (chapterId, setup, payoff) => assert.ok(
    answerIndex(chapterId, setup) < answerIndex(chapterId, payoff),
    `${chapterId}: ${setup} must precede ${payoff}`,
  );

  before("farm", "FIND NEEDLE IN HAYSTACK", "TURN SOW'S EAR INTO SILK PURSE");
  before("farm", "PUT NOSE TO GRINDSTONE", "HAMMER SWORDS INTO PLOWSHARES");
  before("farm", "SOW WILD OATS", "PUT CART BEFORE HORSE");
  before("farm", "LET CAT OUT OF BAG", "PIN TAIL ON DONKEY");
  assert.match(getChapter("farm").steps.find((step) => step.answer === "SOW WILD OATS").prompt, /trough/i);

  before("manor", "WIND CLOCK", "PUT CLOCK IN BOX");
  before("manor", "PUT CLOCK IN BOX", "CLOSE BOX");
  before("manor", "CLOSE BOX", "GO TO KREMLIN WITH BOX");
  assert.ok(!getChapter("manor").steps.some((step) => /SEIZE TIMEPIECE/.test(step.answer)));

  before("tower", "GIVE PEAS TO ROCKS", "RED FOX");
  before("tower", "WEAR HAT AND CLIMB BEAN STALK", "GIVE HAT TO GIANT");
  assert.ok(!getChapter("tower").steps.some((step) => step.answer === "FIDDLE WHILE ROME BURNS"));
  assert.ok(!getChapter("tower").steps.some((step) => step.answer === "RIDDLE WHILE FOAM BURNS"));
  assert.ok(!getChapter("tower").steps.some((step) => step.answer === "HAIR RAISING EXPERIENCE"));

  before("mayor", "BEAT AROUND BUSH", "TAKE LAUREL BRANCH");
  before("mayor", "SEARCH DIRTY LINEN", "TAKE DIRTY LINEN AND DISGUISE");
  before("mayor", "PUT BLESSING IN DISGUISE", "BLESS MAYOR");
  assert.equal(getChapter("mayor").steps.find((step) => step.answer === "GIVE SKELETON THE DEEP SIX")?.points, 1);
});

test("static export renders the graphical edition without legacy wrapper copy", async () => {
  const html = await readFile(new URL("../out/index.html", import.meta.url), "utf8");
  assert.match(html, /<title>Nord &amp; Bert \| A Graphical Wordplay Adventure<\/title>/i);
  assert.match(html, /A WORDPLAY ADVENTURE IN SEVEN ACTS/i);
  assert.match(html, /ENTER PUNSTER/i);
  assert.match(html, /102(?:<!-- -->)? POINTS/i);
  assert.match(html, /Nord and Bert Couldn(?:&apos;|&#x27;|')t Make Head or Tail of It/i);
  assert.match(html, /written by Jeff O(?:&apos;|&#x27;|')Neill and published by Infocom in 1987/i);
  assert.match(html, /created with OpenAI Codex/i);
  assert.match(html, /errors are ours(?:<!-- -->)?—not the original game/i);
  assert.doesNotMatch(html, /150 PUZZLES/i);
  assert.doesNotMatch(html, /EIGHT ACTS|140 POINTS/i);
  assert.doesNotMatch(html, /A Mind Forever Voyaging|Parchment|amfv-r79/i);
});

test("all visual modes and accessibility hooks are present", async () => {
  const [shell, css] = await Promise.all([
    readFile(new URL("../app/NordAndBert.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);
  for (const component of ["ShoppingStage", "JacksStage", "FarmStage", "ComedyStage", "ManorStage", "TowerStage", "MayorStage"]) {
    assert.match(shell, new RegExp(`function ${component}\\(`));
  }
  assert.doesNotMatch(shell, /function RestaurantStage\(/);
  assert.match(shell, /aria-live="polite"/);
  assert.match(shell, /className=\{`solve-reveal/);
  assert.match(shell, /The label changes/);
  assert.match(shell, /continueAfterSolve/);
  assert.doesNotMatch(shell, /setTimeout\(\(\) => \{\s*if \(stepIndex === chapter\.steps\.length - 1\)/);
  assert.match(shell, /role="dialog" aria-modal="true"/);
  assert.match(shell, /function PuzzleWorkbench\(/);
  assert.match(shell, />VERBS</);
  assert.doesNotMatch(shell, /answerWords|\.\.\.answerWords/);
  assert.match(shell, /checkoutProduct/);
  assert.match(shell, /isn't the item on sale/);
  assert.match(shell, /answers: Record<string, Record<string, string>>/);
  assert.match(shell, /const revealAnswer/);
  assert.match(shell, /YOUR ERRAND/);
  assert.match(shell, /NEXT ·/);
  assert.match(shell, /WHAT YOU KNOW/);
  assert.match(shell, /IN YOUR BASKET/);
  assert.match(shell, /function shoppingCart/);
  assert.match(shell, /if \(stepIndex <= 13\) return 3/);
  assert.match(shell, /marketScenes\.map/);
  assert.match(shell, /BACK TO/);
  assert.match(shell, /market-dessert\.jpg/);
  for (const scene of ["meets", "british", "write", "hidden", "finale"]) {
    assert.match(shell, new RegExp(`market-${scene}-unsolved\\.jpg`));
    assert.doesNotMatch(shell, new RegExp(`"/market-${scene}\\.jpg"`));
  }
  assert.match(css, /--market-image/);
  assert.match(shell, /window\.scrollTo\(\{ top: 0, left: 0 \}\)/);
  assert.doesNotMatch(shell, /function ChoiceButtons\(/);
  assert.match(shell, /window\.localStorage/);
  assert.match(shell, /event\.key === "Escape"/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /button:focus-visible/);
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(shell, /function StoryRibbon\(/);
  assert.match(shell, /function CaseBriefing\(/);
  assert.match(shell, /YOUR JOB/);
  assert.match(shell, /WHEN YOU ARRIVE/);
  assert.match(css, /\.case-opening/);
  for (const chapterId of ["shopping", "jacks", "farm", "comedy", "manor", "tower", "mayor"]) {
    assert.match(shell, new RegExp(`${chapterId}: \\{`));
    assert.match(css, new RegExp(`\\.opening-${chapterId}`));
  }
  for (const plot of ["jacksPlot", "farmPlot", "comedyPlot", "manorPlot", "towerPlot", "mayorPlot"]) {
    assert.match(shell, new RegExp(`const ${plot} =`));
  }
  assert.match(css, /\.story-ribbon/);
  assert.match(shell, /punster-progress-v3/);
  assert.match(shell, /Original game credit and graphical edition responsibility/);
  assert.match(shell, /this edition may have missed your phrasing/);
  assert.doesNotMatch(shell, /That gets you nowhere/);
  assert.doesNotMatch(css, /\.cover-credit \{ display: none; \}/);
  assert.doesNotMatch(shell, /A pallid stranger is tearing open cereal boxes\. His breath/i);
  assert.doesNotMatch(shell, /Scraps of paper on the floor bear the name EMILY/i);
  assert.doesNotMatch(shell, /register needs a lower price, exact change, tax/i);
  for (const stray of [
    /LET IT LAND/,
    /PUN CLICKED/,
    /CURRENT REALITY/,
    /NEW REALITY/,
    /SOMETHING IS WRONG HERE/,
    /the joke does not click/i,
    /Full answers are never presented as choices/i,
  ]) assert.doesNotMatch(shell, stray);
});

test("original high-impact artwork ships locally at web-sized weights", async () => {
  const [cover, chaptersArt, ...marketArt] = await Promise.all([
    stat(new URL("../public/punster-cover-art.jpg", import.meta.url)),
    stat(new URL("../public/chapter-vignettes.jpg", import.meta.url)),
    stat(new URL("../public/market-dessert.jpg", import.meta.url)),
    ...["meets", "british", "write", "hidden", "finale"].map((name) => stat(new URL(`../public/market-${name}-unsolved.jpg`, import.meta.url))),
  ]);
  assert.ok(cover.size > 100_000 && cover.size < 1_000_000);
  assert.ok(chaptersArt.size > 100_000 && chaptersArt.size < 1_000_000);
  assert.ok(marketArt.every((asset) => asset.size > 70_000 && asset.size < 220_000));
});
