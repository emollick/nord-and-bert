export type PuzzleMode = "transform" | "action" | "reply" | "machine" | "spoonerism";

export type PuzzleStep = {
  scene: string;
  prompt: string;
  answer: string;
  accepted: string[];
  result: string;
  icon: string;
  mode: PuzzleMode;
  points: number;
  seed?: string;
  clue?: string;
};

export type Chapter = {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  wordplay: string;
  format: string;
  description: string;
  password: string;
  sourceMaxScore: number;
  steps: PuzzleStep[];
};

function puzzle(
  scene: string,
  prompt: string,
  answer: string,
  result: string,
  icon: string,
  mode: PuzzleMode = "action",
  points = 1,
  accepted: string[] = [],
  seed?: string,
  clue?: string,
): PuzzleStep {
  return { scene, prompt, answer, accepted, result, icon, mode, points, seed, clue };
}

const sourceChapters: Chapter[] = [
  {
    id: "shopping",
    number: 1,
    title: "The Shopping Bizarre",
    shortTitle: "Shopping Bizarre",
    wordplay: "Homophones",
    format: "Living supermarket diorama",
    description: "Closing time locks you inside a mislabeled market. Restore the aisles and make one legal purchase.",
    password: "SUPER SAVER",
    sourceMaxScore: 22,
    steps: [
      puzzle("Dessert Aisle", "An imposing adult MOOSE, dark chocolate from hoof to antler, stands chewing its thick brown cud and blocking the narrow aisle.", "MOUSSE", "The big chocolate lug downsizes into delicate mousse. The freezer door is clear now, and numbers glint inside instead of goodies.", "🫎", "transform", 1, [], "MOOSE", "The relabeler preserves the sound. What else could a chocolate moose be?"),
      puzzle("Dessert Aisle", "With the animal gone, you can see into the freezer. The number 22 is frozen over the number 7.", "PIE", "The fraction survives a deafening bout of number-crunching and comes out as pie. You add the unexpected dessert to your cart and follow a crash toward Meets.", "π", "transform", 1, [], "22 / 7", "Say the famous ratio's name aloud, then stock it in a grocery store."),
      puzzle("Meets", "A heavy stone bowl holds a mound of MINCE. It has set so hard that a fork will not leave a mark.", "MINTS", "The mince rattles apart into a spill of white breath mints. You pocket them as another cereal box tears open in Manicotti.", "🥣", "transform", 1, [], "MINCE", "Say MINCE aloud. Which grocery item has almost exactly the same sound?"),
      puzzle("Meets", "Beside the empty bowl, a thick STEAK lies on butcher paper. It is so tough that the butcher's knife has bent against it.", "STAKE", "The steak hisses, blackens, and draws itself into a sharp wooden stake. You take it. The fanged stranger backs around the corner.", "🥩", "transform", 1, [], "STEAK", "Keep the sound of STEAK but change what kind of object it names."),
      puzzle("Meets", "The last occupant of the aisle is a little girl kicking the shelves and screaming at everyone who comes near. Her ribbon reads WORST BRAT.", "BRATWURST", "The words on the ribbon twist around. Where the worst brat stood, a bratwurst rolls to a stop—still wearing the ribbon.", "🎀", "transform", 1, [], "WORST BRAT", "Read the two words on her ribbon together and listen before respelling them."),
      puzzle("British Aisle", "The next aisle is impassable. A box boy keeps heaping cartons beneath a sign marked PUTTING SECTION; every box you move is immediately put back.", "PUDDING SECTION", "The boxes whirl like a tiny storm. When calm returns, the Putting Section has become a Pudding Section, with desserts stacked neatly and the floor visible again.", "📦", "transform", 1, ["PUDDING"], "PUTTING SECTION", "The sign belongs in a British grocery aisle. What similar-sounding section would make sense there?"),
      puzzle("British Aisle", "With the boxes shelved, a colony of ANTS crawls in a patient line down the boldly painted floor.", "AUNTS", "Instantly, the little creatures become big creatures: a line of British aunts calling for their missing niece Emily.", "🐜", "transform", 1, [], "ANTS", "Make the little creatures into big creatures without changing the sound."),
      puzzle("British Aisle", "The new arrivals call, “Emily!” and search every shelf. In your cart, the sausage from Meets is still wrapped in a ribbon identifying the WORST BRAT.", "GIVE WORST BRAT TO AUNTS", "The sausage sprouts legs—shattering the myth about sugar, spice, and everything nice—and Emily sprints into the waiting hands of her aunts. The family clears the route to I'll Write.", "🌭", "action", 1, ["GIVE BRAT TO AUNTS", "GIVE THE WORST BRAT TO THE AUNTS"], undefined, "The ribbon identifies someone the aunts are looking for; the sausage is only her current form."),
      puzzle("I'll Write", "Powdery white FLOUR has spilled into a low dune alongside the shelves.", "FLOWER", "The flour drifts away like desert sand and leaves one living flower behind. Something invisible and fragrant shimmers in its center.", "🌾", "transform", 1, [], "FLOUR", "Keep the sound of FLOUR and change the kind of thing it names."),
      puzzle("I'll Write", "Inside the new blossom is something you can smell but cannot hold: a wonderful SCENT.", "CENT", "You can hear it: the penny drops. The wonderful scent is now a cent you can actually hold, while the flower remains in your cart.", "🌸", "transform", 1, [], "SCENT", "Keep the sound, but make the invisible thing tangible."),
      puzzle("I'll Write", "A brittle yellowing BEAR CLAUSE reads: ‘The right of the people to keep and arm Bears shall not be infringed.’", "BEAR CLAWS", "The brittle bear clause dries up and blows away. In its place: bear claws—the food, thankfully, though the pastries still look menacing.", "§", "transform", 1, [], "BEAR CLAUSE", "The oddly armed bears make the clause worth saying aloud."),
      puzzle("I'll Write", "A huge block marked STATIONARY occupies an entire shelf. It will not move.", "STATIONERY", "The immovable block becomes bundled reams of stationery. They settle harmlessly onto the proper shelf.", "📄", "transform", 1, [], "STATIONARY", "The room is called I'll Write. Keep the sound and correct what belongs here."),
      puzzle("I'll Write", "A wall of lavender, blue, and pearly QUARTZ seals off the far end of the aisle. No door is visible, and the stone is hard as rock.", "QUARTS", "The surface crumbles into a floor-to-ceiling stack of generic containers, each plainly labeled QUART. A brass doorknob flashes between them.", "💎", "transform", 1, [], "QUARTZ", "Say the rock's name as if the grocery stocked containers instead."),
      puzzle("I'll Write", "The stone wall is now a swaying stack of QUART containers. A brass doorknob flashes briefly through a gap, then disappears again.", "KNOCK DOWN THE QUARTS", "The stack weaves sideways like a drunk, then tumbles down in a short, rumbling avalanche. Behind it stands a door lined with locks.", "🧱", "action", 1, ["PUSH THE QUARTS", "KNOCK OVER THE QUARTS"], undefined, "The barrier is no longer rock. Treat the containers like a physical stack."),
      puzzle("Hidden Door", "Behind the fallen containers is a door armored with dozens of different LOCKS. There is no keyhole you can reach and no key in the store.", "LOX", "Smoke issues from every lock as the collection turns into smoked salmon. The door is now thoroughly loxed—but still covered.", "🔒", "transform", 1, [], "LOCKS", "The grocery version of LOCKS belongs beside cream cheese."),
      puzzle("Hidden Door", "Smoke clears. The door is now plastered with warm slices of smoked salmon. It is loxed in a new sense, and it is still physically shut.", "REMOVE THE LOX", "You gather up the salmon and un-lox the door. When you pull the handle, the frame itself holds fast.", "🐟", "action", 0, ["TAKE THE LOX"], undefined, "The transformation changed the obstruction; it did not take the obstruction off the door."),
      puzzle("Hidden Door", "With the salmon gathered, the door still refuses to swing. Its wooden JAMB is squeezed hard against the frame.", "JAM", "The outline of the door smokes. Hot strawberry jam oozes from the jamb and pools on the floor, freeing the door to the cellar stairs.", "🚪", "transform", 1, [], "JAMB", "One silent letter separates the tight frame from something sold in jars."),
      puzzle("Musselaneous", "On the miscellaneous shelf is a plain open box of brightly colored TACKS.", "TAX", "The tacks flatten into tax and print themselves onto the receipt. Somewhere, a cash register gives one approving ring.", "📌", "transform", 1, [], "TACKS", "Keep the sound of TACKS but make it something a shop might collect."),
      puzzle("Musselaneous", "A large rainbow-colored SAIL sits folded up and wrapped in stubborn plastic.", "SALE", "The sail becomes a SALE sign. Prices tumble, and another distant register bell rings.", "⛵", "transform", 1, [], "SAIL", "Keep the sound of SAIL but make it something a shop might announce."),
      puzzle("Musselaneous", "A heap of spoiled MUSSELS oozes glop beneath the shelf. The shells are too hard to open.", "MUSCLES", "You undergo a Hulkian transformation: fabric rips, buttons pop, and the mussels become your muscles—the whole bit.", "🐚", "transform", 1, [], "MUSSELS", "Keep the sound of MUSSELS but make the result part of you."),
      puzzle("Cellar", "Beyond the freed door, rickety stairs descend into the market's bare CELLAR.", "SELLER", "The cellar spins; its four walls close around you. When the room opens again, a woman in a store uniform stands where the room was. She heads for checkout.", "🧱", "transform", 1, [], "CELLAR", "Keep the sound of CELLAR but make the result a person."),
      puzzle("Aisle of Manicotti", "Back in Manicotti, the fanged cereal murderer turns toward you. His breath hits like a wall and drives you away before you can get close.", "GIVE MINTS TO VAMPIRE", "The vampire accepts the mints. His breath is no longer a defensive weapon, and you can finally stand within arm's reach.", "🧛", "action", 0, ["GIVE THE MINTS TO THE VAMPIRE", "GIVE MINTS TO MURDERER"], undefined, "Review what survived in your cart. One small item addresses breath rather than fangs."),
      puzzle("Aisle of Manicotti", "You can approach now. The pallid man is still biting through cereal boxes, and a pulse beats visibly beneath his tuxedo.", "KILL VAMPIRE WITH STAKE", "The stake lands; the cereal murderer collapses, then vanishes in a puff of pale blue smoke. The store falls quiet at last.", "🗡️", "action", 1, ["USE STAKE ON VAMPIRE", "KILL MURDERER WITH STAKE"], undefined, "The other useful thing from Meets is pointed and charred."),
      puzzle("Checkout", "The register is staffed and accepts your coin and tax, but every product still scans as unaffordable. Your rainbow SALE sign lies flat on the counter beside the goods in your cart.", "PUT PIE ON SALE", "Your chosen product now rests physically on the SALE sign. The register immediately marks that same item as affordable.", "🏷️", "action", 0, ["PUT THE PIE ON THE SALE", "PUT MOUSSE ON SALE", "PUT THE MOUSSE ON THE SALE", "PUT BEAR CLAWS ON SALE", "PUT THE BEAR CLAWS ON THE SALE"], undefined, "The sign can behave like a surface as well as an announcement."),
      puzzle("Checkout", "The seller points from the product resting on the SALE sign to the register. The display reads 1¢ PLUS TAX and waits for a transaction.", "BUY PIE", "You hand over the cent and the tax. The seller bags the same bargain you placed on sale and names you a Super Saver.", "🧾", "action", 1, ["BUY THE PIE", "PURCHASE PIE", "BUY MOUSSE", "BUY THE MOUSSE", "PURCHASE MOUSSE", "BUY BEAR CLAWS", "BUY THE BEAR CLAWS", "PURCHASE BEAR CLAWS"], undefined, "Use the ordinary transaction verb on the exact product you put on the sign."),
    ],
  },
  {
    id: "jacks",
    number: 2,
    title: "Playing Jacks",
    shortTitle: "Playing Jacks",
    wordplay: "The many Jacks",
    format: "One persistent transforming machine",
    description: "A summer freeze leads to an abandoned cabin, a many-purpose machine, and a cry for help up north.",
    password: "JACKSTER",
    sourceMaxScore: 11,
    steps: [
      puzzle("The House That Jack Built", "A deserted cabin holds one thing: a squarish cloth contraption with a fur tuft, metal edge, crank, switch, faucet, and sleeves. A brass plate calls it the JACK OF ALL TRAITS. The tuft twitches when you reach toward it.", "PULL TAIL", "The tuft stretches into a tail and the machine gives birth to a jackrabbit. It stamps once, then bolts through the open door and up the north trail. The machine folds quietly back into shape.", "🐇", "machine", 1, ["PULL THE TAIL", "PULL FUR"], "TAIL", "Try the part that most resembles the back end of an animal."),
      puzzle("The House That Jack Built", "The rabbit is gone, but you will need this machine to follow it. One long metal edge sits in a hinge like the blade of a folding tool.", "OPEN BLADE", "The edge snaps out: jackknife. The other traits vanish until you fold the blade safely back, and then the whole machine returns. One trait learned.", "🔪", "machine", 1, ["PULL BLADE", "OPEN KNIFE"], "BLADE", "A hinged metal edge is meant to open."),
      puzzle("The House That Jack Built", "The trail outside disappears into gathering snow. Before carrying an unknown contraption into it, test the hand crank jutting from one side.", "TURN CRANK", "A plunkety tune rises. The contraption becomes a jack-in-the-box and a jester springs out, grinning. He bows himself back under the lid; the controls return.", "🤡", "machine", 1, ["CRANK"], "CRANK", "Use the control that starts a hand-powered mechanism."),
      puzzle("The House That Jack Built", "A black electrical switch is the next unexplained control. The floorboards beneath the machine are solid enough to survive a brief test.", "FLIP SWITCH", "Rata-tat-tat! The machine becomes a jackhammer and bucks across the cabin. You release the switch just before it reaches the wall; the Jack of all Traits reappears, none the worse for demolition.", "🔨", "machine", 1, ["TURN ON SWITCH", "PUSH SWITCH"], "SWITCH", "Electric controls often have only two positions."),
      puzzle("The House That Jack Built", "A faucet remains. There are no pipes in the cabin, yet steam curls from its spout. The rabbit's tracks outside are already filling with snow.", "TURN FAUCET", "Hot water roars from nowhere and the room becomes a bubbling Jacuzzi. A plug lifts itself with the last gurgle; the water drains, the machine returns, and you hurry after the rabbit with four useful Jacks in mind.", "🫧", "machine", 1, ["OPEN FAUCET"], "FAUCET", "See whether this impossible plumbing really works."),
      puzzle("The North Trail", "Beyond the cabin, sky, trees, and rabbit tracks vanish into one sheet of white. The Jack's loose sleeves flap in a wind that cuts through your clothes.", "WEAR SLEEVES", "The contraption wraps around you as a snug jacket. Sheltered from the wind, you can follow the faint tracks toward a hunched old man barring the path to a frozen pond.", "🧥", "machine", 1, ["PUT ON SLEEVES"], "SLEEVES", "These are the only parts meant to be worn."),
      puzzle("All Whiteness and Cold", "The old man raps his stick and the trail freezes behind you. Icicles hang from his beard; when he leans close, the cold nips your nose. Which Jack have you met?", "JACK FROST", "“At last,” he creaks, pleased to be recognized. Jack Frost is less pleased when the familiar machine wriggles out of your jacket and exposes its controls.", "❄️", "reply", 1, [], undefined, "Name the Jack traditionally blamed for winter's bite."),
      puzzle("All Whiteness and Cold", "Jack Frost will not let you reach the pond. The blade and hammer only make him colder and angrier. One trait produced a face incapable of keeping a straight one.", "TURN CRANK", "The jester boings up and winks. Jack Frost's frozen frown cracks into helpless laughter; color rushes into his cheeks and the blocked trail thaws beneath his feet.", "🤡", "machine", 1, ["CRANK"], "CRANK", "Recall the incarnation with the grinning performer."),
      puzzle("Frozen Pond", "The rabbit waits beside a scraped circle in the frost. Beneath two inches of ice, a woman with a fish's tail pounds soundlessly against the surface. You need the Jack that can break a road through stone.", "FLIP SWITCH", "The jackhammer roars around the circle. Ice flies, the machine snaps back, and a blue mermaid drags herself onto the pond—free of the ice, but trembling violently.", "🧜‍♀️", "machine", 1, ["TURN ON SWITCH"], "SWITCH", "Which tested incarnation did the hardest physical work?"),
      puzzle("Frozen Pond", "The rescued mermaid is turning bluer in the wind. Fire would burn her; your machine can supply warmth and water together.", "TURN FAUCET", "A steaming Jacuzzi surrounds you both. Color returns to the mermaid's face. When the water drains, she tries to slide away—then cries out and falls back onto the ice.", "🌊", "machine", 1, ["OPEN FAUCET"], "FAUCET", "Recall which control put you in hot water."),
      puzzle("Frozen Pond", "The mermaid is warm and above the ice, yet every attempt to leave jerks her tail backward. Find what the storm hid from a distance.", "EXAMINE MERMAID", "A tangle of fishing line is wound so tightly around her tail that she cannot swim. The rabbit noses the Jack's metal edge.", "🧜‍♀️", "action", 0, ["LOOK AT MERMAID", "EXAMINE TAIL"], undefined, "The rescue is not finished; inspect her rather than the pond."),
      puzzle("Frozen Pond", "The line is too deeply tangled to untie, but the Jack of all Traits has already shown you a sharper answer.", "CUT LINE WITH BLADE", "The jackknife flashes. You slice the line without filleting the fishy half, and it blows away over the ice. The mermaid smiles, dives through the open water, and leaves behind a shark-tooth tag stamped JACKSTER.", "🧵", "action", 1, ["CUT FISHING LINE", "CUT FISHING LINE WITH JACKKNIFE", "CUT LINE WITH JACKKNIFE"], undefined, "Use the cutting incarnation you tested in the cabin."),
    ],
  },
  {
    id: "farm",
    number: 3,
    title: "Buy the Farm",
    shortTitle: "Buy the Farm",
    wordplay: "Literal clichés",
    format: "Illustrated object-combination board",
    description: "McCleary loses the farm at sundown unless the farm's literally impossible problems can be put right.",
    password: "SODBUSTER",
    sourceMaxScore: 16,
    steps: [
      puzzle("Farm Gate", "McCleary's foreclosure notice says the inspector arrives at sundown. The farm has no working plow, no crop, mice in the grain, and miserable animals. By the gate, an exhausted old dog watches a dusty trick course.", "TEACH OLD DOG NEW TRICKS", "The dog backflips through a hoop, chases his tail, and returns carrying one useful stone. McCleary pockets it and laughs for the first time all day.", "🐕", "action", 1, ["TEACH THE OLD DOG NEW TRICKS", "TEACH DOG NEW TRICKS", "TEACH DOG NEW TRICK"], undefined, "Begin by disproving the saying about what an old dog cannot learn."),
      puzzle("Barn", "The newly lively dog barrels into the barn and overturns the last milk can. McCleary's eyes fill as the white puddle spreads, but grief will not put it back.", "DON'T CRY OVER SPILLED MILK", "You keep a stiff upper lip. McCleary takes the point, mops up, and adds MILK CLEANED to the inspector's ledger.", "🥛", "action", 1, ["DO NOT CRY OVER SPILLED MILK", "DONT CRY OVER SPILT MILK"], undefined, "The damage is already done; recall the advice for exactly that situation."),
      puzzle("Field · Haystack", "The farm's only sewing kit lies open beside a haystack, missing its needle. Without it, the split grain sacks and a more ambitious repair cannot be made.", "FIND NEEDLE IN HAYSTACK", "Against the odds, steel flashes between two straws. You take the needle and head toward two promising scraps in the barnyard.", "🪡", "action", 1, ["FIND A NEEDLE IN A HAYSTACK", "LOOK FOR NEEDLE IN HAYSTACK"], undefined, "Search for the famously impossible object."),
      puzzle("Barnyard", "A coarse sow's ear lies in the mud beside a loose donkey tail. The needle is in your hand, and a strand of lavender silk snags on the barn door.", "TAKE SOW'S EAR AND TAIL", "You collect both scraps. The tail goes into the ledger pocket for later; the ear, silk, and needle remain together on the workbench.", "👂", "action", 0, ["TAKE THE SOW'S EAR AND THE TAIL", "TAKE EAR AND TAIL"], undefined, "Both abandoned pieces will matter, but not for the same job."),
      puzzle("Barn Workbench", "The inspector must see something the farm can sell. On the bench are the coarse ear, lavender silk, and recovered needle—materials no sensible craftsperson would combine.", "TURN SOW'S EAR INTO SILK PURSE", "Stitch by impossible stitch, the ear becomes a radiant silk purse. Inside is one pretty penny: just enough capital for a risky market purchase.", "🧵", "action", 1, ["MAKE A SILK PURSE OUT OF A SOW'S EAR"], undefined, "Make the proverbially impossible luxury item."),
      puzzle("Lower Field", "Two crows are devouring the last seed. McCleary has exactly one stone, but from ground level the birds keep safely beyond throwing range. A molehill rises beneath them.", "MAKE MOUNTAIN OUT OF MOLEHILL", "The little mound erupts into a ridiculous mountain. From its peak, you stand level with both crows and McCleary tosses up the single stone.", "⛰️", "action", 1, ["MAKE A MOUNTAIN OUT OF A MOLEHILL"], undefined, "Exaggerate the smallest feature of the field."),
      puzzle("Mountain Field", "Both crop-eating birds align for one instant. In your hand is the farm's one and only stone.", "KILL TWO BIRDS WITH ONE STONE", "One throw settles both birds and saves the remaining seed. The mountain politely subsides, leaving the field ready for planting.", "🐦", "action", 1, [], undefined, "The numbers in the scene form a familiar expression."),
      puzzle("Barn Loft", "The plow rack is empty. Above a grindstone, a hammer hangs behind a spring latch labeled INDUSTRY REWARDED; hands and clever tools cannot release it.", "PUT NOSE TO GRINDSTONE", "The grindstone takes a little skin from your nose. The absurd display accepts this as hard work and drops the hammer into your hands.", "⚙️", "action", 1, ["PUT MY NOSE TO THE GRINDSTONE", "PUT YOUR NOSE TO THE GRINDSTONE"], undefined, "Apply yourself with the body part named by the cliché."),
      puzzle("Barnyard Forge", "McCleary has a hammer now, but the forge holds only a heap of ceremonial swords. The ledger still demands a working plow before sundown.", "HAMMER SWORDS INTO PLOWSHARES", "Steel rings across the yard as blades flatten and bend into excellent plowshares. The farm finally has the tool it needs.", "⚔️", "action", 1, ["HAMMER THE SWORDS INTO PLOWSHARES", "BEAT SWORDS INTO PLOWSHARES"], undefined, "Turn weapons into agricultural tools with an old prophetic phrase."),
      puzzle("Stable", "A horse tied with a gift ribbon refuses the harness. McCleary says it arrived free and therefore must never be inspected, but its mouth is clamped shut and painfully dry.", "LOOK GIFT HORSE IN MOUTH", "You ignore the etiquette. The gift horse opens wide, revealing thirst rather than bad teeth; the full trough across the stable suddenly matters.", "🐴", "action", 1, ["LOOK A GIFT HORSE IN THE MOUTH", "LOOK THE GIFT HORSE IN THE MOUTH"], undefined, "Do exactly what politeness says never to do."),
      puzzle("Stable", "The thirsty gift horse stands at one end of the stable and a full trough at the other. Its lead rope hangs within reach.", "LEAD HORSE TO WATER", "The horse reaches the trough. McCleary checks off the first half of an especially stubborn piece of folk wisdom.", "💧", "action", 1, ["LEAD THE HORSE TO WATER"], undefined, "You can directly accomplish the first half of the familiar saying."),
      puzzle("Stable", "At the water, the horse plants all four hooves and refuses to drink. The crop cannot be planted until this proverb stops dictating the animal's behavior.", "MAKE HORSE DRINK", "You stare down centuries of received wisdom. The horse finally slurps the trough dry and looks embarrassed to have broken character.", "🥤", "action", 1, ["MAKE HIM DRINK", "MAKE IT DRINK", "MAKE THE HORSE DRINK"], undefined, "Now do the half everyone insists you cannot do."),
      puzzle("Stable", "With the water gone, the trough reveals a sack of wild-oat seed. Outside, the rescued field lies bare beside the new plowshare.", "SOW WILD OATS", "The seed flies. Wild oats erupt across the field in one unruly crop, and the inspector's ledger gains its most important checkmark.", "🌾", "action", 1, ["SOW MY WILD OATS", "SOW YOUR WILD OATS", "SOW THE WILD OATS"], undefined, "Use the agricultural meaning of a phrase about youthful excess."),
      puzzle("Farm Road", "The inspector waits at market with the deed. The horse is finally ready, but the road remains rolled up like carpet and the harness points backward. The cart stands in its normal place behind the horse.", "PUT CART BEFORE HORSE", "The instant the order becomes proverbially wrong, the road unrolls. The backward rig races to market with you, McCleary, the silk purse, and its pretty penny aboard.", "🛒", "action", 1, ["PUT THE CART BEFORE THE HORSE"], undefined, "Reverse the ordinary arrangement named in the warning."),
      puzzle("Market", "The inspector will not sign until the barn has livestock. A merchant offers an unseen pig inside an old-fashioned poke for exactly the pretty penny in your silk purse. The bag emits a faint meow.", "BUY PIG IN A POKE", "You spend the penny without inspecting the goods. The suspiciously feline poke wriggles in your hands all the way back to the farm.", "🐖", "action", 1, ["BUY A PIG IN A POKE", "BUY THE PIG IN A POKE"], undefined, "Take the famously risky bargain literally; a poke is a bag."),
      puzzle("Barn", "Back at the farm, mice dance through the grain. The purchased poke bucks in your hands and meows again. Whatever the merchant concealed may be more useful than a pig.", "LET CAT OUT OF BAG", "A furious cat springs free. The secret is out, the mice flee, and the inspector checks GRAIN PROTECTED despite the livestock substitution.", "🐈", "action", 1, ["LET THE CAT OUT OF THE BAG"], undefined, "Reveal the bag's concealed truth with the familiar phrase."),
      puzzle("Barnyard · Sundown", "The inspector arrives as a tailless donkey flees a cloud of flies. In the ledger pocket are the loose tail and the needle from the haystack; every other rescue is already checked off.", "PIN TAIL ON DONKEY", "The needle lands true. The donkey serenely swats the flies, the inspector surveys the plow, crop, cat, horse, and repaired animals, then stamps the foreclosure notice VOID. McCleary keeps the farm—and names you Sodbuster.", "🫏", "action", 1, ["PIN THE TAIL ON THE DONKEY"], undefined, "Finish with the party game made literal by your two remaining objects."),
    ],
  },
  {
    id: "restaurant",
    number: 4,
    title: "Eat Your Words",
    shortTitle: "Eat Your Words",
    wordplay: "Embodied idioms",
    format: "Three-act interactive comic",
    description: "Turn every visible prop into an insult, a truce, or a way out of the kitchen.",
    password: "SATISFIED CUSTOMER",
    sourceMaxScore: 31,
    steps: [
      puzzle("Dining Room · Panel 1", "A pool of shadow beside the table is identified as umbrage.", "TAKE UMBRAGE WITH WAITRESS", "You take umbrage—with the waitress, naturally.", "🌑", "action", 1, ["TAKE UMBRAGE"], undefined, "The shadow is something you can take offense with."),
      puzzle("Dining Room · Panel 2", "Her headband is unmistakably wool.", "PULL WOOL OVER HER EYES", "The headband drops over the waitress's eyes.", "🧶", "action", 1, ["PULL THE WOOL OVER HER EYES"], undefined, "Turn deception into wardrobe adjustment."),
      puzzle("Dining Room · Panel 3", "A removable neon sign reads COMEUPPANCE.", "GIVE WAITRESS HER COMEUPPANCE", "Comeuppance is served back to its owner.", "🪧", "action", 1, ["GIVE HER HER COMEUPPANCE"], undefined, "The sign names exactly what she has coming."),
      puzzle("Dining Room · Panel 4", "A wooden chip balances precariously on her shoulder.", "KNOCK CHIP OFF HER SHOULDER", "The chip skitters across the floor.", "🪵", "action", 1, ["KNOCK THE CHIP OFF HER SHOULDER"], undefined, "Accept the challenge literally."),
      puzzle("Dining Room · Panel 5", "Dandruff—or dander—is scattered across the waitress's shoulder. Raise it along with her temper.", "GET HER DANDER UP", "She shrugs your hand away in contempt. Sure enough, her dander is now up and her face is turning red.", "🌡️", "action", 1, [], undefined, "Raise what anger raises."),
      puzzle("Dining Room · Panel 6", "The special is the collective meat of several lions.", "SWALLOW MY PRIDE", "It is hard to swallow, but the pride goes down.", "🦁", "action", 1, ["SWALLOW YOUR PRIDE"], undefined, "A group of lions supplies the noun."),
      puzzle("Dining Room · Panel 7", "A portion of humble pie waits untouched.", "EAT HUMBLE PIE", "Humility has a surprisingly flaky crust.", "🥧", "action", 1, ["EAT THE PIE"], undefined, "This dessert is an admission."),
      puzzle("Dining Room · Panel 8", "The table is mounted on a central swivel.", "TURN TABLES ON WAITRESS", "The table—and the advantage—turns on her.", "🪑", "action", 1, ["TURN THE TABLES", "TURN THE TABLES ON THE WAITRESS"], undefined, "Reverse who has the advantage."),
      puzzle("Dining Room · Panel 9", "Anger is building painfully in your spleen.", "VENT MY SPLEEN ON WAITRESS", "A brass vent releases the accumulated bile.", "💨", "action", 1, ["VENT YOUR SPLEEN", "VENT MY SPLEEN UPON THE WAITRESS"], undefined, "Give the organ an outlet."),
      puzzle("Dining Room · Panel 10", "One baleful eye sits loose on the tray.", "GIVE WAITRESS EVIL EYE", "The evil eye glares on your behalf.", "🧿", "action", 1, ["GIVE THE EVIL EYE"], undefined, "It is both a look and a physical gift."),
      puzzle("Dining Room · Panel 11", "A second eye is an unhealthy yellow.", "LOOK AT WAITRESS WITH JAUNDICED EYE", "Your jaundiced look lands with perfect suspicion.", "👁️", "action", 1, ["LOOK WITH A JAUNDICED EYE"], undefined, "Use the eye according to its color."),
      puzzle("Dining Room · Panel 12", "The skimpy tablecloth is barely large enough to cover the table. Examine it: you have quite literally been given the short shrift.", "GIVE WAITRESS SHORT SHRIFT", "She accepts the short shrift gruffly and starts polishing glasses with it. One dismissal deserves another.", "🏳️", "action", 1, ["GIVE HER THE SHORT SHRIFT", "GIVE THE WAITRESS THE SHORT SHRIFT"], undefined, "Return the insult disguised as a tablecloth."),
      puzzle("Dining Room · Panel 13", "A fortune cookie waits beside the salt shaker. Open the cookie before judging its wisdom.", "BREAK FORTUNE COOKIE", "The shell cracks and a paper fortune curls onto the plate. Its advice looks suspiciously confident.", "🥠", "action", 0, ["BREAK THE FORTUNE COOKIE", "OPEN FORTUNE COOKIE", "BREAK COOKIE"], undefined, "The advice is still inside."),
      puzzle("Dining Room · Panel 14", "The fortune's advice is out, but the salt shaker has not contributed its crucial unit.", "SHAKE SALT SHAKER", "One solitary grain of salt lands beside the fortune.", "🧂", "action", 0, ["SHAKE THE SALT SHAKER", "SHAKE SHAKER"], undefined, "You need exactly one grain."),
      puzzle("Dining Room · Panel 15", "The fortune's dubious advice lies on the plate. Exactly one grain of salt waits beside the slip, small enough to be overlooked but not accidental.", "TAKE ADVICE WITH GRAIN OF SALT", "You take the advice with its single grain of salt. It immediately becomes much less persuasive.", "🧂", "action", 1, ["TAKE IT WITH A GRAIN OF SALT", "TAKE ADVICE WITH A GRAIN OF SALT", "TAKE THE ADVICE WITH A GRAIN OF SALT"], undefined, "Season the advice, not the food."),
      puzzle("Dining Room · Panel 16", "A rump roast exposes one cheek.", "TURN OTHER CHEEK", "The roast rotates into an act of humility.", "🍖", "action", 1, ["TURN THE OTHER CHEEK"], undefined, "Respond without retaliation."),
      puzzle("Dining Room · Panel 17", "A posted document is titled THE RIOT ACT.", "READ WAITRESS THE RIOT ACT", "The legalistic scolding lands with force.", "📜", "action", 1, ["READ HER THE RIOT ACT"], undefined, "Read the document to its intended audience."),
      puzzle("Dining Room · Panel 18", "A dessert cart rolls to a stop beside the waitress's conspicuously empty place setting. Every plate is covered except hers.", "GIVE WAITRESS HER JUST DESSERTS", "Her just desserts arrive on a silver tray.", "🍰", "action", 1, ["GIVE HER HER JUST DESSERTS"], undefined, "Justice is misspelled as the final course."),
      puzzle("Dining Room · Panel 19", "An indoor olive tree leans over the argument. One slender branch hangs within reach while the waitress glares from across the table.", "BREAK OFF OLIVE BRANCH", "A slender olive branch snaps free in your hand.", "🫒", "action", 0, ["BREAK OFF AN OLIVE BRANCH", "TAKE OLIVE BRANCH", "BREAK BRANCH"], undefined, "The symbol of peace is still attached to the tree."),
      puzzle("Dining Room · Panel 20", "The loose olive branch is now in your hand. The waitress watches it suspiciously; the room has gone quiet enough for the fight to pause.", "OFFER OLIVE BRANCH TO WAITRESS", "She accepts the peace offering, leaves, then comes right back. The ceasefire is brief but grammatically impeccable.", "🫒", "action", 1, ["OFFER AN OLIVE BRANCH", "OFFER THE OLIVE BRANCH TO THE WAITRESS"], undefined, "Give her the traditional symbol of peace."),
      puzzle("Dining Room · Panel 21", "A rake rests beside a tray of glowing coals.", "RAKE WAITRESS OVER COALS", "The waitress is figuratively—and almost literally—raked over the coals.", "🔥", "action", 1, ["RAKE HER OVER THE COALS"], undefined, "Use both props as one reprimand."),
      puzzle("Dining Room · Panel 22", "Your anger now points straight up at the plaster.", "HIT THE CEILING", "The ceiling rings like a gong.", "🏠", "action", 1, [], undefined, "Reach the architectural limit of anger."),
      puzzle("Dining Room · Panel 23", "The waitress stands squarely on a carpet.", "CALL WAITRESS ONTO CARPET", "The carpet becomes the scene of an official rebuke.", "🧶", "action", 1, ["CALL HER ON THE CARPET"], undefined, "Summon her to the surface already underfoot."),
      puzzle("Kitchen", "As you entered, the red velvet curtain came loose in your hands like a matador's cape. A slick of bad blood now lies between you and the cook.", "WIPE BLOOD WITH CAPE", "Down on your hands and knees, you wipe up the bad blood with the cape. The velvet turns an even deeper red.", "🩸", "action", 1, ["WIPE UP THE BLOOD WITH THE CAPE", "CLEAN BAD BLOOD WITH CAPE"], undefined, "Use the red cape as something absorbent."),
      puzzle("Kitchen", "The cook's pet goat is within reach.", "GET COOK'S GOAT", "You get his goat; the cook becomes visibly steamed.", "🐐", "action", 1, ["GET THE COOK'S GOAT"], undefined, "Do not merely take it—get it."),
      puzzle("Kitchen", "The cook's other pet peeve is a goose.", "COOK HIS GOOSE", "The goose cooks in a burst of grease and the cook emotionally melts.", "🪿", "action", 1, ["COOK THE COOK'S GOOSE"], undefined, "Use the animal as the object of the verb."),
      puzzle("Kitchen", "A can is plainly labeled LAUGHING STOCK.", "MAKE COOK LAUGHING STOCK", "Rows of canned laughter turn the cook into a laughing stock.", "🥫", "action", 1, ["MAKE A LAUGHING STOCK OUT OF COOK", "TURN COOK INTO LAUGHING STOCK"], undefined, "The canned ingredient belongs in his reputation."),
      puzzle("Kitchen", "Your blood-red cape and an enraged cook invite a bullring gesture.", "WAVE RED CAPE", "The cook sees red, bellows, and charges.", "🟥", "action", 1, ["WAVE THE RED CAPE", "WAVE CAPE"], undefined, "Use the cape, not as a towel this time."),
      puzzle("Kitchen", "A hatchet and a grindstone give your grievance a sharp edge.", "GRIND AXE", "You grind your legitimate axe until it gleams.", "🪓", "action", 1, ["GRIND MY AXE", "SHARPEN AXE"], undefined, "The grievance is a tool here."),
      puzzle("Frying Pan", "The cook has dropped you into a family-size pan above open flame.", "JUMP FROM FRYING PAN INTO FIRE", "You escape the pan by making the situation proverbially worse.", "🍳", "action", 1, ["JUMP OUT OF THE FRYING PAN INTO THE FIRE"], undefined, "Choose the famous worse destination."),
      puzzle("Upstairs", "A white cloth napkin is all that remains of the argument.", "WAVE WHITE FLAG", "The napkin becomes a flag of truce.", "🏳️", "action", 1, ["WAVE THE WHITE FLAG"], undefined, "Surrender with the color already supplied."),
      puzzle("Dining Room", "The waitress serves crow with an armored, gritty crust.", "EAT CROW", "You swallow the humiliating bird.", "🐦‍⬛", "action", 1, [], undefined, "Admit you were wrong by eating the traditional bird."),
      puzzle("Dining Room", "Only the coarse coating remains after the crow.", "GET DOWN TO NITTY GRITTY", "You get down to the nitty-gritty at the bottom of the plate.", "🪨", "action", 1, ["GET DOWN TO THE NITTY-GRITTY"], undefined, "Finish by reaching the granular essentials."),
      puzzle("Kitchen", "The cook is absorbed in a wall of dangerous contraptions.", "LEAVE COOK TO HIS OWN DEVICES", "His own devices backfire and free you from the corner.", "⚙️", "action", 0, ["LEAVE HIM TO HIS OWN DEVICES"], undefined, "Stop interfering with exactly what surrounds him."),
      puzzle("Kitchen", "The sharpened axe and the cook's ox can settle whose grievance matters.", "GORE OX WITH AXE", "You bury the axe and his ox is gored, leaving one enormous bone of contention. You and the cook each seize an end and make a wish. Snap! The cook is left holding the short end of the stick—and you leave as Punster's Satisfied Customer.", "🐂", "action", 1, ["GORE THE OX", "KILL OX WITH AXE"], undefined, "The decisive verb is what an ox normally does with a horn."),
    ],
  },
  {
    id: "comedy",
    number: 5,
    title: "Act the Part",
    shortTitle: "Act the Part",
    wordplay: "Vaudeville cues",
    format: "Live studio prop performance",
    description: "An empty television studio traps you on air until the missing cast arrives and the audience is finished.",
    password: "KING OF COMEDY",
    sourceMaxScore: 10,
    steps: [
      puzzle("Front Door · Take 1", "A man's voice calls from behind the door: “Knock knock.” Give the required first line.", "WHO'S THERE", "“Bob,” answers the voice. The audience leans forward; now you owe it the ritual follow-up.", "🚪", "reply", 0, ["WHO'S THERE?", "WHO IS THERE"], undefined, "Do not skip the ritual first line."),
      puzzle("Front Door · Take 1", "The caller says, “Bob.” Complete the exchange.", "BOB WHO", "“Ba ba ba, ba ba ba-ran…” The door swings open and your long-lost—though not long enough—brother-in-law Bob walks in. “Just flew in from Pittsburgh. Boy, are my arms tired,” he says, flapping them.", "🎙️", "reply", 1, ["BOB WHO?"], undefined, "Repeat the name and add the question word."),
      puzzle("Front Door · Take 2", "A woman's voice calls from behind the door: “Knock knock.” Reset the ritual before hearing her name.", "WHO'S THERE", "“Gorilla,” answers the woman. The audience braces itself.", "🚪", "reply", 0, ["WHO'S THERE?", "WHO IS THERE"], undefined, "Every knock-knock joke needs the same first response."),
      puzzle("Front Door · Take 2", "The caller says, “Gorilla.” Complete the exchange.", "GORILLA WHO", "“Girl of your dreams!” A lady enters and begins sizing up the situation. The groan is part of the applause.", "🦍", "reply", 1, ["GORILLA WHO?"], undefined, "Repeat the name and add the question word."),
      puzzle("Front Door · Take 3", "One last knock sounds. Give the ritual first response again.", "WHO'S THERE", "“Dwayne,” answers the voice from behind the bathroom door.", "🚪", "reply", 0, ["WHO'S THERE?", "WHO IS THERE"], undefined, "The setup has not changed just because the venue has."),
      puzzle("Front Door · Take 3", "The caller says, “Dwayne.” Complete the exchange.", "DWAYNE WHO", "“Dwayne the bathtub, I’m dwownin’!” A suppressed cackle escapes from behind the bathroom door as Bob returns to his chair.", "🛁", "reply", 1, ["DWAYNE WHO?"], undefined, "Repeat the name and add the question word."),
      puzzle("TV Kitchen", "An empty hot-water bottle can impersonate a whoopee cushion, but only after preparation.", "BLOW UP BOTTLE", "You huff and puff until the bottle is full of hot air. The studio audience lets out anticipatory giggles.", "🎈", "action", 0, ["INFLATE BOTTLE", "BLOW INTO BOTTLE"], undefined, "The cushion needs air before it needs a chair."),
      puzzle("Living Room", "Bob briefly leaves his chair. The inflated hot-water bottle wheezes in your hands, and one loose seat cushion lifts easily.", "PUT BOTTLE UNDER SEAT CUSHION", "Bob plops down. “Bbbthpppffffthppp!” The hot-water bottle delivers a rude Bronx cheer and the crowd howls as poor Bob nearly loses his lunch.", "🛋️", "action", 1, ["PUT THE BOTTLE UNDER THE CUSHION"], undefined, "Hide it beneath the place he will sit."),
      puzzle("Living Room", "A live lamp cord lies exposed beside a pair of insulated gloves. Prepare the prank without shocking yourself.", "WEAR GLOVES AND PICK UP WIRE", "The rubber gloves slide on and you lift the sparking wire safely. Bob approaches with his hand extended.", "🧤", "action", 0, ["WEAR THE GLOVES AND PICK UP THE WIRE", "PUT ON GLOVES AND TAKE WIRE"], undefined, "Protect your hands before touching the live wire."),
      puzzle("Living Room", "You are holding the live wire in insulated gloves. Bob offers the social gesture that completes the circuit.", "SHAKE HANDS WITH BOB", "“Za za za za za za Zap!” The charge sends Bob into the air while you hold the other end, smiling as if you had a fly on a string. The crowd loves it.", "🔌", "action", 1, ["SHAKE BOB'S HAND", "SHAKE HAND WITH BOB"], undefined, "Complete the greeting."),
      puzzle("Living Room", "Bob asks what stroke a fly is doing in his soup.", "BACKSTROKE", "“The backstroke.” The ancient soup joke gets exactly the laugh—and groan—it deserves.", "🪰", "reply", 1, ["THE BACKSTROKE"], undefined, "Name a swimming stroke."),
      puzzle("Living Room", "A gaudy purple-and-gold shade can become cheap formalwear.", "WEAR LAMP SHADE", "You lower the gaudy shade over your deadpan face and pretend to be part of the furniture. As the laughs die down, you remove it with dignity.", "💡", "action", 1, ["WEAR THE LAMP SHADE", "PUT ON LAMPSHADE"], undefined, "Cheap laughs require cheap headwear."),
      puzzle("Living Room", "A match and the conspicuous hole in Bob's shoe suggest an ancient prank. First supply the dangerous adjective.", "LIGHT MATCH", "The match flares. Bob remains absorbed in the television, his perforated shoe inches away.", "🔥", "action", 0, ["LIGHT THE MATCH", "STRIKE MATCH"], undefined, "A cold match cannot give anyone a hot foot."),
      puzzle("Living Room", "The match is lit and Bob's shoe has a convenient hole. Finish the hot-foot gag.", "PUT MATCH IN BOB'S SHOE", "Bob sniffs twice—then erupts into a hot-footed rain dance to an imaginary drumbeat. The crowd loves it; his shoe does not.", "👞", "action", 1, ["GIVE BOB A HOTFOOT", "PUT THE MATCH IN BOB'S SHOE"], undefined, "The shoe is the prank's hiding place."),
      puzzle("Living Room", "There are two sponges here: one blue and one named Bob. Identify the human one by the prop.", "BOB IS A SPONGE", "The crowd erupts as you equate your brother-in-law Bob with the blue sponge. The prop did all the setup; your deadpan line supplies the punch.", "🧽", "reply", 1, ["BOB SPONGE", "CALL BOB A SPONGE"], undefined, "Refer to Bob using the prop's noun."),
      puzzle("Final Take", "The APPLAUSE sign has one unlit letter. On the final set, a cue card reads A BOTTLE IN FRONT OF ME, OR… Bob reclines under a surgical lamp while a rubber scalpel waits beside him. Finish the choice as a physical gag.", "GIVE BOB A FRONTAL LOBOTOMY", "A bottle in front of me—or a frontal lobotomy. The mock operation completes the infamous preference. The audience dies laughing, the EXIT sign blazes, and the studio crowns you King of Comedy.", "🧠", "action", 1, ["GIVE BOB A LOBOTOMY", "FRONTAL LOBOTOMY"], undefined, "The missing half sounds almost like the first, but it belongs in an operating room."),
    ],
  },
  {
    id: "manor",
    number: 6,
    title: "The Manor of Speaking",
    shortTitle: "Manor of Speaking",
    wordplay: "Surreal object logic",
    format: "Cutaway inventory escape room",
    description: "An invitation, a locked front door, and an upside-down attic make you the Manor's unwilling honored guest.",
    password: "HONORED GUEST",
    sourceMaxScore: 7,
    steps: [
      puzzle("Pharmacy", "The Manor slams its front door behind you. A note promises to reopen it only when the upside-down attic is set right. The medicine cabinet contains an ornate antique bottle; the adjoining room keeps calling for a tasteful object.", "TAKE OLD BOTTLE", "You take the old bottle. The adjoining Interior hums approvingly and lights a bare spot on its mantel.", "⚗️", "action", 0, ["TAKE THE BOTTLE"], undefined, "It is the only movable decoration in the room."),
      puzzle("Interior Decorated", "The room itself wants a tasteful statement on its mantel.", "PUT OLD BOTTLE ON MANTEL", "The Interior considers the arrangement.", "🏺", "action", 1, ["PUT THE BOTTLE ON THE MANTEL"], undefined, "Decorate the most traditional display surface."),
      puzzle("Interior Decorated", "The room asks whether the bottle looks right there.", "YES", "The Interior accepts your critical judgment.", "✓", "reply", 0, [], undefined, "Commit to the arrangement."),
      puzzle("Interior Decorated", "Name the specific royal chair you want in exchange.", "LOUIS XIV CHAIR", "A Louis XIV chair is released from the décor.", "🪑", "reply", 1, ["LOUIS THE FOURTEENTH CHAIR"], undefined, "The source asks for a Louis, not a generic chair."),
      puzzle("The Doldrums", "Cobwebs enshroud a faceless clock that has long since clocked out. Take the useful object from this monument to boredom.", "TAKE CLOCK", "You lift the clock free of its cobwebs. A winding key protrudes from its back.", "🕰️", "action", 0, ["TAKE THE CLOCK", "TAKE TIMEPIECE"], undefined, "The clock is ordinary inventory; the puzzle is what you do with it."),
      puzzle("Pharmacy", "A plain box remains inside the medicine cabinet. It looks exactly clock-sized.", "TAKE BOX", "You take the box. The Kremlin room beneath Karl Marx's portrait suddenly seems relevant.", "📦", "action", 0, ["TAKE THE BOX"], undefined, "The container is part of the Kremlin plan."),
      puzzle("The Doldrums", "The faceless clock has a winding key in its back. Make it ominously audible.", "WIND CLOCK", "You wind until the key stops. Tick… tick… tick. Without seeing the clock, the sound would be alarming.", "⏱️", "action", 1, ["WIND THE CLOCK", "TURN CLOCK KEY"], undefined, "Start the clock before hiding it."),
      puzzle("Pharmacy", "The clock is ticking and the box is the right size. Conceal the source of the sound.", "PUT CLOCK IN BOX", "The ticking clock fits neatly inside the plain box.", "📦", "action", 0, ["PUT THE CLOCK IN THE BOX"], undefined, "Contain the clock before closing the parcel."),
      puzzle("Pharmacy", "The ticking clock is inside the box, but the harmless mechanism is still visible.", "CLOSE BOX", "The lid shuts. The closed box now ticks with magnificent ambiguity.", "📦", "action", 0, ["CLOSE THE BOX"], undefined, "The Kremlin must hear a threat without seeing a clock."),
      puzzle("Kremlin", "Carry the ticking box into the room beneath Karl Marx's portrait.", "GO TO KREMLIN WITH BOX", "The Kremlin panics; the portrait falls and exposes a high safe.", "🖼️", "action", 1, ["ENTER KREMLIN WITH TICKING BOX"], undefined, "The threat works by being present, not by exploding."),
      puzzle("Kremlin", "The fallen portrait reveals a safe far too high to reach from the floor.", "STAND ON LOUIS XIV CHAIR", "You make a courtly bow, climb onto the priceless chair, and finally have a leg to stand on.", "🪑", "action", 1, ["CLIMB ON CHAIR", "STAND ON CHAIR"], undefined, "Use the payment from the Interior."),
      puzzle("Kremlin", "The safe has a comically indiscriminate keyhole. In your inventory, the winding key remains stubbornly attached to the ticking clock.", "UNLOCK SAFE WITH CLOCK KEY", "The whole clock turns in your hands and the safe opens.", "🗝️", "action", 1, ["OPEN SAFE WITH WINDING KEY", "UNLOCK THE SAFE WITH THE CLOCK KEY"], undefined, "Do not try to remove the key from the clock."),
      puzzle("Kremlin", "Inside the safe turns a tangible REVOLUTION: a complete loop of brass and red light that rotates whenever your hand approaches.", "TAKE REVOLUTION", "You pocket a complete revolution. Upstairs, the attic remains upside down.", "🔄", "action", 0, ["TAKE THE REVOLUTION"], undefined, "The abstraction is now inventory."),
      puzzle("Inverted Attic", "You stand on the ceiling beneath the floor. The tangible revolution hums in your pocket; the front door will remain sealed until this room has an ordinary up and down.", "REVOLVE ATTIC", "The attic tilts through a complete revolution. You fall softly onto the floor as the entire Manor of Speaking settles right side up. Downstairs, the front door opens and bows you out as its Honored Guest.", "🏠", "action", 1, ["REVOLVE THE ATTIC", "USE REVOLUTION ON ATTIC"], undefined, "Use the noun as a verb on the room."),
    ],
  },
  {
    id: "tower",
    number: 7,
    title: "Shake a Tower",
    shortTitle: "Shake a Tower",
    wordplay: "Spoonerisms",
    format: "Kinetic sound-swap journey",
    description: "On the road home, a sound-stealing echo breaks the landscape, takes part of you, and hides the way back.",
    password: "KINKERING CONG",
    sourceMaxScore: 22,
    steps: [
      puzzle("Locked Clearing", "A laughing echo tears the first sounds from everything—including you—then escapes beyond a shining door. Your voice feels borrowed and part of your identity is gone. Beside the locked way home sits a miniature LEAD HOUSE whose two opening sounds seem badly assigned.", "HEAD LOUSE", "The sounds trade places. The lead house shrinks into a head louse, springs onto your hair, and points urgently toward a gritty pearl by the door.", "🏠", "spoonerism", 1, [], "LEAD HOUSE", "Say the two words aloud and exchange only their opening sounds."),
      puzzle("Locked Clearing", "The pearl rattles with a human voice. Its card reads GRITTY PEARL; the head louse taps first one word, then the other, as if the same repair will release whoever is trapped inside.", "PRETTY GIRL", "A pretty girl steps from the shell. “The echo sold your missing identity to the giant,” she says. “Follow me and we can get both of us home.”", "🦪", "spoonerism", 1, [], "GRITTY PEARL", "Trade the opening consonant sounds of the two words."),
      puzzle("Locked Clearing", "The only route is the shining door, but the girl cannot open it. Instead she reads its warped instruction aloud: SHINE ON THE DOOR. The words sound one swap away from a place where a journey could begin.", "DINE ON THE SHORE", "A feast cloth unfurls and sand floods the clearing. You, the girl, and the door arrive on a shoreline; the locked exit vanishes behind the dunes.", "🚪", "spoonerism", 1, [], "SHINE ON THE DOOR", "Trade the first sounds of SHINE and DOOR."),
      puzzle("Shore", "The girl carries a PAN OF KEYS, but the hungry stone faces across the water will never accept metal. Change the phrase into food while trying not to lose every key.", "CAN OF PEAS", "The pan becomes a can of peas. One shiny key pops loose into your pocket before the lid seals—perhaps the key to the vanished door.", "🗝️", "spoonerism", 1, [], "PAN OF KEYS", "Swap the opening sounds of PAN and KEYS."),
      puzzle("Shore", "The girl dives toward the far bank, shouting a mangled warning: SHAKE OFF YOUR TOES! Your feet are intact, but something you are wearing should come off before the swim.", "TAKE OFF YOUR SHOES", "The sounds settle into sense. You remove your shoes, keep the key dry in one, and swim after her.", "👞", "spoonerism", 1, [], "SHAKE OFF YOUR TOES", "Repair both mistaken opening sounds."),
      puzzle("Riverbank", "Jowly rocks snap at anyone who approaches the path. The only food you carry began this journey as a pan of keys.", "GIVE PEAS TO ROCKS", "The rocks gobble every pea and sigh. Their new condition writes itself across the bank: FED ROCKS.", "🪨", "action", 0, ["GIVE THE PEAS TO THE ROCKS", "FEED PEAS TO ROCKS"], undefined, "Use the transformed food, not the surviving key."),
      puzzle("Riverbank", "The satisfied FED ROCKS still block the path. Their label now contains an animal that could run ahead if the opening sounds changed places.", "RED FOX", "The fed rocks tumble aside and a red fox bounds from the dust. It races down the newly open path, then waits beside a bewildered figure in academic robes.", "🦊", "spoonerism", 1, [], "FED ROCKS", "Exchange the first sounds of FED and ROCKS."),
      puzzle("River Road", "A professor in a crooked crown insists she is the QUEER OLD DEAN. The fox bows to her as royalty, and she says only a restored monarch can summon the guide to the echo's road.", "DEAR OLD QUEEN", "The opening sounds return to their proper owners. A dear old queen straightens her crown and points to a leopard shoving travelers away from the eastern path.", "🎓", "spoonerism", 1, [], "QUEER OLD DEAN", "Trade the first sounds of QUEER and DEAN."),
      puzzle("River Road", "The spotted brute's sign reads SHOVING LEOPARD. The queen claims a kind guide is trapped inside that rude phrase. Give the two words better beginnings.", "LOVING SHEPHERD", "The leopard changes its spots and becomes a loving shepherd. He leads you to writing traced between long parallel rivers of sand.", "🐆", "spoonerism", 1, [], "SHOVING LEOPARD", "Trade the SH sound with the L sound."),
      puzzle("Sandscript", "The shepherd calls the faint writing LEADS BETWEEN THE RHINES. The old factory cannot be found on any ordinary map, so repair the instruction and see what is hidden.", "READ BETWEEN THE LINES", "You read between the lines. An arrow appears in the sand, directing your party through a rusted gate marked OLD FACTORY.", "〰️", "spoonerism", 1, [], "LEADS BETWEEN THE RHINES", "Swap the key L and R sounds."),
      puzzle("Old Factory", "A broken magic poster promises PULL HABIT OUT OF RAT. Beneath it, a clockwork rat wears a monk's habit while a magician's hat sits empty. Restore the trick.", "PULL RABBIT OUT OF HAT", "The habit and rat snap into their proper sounds. A rabbit bursts from the hat and follows the head louse outside; the useful hat remains in your hands.", "🎩", "spoonerism", 1, ["PULL THE RABBIT OUT OF THE HAT"], "PULL HABIT OUT OF RAT", "Trade the H and R sounds in the wrong nouns."),
      puzzle("Old Factory", "The factory boiler has spent years dripping oil onto an icicle-shaped bicycle frame. Its corroded placard reads WELL-BOILED ICICLE—a phrase with all the right sounds in the wrong places.", "WELL OILED BICYCLE", "The spare B slides to its proper word. The icicle unfolds into a well-oiled bicycle, ready to carry you back once your identity is recovered.", "🧊", "spoonerism", 1, ["WELL-OILED BICYCLE"], "WELL-BOILED ICICLE", "Move the spare B sound from BOILED to ICICLE."),
      puzzle("Stock Room", "The sand directions end at four things the echo has deliberately misnamed. First: a denim trunk grows upward beneath a card reading JEAN STALK. Repair the fairy-tale route hidden in it.", "BEAN STALK", "The denim turns green and roots crack the floor. A beanstalk races through the roof toward Cloud 673, where the echo carried your missing identity.", "👖", "spoonerism", 1, ["BEANSTALK"], "JEAN STALK", "Change the first sound to reveal the famous climbing plant."),
      puzzle("Stock Room", "A nervous customer labeled JEAN CLIENT watches the beanstalk. The girl warns that the echo's enormous guard is concealed in those sounds.", "CLEAN GIANT", "The customer stretches into a dazzlingly clean giant. He snatches something elf-shaped from the shadows and climbs the beanstalk toward his cloud.", "🧍", "spoonerism", 1, [], "JEAN CLIENT", "Exchange the two opening sounds."),
      puzzle("Stock Room", "The long pursuit has left the girl hungry. A horse's cry is bottled beneath the label MARE'S SQUEAL; the right swap would turn it into a proper dinner.", "SQUARE MEAL", "The squeal lands on a plate as a square meal. You save it for the girl, who insists that reaching the giant comes first.", "🐎", "spoonerism", 1, [], "MARE'S SQUEAL", "Swap the M sound with the SQU sound."),
      puzzle("Stock Room", "One last crate contains an embarrassed black bird labeled BLUSHING CROW. The giant will not surrender what he stole to a bird, but a hard-hitting object hides in the same sounds.", "CRUSHING BLOW", "Feathers compact into a crushing blow. It hovers heavily near the beanstalk, ready if the giant returns.", "🐦‍⬛", "spoonerism", 1, [], "BLUSHING CROW", "Trade the BL and CR sounds."),
      puzzle("Beanstalk", "The stalk reaches Cloud 673. Your head louse refuses to climb unless it can hide inside the magician's hat—the only way to carry your first transformation up to the giant.", "WEAR HAT AND CLIMB BEAN STALK", "You settle the hat over the hidden head louse and climb. Above the cloud, the clean giant guards a shed of beets and your missing identity.", "🌱", "action", 0, ["PUT ON HAT AND CLIMB BEAN STALK", "WEAR THE HAT AND CLIMB THE BEANSTALK"], undefined, "Put on the hat before climbing so its tiny passenger comes too."),
      puzzle("Cloud 673", "The clean giant demands your hat as a toll. The head louse inside it will be directly over his head if he puts it on.", "GIVE HAT TO GIANT", "The giant jams on the hat. Hidden on his scalp, the head louse waits for you to undo the very first sound swap.", "🎩", "action", 0, ["TAKE OFF HAT GIVE IT TO GIANT", "GIVE THE HAT TO THE GIANT"], undefined, "Let the giant place your first transformed object exactly where it needs to be."),
      puzzle("Cloud 673", "The loyal HEAD LOUSE now sits on the giant. Reverse its swapped beginnings and restore the impossibly heavy thing from the clearing.", "LEAD HOUSE", "The louse expands into a lead house. It punches the giant through the cloud; he crashes into the stock room far below while you remain stranded above.", "☁️", "spoonerism", 1, [], "HEAD LOUSE", "Undo your very first swap."),
      puzzle("Cloud 673", "The beanstalk snapped in the giant's fall. The only material on the cloud is a vegetable shelter labeled SHED OF BEETS; changing its first sounds could provide both fabric and a route down.", "BED SHEETS", "The shed collapses into bed sheets. You knot them into a long line, lower it through the giant-shaped hole, and climb safely back to the stock room.", "🛏️", "spoonerism", 1, [], "SHED OF BEETS", "Trade the SH and B sounds."),
      puzzle("Stock Room", "The fallen giant is already pushing the lead house aside. Your crushing blow hovers within reach; use it before he can carry the stolen figure away again.", "HIT GIANT WITH CRUSHING BLOW", "The transformed blow lands with a thunderclap. The giant suffers a crushing defeat and drops the small figure he stole.", "💥", "action", 1, ["HIT GIANT WITH BLOW", "USE CRUSHING BLOW ON GIANT"], undefined, "Deliver the weapon made from the blushing crow."),
      puzzle("Stock Room", "The dropped figure is an elf sewing an absurdly tall garment. Its card commands MAKE TALL SMOCK. A friendly exchange of sounds might persuade it to reveal whom the giant stole.", "MAKE SMALL TALK WITH ELF", "The command softens into conversation. During the small talk, the elf's tag turns around: SOLD ELF.", "🧝", "spoonerism", 1, [], "MAKE TALL SMOCK", "Trade the T sound with the SM sound."),
      puzzle("Stock Room", "The tag says SOLD ELF. The echo did not destroy your identity; it moved one stray sound to sell it. Put that sound back where it belongs.", "OLD SELF", "The extra S slides away and the elf becomes your old self. You step into it like a familiar coat; your voice, color, and proper beginnings return.", "🧝", "spoonerism", 1, [], "SOLD ELF", "Move the S from the first word to the space before it."),
      puzzle("Stock Room", "Your guide has helped recover your old self but is faint with hunger. The square meal waits untouched on its plate.", "GIVE SQUARE MEAL TO GIRL", "She devours every corner of the square meal. Strength restored, she asks you to release her from the borrowed human form before you leave.", "🍽️", "action", 1, ["GIVE THE SQUARE MEAL TO THE GIRL"], undefined, "Repay your guide with the food made from the mare's squeal."),
      puzzle("Stock Room", "The girl wants to travel home in the small, hard form that first rattled beside the door. Reverse the transformation that released her from it.", "GRITTY PEARL", "The pretty girl folds back into a gritty pearl and drops gently into your pocket beside the shiny key.", "🦪", "spoonerism", 0, [], "PRETTY GIRL", "Reverse the opening sounds of the label in front of you."),
      puzzle("Old Factory", "Your old self is restored and your guide is safe. The well-oiled bicycle has been waiting here to carry you across the impossible distance to the locked clearing.", "RIDE BICYCLE TO CLEARING", "You pedal through factory, sandscript, river, and shore in one exuberant blur. The bicycle skids to a stop before the original locked door.", "🚲", "action", 0, ["RIDE BIKE TO CLEARING", "RIDE THE BICYCLE TO THE CLEARING"], undefined, "Use the transportation you repaired in the factory."),
      puzzle("Locked Clearing", "The echo is gone, your old self is whole, and the gritty pearl hums safely in your pocket. One shiny key survived when the pan of keys became peas.", "UNLOCK DOOR WITH SHINY KEY", "The key turns. The door opens onto Punster, the pearl rolls happily home, and every borrowed beginning clicks back into place. Inside the lock is stamped KINKERING CONG.", "🗝️", "action", 1, ["OPEN DOOR WITH SHINY KEY", "UNLOCK THE DOOR WITH THE SHINY KEY"], undefined, "Use the one key that survived the can of peas."),
    ],
  },
  {
    id: "mayor",
    number: 8,
    title: "Meet the Mayor",
    shortTitle: "Meet the Mayor",
    wordplay: "Grand cliché remix",
    format: "Civic object-combination campaign",
    description: "Six passwords open Town Hall, but the one official who can sign Mother Decree has disappeared.",
    password: "HERO OF PUNSTER",
    sourceMaxScore: 14,
    steps: [
      puzzle("Public Square", "The six recovered passwords have brought you to Town Hall with Mother Decree: an emergency order that will make Punster's figures of speech figurative again. Only the missing mayor can sign it. First, the town crier's horn is guarded by a fraction labeled NINE-TENTHS OF THE LAW.", "TAKE POSSESSION OF HORN", "You supply the missing idea. Nine-tenths joins the final tenth; possession becomes the whole law, and the crier formally surrenders the horn.", "📯", "action", 1, ["POSSESSION IS NINE TENTHS OF THE LAW", "TAKE THE HORN"], undefined, "Complete the legal cliché about ownership."),
      puzzle("Public Square", "A laurel bush seems to hide something, but going straight for it finds nothing.", "BEAT AROUND BUSH", "Beating around the bush shakes loose a ticket issued by the First Church of the Heavenly Ferris Wheel. It entitles the bearer to one blessing.", "🌿", "action", 1, ["BEAT AROUND THE BUSH"], undefined, "Avoid the point physically."),
      puzzle("Public Square", "The laurel bush also offers a branch you will want after the decree is signed.", "TAKE LAUREL BRANCH", "You break off and keep one sturdy laurel branch. Resting on it now would be premature.", "🌿", "action", 0, ["TAKE A LAUREL BRANCH", "BREAK OFF LAUREL BRANCH"], undefined, "Take the eventual reward now; use it only at the end."),
      puzzle("Town House", "A six-pack sits below a document full of false pretenses.", "TAKE BEER UNDER FALSE PRETENSES", "The document makes the underhanded acquisition linguistically legal.", "🍺", "action", 1, ["TAKE THE BEER UNDER FALSE PRETENSES"], undefined, "The spatial word is also part of the accusation."),
      puzzle("Bathroom", "The duck in the bath is a politician whose term is nearly over. Address it by status.", "LAME DUCK", "The duck becomes the outgoing mayor.", "🦆", "reply", 1, ["CALL DUCK LAME DUCK"], undefined, "Use the political cliché as its name."),
      puzzle("Bathroom", "The mayor respects boastfulness, and you now possess a horn.", "TOOT MY OWN HORN", "Your solo wins the mayor's attention.", "🎺", "action", 1, ["TOOT YOUR OWN HORN", "TOOT HORN"], undefined, "Boast with the instrument literally."),
      puzzle("Bathroom", "When is a jar not a jar? Rename it as the thing the riddle says it becomes.", "A DOOR", "The jar stretches into a door, opening the closet route.", "🫙", "transform", 1, ["DOOR"], "A JAR", "When it is ajar."),
      puzzle("Bathroom", "A fine-tooth comb can expose every secret in the closet.", "SEARCH CLOSET WITH FINE TOOTH COMB", "The meticulous search uncovers a skeleton.", "🪮", "action", 1, ["SEARCH WITH A FINE-TOOTH COMB"], undefined, "Use the comb as an investigative tool."),
      puzzle("Bathroom", "The closet skeleton rattles beside a six-pack whose cans are branded DEEP SIX. The mayor sees both, goes pale, and refuses to meet your eye.", "GIVE SKELETON THE DEEP SIX", "The bones sink through the murky bathwater, much deeper than the tub should allow, and vanish into Davy Jones's locker. The mayor exhales.", "💀", "action", 1, ["GIVE THE SKELETON THE DEEP SIX"], undefined, "Use the beer's brand name as the nautical idiom."),
      puzzle("Bathroom", "A foul pile of dirty linen remains in the closet. Search the mayor's corruption for something concealed beneath it.", "SEARCH DIRTY LINEN", "You lift one garment at arm's length. A grotesque Punchinello disguise slides out of the pile.", "🧺", "action", 0, ["SEARCH THE DIRTY LINEN", "LOOK UNDER DIRTY LINEN", "MOVE DIRTY LINEN"], undefined, "The disguise is hidden under the laundry."),
      puzzle("Bathroom", "The dirty linen and the newly revealed disguise are both needed outside this room.", "TAKE DIRTY LINEN AND DISGUISE", "Reluctantly, you collect the soiled clothes and the clownish mask.", "🥸", "action", 0, ["TAKE THE DIRTY LINEN AND THE DISGUISE", "TAKE LINEN AND DISGUISE"], undefined, "Take both objects before leaving."),
      puzzle("Bathroom", "The mayor is nicknamed Baby and remains in the bathwater.", "THROW OUT BABY WITH BATHWATER", "The bathing mayor is thrown out with the bathwater and finally leaves the tub.", "🛁", "action", 1, ["THROW THE BABY OUT WITH THE BATHWATER"], undefined, "Apply the warning literally, despite its usual advice."),
      puzzle("Public Square", "The church ticket promises one blessing. Town House guards search every visitor, while the hollow Punchinello mask gapes open inside your bag.", "PUT BLESSING IN DISGUISE", "The ticket slips inside the Punchinello mask. Sure enough, you now have a blessing in disguise.", "🥸", "action", 1, ["PUT THE BLESSING IN THE DISGUISE", "PUT TICKET IN DISGUISE"], undefined, "The blessing must travel incognito."),
      puzzle("Public Square", "The administration's corruption is bundled as dirty linen.", "WASH DIRTY LINEN IN PUBLIC", "The dirty linen is washed where every voter can watch.", "👕", "action", 1, ["WASH THE DIRTY LINEN IN PUBLIC", "AIR DIRTY LINEN IN PUBLIC"], undefined, "Wash it where everyone can see it."),
      puzzle("Town House", "The mayor is out of the bath but remains badly shaken. In your bag, the Punchinello mask glows faintly from within.", "BLESS MAYOR", "The blessing emerges from disguise and restores the mayor's nerve.", "✨", "action", 1, ["BLESS THE MAYOR", "GIVE BLESSING TO MAYOR"], undefined, "Use blessing as a verb."),
      puzzle("Town House", "The skeleton is gone, the mayor is out of the bath, his blessing is restored, and his dirty linen has been washed in public. Mother Decree is finally safe to present.", "GIVE DECREE TO MAYOR", "The mayor reads every clause, signs with a flourish, and strikes the civic bell. Across Punster, objects keep their jokes but stop holding citizens hostage to them.", "✍️", "action", 1, ["GIVE THE DECREE TO THE MAYOR", "ASK MAYOR TO SIGN DECREE"], undefined, "Hand over the law only after removing every reason for the mayor to hide."),
      puzzle("Victory Lawn", "The signed decree hangs in Town Hall, the six earlier cases are closed, and the laurel branch you took at the beginning remains unused on the quiet lawn.", "REST ON MY LAURELS", "You settle onto the laurel branch at last. The crier sounds your own horn, the rescued citizens fill the square, and Punster names you its Hero—just before one small HEAD LOUSE tips its hat from the crowd.", "🏛️", "action", 1, ["REST ON YOUR LAURELS", "REST ON LAURELS"], undefined, "Only after the work is truly finished may you invoke the cliché about earned complacency."),
    ],
  },
];

