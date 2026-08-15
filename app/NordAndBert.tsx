"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  chapters,
  getChapter,
  isCorrectAnswer,
  normalizeAnswer,
  preMayorIds,
  sourceScoreTotal,
  type Chapter,
  type PuzzleStep,
} from "./game-data";

type Progress = {
  completed: string[];
  steps: Record<string, number>;
  answers: Record<string, Record<string, string>>;
};

const EMPTY_PROGRESS: Progress = { completed: [], steps: {}, answers: {} };
const STORAGE_KEY = "punster-progress-v3";
const caseClosure: Record<string, string> = {
  shopping: "You bought one real bargain, reunited a family, and left the Food Hall safer than you found it.",
  jacks: "The mermaid is warm and free; every tested Jack mattered to the rescue.",
  farm: "The crop is planted, the grain is safe, and McCleary keeps the farm.",
  comedy: "The audience died laughing, exactly as the EXIT sign required.",
  manor: "The attic, the house, and gravity itself are right-side up again.",
  tower: "Your old self is whole, your guide is home, and the echo has lost its way with words.",
  mayor: "Mother Decree is signed. Punster keeps its jokes without being ruled by them.",
};

type CaseOpening = {
  call: string;
  headline: string;
  arrival: string;
  objective: string;
  firstLead: string;
  begin: string;
};

const caseOpenings: Record<string, CaseOpening> = {
  shopping: {
    call: "CLOSING TIME · PUNSTER FOOD HALL",
    headline: "You came in to buy one thing.",
    arrival: "The doors lock behind you. Every label in the market flickers, checkout shuts down, and something deeper in the store begins ripping open cereal boxes. A brass relabeler wakes beside the first aisle.",
    objective: "Reach checkout, stop whatever is wrecking the Food Hall, and leave with one item you actually paid for.",
    firstLead: "The relabeler accepts a new name that sounds like the old one—then makes the new thing real. A life-sized chocolate MOOSE is blocking Dessert Aisle.",
    begin: "ENTER DESSERT AISLE",
  },
  jacks: {
    call: "WEATHER EMERGENCY · NORTH ROAD",
    headline: "It is snowing in the middle of summer.",
    arrival: "A cry for help came from the north just before the road froze over. You reach the last warm shelter: a deserted cabin containing one peculiar contraption and no instructions.",
    objective: "Learn what the abandoned machine can do, follow whatever trail survives the storm, and find the person who called for help.",
    firstLead: "A brass plate names the contraption JACK OF ALL TRAITS. It has a fur tuft, blade, crank, switch, faucet, and sleeves. The tuft moves when you approach.",
    begin: "ENTER THE CABIN",
  },
  farm: {
    call: "FORECLOSURE NOTICE · McCLEARY FARM",
    headline: "At sundown, McCleary loses everything.",
    arrival: "The inspector's ledger demands a crop, a working plow, protected grain, and healthy animals. The farm has none of them. Worse, every discouraging old saying spoken here has become stubbornly literal.",
    objective: "Break the sayings that are ruining the farm, preserve the useful things they produce, and satisfy the inspector before sunset.",
    firstLead: "At the gate, an exhausted old dog watches a dusty trick course. It looks as though the farm's bad luck began with the oldest excuse in the book.",
    begin: "OPEN THE FARM GATE",
  },
  comedy: {
    call: "LIVE BROADCAST · PUNSTER TELEVISION",
    headline: "The studio wants a killer ending.",
    arrival: "You step onto an empty sitcom set. The doors slam, the ON AIR sign ignites, and a producer's voice explains that the EXIT will stay dark until you ‘kill the audience.’ The cast is missing and the broadcast has already begun.",
    objective: "Get the performers onto the set, turn the waiting props into complete gags, and fill the laughter meter before the final cue.",
    firstLead: "A spotlight pins you at the front door. Someone knocks from the other side, and the APPLAUSE sign waits for the ritual response.",
    begin: "TAKE YOUR MARK",
  },
  manor: {
    call: "AN INVITATION · THE MANOR OF SPEAKING",
    headline: "The invitation did not mention gravity.",
    arrival: "The Manor asked for an honored guest to inspect its upside-down attic. As soon as you enter, the front door locks and a note adds the missing condition: nobody leaves until the entire house is set right.",
    objective: "Learn what the self-decorating rooms will trade, discover what can turn an entire house around, and use it to correct the attic.",
    firstLead: "An ornate old bottle waits in the Pharmacy. The adjoining Interior has an empty mantel and keeps calling for an object in good taste.",
    begin: "ACCEPT THE INVITATION",
  },
  tower: {
    call: "SOUND DISTURBANCE · THE ROAD HOME",
    headline: "An echo has learned to steal beginnings.",
    arrival: "Your shortcut back to Punster ends in a clearing where phrases have the wrong first sounds. A shining door marks the way home, while two impossible objects sit beside it. Somewhere nearby, something laughs with your voice.",
    objective: "Survive the echo's attack, repair the broken phrases that form the road, recover anything it takes from you, and unlock the way home.",
    firstLead: "The nearest object is a miniature LEAD HOUSE. Its two opening sounds feel as though they belong to one another—but in the opposite places.",
    begin: "STEP INTO THE CLEARING",
  },
  mayor: {
    call: "FINAL CASE · PUNSTER TOWN HALL",
    headline: "Six passwords open one last locked door.",
    arrival: "The earlier cases proved that Punster's figures of speech are trapping citizens in literal disasters. Mother Decree can end the crisis, and your six passwords have opened Town Hall—but the mayor who must sign it has disappeared.",
    objective: "Find the missing mayor, uncover what his administration has hidden, restore his nerve, and get Mother Decree signed in public.",
    firstLead: "The search begins in the square. A town crier guards his horn, a suspicious bush hides the church steps, and Town Hall remains closed beyond them.",
    begin: "ENTER THE PUBLIC SQUARE",
  },
};

