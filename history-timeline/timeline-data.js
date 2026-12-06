// ---------- DECADES ----------
// Each item: [year, emoji, title, kid-friendly text, type]  type: "i" = invention/discovery, "m" = big moment
// To add earlier centuries later, add more entries to ERAS with the same shape.
const ERAS = [
 {id:"1900s", start:1900, emoji:"🛩️", nick:"The Age of Wonder", color:"#a29bfe",
  items:[
   [1901,"👑","Queen Victoria dies","After reigning for 63 years, Queen Victoria died and her son became King Edward VII.","m"],
   [1901,"🏅","First Nobel Prizes","The first Nobel Prizes were given out for great work in science, writing and peace.","m"],
   [1902,"🧸","The teddy bear","Teddy bears were invented, named after US President Theodore 'Teddy' Roosevelt.","i"],
   [1903,"✈️","First aeroplane flight","Orville and Wilbur Wright flew the first powered aeroplane. The first flight lasted just 12 seconds!","i"],
   [1907,"⛺","Scouts begin","Robert Baden-Powell held a camp on Brownsea Island in England, which started the Scouts.","m"],
   [1908,"🚗","The Model T car","Henry Ford's Model T was one of the first cars that ordinary families could afford.","i"],
   [1909,"🌊","Across the Channel","Louis Blériot became the first person to fly an aeroplane across the English Channel.","m"]],
  kids:{play:"Spinning tops, hoops, marbles and the brand-new teddy bear",school:"Writing on slates with chalk, and very strict teachers",travel:"Horse and cart, bicycles and steam trains",home:"Gas lamps or candles, and no fridge!"},
  tech:{music:"📯 Wind-up gramophone",talk:"✉️ Letters and telegrams",screen:"🕯️ Magic lantern shows",travel:"🐎 Horse and cart"}},

 {id:"1910s", start:1910, emoji:"🧭", nick:"Brave Explorers", color:"#74b9ff",
  items:[
   [1911,"🐧","South Pole reached","Roald Amundsen's team from Norway became the first people to reach the South Pole.","m"],
   [1912,"🚢","The Titanic","The huge ship Titanic sank on its first voyage. Afterwards, new safety rules made sure every ship carried enough lifeboats.","m"],
   [1913,"🏭","The assembly line","Henry Ford's moving assembly line made cars much faster and cheaper to build.","i"],
   [1913,"✏️","The first crossword","The first crossword puzzle appeared in a newspaper in New York.","i"],
   [1914,"🕊️","The First World War","A big war began in Europe and lasted four years. When it ended in 1918, people hoped for lasting peace.","m"],
   [1918,"🗳️","Votes for women","In the UK, some women over 30 won the right to vote for the first time, after years of campaigning by the suffragettes.","m"]],
  kids:{play:"Tin soldiers, dolls, skipping ropes and conkers",school:"Many children left school at 12 or 14 to go to work",travel:"Electric trams and the first motor buses",home:"Some homes started getting electric lights"},
  tech:{music:"📯 Gramophone records",talk:"☎️ The first home telephones",screen:"🎞️ Silent films at the cinema",travel:"🚋 Electric trams"}},

 {id:"1920s", start:1920, emoji:"📻", nick:"The Roaring Twenties", color:"#fdcb6e",
  items:[
   [1922,"📻","BBC radio begins","The BBC started broadcasting radio programmes, so families could hear news and music at home.","i"],
   [1922,"⚱️","Tutankhamun's tomb","Howard Carter discovered the tomb of the boy pharaoh Tutankhamun in Egypt, full of golden treasure.","m"],
   [1926,"📺","Television is shown","Scottish inventor John Logie Baird showed off the first working television.","i"],
   [1927,"🎬","Films start to talk","'The Jazz Singer' was the first long film with talking. Before that, films were silent!","i"],
   [1928,"🍄","Penicillin discovered","Alexander Fleming noticed mould killing germs in his lab. It led to penicillin, the first antibiotic medicine.","i"],
   [1928,"🗳️","Equal votes","In the UK, women won the right to vote at 21, the same as men.","m"]],
  kids:{play:"Yo-yos, jacks and listening to the radio",school:"Rows of wooden desks with inkwells and dip pens",travel:"More cars on the roads and the first double-decker buses",home:"The family gathered round the radio in the evening"},
  tech:{music:"📻 Radio",talk:"☎️ Candlestick telephones",screen:"🎬 The first talking films",travel:"🚌 Motor buses"}},

 {id:"1930s", start:1930, emoji:"⚽", nick:"Speed and Firsts", color:"#55efc4",
  items:[
   [1930,"⚽","First football World Cup","The first FIFA World Cup was held in Uruguay, and Uruguay won!","m"],
   [1930,"🪐","Pluto discovered","Clyde Tombaugh discovered Pluto, far out in our solar system.","i"],
   [1932,"🛫","Amelia Earhart","Amelia Earhart became the first woman to fly solo across the Atlantic Ocean.","m"],
   [1935,"🎲","The Monopoly game","The board game Monopoly went on sale and became a family favourite.","i"],
   [1936,"📺","First TV service","The BBC started the world's first regular high-quality TV service, though very few homes had a TV.","i"],
   [1938,"🚂","The Mallard record","The steam train Mallard reached 126 mph, still the world record for a steam train!","m"],
   [1938,"📰","The Beano comic","The Beano comic was first published, a year after The Dandy.","i"],
   [1939,"🧳","Children evacuated","When the Second World War began, many children from UK cities were sent to stay safely in the countryside.","m"]],
  kids:{play:"Monopoly, comics and Saturday morning trips to the cinema",school:"Free school milk was given to many children",travel:"Speedy steam trains and red telephone boxes on the streets",home:"More homes had electricity and a radio"},
  tech:{music:"📻 Radio dance bands",talk:"☎️ Red telephone boxes",screen:"🎥 Cinema and the very first TVs",travel:"🚂 Fast steam trains"}},

 {id:"1940s", start:1940, emoji:"🕊️", nick:"Hard Times and Hope", color:"#b2bec3",
  items:[
   [1945,"🕊️","Peace at last","The Second World War ended. People celebrated in the streets.","m"],
   [1945,"🇺🇳","United Nations","Countries joined together to form the United Nations, to help keep peace around the world.","m"],
   [1946,"💻","Early computers","ENIAC, one of the first electronic computers, was switched on. It filled a whole room!","i"],
   [1947,"🇮🇳","Indian independence","India became an independent country on 15 August 1947.","m"],
   [1948,"🏥","The NHS begins","The National Health Service started in the UK, giving free healthcare to everyone.","m"],
   [1949,"🧱","Plastic building bricks","LEGO made its first plastic interlocking bricks in Denmark.","i"]],
  kids:{play:"Making toys from scraps, skipping games and comics",school:"Gas mask practice during the war, and lessons in shelters",travel:"Bicycles and buses, as petrol was rationed",home:"Food and sweets were rationed, so families grew vegetables"},
  tech:{music:"📻 Radio",talk:"✉️ Letters to family far away",screen:"🎥 Cinema newsreels",travel:"🚲 Bicycles"}},

 {id:"1950s", start:1950, emoji:"🏔️", nick:"Reaching New Heights", color:"#ff7675",
  items:[
   [1953,"👑","A new Queen","Queen Elizabeth II was crowned. Millions watched on TV, and many families bought their first TV set!","m"],
   [1953,"🏔️","Top of Everest","Edmund Hillary and Tenzing Norgay became the first people to climb to the top of Mount Everest.","m"],
   [1953,"🧬","The shape of DNA","Scientists worked out that DNA is shaped like a twisted ladder, helped by Rosalind Franklin's photos.","i"],
   [1954,"🏃","The 4-minute mile","Roger Bannister became the first person to run a mile in under 4 minutes.","m"],
   [1957,"🛰️","First satellite","The Soviet Union launched Sputnik, the first satellite to orbit the Earth.","i"],
   [1958,"⭕","Hula hoop craze","Plastic hula hoops became a huge craze, with millions sold.","i"],
   [1959,"🚙","The Mini car","The little Mini car was launched in the UK and became famous all over the world.","i"]],
  kids:{play:"Hula hoops, roller skates, marbles and comics",school:"Playground games like hopscotch and British bulldog",travel:"More families had a car, like the new Mini",home:"Sweets came off rationing in 1953, hooray!"},
  tech:{music:"💿 Vinyl records",talk:"☎️ Home telephones",screen:"📺 Black and white TV",travel:"🚗 Family cars"}},

 {id:"1960s", start:1960, emoji:"🚀", nick:"The Space Race", color:"#6c5ce7",
  items:[
   [1961,"🧑‍🚀","First person in space","Yuri Gagarin from the Soviet Union became the first person to travel into space.","m"],
   [1963,"👩‍🚀","First woman in space","Valentina Tereshkova became the first woman to fly in space.","m"],
   [1963,"✊","'I have a dream'","Martin Luther King Jr gave a famous speech about fairness and equal rights for everyone.","m"],
   [1966,"🏆","England win the World Cup","England won the football World Cup, beating West Germany 4–2 at Wembley.","m"],
   [1967,"🏧","First cash machine","The world's first cash machine opened at a bank in London.","i"],
   [1969,"✈️","Concorde flies","Concorde, a passenger plane faster than the speed of sound, made its first test flight.","i"],
   [1969,"🌕","Footprints on the Moon","Neil Armstrong and Buzz Aldrin became the first people to walk on the Moon.","m"]],
  kids:{play:"Space toys, Action Man, yo-yos and pop music",school:"Watching the Moon landing on TV",travel:"Jet planes made holidays abroad possible",home:"Colour TV arrived in the UK in 1967"},
  tech:{music:"🎸 Pop records and pocket radios",talk:"☎️ Rotary dial phones",screen:"📺 Colour TV arrives",travel:"✈️ Jet planes"}},

 {id:"1970s", start:1970, emoji:"🕹️", nick:"Gadgets and Games", color:"#e17055",
  items:[
   [1971,"📧","First email","Ray Tomlinson sent the first email between two computers.","i"],
   [1972,"🕹️","Pong","Pong, a simple tennis game, became one of the first hit video games.","i"],
   [1973,"📱","First mobile phone call","Martin Cooper made the first call from a handheld mobile phone. It weighed over 1 kg!","i"],
   [1974,"🧊","The Rubik's Cube","Ernő Rubik invented his famous colourful puzzle cube in Hungary.","i"],
   [1977,"🛰️","Voyager launches","The Voyager space probes were launched. They are now the furthest human-made objects from Earth!","m"],
   [1979,"🎧","The Walkman","The Sony Walkman let people listen to music on the move for the first time.","i"],
   [1979,"🏛️","First woman Prime Minister","Margaret Thatcher became the UK's first female Prime Minister.","m"]],
  kids:{play:"Space hoppers, skateboards and early video games",school:"Learning with new pocket calculators",travel:"Concorde started carrying passengers in 1976",home:"Colour TV became common"},
  tech:{music:"📼 Cassette tapes",talk:"☎️ Push-button phones",screen:"🕹️ The first video games",travel:"✈️ Concorde"}},

 {id:"1980s", start:1980, emoji:"🖥️", nick:"Computers Come Home", color:"#fd79a8",
  items:[
   [1981,"🚀","Space Shuttle","NASA launched the first Space Shuttle, a spacecraft that could be flown again and again.","i"],
   [1981,"🖥️","Home computers","Personal computers started appearing in homes and schools.","i"],
   [1983,"📞","Mobile phones on sale","The first mobile phones went on sale. They were big, heavy and very expensive!","i"],
   [1985,"🎤","Live Aid","A giant concert raised money to help people facing famine in Ethiopia.","m"],
   [1989,"🌐","The World Wide Web","British scientist Tim Berners-Lee invented the World Wide Web.","i"],
   [1989,"🧱","The Berlin Wall falls","The wall that divided Berlin in Germany was knocked down, and families were reunited.","m"],
   [1989,"🎮","Handheld games","The Nintendo Game Boy let people play video games anywhere.","i"]],
  kids:{play:"Rubik's Cubes, BMX bikes and computer games",school:"The first computers arrived in classrooms",travel:"High-speed trains and lots of family car trips",home:"Watching films on video tapes"},
  tech:{music:"🎧 Walkman cassettes",talk:"📞 Brick-sized mobile phones",screen:"🖥️ Home computers",travel:"🚄 High-speed trains"}},

 {id:"1990s", start:1990, emoji:"💿", nick:"The Internet Arrives", color:"#00cec9",
  items:[
   [1990,"✊","Nelson Mandela freed","Nelson Mandela was released after 27 years in prison. In 1994 he became South Africa's first Black president.","m"],
   [1990,"🔭","Hubble telescope","The Hubble Space Telescope was launched and has taken amazing pictures of space ever since.","i"],
   [1991,"🌐","First website","The very first website went online.","i"],
   [1992,"💬","First text message","The first text message was sent. It said 'Merry Christmas'!","i"],
   [1994,"🚄","The Channel Tunnel","The Channel Tunnel opened, linking England and France by train under the sea.","m"],
   [1996,"🐑","Dolly the sheep","Scientists in Scotland created Dolly, the first mammal cloned from an adult cell.","i"],
   [1997,"⚡","Harry Potter book","The first Harry Potter book was published, and millions of children fell in love with reading.","m"],
   [1998,"🛰️","Space station begins","The first part of the International Space Station was launched.","i"]],
  kids:{play:"Tamagotchis, games consoles and yo-yos (again!)",school:"Using the internet for the first time",travel:"Trains under the sea to France",home:"Dial-up internet that made funny beeping noises"},
  tech:{music:"💿 CDs",talk:"💬 Text messages and email",screen:"🌐 The first websites",travel:"🚄 Channel Tunnel trains"}},

 {id:"2000s", start:2000, emoji:"📱", nick:"Phones Get Smart", color:"#fab1a0",
  items:[
   [2000,"🧑‍🚀","Living in space","The first astronauts moved into the International Space Station. People have lived there ever since!","m"],
   [2001,"📚","Wikipedia","Wikipedia, a free online encyclopedia anyone can help write, was launched.","i"],
   [2003,"🧬","The human genome","Scientists finished reading the full set of instructions in human DNA.","i"],
   [2005,"▶️","Online videos","YouTube began, letting anyone share videos online.","i"],
   [2006,"🪐","Pluto changes","Scientists decided Pluto is a dwarf planet, so our solar system now has eight planets.","m"],
   [2007,"📱","Smartphones","Touchscreen smartphones arrived, putting the internet in people's pockets.","i"],
   [2009,"🇺🇸","President Obama","Barack Obama became the first Black president of the United States.","m"]],
  kids:{play:"Handheld game consoles and MP3 players",school:"Interactive whiteboards replaced chalkboards",travel:"Cheap flights and sat-navs in cars",home:"Flat-screen TVs and broadband internet"},
  tech:{music:"🎶 MP3 players",talk:"📱 Mobile phones for everyone",screen:"▶️ Online videos",travel:"🛰️ Sat-nav in cars"}},

 {id:"2010s", start:2010, emoji:"🔴", nick:"Exploring Further", color:"#e84393",
  items:[
   [2010,"📲","Tablets","Tablet computers became popular for reading, games and learning.","i"],
   [2012,"🏟️","London Olympics","London hosted the Olympic and Paralympic Games.","m"],
   [2012,"🤖","Curiosity on Mars","NASA's Curiosity rover landed on Mars to explore the red planet.","i"],
   [2014,"☄️","Landing on a comet","The Rosetta mission landed a small probe called Philae on a comet for the very first time.","i"],
   [2015,"🧑‍🚀","Tim Peake","Tim Peake became the first British European Space Agency astronaut to visit the International Space Station.","m"],
   [2015,"🌍","Climate agreement","Almost every country agreed in Paris to work together to slow down climate change.","m"],
   [2019,"🕳️","Picture of a black hole","Scientists took the first ever picture of a black hole.","i"]],
  kids:{play:"Building games, tablets and loom bands",school:"Learning to code computers in class",travel:"Electric cars began to appear",home:"Video calls with family far away"},
  tech:{music:"🎵 Streaming music",talk:"🤳 Video calls",screen:"📲 Tablets",travel:"🔌 Electric cars"}},

 {id:"2020s", start:2020, emoji:"🤖", nick:"Today's World", color:"#0984e3",
  items:[
   [2020,"🏠","Learning from home","A new illness spread around the world. Schools closed for a while, and scientists made vaccines in record time.","m"],
   [2021,"🚁","Flying on Mars","NASA's tiny Ingenuity helicopter made the first powered flight on another planet.","i"],
   [2021,"🔭","James Webb telescope","The James Webb Space Telescope launched to see the very first galaxies.","i"],
   [2022,"👑","A new King","Queen Elizabeth II died after 70 years on the throne, and her son became King Charles III.","m"],
   [2022,"⚽","Lionesses win","England's women's football team won the European Championship.","m"],
   [2022,"🤖","AI helpers","Computer programs that can chat and help like a person became widely used.","i"],
   [2023,"🌙","India on the Moon","India's Chandrayaan-3 became the first mission to land near the Moon's south pole.","m"]],
  kids:{play:"Online games with friends, and old favourites like LEGO",school:"Laptops and tablets in class",travel:"Electric cars and scooters",home:"Smart speakers you can talk to"},
  tech:{music:"🔊 Smart speakers",talk:"💻 Video calls from home",screen:"🤖 AI helpers",travel:"🛴 Electric scooters"}}
];

