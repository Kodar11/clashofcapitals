/**
 * The rules shown on /how-to-play, in plain words. Every amount and limit is the app's own:
 * src/engine/rules.ts, gameConfig.ts, houseRules.ts, tableRules.ts, teams.ts, turnTimer.ts and intermediateConfig.ts.
 * When a rule changes there, change it here too.
 */

export interface Rule {
  title: string;
  /** The rule in one line: always visible. */
  short: string;
  /** The details: shown when the rule is opened. */
  more: readonly string[];
}

export interface RuleGroup {
  id: string;
  title: string;
  intro: string;
  rules: readonly Rule[];
}

/** The five rules to know, as the app's own rule book opens. */
export const TOP_RULES = [
  { title: "Roll and move", body: "Roll two dice and move around the board. Collect ₹1,500 every time you pass Start." },
  { title: "Buy cities, collect rent", body: "Land on a free city and you can buy it. Land on someone else’s and you pay them rent." },
  { title: "Own a colour, then build", body: "Own 3 cities of one colour and their rent doubles. Build up to 3 houses on a city, then a hotel, for much bigger rent." },
  {
    title: "Manage your money",
    body: "Everyone starts with the same cash. Running short? Sell buildings, mortgage a city or take a loan. You are only bankrupt if selling everything still can’t pay.",
  },
  { title: "Trade, and win", body: "Swap cities and cash at any time. The highest net worth wins when the game ends. So does the last player who isn’t bankrupt." },
] as const;

export const GLOSSARY = [
  { term: "Net worth", body: "Everything you own, minus everything you owe. Cash, cities and buildings, less your loans and mortgages." },
  {
    term: "Financial year",
    body: "How the game measures time. A new year starts when the players have moved 36 squares each, on average. That is about one lap of the board.",
  },
  { term: "Mortgage", body: "Cash from the bank for a city you own. You keep the city, but it collects no rent until you pay the bank back, plus 10%." },
  { term: "Rent", body: "What you pay when you land on a city another player owns." },
  { term: "Auction", body: "Everyone bids against the clock. The highest bid wins the city." },
  { term: "Bankrupt", body: "You owe more than you could raise by selling everything. You are out of the game." },
  { term: "Host", body: "The player who creates the room. They pick the settings and start the game." },
  { term: "Credit score", body: "Capital Mode only. It shows how well you repay your loans. A higher score means cheaper loans." },
  { term: "Crisis", body: "Capital Mode only. A sudden ₹3,000 bill for one city, picked at random. Insurance pays it for you." },
] as const;

