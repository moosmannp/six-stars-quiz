// Questions for the Six Stars quiz. Edit freely in any text editor, then reload the page.
// - Exactly six categories; the die number (1-6) is their position in this list.
// - Each question: q = question, a = answer shown on "Show answer", note = optional extra line.
// - Keep the quotes and commas as they are. Use \" for a double quote inside a text,
//   or typographic quotes like “ ” which need no escaping.
// - About 10 questions per category are enough for a game of 2 correct answers per star.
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
      { q: "On which date is St Nicholas Day celebrated in Germany?", a: "6 December" }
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
      { q: "Which country has three capital cities?", a: "South Africa", note: "Pretoria, Cape Town and Bloemfontein." }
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
      { q: "What is a group of crows called?", a: "A murder" }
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
      { q: "Which of Santa’s helpers shares its name with the standard executable file format on Linux?", a: "ELF", note: "Executable and Linkable Format." }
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
      { q: "Who sings “All I Want for Christmas Is You”?", a: "Mariah Carey", note: "Released in 1994." }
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
      { q: "Japanese miso is mainly made from which fermented bean?", a: "Soybeans" }
    ]
  }
];