function CaseBriefing({ chapter, onBegin }: { chapter: Chapter; onBegin: () => void }) {
  const opening = caseOpenings[chapter.id];
  return (
    <section className={`case-opening opening-${chapter.id}`} aria-labelledby="case-opening-title">
      <div className="opening-file">
        <div className="opening-art" role="img" aria-label={`Illustrated case file for ${chapter.title}`}>
          <span>CASE {String(chapter.number).padStart(2, "0")}</span>
          <b>{chapter.wordplay}</b>
        </div>
        <div className="opening-copy">
          <small>{opening.call}</small>
          <h1 id="case-opening-title">{opening.headline}</h1>
          <p className="opening-arrival">{opening.arrival}</p>
          <div className="opening-brief">
            <div><span>YOUR JOB</span><p>{opening.objective}</p></div>
            <div><span>WHEN YOU ARRIVE</span><p>{opening.firstLead}</p></div>
          </div>
          <button onClick={onBegin} type="button">{opening.begin}<span aria-hidden="true">→</span></button>
        </div>
      </div>
    </section>
  );
}

type StageProps = {
  chapter: Chapter;
  step: PuzzleStep;
  stepIndex: number;
  attempt: (choice: string) => void;
  response: string;
  setResponse: (value: string) => void;
  wrongAttempt: boolean;
  resolved: boolean;
};

const actionStarters = ["LOOK", "TAKE", "GIVE", "PUT", "OPEN", "CLOSE", "TURN", "USE", "WEAR", "MAKE", "SAY", "GO"];
const machineParts = [
  ["TAIL", "◌"], ["BLADE", "◢"], ["CRANK", "↻"], ["LID", "▱"],
  ["SWITCH", "ϟ"], ["FAUCET", "≋"], ["PLUG", "●"], ["SLEEVES", "⌇"],
] as const;

type StoryBeat = { through: number; goal: string; thread: string };

function currentBeat(beats: readonly StoryBeat[], stepIndex: number) {
  return beats.find((beat) => stepIndex <= beat.through) || beats.at(-1)!;
}

function StoryRibbon({ beat, className = "" }: { beat: StoryBeat; className?: string }) {
  return (
    <div className={`story-ribbon ${className}`}>
      <small>YOUR GOAL</small>
      <strong>{beat.goal}</strong>
      <p>{beat.thread}</p>
    </div>
  );
}

function verbStarters(stepIndex: number) {
  return Array.from({ length: 8 }, (_, index) => actionStarters[(stepIndex * 5 + index) % actionStarters.length]);
}

function checkoutProduct(answer: string) {
  const normalized = normalizeAnswer(answer);
  if (normalized.includes("BEAR CLAWS")) return "BEAR CLAWS";
  if (normalized.includes("MOUSSE")) return "MOUSSE";
  return "PIE";
}

function PuzzleWorkbench({ step, stepIndex, attempt, response, setResponse, wrongAttempt, resolved, className = "" }: StageProps & { className?: string }) {
  if (step.mode === "machine") {
    return (
      <div className={`puzzle-workbench machine-pad ${className} ${wrongAttempt ? "wrong" : ""}`} role="group" aria-label="Jack of all Traits controls">
        {machineParts.map(([part, glyph]) => (
          <button disabled={resolved} key={part} onClick={() => attempt(part === step.seed ? step.answer : part)} type="button">
            <span aria-hidden="true">{glyph}</span>
            <strong>{part}</strong>
          </button>
        ))}
      </div>
    );
  }

  const showBank = step.mode === "action";
  const placeholder = step.mode === "reply"
    ? "What do you say?"
    : step.mode === "transform" || step.mode === "spoonerism"
      ? "Write a new label…"
      : "What do you do?";

  return (
    <form className={`puzzle-workbench ${className} ${wrongAttempt ? "wrong" : ""}`} data-mode={step.mode} onSubmit={(event) => { event.preventDefault(); attempt(response); }}>
      {step.seed && (
        <div className="source-label" aria-label={`Current label: ${step.seed}`}>
          <small>ON THE LABEL</small>
          <div>{step.seed.split("").map((character, index) => <span className={character === " " ? "space" : ""} key={`${character}-${index}`}>{character === " " ? "·" : character}</span>)}</div>
        </div>
      )}
      <div className="answer-strip">
        <label>
          <span>{step.mode === "action" ? "YOUR ACTION" : step.mode === "reply" ? "YOUR REPLY" : "REPLACE WITH"}</span>
          <input autoComplete="off" autoCapitalize="characters" disabled={resolved} onChange={(event) => setResponse(event.target.value)} placeholder={placeholder} spellCheck={false} value={response} />
        </label>
        <button className="commit-answer" disabled={resolved || !response.trim()} type="submit">DO IT <span aria-hidden="true">→</span></button>
      </div>
      {showBank && (
        <div className="word-bank" aria-label="Move words">
          <small>VERBS</small>
          <div>
            {verbStarters(stepIndex).map((token) => <button disabled={resolved} key={token} onClick={() => setResponse(`${response}${response ? " " : ""}${token}`)} type="button">{token}</button>)}
            <button className="editing-token" disabled={resolved} onClick={() => setResponse(response.trim().split(/\s+/).slice(0, -1).join(" "))} type="button">UNDO</button>
            <button className="editing-token" disabled={resolved} onClick={() => setResponse("")} type="button">CLEAR</button>
          </div>
        </div>
      )}
    </form>
  );
}

const shoppingPlot = [
  { through: 1, objective: "Find a way through Dessert Aisle", thread: "In this store, changing a label changes the thing beneath it. Anything useful can go in your basket." },
  { through: 4, objective: "Work through the strange stock in Meets", thread: "Three troublesome things occupy the aisle. The relabeler is the only tool here; keep whatever the changed objects become." },
  { through: 6, objective: "Clear the British Aisle", thread: "A box boy's avalanche blocks the aisle. Beyond it, the boldly painted floor is crawling." },
  { through: 7, objective: "Help the new arrivals", thread: "The women are calling for their missing niece, Emily. One changed object in your basket still carries a little girl's blue ribbon." },
  { through: 13, objective: "Find the way past I'll Write", thread: "The stationery aisle contains several impossible objects and ends at a solid stone wall." },
  { through: 16, objective: "Open the hidden door", thread: "The fallen containers revealed the only route onward. Something on or around the old door keeps it shut." },
  { through: 20, objective: "Search the hidden stock and cellar", thread: "The passage has led to miscellaneous objects and a bare room downstairs. The relabeler still works here." },
  { through: 22, objective: "Stop the cereal murderer", thread: "His breath keeps you back. Even if you get close, the fangs remain." },
  { through: 24, objective: "Take one item through checkout", thread: "The store is quiet again. The register is staffed, but it still needs an affordable item, a cent, and tax." },
] as const;

