import type { SocialStudiesQuestion, SocialStudiesTest } from "@/lib/grade5-social-studies"

const UNIT = "chapter-10"

// Topics double as the mastery categories shown to Aden after every attempt.
const INTRO = "The Roaring Twenties & World War I"
const ECON = "Booming Economy & Credit"
const FORD = "Henry Ford & Mass Production"
const TECH = "New Technology & Daily Life"
const HERO = "Aviators & Athletes"
const JAZZ = "The Jazz Age"
const HARLEM = "Harlem Renaissance"
const WOMEN = "Women's Rights & Changing Culture"
const PROBLEMS = "Problems of the 1920s"
const CRASH = "Stock Market Crash"
const DEPRESSION = "The Great Depression"
const NEWDEAL = "Roosevelt & the New Deal"

const THIRTIES_TOPICS: readonly string[] = [DEPRESSION, NEWDEAL]

const q = (
  id: string,
  skill: string,
  prompt: string,
  choices: SocialStudiesQuestion["choices"],
  answer: number,
  explanation: string,
): SocialStudiesQuestion => ({ id: `c10-${id}`, unit: UNIT, skill, prompt, choices, answer, explanation })

/**
 * Chapter 10 "The 1920s and 1930s", built from Aden's Roaring 20s notes and slides
 * and textbook pages 320–349. Wording is original.
 */
