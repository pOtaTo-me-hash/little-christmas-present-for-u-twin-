/*
  EDIT YOUR FRIENDS HERE.
  Replace "Bestie 1" ... "Bestie 10" with their real names.
  Replace each flower value with her actual favorite flower:
  rose, tulip, sunflower, daisy, lily, peony, lavender, orchid, carnation, or cherry.
*/
const friends = [
  { name: "charlene", flower: "dark red roses, with small red filler springs and dark leaves", flowerImage: "assets/flower/charlene flower.png", greeting: "Hi, atee chaaa!", message: "Thank you for being one of the people who make life brighter. I hope you never forget how special you are. Keep smiling, keep blooming, and remember that I am always cheering for you ate.", signature: "I love you mwaaa ♡" },
  { name: "clara", flower: "white lilies, with lily buds, a white carnation-like bloom, small white fillers and eucalyptus", flowerImage: "assets/flower/clara.png", greeting: "Hi, clarabels!", message: "You deserve gentle days, genuine happiness, and all the beautiful things life can offer. Thank you for being you. I'm lucky to have you in my life ateccoo.", signature: "lots of love claa mwaa♡" },
  { name: "jezza", flower: "sunflowers, with small daisies and yellowish filler sprigs", flowerImage: "assets/flower/jizza.png", greeting: "Hi, jizzamae!", message: "A little reminder that you are appreciated more than you know. Thank you for the laughs, the memories, the bardagulan and the friendship. Keep blooming, pretty jizzagirl!", signature: "labyuuuu mwaaa ♡" },
  { name: "gian", flower: "pink carnations, with small white fillers and eucalyptus", flowerImage: "assets/flower/Gian.png", greeting: "Hi, yanyan!", message: "No matter how busy life gets, I hope you always make time to care for yourself. You are loved, valued, and capable of so many wonderful things yan so smile sweetheart.", signature: "Always cheering for you ♡" },
  { name: "josephine", flower: "pink roses, with a small carnation-like bloom, tiny whihte fillers and eucalyptus", flowerImage: "assets/flower/josephine.png", greeting: "Hi, phinnay!", message: "Thank you for being part of my little world. I hope this tiny bouquet brings you a smile and reminds you that you deserve flowers just because you exist.", signature: "With love mwaa ♡" },
  { name: "kai", flower: "dusty pink roses, with lavender, baby'sbreath, pampas grass, bunny tails and eucalyptus", flowerImage: "assets/flower/kai.png", greeting: "Hi, kaiiiying!", message: "May your days be filled with soft moments, big dreams, and people who make you feel safe and seen. I'm grateful for you, bestie.", signature: "labyuuuuu mwaaaa ♡" },
  { name: "myra", flower: "red-pink tulips", flowerImage: "assets/flower/Myra.png", greeting: "Hi, ate myyyy!", message: "Here's a little virtual bouquet for a lovely mother, woman and human that you are. You have your own kind of magic ate so keep being wonderfully you.", signature: "Sending hugs and kisses mwaaaa♡" },
  { name: "nicole", flower: "white tulips, with small white blooms and greenery", flowerImage: "assets/flower/nicole flower.png", greeting: "Hi, mammiiii!", message: "A little reminder that never dim your light just to fit into places that don't see your worth. Thank you for every conversation, every laugh, and every memories and moments we shared together. You mean a lot to me mamii.", signature: "xoxo love u mamiii mwaa ♡" },
  { name: "robemie", flower: "lavender and purple daisy-like flowers", flowerImage: "assets/flower/robemie.png", greeting: "Hi, miiieee!", message: "I hope you get the same kindness that you so freely give to others. Please remember to be proud of yourself. You are doing better than you think.", signature: "love lots mwaaa ♡" },
];

const screens = {
  intro: document.getElementById("introScreen"),
  picker: document.getElementById("pickerScreen"),
  bouquet: document.getElementById("bouquetScreen"),
  message: document.getElementById("messageScreen")
};