// The restaurant chapter's long string of disconnected insults did not survive
// editorial playtesting. The seven-case edition keeps the source data above as a
// reference, but only presents the chapters with a satisfying dramatic arc.
export const chapters: Chapter[] = sourceChapters
  .filter((chapter) => chapter.id !== "restaurant")
  .map((chapter, index) => ({ ...chapter, number: index + 1 }));

export const preMayorIds = chapters.filter((chapter) => chapter.id !== "mayor").map((chapter) => chapter.id);

export function normalizeAnswer(value: string) {
  return value
    .toUpperCase()
    .normalize("NFKD")
    .replace(/[’']/g, "")
    .replace(/[^A-Z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

const disposableWords = new Set(["A", "AN", "THE", "MY", "YOUR", "OUR"]);

function playerAnswerTokens(value: string, mode: PuzzleStep["mode"]) {
  const tokens = normalizeAnswer(value).split(" ").filter(Boolean);

  while (tokens[0] === "PLEASE") tokens.shift();

  if (["CAN", "COULD", "WOULD"].includes(tokens[0]) && ["I", "WE"].includes(tokens[1])) {
    tokens.splice(0, 2);
  } else if (["I", "WE"].includes(tokens[0])) {
    tokens.shift();
    if (["WILL", "CAN", "COULD", "WOULD", "SHALL"].includes(tokens[0])) tokens.shift();
    if (["WANT", "TRY"].includes(tokens[0]) && tokens[1] === "TO") tokens.splice(0, 2);
  }

  while (tokens[0] === "PLEASE") tokens.shift();
  if (mode === "reply" && ["SAY", "ANSWER", "CALL", "IT", "IS"].includes(tokens[0])) {
    if (tokens[0] === "IT" && tokens[1] === "IS") tokens.splice(0, 2);
    else tokens.shift();
  }

  return tokens.filter((token) => !disposableWords.has(token));
}

function sameWord(left: string, right: string) {
  if (left === right) return true;
  if (`${left}S` === right || `${right}S` === left) return true;
  if (`${left}ES` === right || `${right}ES` === left) return true;
  if (left.endsWith("Y") && `${left.slice(0, -1)}IES` === right) return true;
  if (right.endsWith("Y") && `${right.slice(0, -1)}IES` === left) return true;
  return false;
}

function sameTokens(left: string[], right: string[]) {
  return left.length === right.length && left.every((token, index) => sameWord(token, right[index]));
}

export function isCorrectAnswer(step: PuzzleStep, choice: string) {
  const playerTokens = playerAnswerTokens(choice, step.mode);
  return [step.answer, ...step.accepted].some((answer) => {
    const answerTokens = playerAnswerTokens(answer, step.mode);
    return sameTokens(answerTokens, playerTokens);
  });
}

export function getChapter(id: string) {
  return chapters.find((chapter) => chapter.id === id);
}

export const sourceScoreTotal = chapters.reduce((sum, chapter) => sum + chapter.sourceMaxScore, 0);