export const TWENTIES_BANK_QUESTIONS: readonly SocialStudiesQuestion[] = [
  // ── The Roaring Twenties & World War I ────────────────────────────────────
  q("r01", INTRO, "What is the nickname for the 1920s?", ["The Gilded Age", "The Roaring Twenties", "The Great Depression", "The Progressive Era"], 1, "The 1920s are called the Roaring Twenties because life seemed to be roaring ahead with energy and good times."),
  q("r02", INTRO, "Why were the 1920s a hopeful and prosperous time?", ["The economy and the stock market were doing very well", "A new war had just started", "Farm prices were higher than ever", "The government gave everyone free money"], 0, "A strong economy and a rising stock market made people feel confident and hopeful."),
  q("r03", INTRO, "What were people spending their money on in the Roaring Twenties?", ["Only food and rent", "War supplies", "Entertainment and goods, such as automobiles", "Land in Europe"], 2, "People had money to spend on fun (entertainment) and on goods like cars and radios."),
  q("r04", INTRO, "How long did people in the 1920s think the good times would last?", ["Until the next election", "About ten years", "Only a few months", "Forever"], 3, "People believed the prosperity would last forever. That is one reason the 1929 crash was such a shock."),
  q("r05", INTRO, "Which war had just ended when the Roaring Twenties began?", ["The Civil War", "World War I", "World War II", "The Spanish-American War"], 1, "World War I ended in 1918, just before the 1920s began."),
  q("r06", INTRO, "In what year did World War I end?", ["1918", "1914", "1920", "1929"], 0, "World War I ended in 1918. The good feeling after the war carried into the 1920s."),
  q("r07", INTRO, "Why was the United States feeling so optimistic at the start of the 1920s?", ["It had just lost a war and wanted to forget it", "Gold had been discovered in Alaska", "World War I was over and the U.S. had been on the winning side", "Taxes had been ended forever"], 2, "The war was over, the U.S. had helped win it, and Americans felt proud and confident."),
  q("r08", INTRO, "What did the United States gain by being on the winning side of World War I?", ["New states in Europe", "Global power", "A larger population", "Free trade with every country"], 1, "Winning the war made the United States a more powerful country around the world."),
  q("r09", INTRO, "After World War I, Americans had a lot of confidence in which two things?", ["The U.S. government and the armed forces", "The king and the navy", "Farmers and railroads", "European banks and armies"], 0, "Winning the war gave people confidence in their government and in the armed forces."),
  q("r10", INTRO, "Who was elected President in 1920?", ["Franklin D. Roosevelt", "Woodrow Wilson", "Herbert Hoover", "Warren G. Harding"], 3, "Warren G. Harding was a popular new President elected in 1920."),
  q("r11", INTRO, "President Harding promised a return \"Back to Normalcy.\" What did that mean to many Americans?", ["They could stop thinking about the war and get back to their homes and jobs", "They had to join the army", "They would move back to farms", "They would stop buying new products"], 0, "Harding believed Americans were tired of war. \"Normalcy\" meant returning to normal, everyday life."),
  q("r12", INTRO, "Why did the 1920s feel like they were \"roaring\"?", ["Lions were popular in zoos", "Life seemed to race forward like a speeding car", "Factories were very loud", "Airplanes flew over every city"], 1, "People felt life was roaring forward quickly, full of new inventions, music, and energy."),
  q("r13", INTRO, "After World War I, why did the United States become the richest country in the world?", ["It found oil in Europe", "It stopped trading with other countries", "Trade grew and European nations repaid money they had borrowed during the war", "It took over European factories"], 2, "International trade increased, and European countries paid back their war debts to the United States."),
  q("r14", INTRO, "Which event brought the good times of the Roaring Twenties to an end?", ["The 19th Amendment", "Lindbergh's flight", "The end of World War I", "The stock market crash of 1929"], 3, "The stock market crashed in October 1929, and the Great Depression began."),

  // ── Booming Economy & Credit ──────────────────────────────────────────────
  q("e01", ECON, "In economics, what is a boom?", ["A period of fast economic growth", "A time when many banks close", "A loud factory machine", "A tax on new cars"], 0, "A boom is a time when the economy grows quickly. The U.S. had a boom after World War I."),
  q("e02", ECON, "What happened to many industries in the 1920s?", ["They shut down", "They moved to Europe", "They grew very quickly", "They stopped using machines"], 2, "Industries grew fast in the 1920s, making more products than ever before."),
  q("e03", ECON, "As industries grew, what happened to the prices of many products?", ["Prices doubled", "Prices went down", "Prices stayed exactly the same", "Products became free"], 1, "Factories could make goods faster and cheaper, so prices were lowered."),
  q("e04", ECON, "Which three products lowered their prices in the 1920s?", ["Computers, phones, and televisions", "Wagons, plows, and saddles", "Airplanes, ships, and trains", "Automobiles, radios, and phonographs"], 3, "Cars, radios, and phonographs (record players) all became cheaper."),
  q("e05", ECON, "Because prices dropped, who could now afford products like cars and radios?", ["Only the very rich", "Only business owners", "Families with average incomes", "Only people who lived in New York"], 2, "Lower prices meant ordinary families of average income could buy these goods."),
  q("e06", ECON, "For the first time in the 1920s, people could buy items on credit. What is credit?", ["A loan that you pay back over time", "A gift from the store", "A prize for saving money", "A type of stock"], 0, "Buying on credit means you get the item now and pay the money back later, a little at a time."),
  q("e07", ECON, "What expensive item did many people use credit to buy?", ["Newspapers", "Cars", "Movie tickets", "Groceries"], 1, "Cars cost a lot, so many people bought them with a loan, or credit."),
  q("e08", ECON, "What two things did everyone want to own in the 1920s?", ["A farm and a horse", "A boat and a telephone", "A piano and a camera", "A car and a radio"], 3, "A car and a radio were the two things everyone wanted."),
  q("e09", ECON, "What are consumer goods?", ["Goods made to be sold to the public", "Goods used only by the army", "Goods that are traded for stocks", "Goods that farmers grow for themselves"], 0, "Consumer goods are products made for ordinary people to buy, like cars and washing machines."),
  q("e10", ECON, "Which list shows consumer goods many Americans owned for the first time in the 1920s?", ["Wagons, candles, and butter churns", "Cars, vacuum cleaners, washing machines, and toasters", "Computers, televisions, and cell phones", "Tractors, plows, and barns"], 1, "Mass production made cars and electric appliances affordable for many families."),
  q("e11", ECON, "Why did Americans buy more consumer goods in the 1920s than ever before?", ["The government ordered them to", "Stores were open all night", "Goods cost less, workers earned more, and people could buy on credit", "Other countries stopped selling goods"], 2, "Mass production lowered prices, wages rose, and credit let people buy now and pay later."),
  q("e12", ECON, "As each industry grew, it hired more workers. What did those workers do with the money they earned?", ["Sent it to Europe", "Buried it", "Gave it back to the factory", "Bought consumer goods"], 3, "Workers spent their pay on goods, which helped businesses grow even more."),
  q("e13", ECON, "What do banks do with the money people keep in savings accounts?", ["Lock all of it away forever", "Loan it out to individuals and businesses", "Give it to the government", "Spend it on stocks for the bank owner"], 1, "Banks hold savings and loan that money out. Businesses borrowed it to improve their companies."),
  q("e14", ECON, "What does it mean to invest?", ["To use savings in the hope of earning more money in the future", "To spend all your money right away", "To borrow money from a friend", "To hide money at home"], 0, "Investing means putting your savings to work, hoping to earn more later."),
  q("e15", ECON, "What is a stock?", ["A loan from a bank", "A kind of tax", "A share of ownership in a company", "A product sold in stores"], 2, "When you buy stock, you own a small part of a company."),
  q("e16", ECON, "What is the stock market?", ["A grocery store", "A place where farmers sell animals", "A government office that prints money", "The place where stocks are bought and sold"], 3, "The stock market is where people buy and sell stocks. Think: a market for stocks."),
  q("e17", ECON, "What is a stockholder?", ["A person who owns stock in a company", "A worker on an assembly line", "A person who runs a bank", "A person who sells radios"], 0, "People who own stocks are called stockholders."),
  q("e18", ECON, "What usually happens to a company's stock when the company is successful and makes money?", ["The stock disappears", "The value of the stock rises and investors make money", "The value of the stock falls", "The company must close"], 1, "When a company earns money, its stock is usually worth more, so stockholders can sell at a higher price."),
  q("e19", ECON, "What can happen to a stockholder when the value of a stock falls?", ["The stockholder always gets a refund", "Nothing changes", "The stockholder can lose money", "The stockholder becomes the company president"], 2, "Stocks can go down as well as up. If the value falls, the owner can lose money."),
  q("e20", ECON, "Which three men were Presidents during the 1920s?", ["Roosevelt, Truman, and Kennedy", "Lincoln, Grant, and Hayes", "Wilson, Taft, and McKinley", "Harding, Coolidge, and Hoover"], 3, "Warren G. Harding, Calvin Coolidge, and Herbert Hoover were the three Presidents elected in the 1920s."),
  q("e21", ECON, "What did Presidents Harding, Coolidge, and Hoover have in common?", ["Each was a Republican who encouraged strong economic growth", "Each was a Democrat who raised taxes", "Each was a famous aviator", "Each wanted the government to run all businesses"], 0, "All three were Republicans and all three wanted the economy to grow."),
  q("e22", ECON, "How did President Calvin Coolidge encourage economic growth?", ["He closed the stock market", "He kept government spending low and cut taxes", "He raised taxes on businesses", "He gave every family a car"], 1, "Coolidge wanted the government to act like a business. He spent little and lowered taxes."),
  q("e23", ECON, "Why did President Coolidge believe in cutting taxes?", ["So the government could spend more", "So factories would close", "So people would have more money to save and invest", "So people would stop buying stocks"], 2, "Coolidge thought lower taxes left people with more money to save and invest."),
  q("e24", ECON, "Herbert Hoover was elected President in 1928. What did he believe about the economy?", ["The government should own every factory", "The government should set all prices", "The stock market should be closed", "The government should not do too many things to change it"], 3, "Hoover believed real economic growth came from the hard work of ordinary people, not from government action."),

  // ── Henry Ford & Mass Production ──────────────────────────────────────────
  q("f01", FORD, "Henry Ford was the founder of which company?", ["Ford Motor Company", "General Electric", "Standard Oil", "The Spirit of St. Louis Company"], 0, "Henry Ford was an American automobile manufacturer who founded Ford Motor Company."),
  q("f02", FORD, "What did Henry Ford use to produce cars at an affordable cost?", ["Hand tools only", "An assembly line", "Steam power", "Workers from other countries"], 1, "The assembly line let Ford's factories build cars faster and for less money."),
  q("f03", FORD, "What was Henry Ford's most successful automobile?", ["The Mustang", "The Spirit of St. Louis", "The Model T", "The Charleston"], 2, "The Model T was well made and inexpensive, so people bought it eagerly."),
  q("f04", FORD, "How did Henry Ford pay his workers?", ["Lower than normal wages", "With cars instead of money", "Only once a year", "Higher than normal wages"], 3, "Ford paid higher than normal wages, so his own workers could afford to buy cars."),
  q("f05", FORD, "What is an assembly line?", ["A long line of workers and equipment, where each group does one job", "A line of customers waiting to buy cars", "A railroad that carries cars", "A list of car parts"], 0, "On an assembly line, the product moves along and each group of workers adds one part."),
  q("f06", FORD, "What is division of labor?", ["Splitting a company's money among workers", "Each worker or group has one small task in a big project", "Workers taking turns being the boss", "Dividing a factory into two buildings"], 1, "Division of labor means the big job is divided into small tasks, one for each worker or group."),
  q("f07", FORD, "What is mass production?", ["Making products one at a time by hand", "Growing large crops", "Using machines to make many products at once", "Selling products in other countries"], 2, "Mass production uses machines to make lots of the same product quickly."),
  q("f08", FORD, "Why could Henry Ford charge lower prices for his cars?", ["The government paid for them", "His cars were poorly made", "He did not pay his workers", "He spent less money to make each car"], 3, "Mass production cost less per car, so Ford could lower prices and still earn a profit."),
  q("f09", FORD, "What was the result of Ford's low prices and higher wages?", ["More people could buy Ford's cars", "Fewer people wanted cars", "Ford's company closed", "Cars became a luxury only for the rich"], 0, "Cheaper cars plus better pay meant many more people could afford a car."),
  q("f10", FORD, "The Model T came in only one color. What was it?", ["Red", "Black", "Blue", "White"], 1, "The Model T was boxy and came only in black, but it was well made and inexpensive."),
  q("f11", FORD, "How did efficient assembly lines change the price of a Model T?", ["It rose from $290 to $850", "It stayed at $850", "It dropped from $850 to $290", "It dropped to $5"], 2, "Assembly lines lowered the price of the Model T from $850 to $290."),
  q("f12", FORD, "About how many Model Ts were sold between 1909 and 1927?", ["About 15 thousand", "About 1 million", "About 150 thousand", "More than 15 million"], 3, "More than 15 million Model Ts were sold."),
  q("f13", FORD, "Before the Model T, how were cars made?", ["One at a time by small groups of workers", "By robots", "On very long assembly lines", "By farmers in their barns"], 0, "Cars used to be built one at a time, which was slow and expensive."),
  q("f14", FORD, "Why was electricity important to Ford's assembly line?", ["It heated the workers' lunches", "It ran tools like the conveyor belt that moved parts along the line", "It powered the cars' engines", "It was used to paint the cars"], 1, "Electric power ran the conveyor belt and other tools, so cars took less time to make."),
  q("f15", FORD, "Why could workers put Model T parts in place so quickly?", ["Workers made their own parts", "Each car was a different design", "Every part was cut to the exact same size and shape as others like it", "The parts were made of wood"], 2, "Identical parts fit together like puzzle pieces, so workers could attach them fast."),
  q("f16", FORD, "How did other industries respond to Ford's methods of production?", ["They ignored them", "They made them illegal", "They stopped using machines", "They copied them to mass-produce other goods"], 3, "Companies mass-produced everything from sewing machines to refrigerators on assembly lines."),
  q("f17", FORD, "On a car assembly line, what does each worker do?", ["One specific step, such as attaching the roof", "Builds a whole car alone", "Sells the finished cars", "Designs a new car every day"], 0, "Each worker was trained to do one specific step over and over."),
  q("f18", FORD, "Which sentence best explains how Henry Ford changed life in America?", ["He invented the airplane", "He made cars that average families could afford", "He started the first radio station", "He ended World War I"], 1, "By using the assembly line, Ford made cars affordable, and car ownership spread across the country."),

  // ── New Technology & Daily Life ───────────────────────────────────────────
  q("t01", TECH, "In the early 1900s, where did most people in the United States live?", ["In large cities", "On farms or in small country towns", "In other countries", "In apartments near factories"], 1, "Most Americans lived in rural areas until people began moving to cities in large numbers."),
  q("t02", TECH, "By 1920, where did more Americans live?", ["In urban areas (cities)", "In rural areas (the countryside)", "On ships", "In the West only"], 0, "By 1920, more Americans lived in urban areas than in rural areas."),
  q("t03", TECH, "Why did many rural people move to cities?", ["To escape electricity", "To buy farmland", "To take jobs in factories and other businesses", "To avoid cars"], 2, "Instead of farming, people took jobs in factories and businesses in the cities."),
  q("t04", TECH, "What does the word urban mean?", ["Having to do with farms", "Having to do with oceans", "Having to do with the past", "Having to do with cities"], 3, "Urban areas are cities. Rural areas are the countryside."),
  q("t05", TECH, "What happened to the number of cars on the road between 1920 and 1929?", ["It more than doubled", "It was cut in half", "It stayed the same", "Cars were banned"], 0, "Many people bought cars for the first time, and the number of cars more than doubled."),
  q("t06", TECH, "How did cars change the way people lived?", ["People stopped taking vacations", "People could travel long distances more easily", "People stayed home more", "Farmers could no longer reach towns"], 1, "Families toured the country on vacations, and farmers could drive to bigger towns for supplies."),
  q("t07", TECH, "What new things appeared along paved highways because of cars?", ["Canals and docks", "Train stations", "Gas stations, billboards, and motels", "Airports"], 2, "Dirt roads were paved, and gas stations, billboards, and motels lined the highways."),
  q("t08", TECH, "In 1920, about 35 percent of homes had electricity. What was the number ten years later?", ["10 percent", "35 percent", "50 percent", "70 percent"], 3, "The share of homes with electricity doubled from about 35 percent to 70 percent."),
  q("t09", TECH, "Where were most homes with electricity located in the 1920s?", ["In urban areas", "On farms", "In the mountains", "On islands"], 0, "Most homes with electricity were in cities. Many rural homes still had none."),
  q("t10", TECH, "How did electric appliances like vacuum cleaners and washing machines change home life?", ["They made chores take longer", "They made chores easier and gave people more free time", "They replaced radios", "They made electricity cost less"], 1, "Appliances made household chores easier and gave people, especially women, more free time."),
  q("t11", TECH, "Before the washing machine was invented, how long could laundry for a family take?", ["A few minutes", "One hour", "An entire day", "A whole month"], 2, "A woman could spend an entire day doing the laundry for her family."),
  q("t12", TECH, "What is a broadcast?", ["A type of airplane", "A newspaper story", "A loan from a bank", "A program sent out over a radio or television station"], 3, "In the 1920s, people began listening to radio broadcasts of news, music, comedy, and mysteries."),
  q("t13", TECH, "The first radio broadcast in the United States was in 1920. What news did it report?", ["Warren Harding had been elected President", "World War I had ended", "The stock market had crashed", "Lindbergh had landed in Paris"], 0, "Station KDKA in Pittsburgh reported that Warren Harding had won the election."),
  q("t14", TECH, "By 1925, about how many homes owned radios?", ["About two hundred", "More than two million", "About two thousand", "Every home in America"], 1, "By 1925, more than two million homes owned radios."),
  q("t15", TECH, "What did families gather around the radio to hear each night?", ["Only weather reports", "Only school lessons", "Music, comedy shows, and mystery stories", "Telephone calls"], 2, "Radio brought music, comedy, mysteries, news, and sports right into people's homes."),
  q("t16", TECH, "What did radio commercials do?", ["Taught people to read", "Reported election results", "Played only jazz music", "Advertised products, from toothpaste to cameras"], 3, "Commercials advertised products, which encouraged people to buy more goods."),
  q("t17", TECH, "Where were the movie studios that made more than 700 films a year by 1924?", ["Hollywood, California", "Harlem, New York", "Kitty Hawk, North Carolina", "Pittsburgh, Pennsylvania"], 0, "Hollywood, California, became the center of the movie industry."),
  q("t18", TECH, "What were the first movies like?", ["They were in color with sound", "They were silent", "They were shown only on radio", "They were three hours long"], 1, "At first, movies had no sound. They were called silent movies."),
  q("t19", TECH, "What was a \"talkie\"?", ["A radio news reporter", "A telephone", "A movie with sound", "A person who talked during movies"], 2, "The first movie with sound, called a talkie, appeared in 1927. Movies became even more popular."),
  q("t20", TECH, "Which three kinds of movies did crowds go to theaters to watch?", ["News, weather, and sports", "Cartoons only", "School lessons", "Romance, adventure, and comedy"], 3, "People crowded into theaters to watch the newest romance, adventure, and comedy films."),

  // ── Aviators & Athletes ───────────────────────────────────────────────────
  q("h01", HERO, "How did Charles Lindbergh make history?", ["He flew nonstop from New York to Paris alone", "He built the first airplane", "He drove a car across the country", "He hit 60 home runs"], 0, "Lindbergh was the first person to fly solo, nonstop, across the Atlantic Ocean."),
  q("h02", HERO, "In what year did Lindbergh make his famous flight?", ["1903", "1927", "1918", "1929"], 1, "Lindbergh flew from New York to Paris in 1927."),
  q("h03", HERO, "What was the name of Lindbergh's plane?", ["The Model T", "The Kitty Hawk", "The Spirit of St. Louis", "The Yankee Clipper"], 2, "Lindbergh's plane was called the Spirit of St. Louis."),
  q("h04", HERO, "About how long did Lindbergh's flight to Paris take?", ["3 hours", "12 hours", "5 days", "33 and a half hours"], 3, "The flight took 33 1/2 hours, and Lindbergh flew the whole way alone."),
  q("h05", HERO, "What did Lindbergh use to navigate on his flight?", ["The stars and a compass", "A radio and radar", "A map of highways", "Signals from ships"], 0, "He found his way using only the stars and a compass."),
  q("h06", HERO, "How did Americans feel about Lindbergh after his trip?", ["They forgot about him", "They considered him a hero", "They were angry with him", "They thought the flight was fake"], 1, "Lindbergh became very famous and was considered a hero."),
  q("h07", HERO, "What does solo mean in \"Lindbergh's solo flight\"?", ["Very fast", "At night", "Alone", "Without stopping"], 2, "Solo means alone. Nonstop means without landing along the way."),
  q("h08", HERO, "What is an aviator?", ["A person who builds cars", "A person who plays jazz", "A radio announcer", "A person who flies an airplane"], 3, "An aviator is a pilot. The word comes from a word meaning bird."),
  q("h09", HERO, "What did the Wright Brothers do in 1903?", ["Made the first successful airplane flight", "Flew across the Atlantic", "Founded a car company", "Started the first radio station"], 0, "Orville Wright made the first successful flight at Kitty Hawk, North Carolina, in 1903."),
  q("h10", HERO, "Where did the Wright Brothers make their first flight?", ["Paris, France", "Kitty Hawk, North Carolina", "Harlem, New York", "Hollywood, California"], 1, "The flight took place at Kitty Hawk, North Carolina. It showed that flying was possible."),
  q("h11", HERO, "Who was Amelia Earhart?", ["A jazz singer", "A tennis champion", "An aviator who set many flying records", "A Harlem Renaissance poet"], 2, "Amelia Earhart was a famous aviator who inspired other women to follow their dreams."),
  q("h12", HERO, "What did Bessie Coleman do in 1921?", ["Won a World Series", "Flew alone to Paris", "Wrote The Great Gatsby", "Became the first African American woman to earn a pilot's license"], 3, "Bessie Coleman earned her pilot's license in 1921 and thrilled crowds with flying stunts."),
  q("h13", HERO, "Why did Bessie Coleman learn to fly in France?", ["Flight schools in the United States would not teach an African American woman", "France had the only airplanes", "She was born in France", "The weather was better there"], 0, "U.S. flight schools turned her away because of prejudice, so she trained in France."),
  q("h14", HERO, "What sport did Babe Ruth play?", ["Boxing", "Baseball", "Tennis", "Football"], 1, "Babe Ruth was a very successful baseball player in the 1920s."),
  q("h15", HERO, "Which team did Babe Ruth play for before the New York Yankees?", ["The Chicago Cubs", "The Brooklyn Dodgers", "The Boston Red Sox", "The St. Louis Cardinals"], 2, "Ruth was a pitcher and an even better hitter for the Red Sox before the Yankees bought him."),
  q("h16", HERO, "For the Red Sox, Babe Ruth was a pitcher and an even better what?", ["Catcher", "Coach", "Runner", "Hitter"], 3, "He started as a pitcher, but he was an even better hitter."),
  q("h17", HERO, "How many years did Babe Ruth play for the Yankees?", ["15", "4", "33", "60"], 0, "Babe Ruth played for the Yankees for 15 years."),
  q("h18", HERO, "How many World Series titles did Babe Ruth help the Yankees win?", ["1", "4", "10", "15"], 1, "He helped the Yankees win 4 World Series titles."),
  q("h19", HERO, "Babe Ruth led the league in what almost every year?", ["Stolen bases", "Strikeouts", "Home runs", "Errors"], 2, "Babe Ruth led the league in home runs almost every year."),
  q("h20", HERO, "Babe Ruth was the first baseball player to do what?", ["Play in a night game", "Pitch a perfect game", "Play for two teams", "Hit 60 home runs in one season"], 3, "Radio audiences cheered as Ruth became the first player to hit 60 home runs in a season."),
  q("h21", HERO, "Who was Jack Dempsey?", ["A famous boxer", "A jazz trumpeter", "A President", "A movie director"], 0, "Jack Dempsey was a boxer whose fights were popular on radio sports broadcasts."),
  q("h22", HERO, "Who was Helen Wills Moody?", ["A flapper who wrote novels", "A tennis champion who showed that women could be great athletes", "The first woman pilot", "A radio announcer"], 1, "She won her first tournament at 17 and went on to win championships and Olympic gold medals."),
  q("h23", HERO, "How did most Americans follow Lindbergh's flight and Babe Ruth's games in the 1920s?", ["On television", "On the internet", "On the radio", "By telegraph only"], 2, "People listened to radio reports and sports broadcasts."),

  // ── The Jazz Age ──────────────────────────────────────────────────────────
  q("j01", JAZZ, "What is another name for the Roaring Twenties?", ["The Age of Jazz", "The Age of Steam", "The Age of Rock", "The Silent Age"], 0, "Jazz fit the decade so well that the 1920s are also called the Age of Jazz, or the Jazz Age."),
  q("j02", JAZZ, "What kind of music became very popular in the 1920s?", ["Rock and roll", "Jazz", "Hip-hop", "Country"], 1, "Jazz, a new type of American music, became very popular."),
  q("j03", JAZZ, "Where did people listen to jazz in the 1920s?", ["On television or at school", "Only in churches", "On the radio or live in dance halls", "Only on phonographs in Europe"], 2, "People heard jazz on the radio or went to dance halls to hear it live."),
  q("j04", JAZZ, "Why did people in the 1920s love to go out dancing?", ["It was required by law", "It was their job", "It kept them warm", "It was a form of entertainment"], 3, "Dancing in dance halls was a favorite form of entertainment."),
  q("j05", JAZZ, "Who was Louis Armstrong?", ["A very popular jazz musician", "A baseball player", "An aviator", "A car maker"], 0, "Louis Armstrong was one of the most popular musicians of the Jazz Age."),
  q("j06", JAZZ, "What instrument did Louis Armstrong play?", ["The piano", "The horn (trumpet)", "The drums", "The violin"], 1, "Armstrong was a fantastic horn player. The textbook calls him a trumpeter."),
  q("j07", JAZZ, "Besides playing the horn, what else did Louis Armstrong do later in his career?", ["He flew airplanes", "He wrote novels", "He sang", "He played baseball"], 2, "Armstrong also sang and recorded a number of hit songs."),
  q("j08", JAZZ, "What style of singing did Louis Armstrong make popular?", ["Opera", "Yodeling", "Rap", "Scat"], 3, "Armstrong was known for making scat-style singing popular."),
  q("j09", JAZZ, "What is scatting?", ["Making up words to a song as you go", "Dancing very fast", "Playing two instruments at once", "Singing very quietly"], 0, "Scat singers make up words and sounds as they sing."),
  q("j10", JAZZ, "Jazz uses a lot of improvisation. What does that mean?", ["Musicians play only written notes", "Musicians decide which notes to play as they perform", "Musicians play without instruments", "Musicians copy older songs exactly"], 1, "Improvising means making up the music while you are performing."),
  q("j11", JAZZ, "Among which group of people did jazz begin?", ["European immigrants in New York", "Farmers on the Great Plains", "African Americans who lived in the South", "Movie stars in Hollywood"], 2, "Jazz began among African Americans in the South and grew from musical styles brought from Africa."),
  q("j12", JAZZ, "Who was Duke Ellington?", ["A boxer", "A President", "A poet from Missouri", "A bandleader who played piano and composed songs"], 3, "Duke Ellington led a band, played the piano, and wrote songs that are still performed today."),
  q("j13", JAZZ, "What was the Charleston?", ["A popular dance of the 1920s", "A kind of car", "A radio station", "A jazz club in Harlem"], 0, "The Charleston was a popular 1920s dance."),

  // ── Harlem Renaissance ────────────────────────────────────────────────────
  q("n01", HARLEM, "What was the Harlem Renaissance?", ["A time in the 1920s when African American artists, authors, and musicians flourished", "A war fought in New York", "A law about voting", "A new kind of car factory"], 0, "During the Harlem Renaissance, African American art, writing, and music blossomed."),
  q("n02", HARLEM, "Where is Harlem?", ["In Paris, France", "In New York City", "In Chicago", "In North Carolina"], 1, "Harlem is a neighborhood in New York City. It became the home of the movement."),
  q("n03", HARLEM, "Why had many African Americans migrated north to the city?", ["To fight in a war", "To buy farmland", "For work opportunities and a better life", "To go to the movies"], 2, "Many African Americans moved north looking for jobs and a better life."),
  q("n04", HARLEM, "Harlem was a cultural center buzzing with what?", ["Factories and smoke", "Farms and cattle", "Soldiers and ships", "New ideas and diversity"], 3, "Harlem was full of new ideas and diversity."),
  q("n05", HARLEM, "What does the word renaissance mean?", ["A time of new interest in art, literature, music, and learning", "A time of war", "A drop in prices", "A long trip"], 0, "A renaissance is a time when art, writing, music, and learning bloom."),
  q("n06", HARLEM, "Which three groups of people flourished during the Harlem Renaissance?", ["Farmers, miners, and sailors", "Artists, authors, and musicians", "Pilots, boxers, and drivers", "Bankers, lawyers, and judges"], 1, "African American artists, authors, and musicians all flourished."),
  q("n07", HARLEM, "Who was Langston Hughes?", ["A jazz trumpeter", "A baseball star", "An African American author and poet of the Harlem Renaissance", "The founder of a car company"], 2, "Langston Hughes was an important author and poet during the Harlem Renaissance."),
  q("n08", HARLEM, "About how many books did Langston Hughes write?", ["3", "15", "33", "More than 60"], 3, "Hughes wrote more than 60 books during his writing career."),
  q("n09", HARLEM, "Where did Langston Hughes love to sit while he wrote?", ["In jazz clubs, listening to music", "In a library", "On an airplane", "At a baseball stadium"], 0, "He loved to sit in jazz clubs and listen to jazz while he wrote."),
  q("n10", HARLEM, "Langston Hughes devoted his life to writing about what?", ["Cars and factories", "The Black experience in the United States", "World War I battles", "Life on a farm"], 1, "Hughes wrote about what life was like for Black Americans."),
  q("n11", HARLEM, "Which kinds of writing did Langston Hughes create?", ["Only newspaper articles", "Only cookbooks", "Poems, novels, plays, and musicals", "Only textbooks"], 2, "He wrote poems, novels, plays, children's poetry, musicals, and autobiographies."),
  q("n12", HARLEM, "How did jazz influence Langston Hughes's poetry?", ["He refused to listen to it", "He wrote only about trumpets", "He stopped writing poems", "He wrote much of it so it could be spoken to a jazz beat"], 3, "Hughes loved jazz and the blues, and he gave his poems a jazz rhythm."),
  q("n13", HARLEM, "Which poem was written by Langston Hughes in 1926?", ["\"Dream Variations\"", "\"Souvenir\"", "\"The Great Gatsby\"", "\"My Day\""], 0, "\"Dream Variations\" is by Hughes. \"Souvenir\" is by Georgia Douglas Johnson."),
  q("n14", HARLEM, "What did Harlem Renaissance writers often write about?", ["Sports scores", "Discrimination, being Black in a white world, and the need for equality", "How to build cars", "Life in Europe"], 1, "They shared how they felt about discrimination and their need for equality."),
  q("n15", HARLEM, "Who was Zora Neale Hurston?", ["A tennis player", "A pilot", "A Harlem Renaissance writer of short stories and novels about African Americans", "A movie star who danced the Charleston"], 2, "Hurston took part in the Harlem Renaissance by writing stories and novels."),
  q("n16", HARLEM, "Who was Georgia Douglas Johnson?", ["A boxer", "The first woman to vote", "A jazz bandleader", "A poet who encouraged young writers at her Washington, D.C. home"], 3, "Johnson was a poet who invited young writers, including Langston Hughes, to her home."),

  // ── Women's Rights & Changing Culture ─────────────────────────────────────
  q("w01", WOMEN, "What did the 19th Amendment do?", ["Gave women the right to vote", "Made alcohol illegal", "Ended World War I", "Lowered taxes"], 0, "The 19th Amendment gave women the right to vote in national elections."),
  q("w02", WOMEN, "In what year was the 19th Amendment ratified?", ["1918", "1920", "1927", "1929"], 1, "The 19th Amendment was ratified in 1920."),
  q("w03", WOMEN, "What does ratified mean?", ["Voted out", "Forgotten", "Officially approved", "Written in a newspaper"], 2, "When an amendment is ratified, it is officially approved and becomes part of the Constitution."),
  q("w04", WOMEN, "The 1920s were a profound (very important) time for what?", ["Railroads", "Farming", "The navy", "Women's rights"], 3, "Women won the vote and gained new freedoms in the 1920s."),
  q("w05", WOMEN, "In the 1920s, women continued the jobs they had taken on during which event?", ["World War I", "The Civil War", "The Great Depression", "The Gold Rush"], 0, "Women had taken jobs during World War I and kept working afterward."),
  q("w06", WOMEN, "What were flappers?", ["Early airplanes", "Women who showed their independence with short skirts, short hair, and jazz", "Jazz musicians", "Radio announcers"], 1, "Flappers rebelled against old rules about how women should dress and act."),
  q("w07", WOMEN, "How did flappers show their independence?", ["By wearing long dresses and staying home", "By refusing to vote", "By wearing shorter skirts, cutting their hair short, and listening to jazz", "By moving to farms"], 2, "Shorter skirts, short hair, and jazz music were ways flappers broke the old rules."),
  q("w08", WOMEN, "Which were new things many women did in the 1920s?", ["Fought in the army", "Became President", "Stopped working outside the home", "Played sports, went to college, drove cars, and worked many types of jobs"], 3, "Women began to do many things they had not done in the past."),
  q("w09", WOMEN, "Which three things helped change American culture in the 1920s?", ["The radio, movies, and mass-produced goods", "Wagons, canals, and telegraphs", "Television, computers, and jets", "Castles, kings, and knights"], 0, "Radio, movies, and the ability to mass produce goods changed the nation's culture."),
  q("w10", WOMEN, "Because of radio, movies, and mass production, what were people across the entire country doing?", ["Speaking different languages", "Listening to the same music, watching the same movies, and buying the same goods", "Moving to Europe", "Growing their own food"], 1, "For the first time, Americans everywhere shared the same music, movies, and products."),
  q("w11", WOMEN, "Why did radio and movies help create a shared American culture?", ["They were only in New York", "They were free", "People in every part of the country heard and saw the same things", "They replaced schools"], 2, "A family in Georgia and a family in California could enjoy the same songs and films."),
  q("w12", WOMEN, "Who wrote The Great Gatsby, a famous novel published at the height of the Jazz Age?", ["Langston Hughes", "Henry Ford", "Zora Neale Hurston", "F. Scott Fitzgerald"], 3, "F. Scott Fitzgerald's most famous novel is The Great Gatsby."),

  // ── Problems of the 1920s ─────────────────────────────────────────────────
  q("p01", PROBLEMS, "What does prohibition mean?", ["The act of forbidding something", "A type of dance", "A kind of loan", "A radio program"], 0, "Prohibition means forbidding something. In the 1920s, alcohol was forbidden."),
  q("p02", PROBLEMS, "What did the Eighteenth Amendment do?", ["Gave women the vote", "Made selling and drinking alcohol against the law", "Ended slavery", "Started Social Security"], 1, "The 18th Amendment began the Prohibition Era."),
  q("p03", PROBLEMS, "What problem did Prohibition cause?", ["People stopped listening to radio", "Factories closed", "Criminals made and sold alcohol, which led to violence in many cities", "Farm prices rose too high"], 2, "Illegal alcohol sales led to crime and violence."),
  q("p04", PROBLEMS, "How did Prohibition end?", ["The President ignored it", "It never ended", "The 19th Amendment ended it in 1920", "The Twenty-first Amendment repealed it in 1933"], 3, "The 21st Amendment repealed, or ended, Prohibition in 1933."),
  q("p05", PROBLEMS, "What does it mean to repeal a law?", ["To end it", "To write it", "To vote for it", "To make it stronger"], 0, "Repealed means ended or canceled."),
  q("p06", PROBLEMS, "Which groups still faced prejudice in the 1920s?", ["Only bankers", "Women, African Americans, Asian Americans, Mexican Americans, and immigrants", "Only farmers", "No one faced prejudice"], 1, "Even though the country was changing, many groups were still treated unjustly."),
  q("p07", PROBLEMS, "What was the Ku Klux Klan?", ["A jazz band", "A baseball team", "A group that spread hatred against immigrants, African Americans, Jewish people, and Catholics", "A group that helped farmers"], 2, "The Klan attacked people its members thought were \"un-American.\" It had as many as five million members in the mid-1920s."),
  q("p08", PROBLEMS, "What happened to Ku Klux Klan membership by 1929?", ["It doubled", "It stayed the same", "It became part of the government", "It decreased after brave people spoke out against the Klan"], 3, "Brave people spoke out, and by 1929 the Klan's membership had decreased."),
  q("p09", PROBLEMS, "Why did farmers struggle in the 1920s?", ["After the war, demand for their crops fell and farm prices dropped", "There was too much rain", "They had no tractors", "People stopped eating bread"], 0, "The Allies no longer needed American crops after World War I, so prices dropped."),
  q("p10", PROBLEMS, "Why were many farmers in debt in the 1920s?", ["They bought too many radios", "They had borrowed money to buy more farmland during World War I", "They paid high wages", "They invested in movies"], 1, "Farmers borrowed to grow more during the war, then could not earn enough to pay it back."),
  q("p11", PROBLEMS, "What happened to some farmers who could not pay back their loans?", ["They became Presidents", "They got free land", "They were forced to sell their farms and look for other work", "They moved to Europe"], 2, "Some farmers lost their farms and had to find other kinds of work."),
  q("p12", PROBLEMS, "Was everyone in America prosperous during the Roaring Twenties?", ["Yes, every person was rich", "Yes, especially farmers", "No, only people in cities had problems", "No, farmers struggled and many groups faced discrimination"], 3, "The boom did not reach everyone. Farmers and people facing prejudice had a hard time."),

  // ── Stock Market Crash ────────────────────────────────────────────────────
  q("c01", CRASH, "With the economy doing so well, how did many people pay for goods?", ["On credit", "With gold coins", "By trading crops", "With government stamps"], 0, "Many people bought goods on credit, a loan paid back over time."),
  q("c02", CRASH, "As more people bought on credit, what grew quickly across the country?", ["Savings", "Debt", "Farm prices", "The number of banks"], 1, "The overall debt of the country grew quickly."),
  q("c03", CRASH, "What is debt?", ["Money you have saved", "A share of a company", "Money that one person owes to another", "A tax on goods"], 2, "Debt is money that is owed. Buying on credit creates debt."),
  q("c04", CRASH, "Before the crash, what was wrong with the price of stocks?", ["Stocks were free", "Stocks could not be sold", "Stocks cost less than a penny", "Stocks became worth more than their actual value"], 3, "People kept paying more for stocks than the companies were really worth."),
  q("c05", CRASH, "On what date did the stock market crash?", ["October 29, 1929", "November 11, 1918", "December 17, 1903", "July 4, 1920"], 0, "The stock market crashed on October 29, 1929."),
  q("c06", CRASH, "What is the day of the stock market crash called?", ["Bloody Sunday", "Black Tuesday", "Blue Monday", "Dark Friday"], 1, "October 29, 1929, is known as Black Tuesday."),
  q("c07", CRASH, "The stock market crash signaled the beginning of what?", ["The Roaring Twenties", "World War I", "The Great Depression", "The Harlem Renaissance"], 2, "The crash was the start of the Great Depression."),
  q("c08", CRASH, "What does it mean that the stock market \"crashed\"?", ["The building fell down", "Stocks became illegal", "Everyone bought more stocks", "The total value of all stocks fell very quickly"], 3, "A crash means stock prices dropped very fast, so stocks were suddenly worth much less."),
  q("c09", CRASH, "What did panicked stockholders do during the crash?", ["Sold their shares for whatever price they could get", "Bought more cars", "Opened new banks", "Moved to Harlem"], 0, "People rushed to sell, and thousands of people and businesses lost money."),
  q("c10", CRASH, "Which two problems helped lead to the stock market crash?", ["Too few cars and too few radios", "Too much debt from credit and stocks priced above their real value", "Low wages and high taxes", "Bad weather and a war"], 1, "Heavy borrowing and overpriced stocks made the economy weaker than it looked."),
  q("c11", CRASH, "Why was the crash such a shock to Americans?", ["They had never heard of stocks", "The radio did not report it", "They had believed the good times would last forever", "It happened during a war"], 2, "People thought the boom would never end, so they borrowed and invested freely."),
  q("c12", CRASH, "Which event happened first?", ["The stock market crash", "Lindbergh's flight to Paris", "Women gaining the right to vote", "The end of World War I"], 3, "World War I ended in 1918, women gained the vote in 1920, Lindbergh flew in 1927, and the market crashed in 1929."),
  q("c13", CRASH, "Which list puts the events in the correct order?", ["19th Amendment, Lindbergh's flight, stock market crash", "Stock market crash, 19th Amendment, Lindbergh's flight", "Lindbergh's flight, stock market crash, 19th Amendment", "Stock market crash, Lindbergh's flight, 19th Amendment"], 0, "1920: women gain the vote. 1927: Lindbergh's flight. 1929: stock market crash."),
  q("c14", CRASH, "What is a depression?", ["A period of fast economic growth", "A slowdown in the economy when people can't find work and many businesses close", "A kind of stock", "A holiday for bankers"], 1, "A depression is the opposite of a boom. Jobs are hard to find and businesses close."),

  // ── The Great Depression (textbook Lesson 3) ──────────────────────────────
  q("d01", DEPRESSION, "After the crash, why did factories fire workers?", ["Customers bought fewer goods, so stores ordered less from factories", "Workers refused to work", "The government closed the factories", "Factories moved to cities"], 0, "People felt less confident and bought less. Fewer orders meant factories needed fewer workers."),
  q("d02", DEPRESSION, "What is unemployment?", ["The number of people who own stocks", "The number of people looking for a job who can't find one", "The number of banks in a country", "The number of people who are retired"], 1, "The prefix un- means \"the opposite of.\" Unemployed means not employed."),
  q("d03", DEPRESSION, "By 1932, about what percent of people who wanted to work were unemployed?", ["2 percent", "10 percent", "25 percent", "75 percent"], 2, "About 25 percent, or one out of every four workers, had no job."),
  q("d04", DEPRESSION, "How did bank failures make the Depression worse?", ["Banks gave away too much money", "Banks bought all the farms", "Banks stopped selling stocks", "People lost their savings, and banks could no longer make loans"], 3, "Thousands of banks went out of business, and people who had money in them lost all their savings."),
  q("d05", DEPRESSION, "What were shantytowns?", ["Clusters of shacks built by people who had lost their homes", "Fancy neighborhoods", "Movie theaters", "Factory towns built by Henry Ford"], 0, "People built shacks from cardboard boxes, broken-down cars, and scraps of wood."),
  q("d06", DEPRESSION, "What is a charity?", ["A bank that makes loans", "An organization that helps people in need", "A government tax", "A kind of farm"], 1, "Charities and religious groups gave free meals to hungry people."),
  q("d07", DEPRESSION, "Why did people line up at soup kitchens and in bread lines?", ["To buy stocks", "To see movies", "To get free food because they had no money", "To vote"], 2, "People without money for food waited in line for free bread and soup."),
  q("d08", DEPRESSION, "What was the Dust Bowl?", ["A football game", "A new kind of stadium", "A dance from the 1920s", "An area of the Great Plains ruined by drought and dust storms"], 3, "Parts of Kansas, Oklahoma, Texas, New Mexico, and Colorado were hit hardest."),
  q("d09", DEPRESSION, "What caused the dust storms of the 1930s?", ["Farming destroyed the grass, then drought dried the soil and winds blew it away", "Too much rain", "Volcanoes", "Factory smoke"], 0, "Plowing and overgrazing removed the grass that held the soil in place. Then drought and wind did the rest."),
  q("d10", DEPRESSION, "Where did many Dust Bowl families go to look for work?", ["New York", "California", "Canada", "Florida"], 1, "Thousands of families went west to California to work on ranches and in orchards."),
  q("d11", DEPRESSION, "Who were sharecroppers?", ["Bankers who owned farms", "Factory workers", "Tenant farmers who paid a share of their crops to the landowner", "People who sold apples"], 2, "Sharecroppers had so little money that they paid their rent with part of their crops."),
  q("d12", DEPRESSION, "Who was Dorothea Lange?", ["A jazz singer", "A track star", "The First Lady", "A photographer who took pictures of people hurt by the Depression"], 3, "Her photographs showed the suffering many farm families faced."),
  q("d13", DEPRESSION, "Who won four gold medals at the 1936 Olympics?", ["Jesse Owens", "Babe Ruth", "Jack Dempsey", "Charles Lindbergh"], 0, "Jesse Owens, a track star, was a hero of the 1930s."),
  q("d14", DEPRESSION, "What did Woody Guthrie do?", ["Painted murals", "Wrote songs about the hardships of people who left the Dust Bowl", "Led the stock market", "Built dams"], 1, "Woody Guthrie's songs told about the struggles of Dust Bowl families."),
  q("d15", DEPRESSION, "How long did the Great Depression last?", ["A few weeks", "One year", "Through the 1930s", "Until 1960"], 2, "The Great Depression lasted through the 1930s and affected countries all over the world."),

  // ── Roosevelt & the New Deal (textbook Lesson 4) ──────────────────────────
  q("g01", NEWDEAL, "Who was President when the Great Depression began?", ["Herbert Hoover", "Franklin D. Roosevelt", "Warren G. Harding", "Calvin Coolidge"], 0, "Hoover thought the economy would improve on its own. It got worse instead."),
  q("g02", NEWDEAL, "Who was elected President in 1932?", ["Herbert Hoover", "Franklin D. Roosevelt", "Calvin Coolidge", "Harry Truman"], 1, "Roosevelt, a Democrat, defeated Hoover in 1932 and took office in 1933."),
  q("g03", NEWDEAL, "What did Roosevelt promise the American people?", ["A new war", "Lower wages", "A \"new deal\"", "Free cars"], 2, "Roosevelt said, \"I pledge you, I pledge myself, to a new deal for the American people.\""),
  q("g04", NEWDEAL, "How were Hoover's and Roosevelt's views different?", ["Hoover wanted more programs than Roosevelt", "They agreed on everything", "Roosevelt wanted to close all banks forever", "Hoover wanted a small government role, but Roosevelt wanted the government to take action"], 3, "Roosevelt believed the federal government should act to end the Depression."),
  q("g05", NEWDEAL, "What was the New Deal?", ["Government programs that gave people food, shelter, and jobs", "A card game", "A peace treaty", "A car made by Ford"], 0, "The New Deal was a set of federal programs to help people through the Depression."),
  q("g06", NEWDEAL, "Which President said, \"The only thing we have to fear is fear itself\"?", ["Calvin Coolidge", "Franklin D. Roosevelt", "Herbert Hoover", "Warren G. Harding"], 1, "Roosevelt said this to give Americans hope when he took office in 1933."),
  q("g07", NEWDEAL, "What did workers in the Civilian Conservation Corps (CCC) do?", ["Wrote books", "Ran banks", "Planted trees and cleared hiking trails", "Flew airplanes"], 2, "The CCC created jobs and conserved, or protected, the natural environment."),
  q("g08", NEWDEAL, "What did the Tennessee Valley Authority (TVA) build?", ["Skyscrapers", "Airports", "Car factories", "Dams that made hydroelectricity and prevented floods"], 3, "TVA dams on the Tennessee River brought electricity to rural areas of the Southeast."),
  q("g09", NEWDEAL, "What is hydroelectricity?", ["Electricity produced by moving water", "Electricity made from coal", "Electricity from the sun", "Electricity stored in batteries"], 0, "The prefix hydro- means water."),
  q("g10", NEWDEAL, "What did the Works Progress Administration (WPA) do?", ["Sold stocks", "Hired people to build streets, parks, libraries, and schools", "Closed factories", "Ran the radio stations"], 1, "The WPA also paid artists to paint murals and authors to write books."),
  q("g11", NEWDEAL, "What does Social Security provide?", ["Free cars", "Loans for stocks", "Money to people over age 65 and to people with disabilities who cannot work", "Jobs planting trees"], 2, "The Social Security Act of 1935 is still in effect today."),
  q("g12", NEWDEAL, "What is a minimum wage?", ["The highest pay allowed", "A tax on workers", "Pay for one day off", "The lowest amount of money most workers can be paid"], 3, "Some New Deal regulations, or rules, protect workers by setting a minimum wage."),
  q("g13", NEWDEAL, "Who was Eleanor Roosevelt?", ["The First Lady, who worked for the rights of workers, women, African Americans, and children", "A photographer", "A track star", "A tennis champion"], 0, "She traveled the country to see the problems of the Depression firsthand."),
  q("g14", NEWDEAL, "What lasting change did the New Deal bring?", ["The end of all banks", "A larger role for the federal government in the economy", "The end of elections", "A smaller army"], 1, "Ever since Roosevelt's presidency, the federal government has played a larger role in the economy."),
]

const allIds = TWENTIES_BANK_QUESTIONS.map((question) => question.id)
const twentiesIds = TWENTIES_BANK_QUESTIONS.filter((question) => !THIRTIES_TOPICS.includes(question.skill)).map((question) => question.id)

export const TWENTIES_BANK_TESTS: readonly SocialStudiesTest[] = [
  {
    id: "roaring-twenties",
    title: "The Roaring Twenties",
    shortTitle: "Roaring Twenties",
    description: "Quiz prep: 20 random questions per try on the boom, Henry Ford, Lindbergh, Babe Ruth, jazz, the Harlem Renaissance, women's rights, and the 1929 crash.",
    icon: "🎷",
    questionIds: twentiesIds,
    drawCount: 20,
    trackMastery: true,
  },
  {
    id: "chapter-10",
    title: "Chapter 10: The 1920s and 1930s",
    shortTitle: "Chapter 10",
    description: "The whole chapter: everything in the Roaring Twenties quiz plus the Great Depression, the Dust Bowl, and Roosevelt's New Deal. 20 random questions per try.",
    icon: "📻",
    questionIds: allIds,
    drawCount: 20,
    trackMastery: true,
  },
]
