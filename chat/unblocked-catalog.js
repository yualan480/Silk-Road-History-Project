// Games play inside Orbit unless explicitly marked with externalUrl.
export const UNBLOCKED_GAMES=[
{
 id:'roblox',featured:true,title:'Roblox',category:'Sandbox',players:'Online multiplayer',
 description:'Open the official Roblox website in a new tab, just like Krillion and Minellion.',
 image:'./games/arcade-covers/roblox.svg?v=2',externalUrl:'https://www.roblox.com/home',
 externalLabel:'Official website ↗ · Opens a new tab',
 tags:['roblox','sandbox','multiplayer','online','experiences','games','official'],
 controls:'Opens the official Roblox website directly in a new tab, just like Krillion and Minellion. Sign in on Roblox to play supported experiences.'
},
{
 id:'wordle',featured:true,title:'Wordle',category:'Puzzle',players:'Single player',
 description:'Solve the official daily five-letter word puzzle. Opens the official New York Times game in a new tab.',
 image:'../games/arcade-covers/wordle.webp',externalUrl:'https://www.nytimes.com/games/wordle/index.html',
 externalLabel:'Official game ↗ · Opens a new tab',
 tags:['wordle','new york times','nyt','word puzzle','daily','words','letters','guessing'],
 controls:'Opens the official New York Times Wordle game in a new tab. The official site handles the daily puzzle and progress.'
},
{
 id:'townscaper',title:'Townscaper',category:'Creative',players:'Single player',
 description:'Build colorful seaside towns block by block in the official free browser demo by Oskar Stålberg.',
 image:'../games/icon.png',externalUrl:'https://oskarstalberg.com/Townscaper/',
 externalLabel:'Official browser demo ↗ · Opens a new tab',
 tags:['townscaper','townscraper','building','city builder','creative','sandbox','architecture','relaxing'],
 controls:'Opens the official Townscaper browser demo in a new tab. Click to place building blocks, right-click to remove them, and drag to rotate the view. The official WebGL demo does not support mobile devices.'
},
{
 id:'sports-car-championship',title:'Sports Car Championship (Asphalt 8 alternative)',category:'Racing',players:'Single player',
 description:'Play a browser-based 3D sports-car championship with racing opponents and cars to unlock. This is an alternative to Asphalt 8, not the original Gameloft game.',
 image:'assets/asphalt8-link.svg',externalUrl:'https://www.crazygames.com/game/sports-car-championship',
 externalLabel:'Play online ↗ · Opens in a new tab',
 tags:['asphalt','asphalt 8','airborne','cars','driving','racing','championship','3d'],
 controls:'Opens Sports Car Championship on CrazyGames in a new tab; online play depends on the game host.'
},
{
 id:'openkrillion',title:'OpenKrillion — Community Edition',category:'Quiz',players:'Single player',
 description:'A locally hosted, open-source Krillion-inspired trivia dive. Seven timed rounds, rare-answer scoring, practice and an animated ocean. Uses a small independent sample question bank; not official Krillion.',
 image:'../games/openkrillion/assets/icon.png',src:'../games/openkrillion/index.html?v=1',
 tags:['krillion','openkrillion','community','trivia','quiz','rare','answers'],
 controls:'Type an answer and press Enter. Rarer accepted answers score more. This community edition uses sample questions. Settings and logbook save in this browser; server progress can reset on a Render redeploy. No Orbit account sync.'
},{
 id:'minellion',title:'Minellion',category:'Arcade',players:'Single player',
 description:'Play Minellion in a new tab, just like Krillion.',
 image:'./games/arcade-covers/minellion.svg',externalUrl:'https://minellion.io/',
 externalLabel:'Play online ↗ · Opens in a new tab',
 tags:['minellion','arcade','browser','game'],
 controls:'Opens the official Minellion website in a new tab.'
},{
 id:'krillion',title:'Krillion',category:'Quiz',players:'Single player',
 description:'The official daily trivia dive: seven prompts, with rarer answers taking you deeper. Opens the official website in a new tab.',
 image:'../games/krillion/cover.png',externalUrl:'https://krillion.io/',
 tags:['krillion','daily','trivia','quiz','rare','answers'],
 controls:'Opens official Krillion in a new tab. The original website manages progress.'
},{
 id:'cookie-clicker',save:'resume',title:'Cookie Clicker',category:'Clicker',players:'Single player',
 description:'Bake cookies, buy buildings, and grow your own cookie empire.',
 image:'../games/cookie-clicker/cover.png',src:'../games/cookie-clicker/index.html?v=2&save=1',
 mobileSrc:'../games/cookie-clicker/mobile.html?v=2&save=1',restartLabel:'Reload',
 tags:['cookies','baking','idle','incremental','clicker','upgrades'],
 controls:'Click the big cookie and buy buildings. The game autosaves; use Options → Save before leaving.'
},{
 id:'electron-dash',title:'Electron Dash',category:'Action',players:'Single player',
 description:'Race through a neon tunnel, dodge hazards, and leap across gaps.',
 image:'../games/electron-dash/cover.png',src:'../games/electron-dash/index.html?v=2&save=1',
 tags:['electron','dash','runner','neon','tunnel','jump'],
 controls:'Use the on-screen arrow and Jump buttons on phones. Keyboard: A/D or Left/Right to move; W, Up Arrow, or Space to jump.'
},{
 id:'pokemon-cry',save:'resume',title:'Guess the Pokémon (Cry)',category:'Quiz',players:'Single player',
 description:'Listen to a Pokémon cry and choose the correct name. Includes seven generations.',
 image:'../games/pokemon-cry/cover.jpg',src:'../games/pokemon-cry/index.html?save=1',
 tags:['pokemon','pokémon','guess','cry','sound','quiz'],
 controls:'Tap Play to hear the cry, then choose an answer. Use the generation buttons to change the Pokémon pool.'
},{
 id:'pokemon-stats',save:'resume',title:'Guess the Pokémon (Stats)',category:'Quiz',players:'Single player',
 description:'Identify a mystery Pokémon from its six base stats, with optional type and ability hints.',
 image:'../games/pokemon-stats/cover.jpg',src:'../games/pokemon-stats/index.html?save=1',
 tags:['pokemon','pokémon','guess','stats','quiz'],
 controls:'Read the stat bars, type a name, and press Guess. Show values and Hint reveal more clues; Reveal answer skips to the solution.'
},{
 id:'moto-x3m',title:'Moto X3M',category:'Racing',players:'Single player',
 description:'Race across wild stunt tracks, clear the obstacles, and stick the landing.',
 image:'../games/moto-x3m/cover.png',src:'../games/moto-x3m/index.html?save=1',
 tags:['motorbike','bike','motorcycle','stunts','racing','moto','x3m'],
 controls:'Arrow keys to ride and lean. Use the game’s on-screen controls on touch devices.'
},{
 id:'paper-io',title:'Paper.io 2',category:'Action',players:'Single player',
 description:'Claim territory, close your loops, and protect your trail from rival bots.',
 image:'../games/paper-io/cover.jpg',src:'../games/paper-io/index.html?v=4&save=1',
 tags:['paper','io','territory','capture','arena'],
 controls:'Steer with your mouse or arrow keys. Return to your territory to capture land; keep your trail safe.'
},{
 id:'pokemon-leafgreen',title:'Pokémon LeafGreen',category:'Adventure',players:'Single player',
 description:'Browser-playable Game Boy Advance emulator for your authorized LeafGreen game file. Select it once; this browser can remember it for next time.',
 image:'../games/pokemon-leafgreen/cover.jpg',src:'../games/pokemon-leafgreen/index.html?v=4&save=1',
 tags:['pokemon','pokémon','leafgreen','gba','adventure','rpg'],
 controls:'Requires your own authorized Pokémon LeafGreen .gba file; the ROM is not bundled. Use arrow keys, Z/X, or touch controls. Save in-game and export backups before clearing browser data.'
},{
 id:'pokemon-showdown',title:'Pokémon Showdown',category:'Strategy',players:'Online multiplayer',
 description:'Build a team, find a battle, or challenge a friend to a Pokémon match.',
 image:'../games/arcade-covers/pokemon-showdown.png',src:'../games/pokemon-showdown.html?embed=1&save=1',allowForms:true,
 tags:['pokemon','pokémon','showdown','battle','teams','strategy','multiplayer'],
 controls:'Choose a name, then Battle! for matchmaking or Find a user to challenge a friend.'
},{
 id:'random-trivia',save:'resume',title:'Random Trivia',category:'Quiz',players:'Single player',
 description:'Test your knowledge with ten random multiple-choice questions across a mix of topics.',
 image:'../games/random-trivia/cover.jpg',src:'../games/random-trivia/index.html?save=1',
 tags:['random','trivia','quiz','questions','knowledge'],
 controls:'Choose one answer per question, then press Next. Finish ten questions to see your score; restart for another random round.'
},{
 id:'retro-bowl',title:'Retro Bowl',category:'Sports',players:'Single player',
 description:'Manage your football team, call the plays, and chase a championship in pixel-art football.',
 image:'../games/retro-bowl/quarterback-cover.jpg',src:'../games/retro-bowl/index.html?save=1',
 tags:['retro','bowl','football','sports','quarterback','touchdown'],
 controls:'Click or tap to navigate. Drag back from your quarterback and release to pass; use the game’s tutorial for running and kicking. Progress saves in this browser.'
},{
 id:'stickman-hook',title:'Stickman Hook',category:'Action',players:'Single player',
 description:'Swing from hook to hook, build momentum, and reach the finish line.',
 image:'../games/stickman-hook/cover.png',src:'../games/stickman-hook/index.html?save=1',
 tags:['stickman','hook','swing','rope','physics','platformer'],
 controls:'Hold the mouse button or touch the screen to hook and swing. Release to let go.'
},{
 id:'worlds-hardest-game',title:"World’s Hardest Game",category:'Arcade',players:'Single player',
 description:'Guide the red square past blue enemies, collect every coin, and reach the green safe zone.',
 image:'../games/worlds-hardest-game/cover.jpg',src:'../games/worlds-hardest-game/index.html?v=2&save=1',
 tags:['worlds','hardest','game','dodge','arcade','platformer','puzzle'],
 controls:'Use arrow keys or WASD to move. On phones, use the touch controls. Collect yellow coins and reach the green zone; P pauses and M mutes.'
},{
 id:'yohoho',title:'Yohoho.io',category:'Action',players:'Single player',
 description:'Battle pirates, collect doubloons, and be the last pirate standing.',
 image:'../games/yohoho/cover.jpg',src:'../games/yohoho/index.html?v=2&save=1',
 tags:['pirate','battle','royale','yohoho','io','action'],
 controls:'Move with your mouse, WASD, or arrow keys. Click or press Space to attack; hold to charge a dash.'
},
{
 "id": "subway-surfers",
 "ranked": true,
 "title": "Subway Surfers",
 "category": "Action",
 "players": "Single player",
 "description": "Dodge subway trains, collect coins, and keep the chase going.",
 "image": "../games/subway-surfers/NewYorkIcon.png",
 "src": "../games/subway-surfers/index.html?v=4&save=1",
 "tags": [
  "subway",
  "surfers",
  "runner",
  "trains"
 ],
 "controls": "Arrow keys or swipe to switch lanes, jump, and roll. Follow the in-game tutorial."
},
{
 "id": "minecraft-browser",
 "title": "Minecraft 1.5.2 (Browser Port)",
 "category": "Adventure",
 "players": "Single player / compatible servers",
 "description": "Survival and creative building through the Eaglercraft 1.5.2 browser port. Shares the client and saved worlds with the Eaglercraft entry.",
 "image": "../games/eaglercraft/cover.jpg",
 "src": "../games/eaglercraft/index.html?v=1&save=1",
 "tags": [
  "minecraft",
  "java",
  "browser port",
  "eaglercraft",
  "1.5.2",
  "survival",
  "creative",
  "building"
 ],
 "controls": "Keyboard and mouse: WASD moves, Space jumps, E opens inventory, left click mines and right click places blocks. Escape pauses. Worlds save in this browser and are shared with Eaglercraft; export backups before clearing browser data. Multiplayer requires a compatible server."
},
{
 "id": "eaglercraft",
 "title": "Eaglercraft",
 "category": "Adventure",
 "players": "Single player / server client",
 "description": "Eaglercraft 1.5.2 browser client with local singleplayer worlds. Multiplayer requires a compatible server.",
 "image": "../games/eaglercraft/cover-logo.jpg",
 "src": "../games/eaglercraft/index.html?v=1&save=1",
 "tags": [
  "eaglercraft",
  "blocks",
  "building",
  "survival",
  "sandbox"
 ],
 "controls": "Keyboard and mouse: WASD to move, Space to jump, E for inventory, and Escape to pause. Worlds save in this browser; export backups before clearing browser data."
},
{
 "id": "monkey-mart",
 "title": "Monkey Mart",
 "category": "Simulation",
 "players": "Single player",
 "description": "Harvest produce, stock shelves, and grow your own monkey-run supermarket.",
 "image": "../games/monkey-mart/unnamed.png",
 "src": "../games/monkey-mart/index.html?v=1&save=1",
 "tags": [
  "monkey",
  "mart",
  "shop",
  "supermarket",
  "management"
 ],
 "controls": "Move with WASD or arrow keys, or use the game’s touch controls. Stand near produce and shelves to harvest and stock automatically."
},
{
 "id": "drift-boss",
 "title": "Drift Boss",
 "category": "Racing",
 "players": "Single player",
 "description": "Time every drift to stay on a twisting road and beat your best distance.",
 "image": "../games/drift-boss/icon.png",
 "src": "../games/drift-boss/index.html?v=1&save=1",
 "tags": [
  "drift",
  "boss",
  "car",
  "racing",
  "timing"
 ],
 "controls": "Hold Space, the mouse button, or the touch screen to drift right; release to steer left."
},
{
 "id": "drive-mad",
 "title": "Drive Mad",
 "category": "Racing",
 "players": "Single player",
 "description": "Balance your truck over tricky obstacles and reach the finish without flipping.",
 "image": "../games/drive-mad/webapp/cover.jpg",
 "src": "../games/drive-mad/index.html?v=1&save=1",
 "tags": [
  "drive",
  "mad",
  "truck",
  "balance",
  "physics"
 ],
 "controls": "Use arrow keys or WASD to drive and balance. Touch players can use the game’s on-screen controls."
},
{
 "id": "slope-unblocked",
 "title": "Slope",
 "category": "Arcade",
 "players": "Single player",
 "description": "Steer a rolling ball down an endless neon slope and stay on the track.",
 "image": "../games/slope-unblocked/slope4.jpeg",
 "src": "../games/slope-unblocked/index.html?v=2&save=1",
 "tags": [
  "slope",
  "ball",
  "neon",
  "runner",
  "arcade"
 ],
 "controls": "Use Left/Right or A/D to steer. Click Play in the game menu. Keyboard recommended."
},
{
 "id": "vex",
 "title": "Vex",
 "category": "Action",
 "players": "Single player",
 "description": "Guide a stick figure through spike-filled obstacle courses in the original Vex platformer.",
 "image": "../games/vex/icon.png",
 "src": "../games/vex/index.html?v=1&save=1",
 "tags": [
  "vex",
  "stickman",
  "platformer",
  "obstacles",
  "flash"
 ],
 "controls": "Click Play through the original intro, then use WASD or arrow keys to move and jump. Runs locally through Ruffle; keyboard recommended."
},
{
 "id": "suika",
 "save": "resume",
 "title": "Suika Game",
 "category": "Puzzle",
 "players": "Single player",
 "description": "A GitHub-based Suika clone: drop matching fruits, merge bigger ones, and aim for a watermelon.",
 "image": "../games/suika/cover.jpg",
 "src": "../games/suika/index.html?v=1&save=1",
 "tags": [
  "suika",
  "watermelon",
  "fruit",
  "merge",
  "puzzle",
  "physics"
 ],
 "controls": "Click or tap inside the container to drop fruit. Match two of the same fruit to merge them. New game restarts; your fruit pile and best score autosave in this browser."
},{
 id:'balloon-bastion',title:'Balloon Bastion',category:'Strategy',players:'Single player',
 description:'Defend a winding trail from waves of balloons using four upgradeable original towers.',
 image:'../games/balloon-bastion/cover.jpg',src:'../games/balloon-bastion/index.html?v=1&save=1',
 tags:['balloon','bastion','tower','defense','strategy','waves','td'],
 controls:'Pick a tower, then click or tap open ground to place it. Start waves, pop balloons, upgrade towers, and defend your portal. Keyboard: 1–4 to select towers, Space to start or pause, Esc to deselect. Progress autosaves between waves.'
},
{
 "id": "a-small-world-cup",
 "title": "A Small World Cup",
 "category": "Sports",
 "players": "Single player",
 "description": "Swing your ragdoll footballer, score goals, and chase the cup.",
 "image": "../games/a-small-world-cup/cover.jpg",
 "src": "../games/a-small-world-cup/index.html?v=1",
 "save": "resume",
 "tags": [
  "small",
  "world",
  "cup",
  "football",
  "soccer",
  "sports"
 ],
 "controls": "Click or tap, drag to aim, then release to kick. Your match state autosaves in this browser."
}
,
{
 "id": "basket-bros",
 "title": "Basket Bros",
 "category": "Sports",
 "players": "1\u20132 players (local)",
 "description": "Jump, shoot, and dunk in fast basketball matches.",
 "image": "../games/basket-bros/thumb.jpg",
 "src": "../games/basket-bros/index.html?v=1",
 "tags": [
  "basket",
  "bros",
  "basketball",
  "sports",
  "two",
  "player"
 ],
 "controls": "WASD or arrow keys to move; jump twice to shoot. Space/Enter attacks or defends. Local play is supported."
}
,
{
 "id": "drift-hunters",
 "title": "Drift Hunters",
 "category": "Racing",
 "players": "Single player",
 "description": "Drift through 3D tracks, earn credits, and tune your garage.",
 "image": "../games/drift-hunters/icon.png",
 "src": "../games/drift-hunters/index.html?v=1",
 "tags": [
  "drift",
  "hunters",
  "cars",
  "racing",
  "garage",
  "tuning"
 ],
 "controls": "WASD/arrow keys to drive, Space to brake, C to change camera, Shift/Ctrl to shift gears. Large 3D game; let loading finish. Keyboard recommended."
}
,
{
 "id": "super-mario-64",
 "title": "Super Mario 64",
 "category": "Adventure",
 "players": "Single player",
 "description": "Explore Princess Peach’s castle and collect Power Stars in the original Nintendo 64 adventure.",
 "image": "../games/super-mario-64/cover.png",
 "src": "../games/super-mario-64/index.html?v=1",
 "save": "resume",
 "tags": [
  "super",
  "mario",
  "64",
  "n64",
  "nintendo",
  "platformer"
 ],
 "controls": "Press Enter to start Mario. If it doesn’t respond, click inside the game first, then press Enter again. Arrow keys move, X jumps, Z attacks. Keyboard or connected controller required. Progress saves on this device; keep browser data to retain it."
}
];