export const RULE_GROUPS: readonly RuleGroup[] = [
  {
    id: "property-and-money",
    title: "Cities and money",
    intro: "The rules you will use most. They apply in both modes.",
    rules: [
      {
        title: "Buying and auctions",
        short: "Buy the city you land on, or everyone bids for it.",
        more: [
          "The first bid must be at least what the bank would lend for the city. Each new bid must be at least ₹100 higher.",
          "Every bid restarts a 10-second countdown. In Blitz it is 6 seconds.",
          "The player who said no to the city may bid too.",
          "There are no auctions in Pass & Play or in games played over days. A city nobody buys stays with the bank.",
        ],
      },
      {
        title: "Rent",
        short: "Pay the owner. Rent doubles when they own 3 cities of that colour.",
        more: [
          "Houses and hotels raise the rent a lot.",
          "A mortgaged city collects no rent.",
          "With 2 or 3 players rents are higher, and with 7 or 8 a little lower. This keeps every table size lively. The host can switch it off.",
        ],
      },
      {
        title: "Houses and hotels",
        short: "Build up to 3 houses on a city, then upgrade to a hotel.",
        more: ["You can build on any city you own, even without the whole colour.", "Build on your own turn.", "Sell a building back to the bank for half of what it cost."],
      },
      {
        title: "Mortgages",
        short: "Get cash for a city now. It collects no rent until you pay it back, plus 10%.",
        more: ["The bank pays the mortgage value of the city, plus half of what its buildings cost.", "You keep the city and everything built on it."],
      },
      {
        title: "Loans in Classic",
        short: "Borrow from the bank. Pay 10% interest each time you pass Start.",
        more: [
          "Borrow from ₹1,000, up to the limit the host set.",
          "Repay whenever you like, in part or in full. The first 10% is charged even if you repay before Start.",
          "The amount you borrowed is due the third time you pass Start. After that you can’t borrow again until you repay it.",
        ],
      },
      {
        title: "Trades and counter-offers",
        short: "Offer cities and cash to anyone. Nothing happens until they accept.",
        more: [
          "Answer an offer with Accept, Reject or Counter. One tap asks for ₹500, ₹1,000 or ₹2,000 more.",
          "A city is traded together with its houses or hotel.",
          "A deal can also include free landings on one of your cities.",
        ],
      },
      {
        title: "Pay rent with property",
        short: "Can’t pay the rent? Offer a city instead.",
        more: ["The owner has to agree.", "The deal can cancel some or all of the rent. You still pay whatever is left.", "It works for rent only, not for money you owe the bank."],
      },
      {
        title: "Short of money",
        short: "The game waits while you raise cash.",
        more: ["Sell buildings, mortgage or sell a city, trade, or borrow.", "You are bankrupt only if selling everything still can’t pay what you owe."],
      },
    ],
  },
  {
    id: "squares-and-cards",
    title: "Squares and cards",
    intro: "What the special squares do.",
    rules: [
      { title: "Start", short: "Collect ₹1,500 every time you pass it or land on it.", more: ["In Blitz it pays ₹2,500.", "In Classic, interest on a loan is charged here."] },
      { title: "Jail", short: "Pay ₹500 to roll, or miss a turn.", more: ["You are out after 3 missed turns.", "Rolling doubles does not get you out."] },
      { title: "Rest House", short: "Collect ₹100 from every player, then miss your next turn.", more: ["If a card sends you here, you miss the turn but collect nothing."] },
      { title: "Club", short: "Pay ₹100 to every other player.", more: ["With the Club jackpot house rule, you win the pot instead."] },
      { title: "Chance and Community Chest", short: "Your dice total picks the card. The app plays it for you.", more: ["Odd and even totals use different cards."] },
      { title: "Taxes", short: "Pay a little for what you own, never more than ₹500.", more: ["Income Tax: ₹50 for each property.", "Wealth Tax: ₹100 for each house and ₹200 for each hotel."] },
    ],
  },
  {
    id: "time-and-winning",
    title: "Time, turns and winning",
    intro: "How long a game lasts, and who wins.",
    rules: [
      {
        title: "Winning",
        short: "The highest net worth wins when the game ends.",
        more: [
          "You also win if you are the last player who isn’t bankrupt.",
          "The host picks 3 to 10 financial years. A standard game has 5, a Blitz game starts at 3.",
          "After the last year everyone votes: finish, or play one more year. You play on only if everyone says yes.",
          "Public games always end after 3 years.",
          "Any player can ask for a vote to end earlier. The game stops only if everyone agrees.",
        ],
      },
      {
        title: "Blitz",
        short: "A whole game in about 30 minutes.",
        more: ["Everyone is dealt 2 cities at the start, so rent flows from the first lap.", "Start pays ₹2,500 instead of ₹1,500.", "Auctions are faster. Public tables always play Blitz."],
      },
      {
        title: "Turn timer and time reserve",
        short: "Each turn has a minute. Finish early and you save time for a big decision.",
        more: [
          "The timer is for live online games. The host can switch it on. Public tables always have it.",
          "Your first turn has 2 minutes.",
          "You start with 2 extra minutes in reserve. You can save up to 3.",
          "Finish early and half of the time you didn’t use is saved. The first round saves nothing.",
          "Tap your reserve to add it to your turn. What you don’t use, you keep.",
          "If time runs out, the game finishes the turn for you. After 3 in a row, a bot plays for you until you come back.",
        ],
      },
      {
        title: "Finish by",
        short: "Set a clock time for a live game to end.",
        more: ["When the time comes, everyone votes: finish now, or play 30 more minutes.", "It is for live games. It can’t be combined with 12, 24 or 48-hour turns."],
      },
      {
        title: "Play over days",
        short: "12, 24 or 48 hours for each turn.",
        more: [
          "Turn on notifications and your phone tells you when it is your turn.",
          "Find these games under My games on the home screen.",
          "Once a turn has waited 2 hours, anyone can tap Remind. It works once a turn.",
          "Miss your turn and the game plays it for you. After 3 in a row, a bot plays for you until you come back.",
          "The game closes after 7 days without a move.",
        ],
      },
      {
        title: "Continue later",
        short: "Stop a live game tonight and finish it over the next days.",
        more: ["The host switches the game to 12, 24 or 48-hour turns. The board, the money and the turn stay as they are.", "The host can switch it back to live when everyone is ready."],
      },
      {
        title: "Let a bot play",
        short: "Someone walked away? The host can let a bot play for them.",
        more: ["Their money and cities stay theirs.", "They tap “I’m back” to take their seat again."],
      },
    ],
  },
  {
    id: "capital-mode",
    title: "Capital Mode",
    intro: "Everything above still applies. These rules are added, and Capital loans replace the simple one.",
    rules: [
      {
        title: "Changing city prices",
        short: "Every financial year, each city’s price goes up, goes down or stays the same.",
        more: [
          "A price moves by up to 20% a year.",
          "The host picks a stable, balanced or volatile market.",
          "Rent and building costs stay as printed. Your net worth uses the new price.",
        ],
      },
      {
        title: "Loans",
        short: "Five kinds of loan, with one payment a year.",
        more: [
          "Emergency, Personal, Secured, Long-term and Flexible-rate. Each has its own interest rate and length.",
          "For a Secured Loan you promise a city to the bank. It is the cheapest, but the bank takes the city if you don’t pay.",
          "Repay early at any time, with no penalty.",
        ],
      },
      {
        title: "Credit score",
        short: "Pay on time and your score goes up. Pay late and it drops.",
        more: ["Everyone starts at 700. The score runs from 300 to 850.", "A higher score makes new loans cheaper."],
      },
      {
        title: "Crises and insurance",
        short: "A crisis gives one city’s owner a ₹3,000 bill. Insurance pays it.",
        more: [
          "About once a year, a crisis hits one city, picked at random.",
          "Insuring a city costs ₹200 to ₹300. It lasts about one lap.",
          "The city and its buildings are not damaged.",
        ],
      },
      {
        title: "Auction your own city",
        short: "Put a city you own up for auction. The winner pays you.",
        more: ["You set the lowest price you will take.", "The buildings go with the city.", "Not available in games played over days."],
      },
      {
        title: "Secret objectives",
        short: "A private goal for each player. Reach it and you get a bonus at the end.",
        more: ["The four goals are Property Mogul, The Builder, Cash Guardian and Deal Maker.", "All goals are shown when the game ends.", "The host can switch them off."],
      },
    ],
  },
  {
    id: "optional-extras",
    title: "Optional extras",
    intro: "The host can switch these on or off for each game.",
    rules: [
      {
        title: "Teams",
        short: "The team with the highest combined net worth wins.",
        more: [
          "Play in teams of 2, 3 or 4. Every team needs the same number of players.",
          "Teammates pay each other no rent, and can give each other cash and cities.",
          "Each player keeps their own money and cities.",
        ],
      },
      {
        title: "Yearly headlines",
        short: "One news headline a year changes the money for everyone.",
        more: ["For example: higher rents on one colour, a year without taxes, or a ₹1,000 bonus for everyone."],
      },
      {
        title: "Tycoon powers",
        short: "Everyone gets one lasting advantage at the start.",
        more: [
          "Builder: get 10% of every house and hotel back.",
          "Landlord: 15% more rent on one colour.",
          "Collector: ₹300 extra every time you pass Start.",
          "Negotiator: pay 10% less rent.",
        ],
      },
      {
        title: "Open or hidden finances",
        short: "Show everyone’s money, or let each player see only their own.",
        more: ["Who owns which city is always public.", "Teammates can see each other’s cash and loans.", "The host chooses when creating the game. It can’t be changed later."],
      },
    ],
  },
  {
    id: "house-rules",
    title: "House rules",
    intro: "Start from a preset (As printed, Family favourites, Fast & lucky or Old school), or pick your own mix.",
    rules: [
      { title: "Club jackpot", short: "Land on Club to win the pot.", more: ["Taxes, fines and card payments to the bank go into the pot.", "You win it instead of paying everyone. Part of Family favourites."] },
      { title: "Double on Start", short: "Land exactly on Start to collect twice.", more: ["Part of Family favourites and Fast & lucky."] },
      { title: "No rent from Jail", short: "A player in Jail collects no rent.", more: ["Part of Family favourites."] },
      { title: "Doubles roll again", short: "Roll doubles to roll again.", more: ["Three doubles in a row sends you to Jail. Part of Fast & lucky."] },
      { title: "Pay and go", short: "Sent to Jail? Pay the fine at once and keep playing.", more: ["Only a player who can’t pay misses turns. Part of Fast & lucky."] },
      { title: "Build evenly", short: "Build on the city of a colour with the fewest houses first.", more: ["Part of Old school."] },
      { title: "No auctions", short: "A city nobody buys stays with the bank.", more: ["Part of Old school."] },
      { title: "First lap, no buying", short: "Pass Start once before you can buy.", more: ["Part of Old school."] },
    ],
  },
];
