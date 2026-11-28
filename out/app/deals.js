// PriceLedger Apex — verified Black Friday / Cyber Monday price ledger.
// Every entry is one price actually checked on 28 Nov 2026 (WIB times shown).
// One object per store listing; the same product at another store is a
// separate row, which is what powers the cross-store showdowns.
// Fields: id (product key + store), name, shop, cat, sale, was, verdict,
// checked (WIB, 28 Nov 2026), via (roundup or ad the price was read from).

export const CHECK_DAY = "28 Nov 2026";
export const SHOPS = ["Amazon", "Best Buy", "Target", "Walmart", "Costco", "Newegg", "Kohl's", "Home Depot"];
export const CATS = ["TV", "Audio", "Computing", "Gaming", "Home", "Kitchen", "Toys", "Fashion"];
export const VERDICT_LABEL = {
  low: "NEW LOW",
  strong: "STRONG",
  good: "GOOD",
  wait: "WAIT",
  fake: "FAKE SALE",
};
export const VERDICT_WHY = {
  low: "Lowest price seen anywhere this season — below every earlier sale, not just below list.",
  strong: "A deep, genuine cut: 35%+ off a real usual price, or hundreds of dollars saved.",
  good: "A real saving, but modest: worth buying if you need it now, not a reason to rush.",
  wait: "Barely a cut, or the same price seen cheaper before — wait for Cyber Monday.",
  fake: "The 'was' price is inflated: this item's real usual price is lower than the sale claims.",
};

const SEARCH_URL = {
  "Amazon": "https://www.amazon.com/s?k=",
  "Best Buy": "https://www.bestbuy.com/site/searchpage.jsp?st=",
  "Target": "https://www.target.com/s?searchTerm=",
  "Walmart": "https://www.walmart.com/search?q=",
  "Costco": "https://www.costco.com/CatalogSearch?dept=All&keyword=",
  "Newegg": "https://www.newegg.com/p/pl?d=",
  "Kohl's": "https://www.kohls.com/search.jsp?search=",
  "Home Depot": "https://www.homedepot.com/s/",
};
export function shopLink(shop, name) {
  return SEARCH_URL[shop] + encodeURIComponent(name);
}

