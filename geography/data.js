// ---------- OCEANS ----------
const OCEANS = [
  {name:"Pacific Ocean", emoji:"🐋", size:"165 million km²", deepest:"Mariana Trench, 10,935 m",
   fact:"The Pacific is bigger than all the land on Earth put together!"},
  {name:"Atlantic Ocean", emoji:"🐬", size:"106 million km²", deepest:"Puerto Rico Trench, 8,376 m",
   fact:"The Atlantic gets about 2.5 cm wider every year as the continents drift apart."},
  {name:"Indian Ocean", emoji:"🐢", size:"70 million km²", deepest:"Java Trench, 7,290 m",
   fact:"It is the warmest ocean, which makes it great for coral reefs."},
  {name:"Southern Ocean", emoji:"🐧", size:"21 million km²", deepest:"South Sandwich Trench, 7,432 m",
   fact:"It swirls all the way round Antarctica and is home to emperor penguins."},
  {name:"Arctic Ocean", emoji:"🐻‍❄️", size:"14 million km²", deepest:"Molloy Deep, 5,550 m",
   fact:"The smallest ocean is covered in sea ice for most of the year."}
];

const DEPTHS = [
  {d:0,     zone:"☀️ Sunlight Zone", life:"Dolphins, turtles, jellyfish and most fish live here where light reaches."},
  {d:200,   zone:"🌆 Twilight Zone", life:"It's dim. Squid and lanternfish make their own light!"},
  {d:1000,  zone:"🌑 Midnight Zone", life:"Pitch black and freezing. Anglerfish dangle glowing lures."},
  {d:4000,  zone:"🧊 Abyss", life:"Giant squid, sea spiders and 'Dumbo' octopuses roam the sea floor."},
  {d:6000,  zone:"🕳️ The Trenches", life:"Only a few explorers have ever been this deep. Amphipods survive here!"},
  {d:10900, zone:"🏁 Challenger Deep", life:"The deepest point on Earth, nearly 11 km down. Everest would fit inside with 2 km to spare!"}
];

// ---------- LANDSCAPES ----------
const LANDSCAPES = [
  {name:"Mountains", emoji:"🏔️", record:"Mount Everest, 8,849 m (Nepal/China)", lat:27.99, lng:86.93,
   how:"Formed when two tectonic plates crash and push the land upwards. The Himalayas still grow about 5 mm a year."},
  {name:"Rivers", emoji:"🏞️", record:"The Nile, about 6,650 km (Africa)", lat:30.0, lng:31.2,
   how:"Rain and melting snow flow downhill, carving valleys over millions of years."},
  {name:"Deserts", emoji:"🏜️", record:"Sahara, the largest hot desert (9.2 million km²)", lat:23.4, lng:12.0,
   how:"A desert gets less than 25 cm of rain a year. Antarctica is actually the biggest desert of all!"},
  {name:"Volcanoes", emoji:"🌋", record:"Mauna Loa, Hawaii, the largest active volcano", lat:19.47, lng:-155.6,
   how:"Hot melted rock called magma pushes up through cracks in Earth's crust and erupts as lava."},
  {name:"Rainforests", emoji:"🌳", record:"The Amazon, 5.5 million km²", lat:-3.4, lng:-62.2,
   how:"Hot, wet places near the equator. Rainforests hold over half of all the world's plant and animal species."},
  {name:"Glaciers", emoji:"🧊", record:"Lambert Glacier, Antarctica", lat:-73.0, lng:68.0,
   how:"Rivers of ice that move slowly downhill, scraping out valleys and lakes."},
  {name:"Canyons", emoji:"🪨", record:"Grand Canyon, USA, 446 km long", lat:36.1, lng:-112.1,
   how:"The Colorado River slowly cut through layers of rock for around 6 million years."},
  {name:"Waterfalls", emoji:"💦", record:"Angel Falls, Venezuela, 979 m tall", lat:5.97, lng:-62.54,
   how:"Water flows over hard rock, wearing away the softer rock underneath to make a cliff."}
];

// ---------- EARTH TIMELINE ----------
const TIMELINE = [
  {when:"4.6 billion years ago", emoji:"💥", title:"Earth is born", text:"Dust and rock spinning round the young Sun crash together to form a hot, glowing ball."},
  {when:"4.5 billion years ago", emoji:"🌙", title:"The Moon appears", text:"A planet the size of Mars smashes into Earth. The pieces that fly off become our Moon."},
  {when:"4 billion years ago", emoji:"🌊", title:"Oceans form", text:"Earth cools down. Steam from volcanoes turns to rain and fills the first oceans."},
  {when:"3.5 billion years ago", emoji:"🦠", title:"First life", text:"Tiny single-celled microbes appear in the sea and start making oxygen."},
  {when:"335 million years ago", emoji:"🧩", title:"Pangaea", text:"All the continents are squashed together into one giant supercontinent called Pangaea."},
  {when:"230 million years ago", emoji:"🦖", title:"Dinosaurs", text:"Dinosaurs roam the land while Pangaea starts to break apart."},
  {when:"66 million years ago", emoji:"☄️", title:"Asteroid strike", text:"A huge asteroid hits Mexico and the dinosaurs die out. Mammals take over."},
  {when:"Today", emoji:"🌍", title:"Earth now", text:"Seven continents, five oceans and the plates are still moving, about as fast as your fingernails grow!"}
];

const LAYERS = [
  {name:"Crust", color:"#8d6e63", info:"The thin rocky skin we live on. 5 to 70 km thick, like the skin on an apple."},
  {name:"Mantle", color:"#e17055", info:"About 2,900 km of hot, slowly flowing rock. It moves the tectonic plates."},
  {name:"Outer Core", color:"#fdcb6e", info:"Liquid iron and nickel. Its swirling makes Earth's magnetic field."},
  {name:"Inner Core", color:"#d63031", info:"A solid ball of metal about 5,200 °C, as hot as the surface of the Sun!"}
];

// ---------- BADGES ----------
const BADGES = [
  {id:"explorer5",  name:"🧭 Explorer",       need:"Explore 5 countries"},
  {id:"explorer25", name:"🗺️ Globetrotter",    need:"Explore 25 countries"},
  {id:"explorer100",name:"🌐 World Master",    need:"Explore 100 countries"},
  {id:"quiz10",     name:"🏳️ Flag Spotter",    need:"10 correct quiz answers"},
  {id:"quiz50",     name:"🏛️ Capital Champion", need:"50 correct quiz answers"},
  {id:"oceans",     name:"🌊 Ocean Expert",     need:"Open all 5 oceans"},
  {id:"diver",      name:"🤿 Deep Diver",       need:"Reach Challenger Deep"},
  {id:"land",       name:"⛰️ Land Ranger",      need:"Open every landscape"},
  {id:"time",       name:"⏳ Time Traveller",   need:"Travel to today on the timeline"},
  {id:"quest",      name:"🏅 Quest Hero",       need:"Finish a Geo Quest with 8+"}
];

const EASY = ["United Kingdom","France","Germany","Italy","Spain","United States","Canada","Mexico","Brazil","Argentina","China","Japan","India","Russia","Australia","Egypt","South Africa","Kenya","Nigeria","Ireland","Greece","Turkey","Saudi Arabia","New Zealand","South Korea","Thailand","Portugal","Netherlands","Sweden","Norway"];