const TECH_LABELS = {music:"🎵 Music",talk:"💬 Talking to friends",screen:"📺 Screens",travel:"🚦 Getting around"};
const KID_LABELS = {play:"🧸 Playtime",school:"🏫 School",travel:"🚲 Getting around",home:"🏠 At home"};

// ---------- BADGES ----------
const BADGES = [
  {id:"first",   name:"🎟️ First Ticket",     need:"Collect your first time ticket"},
  {id:"decades5",name:"🧭 Time Explorer",     need:"Visit 5 different decades"},
  {id:"decades", name:"⏳ Every Decade",       need:"Visit all 13 decades"},
  {id:"t25",     name:"🎒 Ticket Collector",  need:"Collect 25 time tickets"},
  {id:"t50",     name:"🧳 Super Collector",   need:"Collect 50 time tickets"},
  {id:"tall",    name:"🏆 Master Time Traveller", need:"Collect every time ticket"},
  {id:"kids",    name:"🧒 Life Then",          need:"Read 'life as a kid' in 5 decades"},
  {id:"thennow", name:"🔄 Then & Now",         need:"Slide through all 13 decades in Then & Now"},
  {id:"q10",     name:"🧠 History Brain",      need:"10 correct quiz answers"},
  {id:"q50",     name:"📜 History Hero",       need:"50 correct quiz answers"},
  {id:"streak5", name:"🔥 On a Roll",          need:"5 quiz answers right in a row"}
];