const marketScenes = [
  { name: "Dessert", short: "DESSERT", image: "/market-dessert.jpg", focus: "50% 44%", recap: "The chocolate blockade became mousse, and the freezer surrendered a mathematical pie." },
  { name: "Meets", short: "MEETS", image: "/market-meets-unsolved.jpg", focus: "50% 52%", recap: "The strange stock became mints, a stake, and Emily in sausage form. The cereal attacker is still loose." },
  { name: "British", short: "BRITISH", image: "/market-british-unsolved.jpg", focus: "50% 70%", recap: "Pudding calmed the boxes; aunts found Emily; the reunited family opened the route onward." },
  { name: "I'll Write", short: "I'LL WRITE", image: "/market-write-unsolved.jpg", focus: "50% 58%", recap: "Flour bloomed, scent became spending money, and the stationery shelves yielded useful goods." },
  { name: "Hidden Door", short: "HIDDEN", image: "/market-hidden-unsolved.jpg", focus: "50% 50%", recap: "Quartz, locks, a door jamb, and the miscellaneous stock all changed. The cellar finally produced a seller." },
  { name: "Manicotti & Checkout", short: "FINALE", image: "/market-finale-unsolved.jpg", focus: "50% 48%", recap: "The cereal aisle and checkout are the last connected problem: survive the attacker, then complete one legal sale." },
] as const;

function marketSceneIndex(stepIndex: number) {
  if (stepIndex <= 1) return 0;
  if (stepIndex <= 4) return 1;
  if (stepIndex <= 7) return 2;
  if (stepIndex <= 13) return 3;
  if (stepIndex <= 20) return 4;
  return 5;
}

function marketSceneStyle(sceneIndex: number) {
  const scene = marketScenes[sceneIndex];
  return { "--market-image": `url(${scene.image})`, "--market-focus": scene.focus } as React.CSSProperties;
}

function shoppingCart(stepIndex: number) {
  const items: string[] = [];
  if (stepIndex >= 1) items.push("MOUSSE");
  if (stepIndex >= 2) items.push("PIE");
  if (stepIndex >= 3 && stepIndex < 22) items.push("MINTS");
  if (stepIndex >= 4 && stepIndex < 23) items.push("STAKE");
  if (stepIndex >= 5 && stepIndex < 8) items.push("BRATWURST");
  if (stepIndex >= 9) items.push("FLOWER");
  if (stepIndex >= 10) items.push("CENT");
  if (stepIndex >= 11) items.push("BEAR CLAWS");
  if (stepIndex >= 18) items.push("TAX RECEIPT");
  if (stepIndex >= 19) items.push("SALE SIGN");
  return items;
}