function showScreen(screenName) {
  Object.values(screens).forEach(screen => screen.classList.add("hidden"));
  screens[screenName].classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function makeFlowerSvg(flower) {
  const palettes = {
    rose: ["#e98ca9", "#f5b4c7", "#c96b88"],
    tulip: ["#ef9eb5", "#ffd1dc", "#d77c98"],
    sunflower: ["#f3bd45", "#ffdc78", "#a96c32"],
    daisy: ["#fff7ed", "#ffffff", "#e6a64b"],
    lily: ["#fff0f2", "#ffd5df", "#d98ba1"],
    peony: ["#ee9bb7", "#ffd0dc", "#c86f8c"],
    lavender: ["#a88bc9", "#d1b9e8", "#8064a4"],
    orchid: ["#d9a0d4", "#f2c8eb", "#9d6a9c"],
    carnation: ["#f18ca8", "#ffc4d2", "#c86f8c"],
    cherry: ["#f6b5c9", "#ffe0e8", "#d88ca4"]
  };
  const colors = palettes[flower] || palettes.rose;
  const flowerGroups = Array.from({ length: 5 }, (_, i) => {
    const x = [40, 82, 125, 168, 210][i];
    const y = [65, 35, 58, 28, 68][i];
    const petalCount = flower === "sunflower" ? 12 : flower === "lavender" ? 5 : 8;
    const petals = Array.from({ length: petalCount }, (_, j) => {
      const angle = (360 / petalCount) * j;
      const rx = flower === "tulip" ? 7 : 8;
      const ry = flower === "tulip" ? 13 : 10;
      return `<ellipse cx="0" cy="-10" rx="${rx}" ry="${ry}" transform="rotate(${angle})" fill="${colors[0]}"/>`;
    }).join("");
    const center = flower === "sunflower" ? "#80502e" : colors[2];
    const bloom = flower === "tulip"
      ? `<path d="M-15 7 Q-18 -20 -8 -22 Q-2 -24 0 -13 Q5 -25 11 -20 Q19 -13 15 7 Q0 18 -15 7Z" fill="${colors[0]}" stroke="${colors[2]}" stroke-width="2"/>`
      : `${petals}<circle r="6" fill="${center}"/>`;
    return `<g transform="translate(${x} ${y})">${bloom}</g>`;
  }).join("");
  return `<svg viewBox="0 0 250 190" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#62845f" stroke-width="3" stroke-linecap="round" fill="none">
      <path d="M40 70 Q70 120 120 178 M82 42 Q90 115 120 178 M125 65 L125 178 M168 38 Q155 120 125 178 M210 75 Q175 130 125 178"/>
    </g>
    <g fill="#82a77a">
      <path d="M75 112 Q43 91 37 108 Q54 130 75 112Z"/><path d="M162 120 Q197 94 205 111 Q187 134 162 120Z"/>
      <path d="M103 145 Q75 127 69 145 Q87 163 103 145Z"/><path d="M144 151 Q171 129 179 147 Q161 166 144 151Z"/>
    </g>
    ${flowerGroups}
    <path d="M95 164 Q125 178 155 164 L148 188 Q125 195 102 188Z" fill="#e9c8a8" stroke="#c69e7c" stroke-width="2"/>
    <path d="M125 175 C105 155 95 174 117 183 C100 194 124 199 125 184 C135 200 155 190 134 182 C155 165 138 155 125 175Z" fill="#e88eaa" stroke="#c86f8c" stroke-width="2"/>
  </svg>`;
}

function chooseFriend(index) {
  const friend = friends[index];
  document.getElementById("bouquetHeading").textContent = `A bouquet for ${friend.name} ♡`;
  document.getElementById("flowerCaption").textContent = `A little bunch of ${friend.flower} flowers, picked just for you.`;
  const flowerBunch = document.getElementById("flowerBunch");
  if (friend.flowerImage && friend.flowerImage.trim() !== "") {
    const image = document.createElement("img");
    image.className = "custom-flower-image";
    image.src = friend.flowerImage;
    image.alt = `A bouquet of ${friend.flower} flowers`;
    image.onerror = () => { flowerBunch.innerHTML = makeFlowerSvg(friend.flower); };
    flowerBunch.replaceChildren(image);
  } else {
    flowerBunch.innerHTML = makeFlowerSvg(friend.flower);
  }
  document.getElementById("friendGreeting").textContent = friend.greeting;
  document.getElementById("messageTitle").textContent = friend.greeting;
  document.getElementById("messageText").textContent = friend.message;
  document.getElementById("messageSignature").textContent = friend.signature;
  showScreen("bouquet");
}

const friendList = document.getElementById("friendList");
friends.forEach((friend, index) => {
  const button = document.createElement("button");
  button.className = "friend-button";
  button.type = "button";
  button.innerHTML = `<span class="heart">♡</span>${friend.name}`;
  button.addEventListener("click", () => chooseFriend(index));
  friendList.appendChild(button);
});

document.getElementById("openGiftButton").addEventListener("click", () => showScreen("picker"));
document.getElementById("readMessageButton").addEventListener("click", () => showScreen("message"));
document.getElementById("backButton").addEventListener("click", () => showScreen("bouquet"));
document.getElementById("chooseAgainButton").addEventListener("click", () => showScreen("picker"));
document.getElementById("messageChooseAgainButton").addEventListener("click", () => showScreen("picker"));
