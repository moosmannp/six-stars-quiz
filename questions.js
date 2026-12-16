// Questions for the Six Stars quiz. Edit freely in any text editor, then reload the page.
// - Any number of categories (at least six). Choose the six to play with in Settings;
//   a new game uses the first six in this list until you choose others.
// - On the wheel, the die numbers 1-6 follow the order of the chosen categories in this list.
// - Questions are drawn at random from the ones not yet used in the game.
// - Each question: q = question, a = answer shown on "Show answer", note = optional extra line.
// - Keep the quotes and commas as they are. Use \" for a double quote inside a text,
//   or typographic quotes like “ ” which need no escaping.
// - About 10 questions per category are enough for a game of 2 correct answers per star.
//   More give variety and leave spares for skipped questions.
window.QUIZ_CATEGORIES = [
  {
    name: "Christmas", color: "#d7263d",
    questions: [
      { q: "Which Christmas hit did Wham! release in 1984?", a: "“Last Christmas”" },
      { q: "Which country gives London a Christmas tree for Trafalgar Square every year?", a: "Norway", note: "A thank-you for British support during the Second World War, sent every year since 1947." },
      { q: "Which Christmas song was the first song ever played in space?", a: "“Jingle Bells”", note: "Played on a harmonica and bells by the Gemini 6 astronauts in December 1965." },
      { q: "What is the name of the green, grumpy creature who steals Christmas in the Dr. Seuss story?", a: "The Grinch" },
      { q: "Who wrote “A Christmas Carol”?", a: "Charles Dickens", note: "Published in 1843." },
      { q: "In which country was “Silent Night” first performed, in 1818?", a: "Austria", note: "In Oberndorf, near Salzburg." },
      { q: "In which country is eating KFC a popular Christmas tradition?", a: "Japan" },
      { q: "In “Home Alone 2”, in which city is Kevin left alone?", a: "New York" },
      { q: "Which soft drink brand’s adverts from the 1930s made the red-suited Santa famous?", a: "Coca-Cola" },
      { q: "On which date is St Nicholas Day celebrated in Germany?", a: "6 December" },
      { q: "In southern Germany and Austria, who traditionally brings the presents on Christmas Eve instead of Santa?", a: "The Christkind", note: "The “Christ Child”, an idea promoted by Martin Luther." },
      { q: "In the film “Die Hard”, at which company’s Christmas party does the action take place?", a: "Nakatomi Corporation", note: "In the Nakatomi Plaza tower in Los Angeles." },
      { q: "In which country does the town of Gävle build a giant straw Christmas goat that has often been set on fire?", a: "Sweden" },
      { q: "Which Christmas song, sung by Bing Crosby, is the best-selling single of all time?", a: "“White Christmas”", note: "Written by Irving Berlin." },
      { q: "In Italy, which kind old witch brings presents to children on the night before 6 January?", a: "La Befana" }
    ]
  },
  {
    name: "Geography", color: "#2d9cdb",
    questions: [
      { q: "What is the capital of Australia?", a: "Canberra", note: "Built as the capital as a compromise between Sydney and Melbourne." },
      { q: "Which is the largest ocean on Earth?", a: "The Pacific Ocean" },
      { q: "What is the smallest country in the world by area?", a: "Vatican City", note: "Under half a square kilometre." },
      { q: "Mount Everest lies on the border between Nepal and which other country?", a: "China", note: "The northern side is in Tibet." },
      { q: "Which country has the most time zones, counting its overseas territories?", a: "France", note: "12 (13 with its Antarctic claim). Russia has 11." },
      { q: "What is the largest country in Africa by area?", a: "Algeria" },
      { q: "Which is the only country crossed by both the Equator and the Tropic of Capricorn?", a: "Brazil" },
      { q: "What is the longest river in Europe?", a: "The Volga" },
      { q: "What is the capital of New Zealand?", a: "Wellington" },
      { q: "Which country has three capital cities?", a: "South Africa", note: "Pretoria, Cape Town and Bloemfontein." },
      { q: "What is the capital of Canada?", a: "Ottawa" },
      { q: "What is the largest hot desert in the world?", a: "The Sahara" },
      { q: "What is the highest mountain in Africa?", a: "Kilimanjaro", note: "5,895 metres, in Tanzania." },
      { q: "Which strait separates Europe from Africa?", a: "The Strait of Gibraltar" },
      { q: "What is the largest island in the world?", a: "Greenland", note: "Australia counts as a continent, not an island." }
    ]
  },
  {
    name: "Science & Nature", color: "#5fb84f",
    questions: [
      { q: "What is the chemical symbol for gold?", a: "Au", note: "From the Latin “aurum”." },
      { q: "Which is the hottest planet in our solar system?", a: "Venus", note: "Its thick atmosphere traps heat, so it is hotter than Mercury." },
      { q: "How many bones does an adult human skeleton have?", a: "206" },
      { q: "How many hearts does an octopus have?", a: "Three" },
      { q: "What was the name of the small NASA helicopter that made the first powered flight on another planet, in 2021?", a: "Ingenuity", note: "It flew on Mars." },
      { q: "What is the fastest land animal?", a: "The cheetah" },
      { q: "Which gas makes up most of the Earth’s atmosphere?", a: "Nitrogen", note: "About 78%." },
      { q: "Roughly how long does sunlight take to reach the Earth?", a: "About 8 minutes", note: "About 8 minutes and 20 seconds." },
      { q: "Which blood type can be given to almost anyone, as the universal donor?", a: "O negative" },
      { q: "What is a group of crows called?", a: "A murder" },
      { q: "What is the most common element in the universe?", a: "Hydrogen" },
      { q: "What is the hardest natural material?", a: "Diamond" },
      { q: "Which part of a cell is known as its “powerhouse”?", a: "The mitochondria" },
      { q: "At what temperature in degrees Fahrenheit does water boil at sea level?", a: "212 °F" },
      { q: "What is the largest organ of the human body?", a: "The skin" }
    ]
  },
  {
    name: "Computer Science", color: "#e9a23b",
    questions: [
      { q: "What does the “S” in HTTPS stand for?", a: "Secure", note: "HyperText Transfer Protocol Secure." },
      { q: "Which mathematician proposed the “imitation game” in 1950 as a test of machine intelligence?", a: "Alan Turing", note: "Today known as the Turing test." },
      { q: "Android versions were once named after sweets. Which chocolate bar was Android 4.4?", a: "KitKat" },
      { q: "Which programming language did Dennis Ritchie create at Bell Labs in the early 1970s?", a: "C" },
      { q: "Who started the Linux kernel in 1991?", a: "Linus Torvalds" },
      { q: "What is the hexadecimal colour code for pure red, as in Santa’s suit?", a: "#FF0000", note: "Full red, no green, no blue." },
      { q: "The Python programming language is named after what?", a: "Monty Python", note: "After “Monty Python’s Flying Circus”, not the snake." },
      { q: "Which data structure works on the principle “last in, first out”?", a: "A stack" },
      { q: "What is a network packet called that has every option flag switched on?", a: "A Christmas tree packet", note: "Because it is “lit up like a Christmas tree”." },
      { q: "Which of Santa’s helpers shares its name with the standard executable file format on Linux?", a: "ELF", note: "Executable and Linkable Format." },
      { q: "Which company created the Java programming language in the 1990s?", a: "Sun Microsystems", note: "Sun was bought by Oracle in 2010." },
      { q: "Which version control system did Linus Torvalds write in 2005?", a: "Git" },
      { q: "What does the HTTP status code 404 mean?", a: "Not Found" },
      { q: "Which simple sorting algorithm repeatedly swaps neighbouring elements that are in the wrong order?", a: "Bubble sort" },
      { q: "What was the 1988 program called that was one of the first worms to spread across the internet, named after its author?", a: "The Morris worm", note: "Written by Robert Tappan Morris, then a student at Cornell." }
    ]
  },
  {
    name: "Arts & Entertainment", color: "#b14fc5",
    questions: [
      { q: "Who painted “The Starry Night”?", a: "Vincent van Gogh" },
      { q: "In which museum does the Mona Lisa hang?", a: "The Louvre, Paris" },
      { q: "Who composed the “Moonlight Sonata”?", a: "Ludwig van Beethoven" },
      { q: "Who painted the ceiling of the Sistine Chapel?", a: "Michelangelo", note: "Between 1508 and 1512." },
      { q: "Who directed “E.T.” and “Jurassic Park”?", a: "Steven Spielberg" },
      { q: "In which Shakespeare play is the line “To be, or not to be”?", a: "Hamlet" },
      { q: "Which band recorded “Bohemian Rhapsody”?", a: "Queen" },
      { q: "Which composer wrote the music for the ballet “The Nutcracker”?", a: "Pyotr Ilyich Tchaikovsky" },
      { q: "In which city is the opera house with sail-shaped roofs designed by Jørn Utzon?", a: "Sydney" },
      { q: "Who sings “All I Want for Christmas Is You”?", a: "Mariah Carey", note: "Released in 1994." },
      { q: "Who wrote the novel “Nineteen Eighty-Four”?", a: "George Orwell", note: "Published in 1949." },
      { q: "Who painted “The Persistence of Memory”, with its melting clocks?", a: "Salvador Dalí" },
      { q: "Which band were John Lennon and Paul McCartney in?", a: "The Beatles" },
      { q: "Which Norwegian artist painted “The Scream”?", a: "Edvard Munch" },
      { q: "Who wrote the play “Faust”?", a: "Johann Wolfgang von Goethe" }
    ]
  },
  {
    name: "Food & Drink", color: "#f0682f",
    questions: [
      { q: "From which country does the mojito cocktail come?", a: "Cuba" },
      { q: "What is the Japanese name for slices of raw fish served without rice?", a: "Sashimi" },
      { q: "Which nut is marzipan made from?", a: "Almonds" },
      { q: "Which country does the sparkling wine Prosecco come from?", a: "Italy" },
      { q: "Which spice comes from the dried stigmas of a crocus flower?", a: "Saffron" },
      { q: "Which fruit is dried to make a prune?", a: "The plum" },
      { q: "Which fruit is the French brandy Calvados made from?", a: "Apples" },
      { q: "Which country does Gouda cheese come from?", a: "The Netherlands" },
      { q: "Which Italian dessert’s name means “pick me up”?", a: "Tiramisu" },
      { q: "Japanese miso is mainly made from which fermented bean?", a: "Soybeans" },
      { q: "Which flat pasta’s name means “little tongues” in Italian?", a: "Linguine" },
      { q: "Which white grape variety is Germany best known for, for example from the Moselle?", a: "Riesling" },
      { q: "Which nuts are used in a classic Genoese pesto?", a: "Pine nuts" },
      { q: "Which spirit is the base of a margarita?", a: "Tequila" },
      { q: "Which country does feta cheese come from?", a: "Greece" }
    ]
  },
  {
    name: "Sci-Fi & Fantasy", color: "#4c5fd5",
    questions: [
      { q: "In “The Hitchhiker’s Guide to the Galaxy”, what is the answer to life, the universe and everything?", a: "42" },
      { q: "In “Star Wars”, who is Luke Skywalker’s father?", a: "Darth Vader", note: "Anakin Skywalker." },
      { q: "What is the name of Captain Kirk’s starship in the original “Star Trek”?", a: "The USS Enterprise", note: "NCC-1701." },
      { q: "Who wrote “The Lord of the Rings”?", a: "J. R. R. Tolkien" },
      { q: "In “The Matrix”, which colour pill does Neo take?", a: "The red pill" },
      { q: "What are Isaac Asimov’s rules for how robots must behave called?", a: "The Three Laws of Robotics" },
      { q: "In “Doctor Who”, what is the name of the Doctor’s time machine?", a: "The TARDIS", note: "Time And Relative Dimension In Space. It looks like a police box." },
      { q: "Who wrote “Frankenstein”, published in 1818?", a: "Mary Shelley" },
      { q: "In “Back to the Future”, what speed must the DeLorean reach to travel in time?", a: "88 miles per hour" },
      { q: "In “Game of Thrones”, what is the continent called where most of the story takes place?", a: "Westeros" },
      { q: "In “Star Trek”, Mr Spock is half human and half what?", a: "Vulcan" },
      { q: "In Frank Herbert’s “Dune”, what is the name of the desert planet?", a: "Arrakis" },
      { q: "Which 1982 film by Ridley Scott is about hunting “replicants” in a rainy Los Angeles of 2019?", a: "“Blade Runner”" },
      { q: "In the “Terminator” films, what is the name of the AI that becomes self-aware and turns against humans?", a: "Skynet" },
      { q: "In James Cameron’s “Avatar”, what is the name of the moon where the Na’vi live?", a: "Pandora" }
    ]
  },
  {
    name: "Numbers & Logic", color: "#13a89e",
    questions: [
      { q: "What comes next: 1, 1, 2, 3, 5, 8, …?", a: "13", note: "The Fibonacci sequence: each number is the sum of the two before it." },
      { q: "How many seconds are there in an hour?", a: "3,600" },
      { q: "What is 2 to the power of 10?", a: "1,024" },
      { q: "What is the next prime number after 13?", a: "17" },
      { q: "A bat and a ball cost €1.10 together. The bat costs €1.00 more than the ball. How much does the ball cost?", a: "5 cents", note: "The bat costs €1.05. Most people first say 10 cents." },
      { q: "Which letter is the Roman numeral for 50?", a: "L" },
      { q: "How many minutes are there in a day?", a: "1,440" },
      { q: "What is 15% of 200?", a: "30" },
      { q: "What comes next: 1, 4, 9, 16, 25, …?", a: "36", note: "The square numbers." },
      { q: "How many edges does a cube have?", a: "12" },
      { q: "What do the three angles of a triangle add up to?", a: "180 degrees" },
      { q: "What is pi to two decimal places?", a: "3.14" },
      { q: "If 5 machines make 5 widgets in 5 minutes, how long do 100 machines take to make 100 widgets?", a: "5 minutes", note: "Each machine makes one widget in 5 minutes." },
      { q: "How many zeros does one billion have, as in the English “billion”?", a: "Nine", note: "1,000,000,000, a “Milliarde” in German." },
      { q: "How many people must be in a room for the chance that two share a birthday to be over 50%?", a: "23", note: "The birthday paradox." }
    ]
  },
  {
    name: "Abbreviations", color: "#8a6a4f",
    questions: [
      { q: "What does GIF stand for?", a: "Graphics Interchange Format" },
      { q: "What does NASA stand for?", a: "National Aeronautics and Space Administration" },
      { q: "What does PDF stand for?", a: "Portable Document Format" },
      { q: "What does USB stand for?", a: "Universal Serial Bus" },
      { q: "What does LASER stand for?", a: "Light Amplification by Stimulated Emission of Radiation" },
      { q: "What does GPS stand for?", a: "Global Positioning System" },
      { q: "What does DNA stand for?", a: "Deoxyribonucleic acid" },
      { q: "What does FAQ stand for?", a: "Frequently Asked Questions" },
      { q: "What does CAPTCHA stand for?", a: "Completely Automated Public Turing test to tell Computers and Humans Apart" },
      { q: "What does the Latin abbreviation “e.g.” stand for?", a: "Exempli gratia", note: "“For example”." },
      { q: "What does SCUBA, as in scuba diving, stand for?", a: "Self-Contained Underwater Breathing Apparatus" },
      { q: "What does Wi-Fi stand for?", a: "Nothing", note: "It is a brand name chosen by a marketing agency. “Wireless Fidelity” was made up afterwards." },
      { q: "What does SMS stand for?", a: "Short Message Service" },
      { q: "What does JPEG stand for?", a: "Joint Photographic Experts Group" },
      { q: "What does RADAR stand for?", a: "Radio Detection And Ranging" }
    ]
  },
  {
    name: "LLMs & AI", color: "#e0559a",
    questions: [
      { q: "What does GPT stand for, as in ChatGPT?", a: "Generative Pre-trained Transformer" },
      { q: "What does LLM stand for?", a: "Large Language Model" },
      { q: "In which year was “Attention Is All You Need” published, the paper that introduced the transformer?", a: "2017", note: "Written by researchers at Google." },
      { q: "What was the name of Joseph Weizenbaum’s 1966 chatbot that imitated a psychotherapist?", a: "ELIZA" },
      { q: "What is it called when an AI model confidently makes up false information?", a: "A hallucination" },
      { q: "Which IBM computer beat world chess champion Garry Kasparov in 1997?", a: "Deep Blue" },
      { q: "Which DeepMind program beat Go champion Lee Sedol in 2016?", a: "AlphaGo" },
      { q: "What are the small pieces of text called that a language model reads and writes, often parts of words?", a: "Tokens" },
      { q: "Which company released ChatGPT in November 2022?", a: "OpenAI" },
      { q: "Which DeepMind system predicts the 3D structure of proteins and earned a share of the 2024 Nobel Prize in Chemistry?", a: "AlphaFold", note: "The prize went to Demis Hassabis and John Jumper, together with David Baker." },
      { q: "Which IBM system beat human champions on the TV quiz show “Jeopardy!” in 2011?", a: "Watson" },
      { q: "Who shared the 2024 Nobel Prize in Physics with John Hopfield for foundational work on neural networks?", a: "Geoffrey Hinton" },
      { q: "Which setting controls how random or creative a language model’s output is?", a: "Temperature", note: "Low values give more predictable answers, high values more varied ones." },
      { q: "At which US college was the 1956 workshop held that gave “artificial intelligence” its name?", a: "Dartmouth College" },
      { q: "What is the maximum amount of text a language model can take into account at once called?", a: "The context window" }
    ]
  },
  {
    name: "Fun Facts", color: "#9aa82c",
    questions: [
      { q: "Which animal has fingerprints so similar to human ones that they could confuse a crime scene?", a: "The koala" },
      { q: "What colour is a polar bear’s skin?", a: "Black", note: "Its fur is not white either, but transparent." },
      { q: "Which food has been found still edible in ancient Egyptian tombs, thousands of years old?", a: "Honey" },
      { q: "Botanically, which is a berry: the strawberry or the banana?", a: "The banana", note: "The strawberry is not a true berry." },
      { q: "The inventor of the Pringles can asked to be buried in what?", a: "A Pringles can", note: "Some of Fredric Baur’s ashes were buried in one in 2008." },
      { q: "Which country has more ancient pyramids than Egypt?", a: "Sudan", note: "Around 200, against roughly 120 in Egypt." },
      { q: "What shape is wombat poo?", a: "Cube-shaped" },
      { q: "In 1896, the shortest war in history lasted under an hour. Which two countries fought it?", a: "Britain and Zanzibar", note: "It lasted about 40 minutes." },
      { q: "Did Cleopatra live closer in time to the Moon landing or to the building of the Great Pyramid of Giza?", a: "The Moon landing" },
      { q: "Which is older: the University of Oxford or the Aztec Empire?", a: "The University of Oxford", note: "Teaching at Oxford began around 1096; Tenochtitlan was founded in 1325." },
      { q: "Which sea animals hold hands while they sleep so they don’t drift apart?", a: "Sea otters" },
      { q: "Which toy was the first ever to be advertised on television, in 1952?", a: "Mr. Potato Head" },
      { q: "What is the national animal of Scotland?", a: "The unicorn" },
      { q: "Why is the Eiffel Tower up to about 15 cm taller in summer?", a: "Its iron expands in the heat" },
      { q: "Bubble wrap was first invented in 1957 as what?", a: "Wallpaper", note: "A textured wallpaper that did not sell." }
    ]
  },
  {
    name: "Pop Culture", color: "#a61e4d",
    questions: [
      { q: "Which 2012 song by PSY was the first YouTube video to reach one billion views?", a: "“Gangnam Style”" },
      { q: "In the sitcom “Friends”, what is the name of the coffee shop where the friends meet?", a: "Central Perk" },
      { q: "Which yellow electric Pokémon is Ash’s partner?", a: "Pikachu" },
      { q: "In “The Simpsons”, what is the name of the bar where Homer drinks?", a: "Moe’s Tavern" },
      { q: "Which seven-member K-pop band had a worldwide hit with “Dynamite” in 2020?", a: "BTS" },
      { q: "In “Breaking Bad”, which alias does chemistry teacher Walter White use?", a: "Heisenberg" },
      { q: "Which Netflix series is set in Hawkins, Indiana, and features a dark world called the Upside Down?", a: "“Stranger Things”" },
      { q: "Which Swedish band won the Eurovision Song Contest in 1974 with “Waterloo”?", a: "ABBA" },
      { q: "Whose record-breaking concert tour of 2023 and 2024 was called “The Eras Tour”?", a: "Taylor Swift" },
      { q: "Which dog breed is the face of the “Doge” meme?", a: "The Shiba Inu" },
      { q: "Which two films, released on the same day in July 2023, were nicknamed “Barbenheimer”?", a: "“Barbie” and “Oppenheimer”" },
      { q: "In “The Big Bang Theory”, which word does Sheldon shout after a practical joke?", a: "“Bazinga!”" },
      { q: "Which block-building game, released in 2011, is the best-selling video game of all time?", a: "Minecraft" },
      { q: "What are the small yellow henchmen in “Despicable Me” called?", a: "The Minions" },
      { q: "In the first episode of “Squid Game”, which children’s game do the players have to survive?", a: "“Red Light, Green Light”" }
    ]
  },
  {
    name: "Events in 2026", color: "#6b7f99",
    questions: [
      { q: "Which country won the 2026 football World Cup?", a: "Spain", note: "1–0 against Argentina after extra time, on 19 July in New Jersey." },
      { q: "Which three countries hosted the 2026 football World Cup?", a: "The USA, Canada and Mexico" },
      { q: "Which two Italian places gave the 2026 Winter Olympics their name?", a: "Milan and Cortina d’Ampezzo" },
      { q: "Which country topped the medal table at the 2026 Winter Olympics?", a: "Norway", note: "With 18 gold medals." },
      { q: "What was the name of the NASA mission that flew four astronauts around the Moon in April 2026?", a: "Artemis II", note: "The first crewed flight to the Moon since 1972." },
      { q: "Which country won the 2026 Eurovision Song Contest in Vienna?", a: "Bulgaria", note: "Dara with “Bangaranga”. Bulgaria also joined the euro on 1 January 2026." },
      { q: "Which film won Best Picture at the 2026 Oscars?", a: "“One Battle After Another”", note: "Directed by Paul Thomas Anderson." },
      { q: "Which artist won Album of the Year at the 2026 Grammys, the first for a Spanish-language album?", a: "Bad Bunny" },
      { q: "Which club won the 2026 Champions League final in Budapest?", a: "Paris Saint-Germain", note: "Against Arsenal, on penalties." },
      { q: "Who won the men’s singles at Wimbledon in 2026?", a: "Jannik Sinner", note: "Against Alexander Zverev in the final." },
      { q: "Who won the 2026 Tour de France, his fifth win?", a: "Tadej Pogačar" },
      { q: "Who became the youngest Formula 1 world champion ever in 2026?", a: "Kimi Antonelli", note: "Driving for Mercedes, aged 20." },
      { q: "Which footballer won the 2026 Ballon d’Or, the first Englishman to win it since 2001?", a: "Harry Kane" },
      { q: "Which country celebrated 250 years of independence on 4 July 2026?", a: "The United States" },
      { q: "Bayern Munich won the 2025–26 Bundesliga with a record number of goals. Roughly how many: 82, 102 or 122?", a: "122", note: "In 34 matches." }
    ]
  }
];