function ShoppingStage(props: StageProps) {
  const { step, stepIndex } = props;
  const plot = shoppingPlot.find((beat) => stepIndex <= beat.through) || shoppingPlot.at(-1)!;
  const cart = shoppingCart(stepIndex);
  const liveSceneIndex = marketSceneIndex(stepIndex);
  const [viewedSceneIndex, setViewedSceneIndex] = useState(liveSceneIndex);
  const viewedScene = marketScenes[viewedSceneIndex];
  const atLiveScene = viewedSceneIndex === liveSceneIndex;

  return (
    <div className="shopping-stage stage-shell">
      <div className="market-marquee"><span>PUNSTER FOOD HALL</span><b>ONE STORE · ONE IMPOSSIBLE ERRAND</b></div>
      <div className="market-explorer">
        <nav className="market-map" aria-label="Punster Food Hall aisles">
          <header><small>STORE DIRECTORY</small><strong>Punster Food Hall</strong><p>The yellow marker shows where you are. Cleared aisles remain open.</p></header>
          <ol>
            {marketScenes.map((scene, index) => {
              const locked = index > liveSceneIndex;
              const current = index === liveSceneIndex;
              return (
                <li key={scene.name}>
                  <button aria-current={current ? "location" : undefined} className={current ? "live" : index < liveSceneIndex ? "restored" : ""} disabled={locked} onClick={() => setViewedSceneIndex(index)} type="button">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{scene.short}</strong>
                    <small>{current ? "HERE" : locked ? "CLOSED" : "CLEARED"}</small>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <section className="market-visual" aria-label={atLiveScene ? `Live scene: ${step.scene}` : `Revisited scene: ${viewedScene.name}`}>
          <div className="market-art-frame" role="img" style={marketSceneStyle(viewedSceneIndex)} aria-label={`Illustrated ${viewedScene.name} aisle in Punster Food Hall`}>
            <div className="market-art-badge"><small>{atLiveScene ? "YOU ARE HERE" : "EARLIER"}</small><strong>{viewedScene.name}</strong></div>
            {atLiveScene && <div className="market-evidence"><small>{step.seed ? "LABEL" : "LOCATION"}</small><strong>{step.seed || step.scene}</strong></div>}
          </div>
          <div className={`market-dialogue ${atLiveScene ? "live" : "memory"}`}>
            <small>{atLiveScene ? step.scene : `${viewedScene.name} · CLEARED`}</small>
            <h2>{atLiveScene ? step.prompt : viewedScene.recap}</h2>
            {!atLiveScene && <p>You have already left this aisle behind.</p>}
          </div>
        </section>

        <aside className="market-casefile" aria-label="Current market story and inventory">
          <div className="market-mission"><small>YOUR ERRAND</small><strong>Buy one item.</strong><span>NEXT · {plot.objective}</span></div>
          <div className="market-thread"><small>WHAT YOU KNOW</small><p>{plot.thread}</p></div>
          <div className="market-cart"><small>IN YOUR BASKET</small><div>{cart.length ? cart.map((item) => <span key={item}>{item}</span>) : <em>EMPTY</em>}</div></div>
        </aside>
      </div>
      {atLiveScene ? <PuzzleWorkbench {...props} className="price-labels" /> : (
        <button className="return-live-market" onClick={() => setViewedSceneIndex(liveSceneIndex)} type="button">BACK TO {marketScenes[liveSceneIndex].short} <span aria-hidden="true">→</span></button>
      )}
    </div>
  );
}

const jacksPlot = [
  { through: 0, goal: "Discover what the strange machine does", thread: "The abandoned cabin contains one inscrutable contraption. Its exposed features invite careful experimentation." },
  { through: 4, goal: "Learn what the Jack can become", thread: "The first experiment sent a rabbit up the north trail. Test the remaining controls before following its tracks into the storm." },
  { through: 5, goal: "Follow the rabbit through the storm", thread: "The tested machine is in your hands, but wind is erasing the tracks. One unexplored feature may provide shelter." },
  { through: 7, goal: "Get past the keeper of the cold", thread: "The machine became a jacket, but an old man has frozen the path to the pond. One of the tested Jacks may change his mood." },
  { through: 11, goal: "Free the woman beneath the ice", thread: "The rabbit led you to a trapped mermaid. Breaking the ice is only the first part of the rescue." },
] as const;

function JacksStage(props: StageProps) {
  const { step, stepIndex } = props;
  const scene = step.scene.toLowerCase();
  const plot = currentBeat(jacksPlot, stepIndex);
  const machineMode = scene.includes("pond") || scene.includes("cold") || scene.includes("trail") ? "ice" : "workshop";
  return (
    <div className="jacks-stage stage-shell" data-machine={machineMode}>
      <div className="blueprint-grid" aria-hidden="true" />
      <div className="machine-readout">
        <span>JACK OF ALL TRAITS / {String(stepIndex + 1).padStart(2, "0")}</span>
        <b>{step.scene}</b>
      </div>
      <StoryRibbon beat={plot} className="jacks-story" />
      <div className="jack-machine">
        <div className="machine-light" />
        <div className="machine-window"><span aria-hidden="true">{machineMode === "ice" ? "❄" : "⚙"}</span></div>
        <div className="machine-slot" />
        <div className="machine-dial" />
      </div>
      <div className="machine-brief">
        <span>THE SITUATION</span>
        <h2>{step.prompt}</h2>
      </div>
      <PuzzleWorkbench {...props} className="machine-controls" />
    </div>
  );
}

const farmStops = ["Gate", "Barn", "Field", "Loft", "Forge", "Stable", "Road", "Market", "Sundown"];
const farmPlot = [
  { through: 4, goal: "Find tools in the farm's impossibilities", thread: "The inspector arrives at sundown. Start an evidence ledger: repair what you can and keep every object that may solve a later job." },
  { through: 8, goal: "Save the seed and build a plow", thread: "The birds threaten the last seed. A stone, a molehill, a grindstone, and old swords are the only resources left." },
  { through: 13, goal: "Plant a crop and reach the inspector", thread: "The field and plow are ready. The gift horse must break with tradition before it can pull anything to market." },
  { through: 14, goal: "Make one last market bargain", thread: "The inspector still wants livestock. Your silk purse contains one pretty penny, and the merchant's unseen offering sounds suspicious." },
  { through: 16, goal: "Finish the inspector's ledger", thread: "The bargain came home meowing, mice have the grain, and one animal still lacks the tail you saved." },
] as const;

function FarmStage(props: StageProps) {
  const { step, stepIndex } = props;
  const plot = currentBeat(farmPlot, stepIndex);
  const activeStop = farmStops.findIndex((stop) => new RegExp(`\\b${stop}\\b`, "i").test(step.scene));
  return (
    <div className="farm-stage stage-shell">
      <header className="farm-banner"><span>McCLEARY&apos;S</span><b>SAVE THE FARM</b></header>
      <StoryRibbon beat={plot} className="farm-story" />
      <div className="farm-board">
        <div className="farm-path" aria-label={`Current location: ${step.scene}`}>
          {farmStops.map((stop, index) => (
            <div className={index === activeStop ? "active" : index < activeStop || stepIndex > 12 ? "visited" : ""} key={stop}>
              <span>{["🚪", "🚜", "🌾", "🪜", "⚒️", "🐴", "🛣️", "🏪", "🌇"][index]}</span>
              <small>{stop}</small>
            </div>
          ))}
        </div>
        <div className="farm-card">
          <small>LEDGER {stepIndex + 1} / {props.chapter.steps.length} · {step.scene}</small>
          <h2>{step.prompt}</h2>
        </div>
      </div>
      <PuzzleWorkbench {...props} className="idiom-hand" />
    </div>
  );
}

const comedyPlot = [
  { through: 5, goal: "Get the cast onto the set", thread: "A studio spotlight has trapped you in a live 1950s sitcom. The EXIT sign will light only when you ‘kill the audience.’ First, answer the doors on cue." },
  { through: 14, goal: "Keep the audience laughing", thread: "Bob has settled into your favorite chair. The prop table, the laugh meter, and his remarkable patience are your way out." },
  { through: 15, goal: "Land the closing line", thread: "The audience is one laugh from finished. The last gag is staged under a surgical light." },
] as const;

function ComedyStage(props: StageProps) {
  const { step, stepIndex } = props;
  const plot = currentBeat(comedyPlot, stepIndex);
  const earned = props.chapter.steps.slice(0, stepIndex).reduce((sum, current) => sum + current.points, 0);
  const laugh = Math.round((earned / props.chapter.sourceMaxScore) * 100);
  return (
    <div className="comedy-stage stage-shell">
      <div className="studio-sign"><i /> <span>PUNSTER TELEVISION</span><b>ON AIR</b></div>
      <StoryRibbon beat={plot} className="comedy-story" />
      <div className="studio-set">
        <div className="curtain left" /><div className="curtain right" />
        <div className="spotlight" />
        <div className="stage-prop" aria-hidden="true">🎭</div>
        <div className="cue-monitor"><small>{step.scene}</small><h2>{step.prompt}</h2></div>
      </div>
      <div className="laugh-meter"><span>STUDIO LAUGHTER</span><div><i style={{ width: `${laugh}%` }} /></div><b>{laugh}%</b></div>
      <PuzzleWorkbench {...props} className="cue-cards" />
    </div>
  );
}

const manorRooms = ["Pharmacy", "Interior", "Kremlin", "Doldrums", "attic"];
const manorPlot = [
  { through: 3, goal: "Persuade the Interior to trade", thread: "The Manor locked you in until its inverted attic is right-side up. The adjoining room decorates itself and pays for good taste." },
  { through: 8, goal: "Build a harmless ticking parcel", thread: "The chair is useful, but the attic needs something that can turn a whole room. A hidden safe in the Kremlin may contain it." },
  { through: 12, goal: "Reach and open the Kremlin safe", thread: "A wound clock inside a closed box sounds alarming enough to dislodge the portrait. Keep the chair and clock key close." },
  { through: 13, goal: "Turn the Manor right-side up", thread: "You have taken a complete revolution from the safe. The inverted attic—and the sealed front door—are waiting." },
] as const;

function ManorStage(props: StageProps) {
  const { step, stepIndex } = props;
  const plot = currentBeat(manorPlot, stepIndex);
  return (
    <div className="manor-stage stage-shell">
      <div className="manor-title"><small>THE HONORED GUEST&apos;S</small><b>MANOR OF SPEAKING</b></div>
      <StoryRibbon beat={plot} className="manor-story" />
      <div className="manor-cutaway">
        {manorRooms.map((room, index) => (
          <div className={`room room-${index} ${step.scene.toLowerCase().includes(room.toLowerCase()) ? "active" : ""}`} key={room}>
            <span>{["⚗️", "🛋️", "🖼️", "🕰️", "🔄"][index]}</span><small>{room}</small>
          </div>
        ))}
        <div className="manor-player" style={{ "--walk": `${(stepIndex / (props.chapter.steps.length - 1)) * 100}%` } as React.CSSProperties}>◆</div>
      </div>
      <div className="manor-task"><span>{step.scene}</span><h2>{step.prompt}</h2></div>
      <PuzzleWorkbench {...props} className="object-actions" />
    </div>
  );
}

const towerPlot = [
  { through: 2, goal: "Follow the echo that stole your identity", thread: "The way home is locked. Two wrongly begun objects and a shining door are your only companions in the clearing." },
  { through: 8, goal: "Cross the river and find a guide", thread: "The clearing vanished behind the shore. Keep the surviving key while each repaired phrase opens the next piece of road." },
  { through: 11, goal: "Read the road to the old factory", thread: "The queen and the restored shepherd know where the echo went. Their directions are hidden in another broken phrase." },
  { through: 15, goal: "Prepare the climb to Cloud 673", thread: "The factory produced a hat and a way home. In the stock room, build a route upward—and whatever food or weapon the journey may need." },
  { through: 19, goal: "Drop the giant from his cloud", thread: "The giant carried your stolen identity above the beanstalk. Your first transformation is hidden inside his hat." },
  { through: 22, goal: "Recover what the echo stole", thread: "The giant has fallen into the stock room. Defeat him, then listen for your identity inside one final mangled phrase." },
  { through: 25, goal: "Repay your guide and return home", thread: "You are whole again. Feed the girl, return her to safety, and use the bicycle to retrace the long road." },
  { through: 26, goal: "Unlock the way home", thread: "You have returned to the original clearing. The one shiny key that survived the peas is still in your pocket." },
] as const;

function TowerStage(props: StageProps) {
  const { step, stepIndex } = props;
  const plot = currentBeat(towerPlot, stepIndex);
  const progress = (stepIndex / (props.chapter.steps.length - 1)) * 100;
  return (
    <div className="tower-stage stage-shell">
      <div className="paper-sky"><i className="cloud c1" /><i className="cloud c2" /><i className="sun" /></div>
      <div className="journey-line"><i style={{ width: `${progress}%` }} /><span style={{ left: `${progress}%` }}>✂</span></div>
      <StoryRibbon beat={plot} className="tower-story" />
      <div className="spoon-card">
        <small>{step.scene} · BEAT {stepIndex + 1}/{props.chapter.steps.length}</small>
        <span className="paper-object" aria-hidden="true">{step.mode === "spoonerism" ? "↔" : "✦"}</span>
        <h2>{step.prompt}</h2>
      </div>
      <PuzzleWorkbench {...props} className="word-ribbons" />
    </div>
  );
}

const mayorPlot = [
  { through: 3, goal: "Find the missing mayor", thread: "Mother Decree can restore Punster, but only the mayor may sign it. Gather anything in the square that can help you enter Town Hall." },
  { through: 4, goal: "Identify the politician in the bath", thread: "The missing mayor is trapped in plain sight. Name the political condition the bath has made literal." },
  { through: 8, goal: "Bring the mayor out of hiding", thread: "The mayor is back, but Town Hall is still holding a closet full of literal evidence." },
  { through: 13, goal: "Clean up the administration", thread: "The mayor will not face Town Hall while his skeleton, dirty linen, and lost nerve remain. Turn each cliché into a remedy." },
  { through: 15, goal: "Pass Mother Decree", thread: "The mayor is out, his secret is gone, and the public knows the truth. Restore his nerve and obtain the signature." },
  { through: 16, goal: "Claim your reward", thread: "Mother Decree is signed and Punster is free. The laurel branch you saved in the square has finally earned its purpose." },
] as const;

function MayorStage(props: StageProps) {
  const { step, stepIndex } = props;
  const plot = currentBeat(mayorPlot, stepIndex);
  const earned = props.chapter.steps.slice(0, stepIndex).reduce((sum, current) => sum + current.points, 0);
  const approval = Math.round((earned / props.chapter.sourceMaxScore) * 100);
  return (
    <div className="mayor-stage stage-shell">
      <div className="campaign-stripe"><span>PUNSTER NEEDS YOU</span><b>RESTORE ORDER TO WORDS</b></div>
      <StoryRibbon beat={plot} className="mayor-story" />
      <div className="town-hall">
        <div className="columns" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="civic-seal"><span aria-hidden="true">{step.icon}</span><small>{step.scene}</small></div>
        <div className="mayor-brief"><span>CASE FILE {String(stepIndex + 1).padStart(2, "0")}</span><h2>{step.prompt}</h2></div>
      </div>
      <div className="approval"><span>LINGUISTIC ORDER</span><div><i style={{ width: `${approval}%` }} /></div><b>{approval}%</b></div>
      <PuzzleWorkbench {...props} className="ballot-options" />
    </div>
  );
}

function ChapterStage(props: StageProps) {
  switch (props.chapter.id) {
    case "shopping": return <ShoppingStage {...props} />;
    case "jacks": return <JacksStage {...props} />;
    case "farm": return <FarmStage {...props} />;
    case "comedy": return <ComedyStage {...props} />;
    case "manor": return <ManorStage {...props} />;
    case "tower": return <TowerStage {...props} />;
    case "mayor": return <MayorStage {...props} />;
    default: return null;
  }
}

function Cover({ onEnter, hasProgress }: { onEnter: () => void; hasProgress: boolean }) {
  return (
    <main className="cover-screen" id="main-content">
      <div className="cover-noise" aria-hidden="true" />
      <div className="cover-word head-word">HEAD</div>
      <div className="cover-word tail-word">TAIL</div>
      <div className="cover-content">
        <div className="cover-copy">
          <span className="eyebrow">A WORDPLAY ADVENTURE IN SEVEN ACTS</span>
          <h1><i>Nord</i> and <i>Bert</i><small>couldn&apos;t make</small><b>head <em>or</em> tail</b><small>of it</small></h1>
          <p>Punster has come unglued. Fix the town by changing what words mean—one visual puzzle at a time.</p>
          <button className="enter-punster" onClick={onEnter} type="button">
            <span>{hasProgress ? "CONTINUE YOUR CASE" : "ENTER PUNSTER"}</span><b aria-hidden="true">→</b>
          </button>
          <div className="cover-details"><span>{chapters.length} CASES</span><span>{sourceScoreTotal} POINTS</span><span>AUTOSAVES</span><span>ORIGINAL: JEFF O&apos;NEILL · INFOCOM, 1987</span></div>
        </div>
        <figure className="cover-art">
          <Image alt="An impossible illustrated Punster where a chocolate moose becomes mousse, locks become lox, and a Jack-of-all-trades machine waves from the grocery aisle" height={1024} priority src="/punster-cover-art.jpg" width={1536} />
          <figcaption>In Punster, the right word changes the world.</figcaption>
        </figure>
        <footer className="cover-credit" aria-label="Original game credit and graphical edition responsibility">
          <span><b>ORIGINAL GAME</b> <cite>Nord and Bert Couldn&apos;t Make Head or Tail of It</cite>, written by Jeff O&apos;Neill and published by Infocom in 1987.</span>
          <span><b>THIS EDITION</b> An unofficial graphical adaptation created with OpenAI Codex. All adaptation, transcription, answer-recognition, artwork, interface, and software errors are ours—not the original game&apos;s.</span>
        </footer>
      </div>
    </main>
  );
}

function ChapterMap({ progress, onOpen, onReset }: { progress: Progress; onOpen: (id: string) => void; onReset: () => void }) {
  const validIds = new Set(chapters.map((chapter) => chapter.id));
  const mayorUnlocked = preMayorIds.every((id) => progress.completed.includes(id));
  const solvedCount = progress.completed.filter((id) => validIds.has(id)).length;
  const solvedBeforeMayor = preMayorIds.filter((id) => progress.completed.includes(id)).length;
  const solvedPoints = chapters.reduce((sum, chapter) => {
    const currentStep = Math.min(progress.steps[chapter.id] || 0, chapter.steps.length);
    return sum + chapter.steps.slice(0, currentStep).reduce((chapterSum, step) => chapterSum + step.points, 0);
  }, 0);

  return (
    <main className="chapter-map" id="main-content">
      <header className="map-header">
        <div className="mini-title"><span>N</span><div><b>NORD &amp; BERT</b><small>PUNSTER RESTORATION OFFICE</small></div></div>
        <div className="overall-progress" aria-label={`${solvedPoints} of ${sourceScoreTotal} points recovered`}>
          <div style={{ "--progress": `${(solvedPoints / sourceScoreTotal) * 360}deg` } as React.CSSProperties}><b>{solvedCount}</b><span>/{chapters.length}</span></div>
          <p><b>{solvedPoints} / {sourceScoreTotal} points recovered</b><small>{solvedCount === chapters.length ? "Punster restored" : "Choose any open case"}</small></p>
        </div>
        <button className="reset-progress" onClick={onReset} type="button">RESET CASES</button>
      </header>

      <section className="map-intro">
        <span>THE CASE BOARD</span>
        <h1>Seven ways words can go wrong.</h1>
        <p>{solvedCount === chapters.length ? "All seven cases are closed. Punster keeps its jokes—and its citizens keep their footing." : "The first six cases may be solved in any order. Their passwords unlock the Town Hall finale."}</p>
      </section>

      <section className="chapter-grid" aria-label="Game chapters">
        {chapters.map((chapter) => {
          const locked = chapter.id === "mayor" && !mayorUnlocked;
          const completed = progress.completed.includes(chapter.id);
          const currentStep = Math.min(progress.steps[chapter.id] || 0, chapter.steps.length);
          const percent = Math.round((currentStep / chapter.steps.length) * 100);
          return (
            <button
              className={`chapter-card card-${chapter.id} ${completed ? "completed" : ""} ${locked ? "locked" : ""}`}
              data-chapter={chapter.id}
              disabled={locked}
              key={chapter.id}
              onClick={() => onOpen(chapter.id)}
              type="button"
            >
              <span className="card-number">{String(chapter.number).padStart(2, "0")}</span>
              <div className="card-art" aria-hidden="true">
                <b>{chapter.wordplay}</b>
              </div>
              <div className="card-copy">
                <small>{chapter.format}</small>
                <h2>{chapter.shortTitle}</h2>
                <p>{locked ? `Recover ${preMayorIds.length - solvedBeforeMayor} more password${preMayorIds.length - solvedBeforeMayor === 1 ? "" : "s"} to unlock.` : chapter.description}</p>
              </div>
              <div className="card-progress"><i style={{ width: `${percent}%` }} /><span>{completed ? "CASE CLOSED" : locked ? "LOCKED" : currentStep ? `${percent}% RESTORED` : "OPEN CASE"}</span></div>
              {completed && <span className="case-stamp">SOLVED</span>}
            </button>
          );
        })}
      </section>

      <footer className="map-footer">
        <p><b>HOW TO PLAY</b> Inspect each scene, then type what you say or do. Open CLUE only when you want a hint.</p>
        <p><b>ORIGINAL GAME</b> <cite>Nord and Bert Couldn&apos;t Make Head or Tail of It</cite>, written by Jeff O&apos;Neill and published by Infocom in 1987.</p>
        <p><b>THIS EDITION</b> Unofficial; created with OpenAI Codex. Any adaptation, transcription, answer-recognition, artwork, interface, or software error is ours—not the original game&apos;s. Progress stays on this device.</p>
      </footer>
    </main>
  );
}

function GameChapter({ chapter, progress, onBack, onProgress }: {
  chapter: Chapter;
  progress: Progress;
  onBack: () => void;
  onProgress: (chapter: Chapter, nextStep: number, complete: boolean, solvedStep?: { index: number; answer: string }) => void;
}) {
  const initialStep = Math.min(progress.steps[chapter.id] || 0, chapter.steps.length - 1);
  const [stepIndex, setStepIndex] = useState(initialStep);
  const [response, setResponse] = useState("");
  const [wrongAttempt, setWrongAttempt] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [hintOpen, setHintOpen] = useState(false);
  const [finished, setFinished] = useState(progress.completed.includes(chapter.id));
  const [briefingOpen, setBriefingOpen] = useState(initialStep === 0 && !progress.completed.includes(chapter.id));
  const [resolved, setResolved] = useState(false);
  const [solvedChoice, setSolvedChoice] = useState("");
  const step = chapter.steps[stepIndex];
  const saleProduct = chapter.id === "shopping" && step.answer === "BUY PIE"
    ? checkoutProduct(progress.answers.shopping?.[String(stepIndex - 1)] || "PIE")
    : null;
  const stageStep = saleProduct
    ? { ...step, prompt: `At checkout, the ${saleProduct.toLowerCase()} rests on the SALE sign. The register reads 1¢ PLUS TAX. The seller waits.` }
    : step;
  const revealAnswer = chapter.id === "shopping" && step.scene === "Checkout" && solvedChoice
    ? normalizeAnswer(solvedChoice)
    : step.answer;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [stepIndex]);

  function attempt(choice: string) {
    if (resolved) return;
    if (chapter.id === "shopping" && step.answer === "BUY PIE" && isCorrectAnswer(step, choice)) {
      const saleAnswer = progress.answers.shopping?.[String(stepIndex - 1)];
      const expected = checkoutProduct(saleAnswer || "PIE");
      const chosen = checkoutProduct(choice);
      if (expected !== chosen) {
        setWrongAttempt(true);
        setMessage("The clerk shakes her head. “That isn't the item on sale.”");
        window.setTimeout(() => setWrongAttempt(false), 500);
        return;
      }
    }
    if (!isCorrectAnswer(step, choice)) {
      setWrongAttempt(true);
      setMessage(step.mode === "machine"
        ? "The machine rattles, then settles back as it was."
        : step.mode === "transform" || step.mode === "spoonerism"
          ? "The label shivers, then settles back unchanged."
          : step.mode === "reply"
            ? "No one responds."
            : "Nothing changes. If you meant the right action, this edition may have missed your phrasing.");
      window.setTimeout(() => setWrongAttempt(false), 500);
      return;
    }
    setWrongAttempt(false);
    setMessage(null);
    setHintOpen(false);
    setSolvedChoice(choice);
    setResolved(true);
  }

  function continueAfterSolve() {
    if (stepIndex === chapter.steps.length - 1) {
      setFinished(true);
      setResolved(false);
      onProgress(chapter, chapter.steps.length, true, { index: stepIndex, answer: solvedChoice });
      return;
    }
    const next = stepIndex + 1;
    setStepIndex(next);
    setResponse("");
    setResolved(false);
    onProgress(chapter, next, false, { index: stepIndex, answer: solvedChoice });
  }

  function resetChapter() {
    setStepIndex(0);
    setResponse("");
    setFinished(false);
    setBriefingOpen(true);
    setResolved(false);
    setSolvedChoice("");
    setMessage(null);
    onProgress(chapter, 0, false);
  }

  return (
    <main className={`game-screen theme-${chapter.id} ${resolved ? "step-resolved" : ""}`} id="main-content">
      <header className="game-bar">
        <button className="back-to-map" onClick={onBack} type="button"><span aria-hidden="true">←</span> CASE BOARD</button>
        <div className="chapter-identity"><small>CASE {String(chapter.number).padStart(2, "0")} · {chapter.wordplay}</small><b>{chapter.title}</b></div>
        <div className={`step-count ${briefingOpen ? "briefing-count" : ""}`}>{briefingOpen ? <span>START</span> : <><span>{stepIndex + 1}</span><i>/</i><b>{chapter.steps.length}</b></>}</div>
        <button className="hint-button" aria-expanded={hintOpen} disabled={briefingOpen} onClick={() => setHintOpen(!hintOpen)} type="button">{briefingOpen ? "CASE FILE" : hintOpen ? "CLOSE CLUE" : "CLUE"}</button>
      </header>
      <div className="progress-rail" aria-hidden="true"><i style={{ width: briefingOpen ? "0%" : `${((stepIndex + (finished ? 1 : 0)) / chapter.steps.length) * 100}%` }} /></div>

      {briefingOpen ? <CaseBriefing chapter={chapter} onBegin={() => setBriefingOpen(false)} /> : <ChapterStage key={`${chapter.id}-${stepIndex}`} chapter={chapter} step={stageStep} stepIndex={stepIndex} attempt={attempt} response={response} resolved={resolved} setResponse={setResponse} wrongAttempt={wrongAttempt} />}

      {!briefingOpen && hintOpen && (
        <aside className="hint-drawer" aria-label="Puzzle clue">
          <span>CLUE {stepIndex + 1}</span>
          <p>{step.clue || (chapter.id === "tower" ? "Say both phrases aloud. Keep the vowel sounds; trade the first consonant sounds." : `Look again at ${step.scene}.`)}</p>
        </aside>
      )}
      <div className={`game-message ${message ? "visible" : ""}`} aria-live="polite"><span>{message}</span></div>

      {resolved && (
        <section
          aria-labelledby="solve-title"
          aria-live="assertive"
          aria-modal="true"
          className={`solve-reveal ${chapter.id === "shopping" ? "shopping-reveal" : ""}`}
          role="dialog"
          style={chapter.id === "shopping" ? marketSceneStyle(marketSceneIndex(stepIndex)) : undefined}
        >
          <div className="solve-burst" aria-hidden="true"><span>{step.icon}</span><i>✦</i><i>✦</i><i>✦</i></div>
          <div className="solve-copy">
            <small>{step.points ? `+${step.points} POINT${step.points === 1 ? "" : "S"}` : "PASSAGE OPEN"}</small>
            <h2 id="solve-title">{step.mode === "machine" ? "The Jack changes." : step.seed ? "The label changes." : "Done."}</h2>
            {step.seed && step.mode !== "machine" ? (
              <div className="word-reveal"><span>{step.seed}</span><b aria-hidden="true">→</b><strong>{revealAnswer}</strong></div>
            ) : (
              <div className="word-reveal single"><small>{step.mode === "reply" ? "YOU SAID" : step.mode === "machine" ? "CONTROL" : "YOU DID"}</small><strong>{revealAnswer}</strong></div>
            )}
            <p>{step.result}</p>
          </div>
          <button onClick={continueAfterSolve} type="button">{stepIndex === chapter.steps.length - 1 ? "CLOSE CASE" : "CONTINUE"}<span aria-hidden="true">→</span></button>
        </section>
      )}

      {finished && (
        <div className="completion-overlay" role="dialog" aria-modal="true" aria-labelledby="completion-title">
          <div className="completion-card">
            <span>CASE {String(chapter.number).padStart(2, "0")} CLOSED</span>
            <h2 id="completion-title">{chapter.id === "mayor" ? "Punster is restored." : `${chapter.shortTitle} is solved.`}</h2>
            <p>{caseClosure[chapter.id]}</p>
            <div className="password-slip"><small>{chapter.id === "mayor" ? "CIVIC HONOR" : "TOWN HALL PASSWORD"}</small><b>{chapter.password}</b></div>
            <button onClick={onBack} type="button">RETURN TO CASE BOARD <span aria-hidden="true">→</span></button>
            <button className="replay-chapter" onClick={resetChapter} type="button">PLAY THIS CASE AGAIN</button>
          </div>
        </div>
      )}
    </main>
  );
}

export default function NordAndBert() {
  const [showCover, setShowCover] = useState(true);
  const [activeChapter, setActiveChapter] = useState<string | null>(null);
  const [progress, setProgress] = useState<Progress>(EMPTY_PROGRESS);

  useEffect(() => {
    let restoreTimer: number | undefined;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const restored = JSON.parse(saved) as Partial<Progress>;
        const validIds = new Set(chapters.map((chapter) => chapter.id));
        restoreTimer = window.setTimeout(() => setProgress({
          completed: Array.isArray(restored.completed) ? restored.completed.filter((id) => validIds.has(id)) : [],
          steps: restored.steps && typeof restored.steps === "object" ? restored.steps : {},
          answers: restored.answers && typeof restored.answers === "object" ? restored.answers : {},
        }), 0);
      }
    } catch {
      // A private browsing policy can disable storage; play still works in memory.
    }
    return () => {
      if (restoreTimer !== undefined) window.clearTimeout(restoreTimer);
    };
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && activeChapter) setActiveChapter(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeChapter]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [activeChapter, showCover]);

  const hasProgress = useMemo(() => progress.completed.length > 0 || Object.values(progress.steps).some(Boolean), [progress]);

  function saveProgress(next: Progress) {
    setProgress(next);
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* keep in memory */ }
  }

  function updateProgress(chapter: Chapter, nextStep: number, complete: boolean, solvedStep?: { index: number; answer: string }) {
    const completed = complete
      ? Array.from(new Set([...progress.completed, chapter.id]))
      : progress.completed.filter((id) => id !== chapter.id);
    const chapterAnswers = nextStep === 0
      ? {}
      : { ...(progress.answers[chapter.id] || {}), ...(solvedStep ? { [String(solvedStep.index)]: solvedStep.answer } : {}) };
    saveProgress({
      completed,
      steps: { ...progress.steps, [chapter.id]: nextStep },
      answers: { ...progress.answers, [chapter.id]: chapterAnswers },
    });
  }

  function resetAll() {
    if (!window.confirm(`Reset all ${chapters.length} cases and erase the saved progress on this device?`)) return;
    saveProgress(EMPTY_PROGRESS);
  }

  if (showCover) return <Cover hasProgress={hasProgress} onEnter={() => setShowCover(false)} />;

  const chapter = activeChapter ? getChapter(activeChapter) : undefined;
  if (chapter) return <GameChapter key={chapter.id} chapter={chapter} progress={progress} onBack={() => setActiveChapter(null)} onProgress={updateProgress} />;
  return <ChapterMap progress={progress} onOpen={setActiveChapter} onReset={resetAll} />;
}