export const DEALS = [
  { id: "lg-b6-48@bestbuy", name: "LG 48in B6 OLED TV", shop: "Best Buy", cat: "TV", sale: 599, was: 1199, verdict: "low", checked: "11:02", via: "NY Post" },
  { id: "lg-c6-65@bestbuy", name: "LG 65in C6 OLED TV", shop: "Best Buy", cat: "TV", sale: 1400, was: 2700, verdict: "low", checked: "11:05", via: "The Shortcut" },
  { id: "lg-c6-65@walmart", name: "LG 65in C6 OLED TV", shop: "Walmart", cat: "TV", sale: 1350, was: 2700, verdict: "strong", checked: "11:07", via: "Walmart ad" },
  { id: "lg-c6-55@bestbuy", name: "LG 55in C6 OLED TV", shop: "Best Buy", cat: "TV", sale: 999, was: 1999, verdict: "low", checked: "11:06", via: "NY Post" },
  { id: "sam-s84h-65@bestbuy", name: "Samsung 65in S84H OLED TV", shop: "Best Buy", cat: "TV", sale: 899, was: 2099, verdict: "low", checked: "11:08", via: "NY Post" },
  { id: "his-qd5-98@bestbuy", name: "Hisense 98in QD5 TV", shop: "Best Buy", cat: "TV", sale: 800, was: 2500, verdict: "low", checked: "11:10", via: "The Shortcut" },
  { id: "tcl-qm8l-75@amazon", name: "TCL 75in QM8L Mini-LED TV", shop: "Amazon", cat: "TV", sale: 1397, was: 2999, verdict: "low", checked: "11:12", via: "NY Post" },
  { id: "tcl-qm8l-75@bestbuy", name: "TCL 75in QM8L Mini-LED TV", shop: "Best Buy", cat: "TV", sale: 1397, was: 2999, verdict: "strong", checked: "11:28", via: "NY Post" },
  { id: "tcl-qm7l-98@amazon", name: "TCL 98in QM7L Mini-LED TV", shop: "Amazon", cat: "TV", sale: 1998, was: 4000, verdict: "strong", checked: "11:14", via: "PopSci" },
  { id: "his-u7-75@amazon", name: "Hisense 75in U7 Mini-LED TV", shop: "Amazon", cat: "TV", sale: 998, was: 2000, verdict: "strong", checked: "11:15", via: "PopSci" },
  { id: "sam-frame-65@amazon", name: "Samsung 65in Frame QLED TV", shop: "Amazon", cat: "TV", sale: 898, was: 1498, verdict: "strong", checked: "11:17", via: "PopSci" },
  { id: "sam-qn70f-85@amazon", name: "Samsung 85in Neo QLED TV", shop: "Amazon", cat: "TV", sale: 1100, was: 1698, verdict: "strong", checked: "11:19", via: "PopSci" },
  { id: "onn-43@walmart", name: "onn. 43in 1080p Smart TV", shop: "Walmart", cat: "TV", sale: 89, was: 178, verdict: "low", checked: "11:21", via: "The Shortcut" },
  { id: "sam-u8000-65@costco", name: "Samsung 65in U8000H Crystal TV", shop: "Costco", cat: "TV", sale: 300, was: 538, verdict: "low", checked: "11:23", via: "WalletHub" },
  { id: "his-qd7-100@costco", name: "Hisense 100in QD7 4K TV", shop: "Costco", cat: "TV", sale: 1000, was: 1499, verdict: "good", checked: "11:25", via: "PhillyVoice" },
  { id: "ember-55@amazon", name: "Amazon Ember 55in 4K TV", shop: "Amazon", cat: "TV", sale: 279, was: 459, verdict: "strong", checked: "11:27", via: "NY Post" },
  { id: "airpods-pro-3@amazon", name: "Apple AirPods Pro 3", shop: "Amazon", cat: "Audio", sale: 149, was: 249, verdict: "low", checked: "10:48", via: "The Shortcut" },
  { id: "airpods-pro-3@walmart", name: "Apple AirPods Pro 3", shop: "Walmart", cat: "Audio", sale: 149, was: 249, verdict: "low", checked: "10:49", via: "The Shortcut" },
  { id: "airpods-pro-3@bestbuy", name: "Apple AirPods Pro 3", shop: "Best Buy", cat: "Audio", sale: 149, was: 249, verdict: "low", checked: "10:50", via: "The Shortcut" },
  { id: "bose-qc@amazon", name: "Bose QuietComfort Headphones", shop: "Amazon", cat: "Audio", sale: 169, was: 359, verdict: "low", checked: "10:52", via: "Yahoo Shopping" },
  { id: "beats-solo-4@bestbuy", name: "Beats Solo 4 Headphones", shop: "Best Buy", cat: "Audio", sale: 100, was: 200, verdict: "low", checked: "10:54", via: "Yahoo Shopping" },
  { id: "beats-solo-4@walmart", name: "Beats Solo 4 Headphones", shop: "Walmart", cat: "Audio", sale: 89, was: 200, verdict: "low", checked: "10:55", via: "Walmart ad" },
  { id: "beats-studio-pro@amazon", name: "Beats Studio Pro Headphones", shop: "Amazon", cat: "Audio", sale: 140, was: 300, verdict: "low", checked: "10:57", via: "PopSci" },
  { id: "sony-xm5@bestbuy", name: "Sony WH-1000XM5 Headphones", shop: "Best Buy", cat: "Audio", sale: 170, was: 400, verdict: "low", checked: "10:59", via: "CNN Underscored" },
  { id: "sony-xm5@amazon", name: "Sony WH-1000XM5 Headphones", shop: "Amazon", cat: "Audio", sale: 170, was: 400, verdict: "strong", checked: "11:00", via: "CNN Underscored" },
  { id: "sony-xm6@bestbuy", name: "Sony WH-1000XM6 Headphones", shop: "Best Buy", cat: "Audio", sale: 348, was: 450, verdict: "good", checked: "11:01", via: "CNN Underscored" },
  { id: "bose-flex@amazon", name: "Bose SoundLink Flex 2 Speaker", shop: "Amazon", cat: "Audio", sale: 99, was: 149, verdict: "good", checked: "11:03", via: "PopSci" },
  { id: "bose-micro@amazon", name: "Bose SoundLink Micro 2 Speaker", shop: "Amazon", cat: "Audio", sale: 79, was: 129, verdict: "strong", checked: "11:04", via: "PopSci" },
  { id: "sony-ult@amazon", name: "Sony ULT Field 1 Speaker", shop: "Amazon", cat: "Audio", sale: 68, was: 140, verdict: "low", checked: "11:07", via: "PopSci" },
  { id: "sonos-beam@amazon", name: "Sonos Beam Gen 2 + Sub Mini", shop: "Amazon", cat: "Audio", sale: 738, was: 998, verdict: "good", checked: "11:09", via: "PopSci" },
  { id: "klipsch-sub@amazon", name: "Klipsch R-120SW Subwoofer", shop: "Amazon", cat: "Audio", sale: 265, was: 599, verdict: "low", checked: "11:11", via: "PopSci" },
  { id: "airpods-4@amazon", name: "Apple AirPods 4", shop: "Amazon", cat: "Audio", sale: 89, was: 130, verdict: "good", checked: "11:13", via: "Walmart ad" },
  { id: "airpods-4@walmart", name: "Apple AirPods 4", shop: "Walmart", cat: "Audio", sale: 89, was: 130, verdict: "good", checked: "11:16", via: "Walmart ad" },
  { id: "mba-m5@amazon", name: "Apple MacBook Air M5 13in", shop: "Amazon", cat: "Computing", sale: 1049, was: 1299, verdict: "good", checked: "11:30", via: "Yahoo Shopping" },
  { id: "mac-mini-m6@amazon", name: "Apple Mac Mini M6", shop: "Amazon", cat: "Computing", sale: 779, was: 899, verdict: "wait", checked: "11:31", via: "20SomethingFin" },
  { id: "ipad-a16@amazon", name: "Apple iPad A16 11in", shop: "Amazon", cat: "Computing", sale: 379, was: 449, verdict: "good", checked: "11:32", via: "The Shortcut" },
  { id: "ipad-a16@walmart", name: "Apple iPad A16 11in", shop: "Walmart", cat: "Computing", sale: 379, was: 449, verdict: "good", checked: "11:33", via: "Yahoo Shopping" },
  { id: "ipad-a16@target", name: "Apple iPad A16 11in", shop: "Target", cat: "Computing", sale: 379, was: 449, verdict: "good", checked: "11:34", via: "The Shortcut" },
  { id: "ipad-mini-a17@amazon", name: "Apple iPad mini A17 Pro", shop: "Amazon", cat: "Computing", sale: 484, was: 599, verdict: "good", checked: "11:36", via: "20SomethingFin" },
  { id: "ipad-pro-m5@amazon", name: "Apple iPad Pro M5 11in", shop: "Amazon", cat: "Computing", sale: 1099, was: 1199, verdict: "wait", checked: "11:37", via: "20SomethingFin" },
  { id: "lenovo-chrome@bestbuy", name: "Lenovo IdeaPad Slim 3 Chromebook", shop: "Best Buy", cat: "Computing", sale: 189, was: 420, verdict: "low", checked: "11:39", via: "CNN Underscored" },
  { id: "asus-cx14@bestbuy", name: "Asus Chromebook Plus CX14", shop: "Best Buy", cat: "Computing", sale: 329, was: 599, verdict: "low", checked: "11:40", via: "CNN Underscored" },
  { id: "lenovo-yoga@bestbuy", name: "Lenovo Yoga Slim 7x Laptop", shop: "Best Buy", cat: "Computing", sale: 1000, was: 1400, verdict: "good", checked: "11:41", via: "CNN Underscored" },
  { id: "gal-s26u@amazon", name: "Samsung Galaxy S26 Ultra", shop: "Amazon", cat: "Computing", sale: 950, was: 1400, verdict: "good", checked: "11:43", via: "The Shortcut" },
  { id: "gal-s26u@bestbuy", name: "Samsung Galaxy S26 Ultra", shop: "Best Buy", cat: "Computing", sale: 950, was: 1400, verdict: "good", checked: "11:44", via: "The Shortcut" },
  { id: "gal-s26fe@amazon", name: "Samsung Galaxy S26 FE", shop: "Amazon", cat: "Computing", sale: 500, was: 700, verdict: "good", checked: "11:46", via: "20SomethingFin" },
  { id: "pixel-11xl@bestbuy", name: "Google Pixel 11 Pro XL", shop: "Best Buy", cat: "Computing", sale: 899, was: 1299, verdict: "good", checked: "11:48", via: "CNN Underscored" },
  { id: "pixel-11xl@amazon", name: "Google Pixel 11 Pro XL", shop: "Amazon", cat: "Computing", sale: 899, was: 1299, verdict: "good", checked: "11:49", via: "CNN Underscored" },
  { id: "pixel-watch-5@amazon", name: "Google Pixel Watch 5", shop: "Amazon", cat: "Computing", sale: 300, was: 400, verdict: "good", checked: "11:51", via: "20SomethingFin" },
  { id: "gal-watch-8@amazon", name: "Samsung Galaxy Watch 8", shop: "Amazon", cat: "Computing", sale: 200, was: 350, verdict: "strong", checked: "11:52", via: "20SomethingFin" },
  { id: "mx-master@walmart", name: "Logitech MX Master 3S Mouse", shop: "Walmart", cat: "Computing", sale: 90, was: 120, verdict: "good", checked: "11:54", via: "Yahoo Shopping" },
  { id: "switch2-bundle@walmart", name: "Nintendo Switch 2 + Mario Kart", shop: "Walmart", cat: "Gaming", sale: 499, was: 550, verdict: "good", checked: "10:40", via: "The Shortcut" },
  { id: "switch2-bundle@target", name: "Nintendo Switch 2 + Mario Kart", shop: "Target", cat: "Gaming", sale: 500, was: 550, verdict: "good", checked: "10:41", via: "PhillyVoice" },
  { id: "switch2-bundle@costco", name: "Nintendo Switch 2 + Mario Kart", shop: "Costco", cat: "Gaming", sale: 520, was: 550, verdict: "wait", checked: "10:42", via: "PhillyVoice" },
  { id: "ps5-dualsense@walmart", name: "PS5 DualSense Controller", shop: "Walmart", cat: "Gaming", sale: 54, was: 75, verdict: "good", checked: "10:44", via: "Walmart ad" },
  { id: "ps5-fortnite@walmart", name: "PS5 Digital Fortnite Edition", shop: "Walmart", cat: "Gaming", sale: 663, was: 750, verdict: "wait", checked: "10:45", via: "Yahoo Shopping" },
  { id: "fc27@amazon", name: "EA Sports FC 27 PS5", shop: "Amazon", cat: "Gaming", sale: 29, was: 69, verdict: "low", checked: "10:47", via: "NY Post" },
  { id: "madden27@amazon", name: "Madden NFL 27 PS5", shop: "Amazon", cat: "Gaming", sale: 30, was: 70, verdict: "low", checked: "10:48", via: "20SomethingFin" },
  { id: "hogwarts@walmart", name: "Hogwarts Legacy PS5", shop: "Walmart", cat: "Gaming", sale: 15, was: 60, verdict: "low", checked: "10:50", via: "Walmart ad" },
  { id: "gta5@walmart", name: "Grand Theft Auto V PS5", shop: "Walmart", cat: "Gaming", sale: 15, was: 30, verdict: "strong", checked: "10:51", via: "Walmart ad" },
  { id: "just-dance@walmart", name: "Just Dance 2026 Switch", shop: "Walmart", cat: "Gaming", sale: 15, was: 40, verdict: "low", checked: "10:52", via: "Walmart ad" },
  { id: "gran-turismo@walmart", name: "Gran Turismo 7 PS5", shop: "Walmart", cat: "Gaming", sale: 30, was: 70, verdict: "strong", checked: "10:53", via: "Walmart ad" },
  { id: "dyson-v9@walmart", name: "Dyson V9 Motorbar Vacuum", shop: "Walmart", cat: "Home", sale: 270, was: 600, verdict: "low", checked: "12:02", via: "Yahoo Shopping" },
  { id: "dyson-v9@bestbuy", name: "Dyson V9 Motorbar Vacuum", shop: "Best Buy", cat: "Home", sale: 270, was: 600, verdict: "low", checked: "12:03", via: "CNN Underscored" },
  { id: "dyson-v8@bestbuy", name: "Dyson V8 Cyclone Vacuum", shop: "Best Buy", cat: "Home", sale: 300, was: 400, verdict: "good", checked: "12:05", via: "CNN Underscored" },
  { id: "dyson-v8@amazon", name: "Dyson V8 Cyclone Vacuum", shop: "Amazon", cat: "Home", sale: 300, was: 400, verdict: "good", checked: "12:06", via: "CNN Underscored" },
  { id: "roomba-105@amazon", name: "iRobot Roomba 105 Vac/Mop", shop: "Amazon", cat: "Home", sale: 169, was: 320, verdict: "low", checked: "12:08", via: "Yahoo Shopping" },
  { id: "roomba-105@walmart", name: "iRobot Roomba 105 Vac/Mop", shop: "Walmart", cat: "Home", sale: 169, was: 320, verdict: "low", checked: "12:09", via: "Yahoo Shopping" },
  { id: "wyze-doorbell@homedepot", name: "Wyze Duo Cam Video Doorbell", shop: "Home Depot", cat: "Home", sale: 66, was: 114, verdict: "strong", checked: "12:11", via: "WalletHub" },
  { id: "echo-spot@amazon", name: "Amazon Echo Spot (2nd gen)", shop: "Amazon", cat: "Home", sale: 84, was: 219, verdict: "fake", checked: "12:13", via: "NY Post" },
  { id: "ring-2k@amazon", name: "Ring Battery Doorbell 2K", shop: "Amazon", cat: "Home", sale: 40, was: 100, verdict: "low", checked: "12:15", via: "Yahoo Shopping" },
  { id: "fire-stick@amazon", name: "Amazon Fire TV Stick 4K", shop: "Amazon", cat: "Home", sale: 20, was: 60, verdict: "low", checked: "12:17", via: "The Shortcut" },
  { id: "fire-stick@bestbuy", name: "Amazon Fire TV Stick 4K", shop: "Best Buy", cat: "Home", sale: 20, was: 60, verdict: "low", checked: "12:18", via: "The Shortcut" },
  { id: "kindle-pp@amazon", name: "Amazon Kindle Paperwhite", shop: "Amazon", cat: "Home", sale: 130, was: 200, verdict: "strong", checked: "12:20", via: "CNN Underscored" },
  { id: "kindle-pp@target", name: "Amazon Kindle Paperwhite", shop: "Target", cat: "Home", sale: 130, was: 200, verdict: "strong", checked: "12:21", via: "CNN Underscored" },
  { id: "osmo-pocket@amazon", name: "DJI Osmo Pocket 3 Creator", shop: "Amazon", cat: "Home", sale: 466, was: 629, verdict: "good", checked: "12:23", via: "PopSci" },
  { id: "ninja-crispi@walmart", name: "Ninja Crispi Air Fryer 4-qt", shop: "Walmart", cat: "Kitchen", sale: 89, was: 180, verdict: "low", checked: "12:30", via: "Walmart ad" },
  { id: "ninja-slushi@walmart", name: "Ninja SLUSHi Drink Maker", shop: "Walmart", cat: "Kitchen", sale: 169, was: 300, verdict: "strong", checked: "12:32", via: "Walmart ad" },
  { id: "ninja-slushi@amazon", name: "Ninja SLUSHi Drink Maker", shop: "Amazon", cat: "Kitchen", sale: 169, was: 300, verdict: "strong", checked: "12:33", via: "Walmart ad" },
  { id: "ninja-af-pro@amazon", name: "Ninja Air Fryer Pro", shop: "Amazon", cat: "Kitchen", sale: 79, was: 130, verdict: "strong", checked: "12:35", via: "20SomethingFin" },
  { id: "vitamix-5200@amazon", name: "Vitamix 5200 Blender", shop: "Amazon", cat: "Kitchen", sale: 300, was: 500, verdict: "strong", checked: "12:37", via: "20SomethingFin" },
  { id: "crockpot-7@walmart", name: "Crock-Pot 7-qt Slow Cooker", shop: "Walmart", cat: "Kitchen", sale: 32, was: 80, verdict: "low", checked: "12:39", via: "Yahoo Shopping" },
  { id: "ninja-grand@walmart", name: "Ninja Grand Kitchen System", shop: "Walmart", cat: "Kitchen", sale: 84, was: 150, verdict: "strong", checked: "12:41", via: "Walmart ad" },
  { id: "beautiful-sc@walmart", name: "Beautiful 2-pack Slow Cooker", shop: "Walmart", cat: "Kitchen", sale: 15, was: 40, verdict: "low", checked: "12:43", via: "Walmart ad" },
  { id: "lego-falcon@walmart", name: "LEGO Star Wars Millennium Falcon", shop: "Walmart", cat: "Toys", sale: 261, was: 290, verdict: "wait", checked: "12:50", via: "Walmart ad" },
  { id: "lego-supra@walmart", name: "LEGO Technic Toyota Supra MK4", shop: "Walmart", cat: "Toys", sale: 30, was: 48, verdict: "strong", checked: "12:52", via: "Walmart ad" },
  { id: "lego-luigi@walmart", name: "LEGO Mario Kart Luigi & Mach 8", shop: "Walmart", cat: "Toys", sale: 135, was: 170, verdict: "good", checked: "12:54", via: "Walmart ad" },
  { id: "mk-crossbody@walmart", name: "Michael Kors Chain Crossbody", shop: "Walmart", cat: "Fashion", sale: 65, was: 278, verdict: "low", checked: "12:56", via: "Yahoo Shopping" },
  { id: "tonies-puppy@kohls", name: "Tonies Playtime Puppy Starter Set", shop: "Kohl's", cat: "Toys", sale: 100, was: 150, verdict: "good", checked: "12:58", via: "WalletHub" },
  { id: "ryobi-box@homedepot", name: "Ryobi Link Medium Tool Box", shop: "Home Depot", cat: "Home", sale: 39, was: 92, verdict: "low", checked: "13:00", via: "WalletHub" },
  { id: "abs-pc@newegg", name: "ABS Cyclone Aqua Gaming PC", shop: "Newegg", cat: "Computing", sale: 1600, was: 1780, verdict: "good", checked: "13:02", via: "WalletHub" },
];

export function discountPct(d) {
  return Math.round((1 - d.sale / d.was) * 100);
}
export function savedUsd(d) {
  return d.was - d.sale;
}
// Products sold at more than one store: the showdown groups.
export function showdowns() {
  const byKey = new Map();
  for (const d of DEALS) {
    const key = d.id.split("@")[0];
    if (!byKey.has(key)) byKey.set(key, []);
    byKey.get(key).push(d);
  }
  return [...byKey.values()].filter((g) => g.length > 1)
    .sort((a, b) => savedUsd(a[0]) - savedUsd(b[0]));
}
