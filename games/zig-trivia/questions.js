// Zig Trivia question bank.
// q(category, level, question, options, fact, sound)
//   level:   1 Easy, 2 Moderate, 3 Expert
//   options: the FIRST one is the right answer (the game shuffles them).
//            "picture|label" shows a picture; "label" alone shows only text.
//            A picture can be an emoji, or flag:jp for flags/jp.svg
//   fact:    what Ziggy says after the answer
//   sound:   optional name of a tune from TUNES
const QUESTIONS = [];
const q = (cat, level, text, options, fact, sound) => QUESTIONS.push({ cat, level, text, options, fact, sound });

// Notes are "name" or "name/beats"; x is a drum beat.
const TUNES = {
  twinkle: 'C4 C4 G4 G4 A4 A4 G4/2 F4 F4 E4 E4 D4 D4 C4/2',
  birthday: 'G4/.75 G4/.25 A4 G4 C5 B4/2 G4/.75 G4/.25 A4 G4 D5 C5/2',
  macdonald: 'G4 G4 G4 D4 E4 E4 D4/2 B4 B4 A4 A4 G4/2',
  jingle: 'E4 E4 E4/2 E4 E4 E4/2 E4 G4 C4 D4 E4/3',
  mary: 'E4 D4 C4 D4 E4 E4 E4/2 D4 D4 D4/2 E4 G4 G4/2',
  sleeping: 'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4/2 E4 F4 G4/2',
  london: 'G4/1.5 A4/.5 G4 F4 E4 F4 G4/2 D4 E4 F4/2 E4 F4 G4/2',
  ode: 'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4/1.5 D4/.5 D4/2',
  nacht: 'G4/1.5 D4/.5 G4/1.5 D4/.5 G4/.5 D4/.5 G4/.5 B4/.5 D5/2',
  up: 'C4 D4 E4 F4 G4 A4 B4 C5/2',
  beats2: 'x/1.5 x/1.5',
  beats5: 'x x x x x',
};

/* ---------- Movies ---------- */
q('movies', 1, 'In Finding Nemo, what is Nemo?', ['🐠|A fish', '🐶|A dog', '🐘|An elephant'], 'Nemo is a little clownfish.');
q('movies', 1, 'In Frozen, what is Olaf made of?', ['⛄|Snow', '🍫|Chocolate', '🧱|Bricks'], 'Olaf is a snowman, and he loves summer!');
q('movies', 1, 'In Toy Story, what kind of toy is Woody?', ['🤠|A cowboy', '🤖|A robot', '🦖|A dinosaur'], 'Woody is a cowboy, and he wears a sheriff star.');
q('movies', 1, 'In the movie Cars, what is Lightning McQueen?', ['🏎️|A race car', '🚂|A train', '⛵|A boat'], 'He is a fast red race car. Vroom!');
q('movies', 1, 'In The Lion King, what is Simba?', ['🦁|A lion', '🐸|A frog', '🐧|A penguin'], 'Simba is a lion cub who grows up to be king.');
q('movies', 1, 'In Ratatouille, who loves to cook?', ['🐀|A rat', '🐄|A cow', '🦆|A duck'], 'Remy is a rat and a very good cook. I would only chase him a little.');
q('movies', 1, 'In The Little Mermaid, where does Ariel live at the start?', ['🌊|In the sea', '🌵|In the desert', '🌙|On the moon'], 'Ariel is a mermaid, so she lives in the sea.');
q('movies', 1, 'In Cinderella, what turns into her carriage?', ['🎃|A pumpkin', '🍌|A banana', '🥚|An egg'], 'The Fairy Godmother turns a pumpkin into a carriage.');
q('movies', 1, 'In Kung Fu Panda, what is Po?', ['🐼|A panda', '🐷|A pig', '🐢|A turtle'], 'Po is a giant panda who learns kung fu.');
q('movies', 1, 'What animal is Dumbo?', ['🐘|An elephant', '🐭|A mouse', '🐻|A bear'], 'Dumbo is a baby elephant who flies with his big ears.');

q('movies', 2, 'In Frozen, what can Elsa make with her magic?', ['❄️|Ice and snow', '🔥|Fire', '🌸|Flowers', '🍭|Candy'], 'Elsa makes ice and snow with her hands.');
q('movies', 2, 'In Toy Story, what is Buzz Lightyear?', ['🚀|A space ranger', '🚒|A firefighter', '🍳|A chef', '🚜|A farmer'], 'Buzz is a space ranger toy.');
q('movies', 2, 'In the movie Up, what makes the house fly?', ['🎈|Balloons', '🦅|Birds', '🚁|A helicopter', '🌪️|A tornado'], 'Carl ties thousands of balloons to his house.');
q('movies', 2, 'In Inside Out, what color is Sadness?', ['🔵|Blue', '🔴|Red', '🟢|Green', '🟡|Yellow'], 'Sadness is blue, and she is a very kind friend.');
q('movies', 2, "In Finding Nemo, what is the name of Nemo's dad?", ['Marlin', 'Dory', 'Bruce', 'Woody'], 'Marlin swims across the ocean to find Nemo.');
q('movies', 2, 'In Coco, what does Miguel love to play?', ['🎸|Guitar', '🎹|Piano', '🥁|Drums', '🎺|Trumpet'], 'Miguel dreams of being a musician and plays the guitar.');
q('movies', 2, 'In The Lion King, what animal is Pumbaa?', ['🐗|A warthog', '🐅|A tiger', '🦓|A zebra', '🐒|A monkey'], 'Pumbaa is a warthog. His best friend Timon is a meerkat.');
q('movies', 2, 'In Moana, who helps her on the ocean trip?', ['Maui', 'Olaf', 'Simba', 'Shrek'], 'Maui can change shape with his magic fish hook.');
q('movies', 2, 'In Beauty and the Beast, which flower is magic?', ['🌹|A rose', '🌻|A sunflower', '🌷|A tulip', '🍀|A clover'], 'The magic rose drops its petals one by one.');
q('movies', 2, 'In Ice Age, what kind of animal is Manny?', ['🦣|A mammoth', '🦥|A sloth', '🐿️|A squirrel', '🐅|A tiger'], 'Manny is a woolly mammoth. Sid is the sloth.');

q('movies', 3, 'In which country does the movie Encanto take place?', ['flag:co|Colombia', 'flag:es|Spain', 'flag:br|Brazil', 'flag:mx|Mexico'], 'The Madrigal family lives in the mountains of Colombia.');
q('movies', 3, 'What was the first full-length animated movie by Walt Disney?', ['Snow White and the Seven Dwarfs', 'Cinderella', 'Pinocchio', 'Bambi'], 'Snow White and the Seven Dwarfs came out in 1937.');
q('movies', 3, 'In which city does Ratatouille take place?', ['Paris', 'Rome', 'London', 'Madrid'], 'Remy cooks in a restaurant in Paris, France.');
q('movies', 3, "In The Lion King, who is Simba's mean uncle?", ['Scar', 'Mufasa', 'Zazu', 'Rafiki'], 'Scar wants to be king instead of Mufasa.');
q('movies', 3, 'Which was the first full-length movie made completely with computer animation?', ['Toy Story', 'Shrek', 'Frozen', 'Finding Nemo'], 'Toy Story came out in 1995.');
q('movies', 3, 'My Neighbor Totoro was made in which country?', ['flag:jp|Japan', 'flag:cn|China', 'flag:fr|France', 'flag:ca|Canada'], 'It was made by Studio Ghibli in Japan.');
q('movies', 3, 'In Finding Nemo, Nemo is taken to which city?', ['Sydney', 'Tokyo', 'New York', 'Rio de Janeiro'], 'Nemo ends up in a fish tank in Sydney, Australia.');
q('movies', 3, 'In Moana, what does she have to give back to Te Fiti?', ['❤️|Her heart', '👑|Her crown', '⛵|Her boat', '📿|Her necklace'], 'The heart of Te Fiti is a small green stone.');
q('movies', 3, 'In the movie Rio, what kind of bird is Blu?', ['🦜|A macaw', '🐧|A penguin', '🦉|An owl', '🦩|A flamingo'], 'Blu is a blue macaw who has not learned to fly.');
q('movies', 3, 'In Mary Poppins, what does she hold when she floats down from the sky?', ['☂️|An umbrella', '🪁|A kite', '🎈|A balloon', '🧹|A broom'], 'Mary Poppins floats down with her umbrella.');

/* ---------- Cartoon ---------- */
q('cartoon', 1, 'What animal is Peppa?', ['🐷|A pig', '🐴|A horse', '🐔|A chicken'], 'Peppa is a little pig. Oink oink!');
q('cartoon', 1, 'What animal is Bluey?', ['🐶|A dog', '🐟|A fish', '🐰|A rabbit'], 'Bluey is a puppy who loves to play. Dogs are okay, I guess.');
q('cartoon', 1, "What is SpongeBob's house?", ['🍍|A pineapple', '🍉|A watermelon', '🍓|A strawberry'], 'He lives in a pineapple under the sea.');
q('cartoon', 1, 'What animal is Mickey?', ['🐭|A mouse', '🐱|A cat', '🐮|A cow'], 'Mickey is a mouse with big round ears.');
q('cartoon', 1, 'Who are the helpers in Paw Patrol?', ['🐶|Puppies', '🐢|Turtles', '🦉|Owls'], 'The Paw Patrol is a team of rescue puppies.');
q('cartoon', 1, 'What does Winnie the Pooh love to eat?', ['🍯|Honey', '🧀|Cheese', '🌽|Corn'], 'Pooh loves honey. Yum!');
q('cartoon', 1, 'What is Thomas?', ['🚂|A train', '🚲|A bike', '✈️|A plane'], 'Thomas is a blue tank engine. Choo choo!');
q('cartoon', 1, 'What animal is Donald?', ['🦆|A duck', '🐘|An elephant', '🐍|A snake'], 'Donald is a duck in a sailor shirt. Quack!');
q('cartoon', 1, 'Masha has a big friend. Who is he?', ['🐻|A bear', '🦀|A crab', '🦒|A giraffe'], 'The show is called Masha and the Bear.');
q('cartoon', 1, 'What color is Bluey?', ['🔵|Blue', '🟢|Green', '🟠|Orange'], 'Bluey is blue, just like her name.');

q('cartoon', 2, "What is the name of Bluey's little sister?", ['Bingo', 'Muffin', 'Peppa', 'Daisy'], 'Bingo is the little sister. Muffin is their cousin.');
q('cartoon', 2, "SpongeBob's best friend Patrick is what?", ['⭐|A sea star', '🦀|A crab', '🐙|An octopus', '🐳|A whale'], 'Patrick is a pink sea star.');
q('cartoon', 2, 'In Tom and Jerry, what animal is Jerry?', ['🐭|A mouse', '🐱|A cat', '🐶|A dog', '🐦|A bird'], 'Jerry is the mouse. Tom is the cat, and I am on his side.');
q('cartoon', 2, 'What does Popeye eat to get strong?', ['🥬|Spinach', '🍕|Pizza', '🍦|Ice cream', '🍩|Donuts'], 'Popeye opens a can of spinach.');
q('cartoon', 2, 'What power does Pikachu use?', ['⚡|Electricity', '💧|Water', '🔥|Fire', '🍃|Leaves'], 'Pikachu is an Electric type Pokémon.');
q('cartoon', 2, 'What does Bugs Bunny love to munch?', ['🥕|Carrots', '🍌|Bananas', '🍪|Cookies', '🐟|Fish'], 'Crunch, crunch! Bugs Bunny loves carrots.');
q('cartoon', 2, "What is the name of Peppa Pig's little brother?", ['George', 'Danny', 'Freddy', 'Pedro'], 'George loves his toy dinosaur.');
q('cartoon', 2, 'What color are the Smurfs?', ['🔵|Blue', '🟣|Purple', '🔴|Red', '🟡|Yellow'], 'Smurfs are small and blue, and they live in mushroom houses.');
q('cartoon', 2, 'Which food does Garfield the cat love most?', ['Lasagna', 'Salad', 'Soup', 'Apples'], 'Garfield loves lasagna. I prefer tuna.');
q('cartoon', 2, 'In Paw Patrol, which boy leads the team?', ['Ryder', 'George', 'Andy', 'Miguel'], 'Ryder calls the pups when somebody needs help.');

q('cartoon', 3, 'In which country is Bluey made?', ['flag:au|Australia', 'flag:ca|Canada', 'flag:eng|England', 'flag:ie|Ireland'], 'Bluey is made in Brisbane, Australia.');
q('cartoon', 3, 'What is the name of the town where SpongeBob lives?', ['Bikini Bottom', 'Coral City', 'Adventure Bay', 'Sandy Shore'], 'Bikini Bottom is at the bottom of the ocean.');
q('cartoon', 3, "What is the name of Mickey Mouse's pet dog?", ['Pluto', 'Goofy', 'Scooby', 'Max'], 'Pluto is the pet. Goofy is a friend.');
q('cartoon', 3, 'Huey, Dewey, and Louie are the nephews of which character?', ['Donald Duck', 'Bugs Bunny', 'Mickey Mouse', 'Popeye'], 'They are three little ducks, just like Uncle Donald.');
q('cartoon', 3, "What is the name of the van in Scooby-Doo?", ['The Mystery Machine', 'The Ghost Bus', 'The Magic Wagon', 'The Spooky Truck'], 'The gang solves mysteries in the Mystery Machine.');
q('cartoon', 3, 'Who is the bad wizard in The Smurfs?', ['Gargamel', 'Jafar', 'Merlin', 'Plankton'], 'Gargamel has a cat named Azrael.');
q('cartoon', 3, "What is the name of the Flintstones' pet dinosaur?", ['Dino', 'Rex', 'Spike', 'Bronto'], 'Dino acts just like a pet dog.');
q('cartoon', 3, "Who is Popeye's girlfriend?", ['Olive Oyl', 'Minnie', 'Daisy', 'Wilma'], 'Her name is a joke, because it sounds like olive oil.');
q('cartoon', 3, 'What breed of dog is Bluey?', ['Blue Heeler', 'Poodle', 'Dalmatian', 'Beagle'], 'Blue Heelers are also called Australian Cattle Dogs.');
q('cartoon', 3, 'Which famous Mickey Mouse cartoon from 1928 is on a boat?', ['Steamboat Willie', 'Fantasia', 'Pirate Mickey', 'Ship Ahoy'], 'Mickey whistles and steers the steamboat.');

/* ---------- Music ---------- */
q('music', 1, 'Listen! Which song is this?', ['⭐|Twinkle Twinkle Little Star', '🚌|The Wheels on the Bus', '🎂|Happy Birthday'], 'It is Twinkle Twinkle Little Star.', 'twinkle');
q('music', 1, 'Listen! Which song is this?', ['🎂|Happy Birthday', '🕷️|Itsy Bitsy Spider', '🔔|Jingle Bells'], 'We sing it with a birthday cake!', 'birthday');
q('music', 1, 'Listen! Which song is this?', ['🚜|Old MacDonald', '⭐|Twinkle Twinkle Little Star', '🎂|Happy Birthday'], 'Old MacDonald had a farm full of animals.', 'macdonald');
q('music', 1, 'Listen! How many drum beats do you hear?', ['🥁🥁|Two', '🥁|One', '🥁🥁🥁|Three'], 'Boom, boom! Two beats.', 'beats2');
q('music', 1, 'Which one do you hit with sticks?', ['🥁|Drum', '🎻|Violin', '🎺|Trumpet'], 'Boom boom! You play a drum with sticks.');
q('music', 1, 'Which one has black and white keys?', ['🎹|Piano', '🥁|Drum', '🎸|Guitar'], 'You press the piano keys with your fingers.');
q('music', 1, 'Which one do you blow into?', ['🎺|Trumpet', '🥁|Drum', '🎹|Piano'], 'You blow into a trumpet. Toot toot!');
q('music', 1, 'Who climbs up the water spout in the song?', ['🕷️|A spider', '🐌|A snail', '🐸|A frog'], 'It is the Itsy Bitsy Spider.');
q('music', 1, "On Old MacDonald's farm, who says moo?", ['🐄|The cow', '🐑|The sheep', '🐷|The pig'], 'The cow says moo!');
q('music', 1, 'In the song, which wheels go round and round?', ['🚌|The bus', '🚲|The bike', '🚂|The train'], 'It is The Wheels on the Bus.');

q('music', 2, 'Listen! Which song is this?', ['🔔|Jingle Bells', '🎂|Happy Birthday', '⭐|Twinkle Twinkle Little Star', '🚜|Old MacDonald'], 'Jingle Bells is about riding in a sleigh.', 'jingle');
q('music', 2, 'Listen! Which song is this?', ['🐑|Mary Had a Little Lamb', '🔔|Jingle Bells', '🚌|The Wheels on the Bus', '🎂|Happy Birthday'], "Mary's lamb followed her to school.", 'mary');
q('music', 2, 'Listen! Which song is this?', ['🌉|London Bridge', '🐑|Mary Had a Little Lamb', '⭐|Twinkle Twinkle Little Star', '🔔|Jingle Bells'], 'London Bridge is falling down in the song.', 'london');
q('music', 2, 'Listen! Which song is this?', ['😴|Are You Sleeping?', '🎂|Happy Birthday', '🚜|Old MacDonald', '🌉|London Bridge'], 'In French, this song is called Frère Jacques.', 'sleeping');
q('music', 2, 'Listen! Do the notes go up or down?', ['⬆️|Up', '⬇️|Down'], 'The notes climb up, like stairs.', 'up');
q('music', 2, 'Listen! How many drum beats do you hear?', ['5️⃣|Five', '3️⃣|Three', '4️⃣|Four', '7️⃣|Seven'], 'One, two, three, four, five!', 'beats5');
q('music', 2, 'How many strings does a normal guitar have?', ['6️⃣|Six', '2️⃣|Two', '3️⃣|Three', '9️⃣|Nine'], 'Most guitars have six strings.');
q('music', 2, 'Which one do you play with a bow?', ['🎻|Violin', '🎺|Trumpet', '🥁|Drum', '🎹|Piano'], 'The bow slides across the violin strings.');
q('music', 2, 'What do we call a big group of people singing together?', ['A choir', 'A team', 'A library', 'A parade'], 'A choir sings together.');
q('music', 2, 'Who waves a little stick in front of the orchestra?', ['🎼|The conductor', '✈️|The pilot', '🍳|The chef', '🎨|The painter'], "The conductor's little stick is called a baton.");

q('music', 3, 'Listen! Who wrote this music?', ['Beethoven', 'Mozart', 'Bach', 'Vivaldi'], "This is Ode to Joy, from Beethoven's Ninth Symphony.", 'ode');
q('music', 3, 'Listen! Who wrote this music?', ['Mozart', 'Beethoven', 'Chopin', 'Tchaikovsky'], 'This is Eine kleine Nachtmusik, which means A Little Night Music.', 'nacht');
q('music', 3, 'How many strings does a violin have?', ['4️⃣|Four', '6️⃣|Six', '8️⃣|Eight', '3️⃣|Three'], 'A violin has four strings.');
q('music', 3, 'How many keys does a full-size piano have?', ['88', '50', '66', '100'], 'It has 52 white keys and 36 black keys.');
q('music', 3, 'Samba music comes from which country?', ['flag:br|Brazil', 'flag:it|Italy', 'flag:jp|Japan', 'flag:eg|Egypt'], 'Samba is the big sound of Carnival in Brazil.');
q('music', 3, 'In music, what does the Italian word forte mean?', ['📢|Loud', '🏃|Fast', '🤫|Quiet', '🐌|Slow'], 'Forte means loud. Piano means quiet.');
q('music', 3, 'Which of these is a woodwind instrument?', ['Clarinet', 'Trumpet', 'Violin', 'Drum'], 'A clarinet makes sound with a thin reed.');
q('music', 3, 'Which of these instruments is the biggest?', ['Double bass', 'Violin', 'Viola', 'Cello'], 'The double bass is taller than most grown-ups.');
q('music', 3, 'In Peter and the Wolf, which instrument plays the bird?', ['Flute', 'French horn', 'Bassoon', 'Drums'], 'The flute is the bird. The clarinet is the cat, of course.');
q('music', 3, 'What do we call four musicians who play together?', ['A quartet', 'A duet', 'A trio', 'A solo'], 'A duet is two, a trio is three, and a quartet is four.');

/* ---------- Travel ---------- */
q('travel', 1, 'Which one flies in the sky?', ['✈️|Plane', '🚗|Car', '🚂|Train'], 'A plane flies high above the clouds.');
q('travel', 1, 'Which one goes on tracks?', ['🚂|Train', '⛵|Boat', '🚁|Helicopter'], 'Trains roll on tracks. Choo choo!');
q('travel', 1, 'Which one goes on the water?', ['⛵|Boat', '🚲|Bike', '🚌|Bus'], 'A boat floats on the water.');
q('travel', 1, 'Where do we pack our clothes for a trip?', ['🧳|A suitcase', '🥣|A bowl', '📺|A TV'], 'A suitcase. I like to sleep in it.');
q('travel', 1, 'Where do we sleep when we go camping?', ['⛺|A tent', '🚗|A car', '🏫|A school'], 'A tent is a little house made of cloth.');
q('travel', 1, 'What do we put on our hands in the snow?', ['🧤|Gloves', '🕶️|Sunglasses', '👟|Shoes'], 'Gloves keep our fingers warm.');
q('travel', 1, 'Which one goes to space?', ['🚀|Rocket', '🚜|Tractor', '🛴|Scooter'], 'Three, two, one, blast off!');
q('travel', 1, 'What do we wear on our eyes on a sunny day?', ['🕶️|Sunglasses', '🧦|Socks', '🧣|A scarf'], 'Sunglasses help with bright light.');
q('travel', 1, 'Which light tells cars to stop?', ['🔴|Red', '🟢|Green'], 'Red means stop. Green means go.');
q('travel', 1, 'What do we use when it rains?', ['☂️|An umbrella', '🍦|Ice cream', '🪁|A kite'], 'An umbrella keeps us dry. Cats do not like rain!');

q('travel', 2, 'Which animal is famous for carrying people across the desert?', ['🐪|A camel', '🐧|A penguin', '🐄|A cow', '🐸|A frog'], 'Camels can go a long time without water.');
q('travel', 2, 'Which train goes under the city?', ['🚇|The subway', '🚁|A helicopter', '🚢|A ship', '🚜|A tractor'], 'Subway trains ride in tunnels under the streets.');
q('travel', 2, 'What helps us find the way?', ['🗺️|A map', '🍎|An apple', '🧸|A teddy bear', '🥄|A spoon'], 'A map shows where places are.');
q('travel', 2, 'In which city is the Eiffel Tower?', ['Paris', 'London', 'New York', 'Tokyo'], 'The Eiffel Tower is in Paris, France.');
q('travel', 2, 'In which city is the Statue of Liberty?', ['New York', 'Paris', 'Rome', 'Miami'], 'She stands on an island in New York Harbor.');
q('travel', 2, 'Which animal can you see hopping in Australia?', ['🦘|A kangaroo', '🐻‍❄️|A polar bear', '🦒|A giraffe', '🐼|A panda'], 'Baby kangaroos are called joeys.');
q('travel', 2, 'Which country is famous for sushi?', ['flag:jp|Japan', 'flag:it|Italy', 'flag:de|Germany', 'flag:br|Brazil'], 'Sushi comes from Japan. It often has fish. I approve.');
q('travel', 2, 'Which country is famous for pizza and spaghetti?', ['flag:it|Italy', 'flag:jp|Japan', 'flag:br|Brazil', 'flag:de|Germany'], 'Pizza became famous in the city of Naples, in Italy.');
q('travel', 2, 'How do you say hello in Spanish?', ['Hola', 'Bonjour', 'Ciao', 'Danke'], 'Hola means hello in Spanish.');
q('travel', 2, 'Who flies the airplane?', ['✈️|The pilot', '🥖|The baker', '🦷|The dentist', '🚜|The farmer'], 'The pilot sits in the cockpit.');

q('travel', 3, 'In which country is the famous Great Wall?', ['flag:cn|China', 'flag:in|India', 'flag:eg|Egypt', 'flag:gr|Greece'], 'The Great Wall of China is thousands of miles long.');
q('travel', 3, 'In which city is the Colosseum?', ['Rome', 'Athens', 'Paris', 'Venice'], 'Gladiators fought there in ancient Rome.');
q('travel', 3, 'Machu Picchu is in which country?', ['flag:pe|Peru', 'flag:mx|Mexico', 'flag:es|Spain', 'flag:cl|Chile'], 'The Inca built Machu Picchu high in the mountains.');
q('travel', 3, 'The Christ the Redeemer statue looks over which city?', ['Rio de Janeiro', 'Lisbon', 'Buenos Aires', 'Rome'], 'It stands on Corcovado mountain in Rio de Janeiro, Brazil.');
q('travel', 3, 'In which country is the Taj Mahal?', ['flag:in|India', 'flag:th|Thailand', 'flag:tr|Turkey', 'flag:cn|China'], 'The Taj Mahal is made of white marble.');
q('travel', 3, 'In which city is Big Ben?', ['London', 'Dublin', 'Berlin', 'Boston'], 'Big Ben is the nickname of the great bell in the clock tower.');
q('travel', 3, 'In Venice, what do people call the long, thin boats?', ['Gondolas', 'Canoes', 'Ferries', 'Kayaks'], 'Venice has canals where other cities have streets.');
q('travel', 3, 'What money do people use in Japan?', ['💴|Yen', '💶|Euro', '💵|Dollar', '🪙|Peso'], 'Japan uses the yen.');
q('travel', 3, 'Obrigado means thank you in which language?', ['Portuguese', 'Italian', 'German', 'French'], 'Boys say obrigado, and girls say obrigada.');
q('travel', 3, 'In which city is the Golden Gate Bridge?', ['San Francisco', 'New York', 'Chicago', 'Sydney'], 'The bridge is really a red-orange color.');

/* ---------- Geography ---------- */
q('geography', 1, 'Where do we live?', ['🌍|On Earth', '🌙|On the moon', '☀️|On the sun'], 'Our planet is called Earth.');
q('geography', 1, 'Which one is a very tall mountain?', ['🏔️|This mountain', '🌷|A flower', '🏠|A house'], 'Some mountains are so tall that they have snow on top.');
q('geography', 1, 'Which one has hot lava inside?', ['🌋|A volcano', '🌳|A tree', '☁️|A cloud'], 'Hot, melted rock comes out of a volcano.');
q('geography', 1, 'Which one is an island?', ['🏝️|Land in the water', '🌲|A tree', '🏢|A building'], 'An island has water all around it.');
q('geography', 1, 'What do we see in the sky at night?', ['🌙|The moon', '🌈|A rainbow', '🌻|A sunflower'], 'The moon and the stars. That is when I run around the house.');
q('geography', 1, 'Where do fish live?', ['🌊|In the water', '🌳|In a tree', '☁️|In a cloud'], 'Fish swim in the sea, rivers, and lakes.');
q('geography', 1, 'What grows in the hot, dry desert?', ['🌵|A cactus', '🍄|A mushroom', '⛄|A snowman'], 'A cactus saves water inside.');
q('geography', 1, 'What falls from the sky when it is very cold?', ['❄️|Snow', '🍎|Apples', '⚽|Balls'], 'Snow is made of tiny ice crystals.');
q('geography', 1, 'What gives us light in the daytime?', ['☀️|The sun', '🌙|The moon', '🪨|A rock'], 'The sun. A sunny window is the best place for a nap.');
q('geography', 1, 'What has many, many trees?', ['🌲🌲|A forest', '🌊|The sea', '🏜️|A desert'], 'Lots of trees together make a forest.');

q('geography', 2, 'Which is the flag of Japan?', ['flag:jp|Red circle', 'flag:it|Green, white, red', 'flag:br|Green and yellow', 'flag:de|Black, red, gold'], 'The red circle is the sun.');
q('geography', 2, 'Which is the flag of Brazil?', ['flag:br|Green and yellow', 'flag:fr|Blue, white, red', 'flag:it|Green, white, red', 'flag:jp|Red circle'], 'The blue circle is a starry sky.');
q('geography', 2, 'Which country looks like a boot on the map?', ['flag:it|Italy', 'flag:fr|France', 'flag:br|Brazil', 'flag:jp|Japan'], 'Italy looks like a tall boot kicking a ball.');
q('geography', 2, 'Which is the biggest ocean?', ['Pacific', 'Atlantic', 'Indian', 'Arctic'], 'The Pacific Ocean is the biggest and the deepest.');
q('geography', 2, 'Which is the coldest place on Earth?', ['🐧|Antarctica', '🦁|Africa', '🦘|Australia', '🐊|Florida'], 'Antarctica is at the South Pole. Penguins live there.');
q('geography', 2, 'How many states are in the United States?', ['50', '10', '25', '100'], 'There are 50 states, and 50 stars on the flag.');
q('geography', 2, 'Where do wild giraffes live?', ['Africa', 'Europe', 'Antarctica', 'North America'], 'Giraffes live on the grasslands of Africa.');
q('geography', 2, 'What do we call the line around the middle of the Earth?', ['🌐|The equator', '🌈|The rainbow', '🛣️|The highway', '🏞️|The river'], 'The equator is an imaginary line, so you cannot see it.');
q('geography', 2, 'Where does the sun come up in the morning?', ['East', 'West', 'North', 'South'], 'The sun rises in the east and sets in the west.');
q('geography', 2, 'Which is the biggest country in the world?', ['flag:ru|Russia', 'flag:it|Italy', 'flag:jp|Japan', 'flag:mx|Mexico'], 'Russia is in both Europe and Asia.');

q('geography', 3, 'What is the capital of Brazil?', ['Brasília', 'Rio de Janeiro', 'São Paulo', 'Salvador'], 'Seen from above, Brasília looks like an airplane.');
q('geography', 3, 'What is the capital of Germany?', ['Berlin', 'Munich', 'Hamburg', 'Vienna'], 'Berlin is the largest city in Germany.');
q('geography', 3, 'What is the capital of Canada?', ['Ottawa', 'Toronto', 'Vancouver', 'Montreal'], 'Toronto is bigger, but Ottawa is the capital.');
q('geography', 3, 'What is the capital of Australia?', ['Canberra', 'Sydney', 'Melbourne', 'Perth'], 'Many people guess Sydney, but it is Canberra.');
q('geography', 3, 'What is the highest mountain in the world?', ['Mount Everest', 'Mount Fuji', 'Kilimanjaro', 'Mont Blanc'], 'Mount Everest is between Nepal and China.');
q('geography', 3, 'What is the largest hot desert in the world?', ['The Sahara', 'The Gobi', 'The Mojave', 'The Kalahari'], 'The Sahara is in the north of Africa.');
q('geography', 3, 'What is the smallest country in the world?', ['flag:va|Vatican City', 'flag:mc|Monaco', 'flag:pt|Portugal', 'flag:is|Iceland'], 'Vatican City is inside the city of Rome.');
q('geography', 3, 'Which language do most people speak in Brazil?', ['Portuguese', 'Spanish', 'English', 'French'], 'Brazil has more Portuguese speakers than any other country.');
q('geography', 3, 'The Nile River is on which continent?', ['Africa', 'Asia', 'Europe', 'South America'], 'The Nile flows north through Egypt to the Mediterranean Sea.');
q('geography', 3, 'What is the largest island in the world?', ['flag:gl|Greenland', 'flag:is|Iceland', 'flag:cu|Cuba', 'flag:mg|Madagascar'], 'Greenland is mostly covered with ice.');

/* ---------- History ---------- */
q('history', 1, 'Which animal lived a long, long time ago?', ['🦕|A dinosaur', '🐶|A dog', '🐔|A chicken'], 'Dinosaurs lived millions of years ago, long before people.');
q('history', 1, 'Long ago, where did kings and queens live?', ['🏰|In a castle', '🚌|In a bus', '⛺|In a tent'], 'Castles had thick walls and tall towers.');
q('history', 1, 'Long ago, who pulled the carriages?', ['🐴|Horses', '🐠|Fish', '🐰|Rabbits'], 'Before cars, horses pulled carriages.');
q('history', 1, 'What gave light before light bulbs?', ['🕯️|Candles', '📱|A phone', '📺|A TV'], 'People lit candles at night.');
q('history', 1, 'What did people use to keep warm long ago?', ['🔥|Fire', '🍦|Ice cream', '🎈|A balloon'], 'People learned to use fire a very long time ago.');
q('history', 1, 'How did the Vikings cross the sea?', ['⛵|By ship', '🚗|By car', '✈️|By plane'], 'Vikings sailed in long wooden ships.');
q('history', 1, 'Where did baby dinosaurs come from?', ['🥚|Eggs', '🎁|A present', '🌷|A flower'], 'Dinosaurs laid eggs, just like birds do.');
q('history', 1, 'Astronauts went for a walk. Where?', ['🌙|On the moon', '☀️|On the sun', '🌈|On a rainbow'], 'People first walked on the moon in 1969.');
q('history', 1, 'Who wore a suit of metal armor?', ['🛡️|A knight', '🎨|A painter', '🥕|A farmer'], 'Armor kept knights safe. Clank, clank!');
q('history', 1, 'How did pirates travel?', ['🏴‍☠️|On a ship', '🚲|On a bike', '🚂|On a train'], 'Pirates sailed the seas. Many ships had a cat on board!');

q('history', 2, 'Who built the great pyramids of Giza?', ['🏺|The ancient Egyptians', '⚔️|The Vikings', '🏴‍☠️|The pirates', '🤠|The cowboys'], 'The Great Pyramid is more than four thousand years old.');
q('history', 2, 'Who was the first person to walk on the moon?', ['Neil Armstrong', 'Walt Disney', 'Albert Einstein', 'Christopher Columbus'], 'Neil Armstrong stepped onto the moon in 1969.');
q('history', 2, 'What do we call a king of ancient Egypt?', ['A pharaoh', 'A captain', 'A mayor', 'A sheriff'], 'Tutankhamun was a pharaoh when he was still a child.');
q('history', 2, 'Who was the first president of the United States?', ['George Washington', 'Abraham Lincoln', 'John F. Kennedy', 'Theodore Roosevelt'], 'His face is on the one dollar bill.');
q('history', 2, 'The Wright brothers are famous for building and flying what?', ['✈️|An airplane', '🚀|A rocket', '🚁|A helicopter', '🪁|A dragon kite'], 'They made their famous first flight in 1903.');
q('history', 2, 'What did Tyrannosaurus rex eat?', ['🥩|Meat', '🌿|Leaves', '🍎|Apples', '🍯|Honey'], 'T. rex was a meat eater with huge teeth.');
q('history', 2, 'Which way to travel is the oldest?', ['🐴|Riding a horse', '🚗|Driving a car', '✈️|Flying in a plane', '🚀|Riding a rocket'], 'People rode horses thousands of years before cars.');
q('history', 2, 'Martin Luther King Jr. gave a famous speech. He said, I have a...', ['💭|Dream', '⛵|Boat', '🎵|Song', '🐶|Puppy'], 'He dreamed that all people would be treated equally.');
q('history', 2, 'What do we call a body wrapped in cloth in ancient Egypt?', ['A mummy', 'A snowman', 'A statue', 'A robot'], 'The Egyptians made cat mummies too. Cats were very special!');
q('history', 2, 'When is the birthday of the United States?', ['🎆|July 4', '🎄|December 25', '🎃|October 31', '🎉|January 1'], 'The Declaration of Independence is from July 4, 1776.');

q('history', 3, 'Who painted the Mona Lisa?', ['Leonardo da Vinci', 'Pablo Picasso', 'Vincent van Gogh', 'Claude Monet'], 'The Mona Lisa hangs in the Louvre museum in Paris.');
q('history', 3, 'What did the Titanic hit?', ['An iceberg', 'A whale', 'A lighthouse', 'An island'], 'The Titanic sank in 1912 on its first trip.');
q('history', 3, 'In which year did people first walk on the moon?', ['1969', '1912', '1945', '2001'], 'The mission was called Apollo 11.');
q('history', 3, 'In which year did Columbus first sail across the Atlantic?', ['1492', '1776', '1066', '1914'], 'He sailed with three ships.');
q('history', 3, 'In which country did the ancient Olympic Games take place?', ['flag:gr|Greece', 'flag:it|Italy', 'flag:eg|Egypt', 'flag:cn|China'], 'They were held in a place called Olympia.');
q('history', 3, 'In which year did the Berlin Wall fall?', ['1989', '1969', '2005', '1945'], 'The wall had divided the city of Berlin since 1961.');
q('history', 3, 'Which country gave the Statue of Liberty to the United States?', ['flag:fr|France', 'flag:eng|England', 'flag:es|Spain', 'flag:it|Italy'], 'The statue was a gift from the people of France.');
q('history', 3, 'Which volcano buried the city of Pompeii?', ['Mount Vesuvius', 'Mount Etna', 'Mount Fuji', 'Kilimanjaro'], 'It erupted in the year 79.');
q('history', 3, 'Which language did the ancient Romans speak?', ['Latin', 'French', 'English', 'Arabic'], 'Italian, Spanish, Portuguese, and French all come from Latin.');
q('history', 3, 'Brazil was once a colony of which country?', ['flag:pt|Portugal', 'flag:es|Spain', 'flag:fr|France', 'flag:eng|England'], 'Brazil became independent in 1822.');

/* ---------- More questions for the topics (see TOPICS at the end) ---------- */
// Movies: Frozen, Toy Story, Finding Nemo, Moana, The Lion King, Encanto, Cars, The Wizard of Oz
q('movies', 1, 'In Frozen, what is Sven?', ['🦌|A reindeer', '🐫|A camel', '🐇|A rabbit'], 'Sven is the reindeer, and Kristoff is his best friend.');
q('movies', 2, "In Frozen, who is Elsa's sister?", ['Anna', 'Moana', 'Ariel', 'Belle'], 'Anna goes up the snowy mountain to find Elsa.');
q('movies', 3, 'In Frozen, what is the name of the kingdom?', ['Arendelle', 'Corona', 'Atlantica', 'Agrabah'], 'Elsa becomes the queen of Arendelle.');
q('movies', 3, 'In Frozen, what does Kristoff sell?', ['🧊|Ice', '🎩|Hats', '🍞|Bread', '⛵|Boats'], 'Kristoff is an ice harvester. An endless winter is bad for business!');
q('movies', 1, 'In Toy Story, what kind of toy is Rex?', ['🦖|A dinosaur', '🐷|A pig', '🚗|A car'], 'Rex is a green toy dinosaur who gets scared easily.');
q('movies', 2, 'In Toy Story, which boy owns Woody?', ['Andy', 'Miguel', 'Simba', 'Kristoff'], 'Woody is Andy\'s favorite toy.');
q('movies', 3, 'Which studio made Toy Story with Disney?', ['Pixar', 'DreamWorks', 'Studio Ghibli', 'Illumination'], 'Toy Story was the first full-length movie by Pixar.');
q('movies', 1, 'In Finding Nemo, what color is Dory?', ['🔵|Blue', '🔴|Red', '🟢|Green'], 'Dory is a blue tang fish who forgets things.');
q('movies', 2, 'In Finding Nemo, what is Bruce?', ['🦈|A shark', '🐢|A turtle', '🐙|An octopus', '🐳|A whale'], 'Bruce is a big shark who tries not to eat fish. I could never do that.');
q('movies', 3, 'In Finding Nemo, which sea turtle helps Marlin?', ['Crush', 'Gill', 'Bruce', 'Nigel'], 'Crush gives Marlin and Dory a ride on the ocean current.');
q('movies', 1, 'In Moana, where does Moana live?', ['🏝️|On an island', '🏜️|In a desert', '🏙️|In a big city'], 'Her island is called Motunui.');
q('movies', 1, 'In Moana, what animal is Heihei?', ['🐓|A rooster', '🐘|An elephant', '🐸|A frog'], 'Heihei is a silly rooster who sails with Moana.');
q('movies', 2, 'In Moana, what kind of animal is Pua?', ['🐷|A pig', '🐶|A dog', '🐢|A turtle', '🐦|A bird'], 'Pua is Moana\'s pet pig.');
q('movies', 3, 'In Moana, what kind of animal is the giant Tamatoa?', ['A crab', 'An octopus', 'A shark', 'An eel'], 'Tamatoa is a giant coconut crab who loves shiny things.');
q('movies', 1, 'In The Lion King, what animal is Zazu?', ['🐦|A bird', '🐘|An elephant', '🐍|A snake'], 'Zazu is a hornbill, a bird with a big beak.');
q('movies', 2, "In The Lion King, who is Simba's father?", ['Mufasa', 'Scar', 'Rafiki', 'Timon'], 'Mufasa is the king of the Pride Lands.');
q('movies', 3, 'In The Lion King, what does hakuna matata mean?', ['😌|No worries', '🌙|Good night', '🏠|Welcome home', '👑|Long live the king'], 'The words come from Swahili, a language of Africa.');
q('movies', 1, 'In Encanto, what is magic and can move?', ['🏠|The house', '👟|The shoe', '🚗|The car'], 'The house can move its floors, doors, and stairs.');
q('movies', 1, 'In Encanto, what does Isabela make with her magic?', ['🌸|Flowers', '⛄|Snowmen', '🎈|Balloons'], 'Isabela makes flowers grow everywhere.');
q('movies', 2, "In Encanto, what is the magic house called?", ['Casita', 'Bonita', 'Lunita', 'Mariposa'], 'Casita means little house in Spanish.');
q('movies', 2, 'In Encanto, which sister is super strong?', ['Luisa', 'Isabela', 'Dolores', 'Mirabel'], 'Luisa can lift donkeys and even move heavy buildings.');
q('movies', 3, 'In Encanto, who can see the future?', ['Bruno', 'Félix', 'Antonio', 'Camilo'], 'The family sings that they do not talk about Bruno.');
q('movies', 1, 'In the movie Cars, what is Mater?', ['🚚|A truck', '🚲|A bike', '✈️|A plane'], 'Mater is a rusty tow truck and a very good friend.');
q('movies', 2, 'In the movie Cars, what color is Lightning McQueen?', ['🔴|Red', '🔵|Blue', '🟢|Green', '🟣|Purple'], 'He is red with a lightning bolt on his side.');
q('movies', 2, 'In the movie Cars, which number is on Lightning McQueen?', ['95', '10', '7', '100'], 'He is number 95.');
q('movies', 3, 'In the movie Cars, Lightning McQueen gets stuck in which town?', ['Radiator Springs', 'Motor City', 'Bikini Bottom', 'Carburetor Falls'], 'Radiator Springs is on the old Route 66.');
q('movies', 3, 'In the movie Cars, what is the big race trophy called?', ['🏆|The Piston Cup', '⚙️|The Golden Wheel', '🚀|The Turbo Prize', '🏅|The Engine Medal'], 'Lightning McQueen dreams of winning the Piston Cup.');
q('movies', 1, 'In The Wizard of Oz, what is Toto?', ['🐶|A dog', '🐱|A cat', '🐟|A fish'], "Toto is Dorothy's little dog.");
q('movies', 1, 'In The Wizard of Oz, what color is the brick road?', ['🟡|Yellow', '🔵|Blue', '🟣|Purple'], 'Follow the yellow brick road!');
q('movies', 2, 'In The Wizard of Oz, what is the name of the girl?', ['Dorothy', 'Alice', 'Wendy', 'Matilda'], 'Dorothy wants to go back home.');
q('movies', 2, 'In The Wizard of Oz, what does the Scarecrow want?', ['🧠|A brain', '🎩|A hat', '🚲|A bike', '🎂|A cake'], 'The Scarecrow wants a brain, and he has many good ideas.');
q('movies', 3, 'In The Wizard of Oz, what does the Tin Man want?', ['❤️|A heart', '🧠|A brain', '💪|Courage', '🪓|A new axe'], 'The Tin Man wants a heart, and the Lion wants courage.');
q('movies', 3, 'In The Wizard of Oz, Dorothy comes from which state?', ['Kansas', 'Texas', 'Ohio', 'Florida'], 'Dorothy lives on a farm in Kansas.');

// Artists
q('music', 1, 'How many people were in the band The Beatles?', ['4️⃣|Four', '1️⃣|One', '9️⃣|Nine'], 'John, Paul, George, and Ringo.');
q('music', 2, 'The Beatles sang about a submarine. What color was it?', ['🟡|Yellow', '🔴|Red', '🟢|Green', '🟣|Purple'], 'The song is called Yellow Submarine.');
q('music', 3, 'The Beatles came from which city?', ['Liverpool', 'London', 'Manchester', 'Dublin'], 'Liverpool is a city in England.');
q('music', 1, 'Which one did Elvis Presley play?', ['🎸|Guitar', '🎺|Trumpet', '🎻|Violin'], 'Elvis got his first guitar when he was a boy.');
q('music', 2, 'Elvis Presley is called the King of what?', ['🎸|Rock and Roll', '🎭|Opera', '🎺|Jazz', '🥁|Samba'], 'Some people just call him the King.');
q('music', 3, "What is the name of Elvis Presley's famous home?", ['Graceland', 'Neverland', 'Disneyland', 'Wonderland'], 'Graceland is in Memphis, Tennessee, and people can visit it.');
q('music', 1, 'Michael Jackson was famous for singing and what else?', ['💃|Dancing', '🍳|Cooking', '⚽|Soccer'], 'Michael Jackson was an amazing dancer.');
q('music', 2, "What is Michael Jackson's famous dance move called?", ['🌙|The moonwalk', '☀️|The sun jump', '⭐|The star spin', '🌧️|The rain step'], 'In the moonwalk, the dancer slides backward.');
q('music', 3, 'Which Michael Jackson album is the best-selling album in the world?', ['Thriller', 'Bad', 'Dangerous', 'Off the Wall'], 'Thriller came out in 1982.');
q('music', 1, 'Which one does Taylor Swift play?', ['🎸|Guitar', '🥁|Drum', '🎺|Trumpet'], 'Taylor Swift plays the guitar and the piano.');
q('music', 2, 'What do we call the fans of Taylor Swift?', ['Swifties', 'Taylorians', 'Singers', 'Tay Tays'], 'Swifties love to trade friendship bracelets.');
q('music', 3, 'In which state was Taylor Swift born?', ['Pennsylvania', 'Tennessee', 'Texas', 'California'], 'She was born in Pennsylvania and later moved to Tennessee.');
q('music', 1, 'Shakira is the voice of Gazelle in which movie?', ['🐰|Zootopia', '🐠|Finding Nemo', '🏎️|Cars'], 'In Zootopia, Gazelle is a famous singer.');
q('music', 2, 'Shakira comes from which country?', ['flag:co|Colombia', 'flag:it|Italy', 'flag:jp|Japan', 'flag:ca|Canada'], 'Shakira was born in Barranquilla, Colombia.');
q('music', 3, 'Shakira sang Waka Waka for which event?', ['⚽|The World Cup', '🏅|The Olympic Games', '🏈|The Super Bowl', '🎭|Carnival in Rio'], 'It was the song of the 2010 World Cup in South Africa.');
q('music', 1, 'Which one did Beethoven play?', ['🎹|Piano', '🎸|Guitar', '🥁|Drum'], 'Beethoven was a great pianist.');
q('music', 2, 'Beethoven kept writing music even when he could not do what?', ['👂|Hear', '👀|See', '🚶|Walk', '🗣️|Talk'], 'Beethoven became deaf, but he still wrote wonderful music.');
q('music', 1, 'When did Mozart start to write music?', ['👦|As a little boy', '👴|As an old man'], 'Mozart was already writing music when he was five.');
q('music', 2, 'Mozart was born in which city?', ['Salzburg', 'Rome', 'New York', 'Tokyo'], 'Salzburg is in Austria today.');

// Music genres
q('music', 1, 'Louis Armstrong was a star of jazz. What did he play?', ['🎺|Trumpet', '🥁|Drum', '🎹|Piano'], 'He played the trumpet and sang with a deep, rough voice.');
q('music', 2, 'In which city was jazz born?', ['New Orleans', 'Paris', 'Chicago', 'Miami'], 'New Orleans is in the state of Louisiana.');
q('music', 3, 'In jazz, what do we call making up music while you play?', ['Improvisation', 'Orchestration', 'Rehearsal', 'Notation'], 'In jazz, a solo can be different every night.');
q('music', 1, 'The banjo is famous in country music. What does it have?', ['🪕|Strings', '🎹|Keys', '🎡|Wheels'], 'You pluck the strings of a banjo.');
q('music', 2, 'Which city is the home of country music?', ['Nashville', 'Boston', 'Seattle', 'Honolulu'], 'Nashville, Tennessee, is called Music City.');
q('music', 3, 'Who wrote and sang the country song Jolene?', ['Dolly Parton', 'Taylor Swift', 'Madonna', 'Adele'], 'Dolly Parton also gives free books to young children.');
q('music', 3, 'Tango music comes from which part of the world?', ['South America', 'Africa', 'Asia', 'Australia'], 'Tango began along the river between Argentina and Uruguay.');

// Cities
q('travel', 1, 'What tall thing can you visit in Paris?', ['🗼|The Eiffel Tower', '🌵|A cactus', '🚀|A rocket'], 'You can ride an elevator up the Eiffel Tower.');
q('travel', 3, 'Which river runs through Paris?', ['The Seine', 'The Thames', 'The Danube', 'The Nile'], 'Boats carry visitors along the Seine.');
q('travel', 1, 'What color are the famous big buses in London?', ['🔴|Red', '🔵|Blue', '🟢|Green'], 'London is famous for its red double-decker buses.');
q('travel', 2, 'What is the giant wheel in London called?', ['The London Eye', 'The Big Ben', 'The Queen Wheel', 'The Moon Ride'], 'The London Eye stands next to the River Thames.');
q('travel', 1, 'What color are the famous taxis in New York?', ['🟡|Yellow', '🟣|Purple', '🔵|Blue'], 'New York is famous for its yellow taxis.');
q('travel', 3, 'What is the big park in the middle of New York called?', ['Central Park', 'Hyde Park', 'Golden Gate Park', 'Grant Park'], 'Central Park is in Manhattan, and it has a zoo.');
q('travel', 1, 'What do people throw into the Trevi Fountain in Rome?', ['💰|Coins', '🥕|Carrots', '🧦|Socks'], 'People say a coin in the fountain brings you back to Rome.');
q('travel', 2, 'Rome is the capital of which country?', ['flag:it|Italy', 'flag:fr|France', 'flag:jp|Japan', 'flag:br|Brazil'], 'Rome is the capital of Italy.');
q('travel', 1, 'What can you visit in Rio de Janeiro?', ['🏖️|The beach', '🐧|The South Pole', '⛄|A snow city'], 'Copacabana is one of its famous beaches.');
q('travel', 2, 'In Rio de Janeiro, a cable car goes up which mountain?', ['Sugarloaf', 'Everest', 'Mount Fuji', 'Vesuvius'], 'In Portuguese it is called Pão de Açúcar.');
q('travel', 1, 'There is a statue of Hachiko in Tokyo. What animal is he?', ['🐶|A dog', '🐘|An elephant', '🐟|A fish'], 'Hachiko was a very loyal dog who waited for his owner every day.');
q('travel', 2, 'Tokyo is the capital of which country?', ['flag:jp|Japan', 'flag:it|Italy', 'flag:de|Germany', 'flag:br|Brazil'], 'Tokyo is one of the biggest cities in the world.');
q('travel', 3, 'What is the tallest tower in Tokyo?', ['Tokyo Skytree', 'Tokyo Tower', 'Big Ben', 'The Space Needle'], 'Tokyo Skytree is 634 meters tall.');
q('travel', 1, 'The Sydney Opera House is next to what?', ['🌊|The water', '🌋|A volcano', '🏜️|A desert'], 'It stands on Sydney Harbour, and its roof looks like sails.');
q('travel', 2, 'Sydney is a big city in which country?', ['flag:au|Australia', 'flag:ca|Canada', 'flag:eng|England', 'flag:mx|Mexico'], 'Sydney is the largest city in Australia.');
q('travel', 3, 'What is the nickname of the Sydney Harbour Bridge?', ['🧥|The Coathanger', '🌈|The Rainbow', '🍌|The Banana', '😄|The Big Smile'], 'Its arch has the shape of a coat hanger.');

// Countries to visit
q('travel', 1, 'In Egypt, the Great Sphinx has the body of which animal?', ['🦁|A lion', '🐟|A fish', '🐔|A chicken'], 'It has the head of a person and the body of a big cat. Very elegant.');
q('travel', 2, 'What can you visit in Giza, in Egypt?', ['The pyramids', 'The Eiffel Tower', 'The London Eye', 'The Great Wall'], 'The pyramids of Giza are near the city of Cairo.');
q('travel', 3, 'On which big river do boats sail through Egypt?', ['The Nile', 'The Amazon', 'The Rhine', 'The Mississippi'], 'Most people in Egypt live near the Nile.');
q('travel', 1, 'The Brandenburg Gate in Germany has statues of which animals on top?', ['🐴|Horses', '🐸|Frogs', '🐧|Penguins'], 'Four horses pull a chariot on top of the gate.');
q('travel', 2, 'Which twisted, salty bread is famous in Germany?', ['🥨|Pretzel', '🌮|Taco', '🍣|Sushi', '🍩|Donut'], 'In German it is called Brezel.');
q('travel', 3, 'Neuschwanstein Castle is in which country?', ['flag:de|Germany', 'flag:es|Spain', 'flag:ie|Ireland', 'flag:pt|Portugal'], 'This fairy-tale castle is in Bavaria.');

// Countries on the map
q('geography', 1, 'Which colorful bird lives in the rainforest of Brazil?', ['🦜|A macaw', '🐧|A penguin', '🦃|A turkey'], 'Macaws are big, bright parrots.');
q('geography', 1, 'Which bird is the symbol of the United States?', ['🦅|The bald eagle', '🦆|The duck', '🐓|The rooster'], 'The bald eagle has a white head.');
q('geography', 1, 'What is Mount Etna in Italy?', ['🌋|A volcano', '🌊|A lake', '🌲|A tree'], 'Etna is on the island of Sicily, and it is very active.');
q('geography', 1, 'What grows in the Black Forest in Germany?', ['🌲|Trees', '🌵|Cactuses', '🍍|Pineapples'], 'The cuckoo clock is famous there too.');
q('geography', 1, 'What is Japan made of?', ['🏝️|Islands', '🍦|Ice cream', '☁️|Clouds'], 'Japan has thousands of islands.');
q('geography', 1, 'Which is the flag of France?', ['flag:fr|Blue, white, red', 'flag:jp|Red circle', 'flag:br|Green and yellow'], 'The French flag has three stripes.');
q('geography', 1, 'Which sleepy animal lives in Australia?', ['🐨|A koala', '🦁|A lion', '🐘|An elephant'], 'Koalas sleep up to 20 hours a day. My hero.');
q('geography', 1, 'What covers most of Egypt?', ['🏜️|Desert', '🌲|Forest', '❄️|Snow'], 'Most of Egypt is hot, dry desert.');
q('geography', 2, 'Which is the flag of Germany?', ['flag:de|Black, red, gold', 'flag:it|Green, white, red', 'flag:fr|Blue, white, red', 'flag:jp|Red circle'], 'The German flag has three stripes.');
q('geography', 2, 'What is the capital of France?', ['Paris', 'Rome', 'London', 'Berlin'], 'Paris is on the river Seine.');
q('geography', 2, 'Australia is a country. What else is it?', ['🗺️|A continent', '🏙️|A city', '🏞️|A river', '🪐|A planet'], 'Australia is the smallest continent.');
q('geography', 2, 'Egypt is mostly on which continent?', ['Africa', 'Europe', 'South America', 'Antarctica'], 'Egypt is in the northeast corner of Africa.');
q('geography', 3, 'What is the capital of the United States?', ['Washington, D.C.', 'New York', 'Los Angeles', 'Chicago'], 'The White House is in Washington, D.C.');
q('geography', 3, 'Which big Italian island is next to the toe of the boot?', ['Sicily', 'Sardinia', 'Capri', 'Corsica'], 'Sicily is the largest island in the Mediterranean Sea.');
q('geography', 3, 'What is the highest mountain in Japan?', ['Mount Fuji', 'Mount Everest', 'Mont Blanc', 'Mount Etna'], 'Mount Fuji is a volcano near Tokyo.');
q('geography', 3, 'Which mountain is on the border of France and Italy?', ['Mont Blanc', 'Mount Fuji', 'Mount Vesuvius', 'Denali'], 'Mont Blanc means white mountain in French.');
q('geography', 3, 'What is the capital of Egypt?', ['Cairo', 'Athens', 'Casablanca', 'Istanbul'], 'Cairo is near the pyramids of Giza.');

// States
q('geography', 1, 'Huntsville, Alabama, is called Rocket City. What did people build there?', ['🚀|Rockets', '🍦|Ice cream', '🧸|Teddy bears'], 'The rockets that went to the moon were developed there.');
q('geography', 2, 'What is the capital of Alabama?', ['Montgomery', 'Birmingham', 'Mobile', 'Atlanta'], 'Montgomery is on the Alabama River.');
q('geography', 3, 'What is the state bird of Alabama?', ['Yellowhammer', 'Cardinal', 'Bald eagle', 'Mockingbird'], 'The yellowhammer is a woodpecker, also called the northern flicker.');
q('geography', 1, 'California has the tallest what in the world?', ['🌲|Tree', '🍦|Ice cream', '🐈|Cat'], 'It is a redwood tree named Hyperion.');
q('geography', 2, 'Hollywood, the home of movies, is in which state?', ['California', 'Alaska', 'Texas', 'Alabama'], 'Hollywood is in the city of Los Angeles, California.');
q('geography', 3, 'What is the capital of California?', ['Sacramento', 'Los Angeles', 'San Francisco', 'San Diego'], 'Sacramento is smaller than Los Angeles, but it is the capital.');
q('geography', 1, 'Which animal lives in the swamps of Florida?', ['🐊|An alligator', '🐫|A camel', '🐼|A panda'], 'Alligators live in the Everglades.');
q('geography', 2, 'Space rockets take off from the Kennedy Space Center. Which state is it in?', ['Florida', 'Hawaii', 'New York', 'Alabama'], 'It is on Merritt Island, on the east coast of Florida.');
q('geography', 3, 'What is the capital of Florida?', ['Tallahassee', 'Miami', 'Orlando', 'Tampa'], 'Miami is more famous, but Tallahassee is the capital.');
q('geography', 1, 'The flag of Texas has one big what?', ['⭐|Star', '🌙|Moon', '🌻|Flower'], 'That is why people call Texas the Lone Star State.');
q('geography', 2, 'Which state is called the Lone Star State?', ['Texas', 'Florida', 'California', 'Hawaii'], 'Its flag has only one star.');
q('geography', 3, 'What is the capital of Texas?', ['Austin', 'Dallas', 'Houston', 'San Antonio'], 'Houston is bigger, but Austin is the capital.');
q('geography', 1, 'What is Hawaii made of?', ['🏝️|Islands', '🧊|Ice', '🧀|Cheese'], 'Volcanoes made the islands of Hawaii.');
q('geography', 2, 'What do we call the flower necklace from Hawaii?', ['🌺|A lei', '🌮|A taco', '👘|A kimono', '👑|A crown'], 'People give a lei to say welcome.');
q('geography', 3, 'What is the capital of Hawaii?', ['Honolulu', 'Hilo', 'San Diego', 'Juneau'], 'Honolulu is on the island of Oahu.');
q('geography', 1, 'Which big animal lives in Alaska?', ['🐻|A bear', '🦒|A giraffe', '🐫|A camel'], 'Big brown bears catch salmon in the rivers. Good taste!');
q('geography', 2, 'Which is the biggest state in the United States?', ['Alaska', 'Texas', 'California', 'Alabama'], 'Alaska is more than twice as big as Texas.');
q('geography', 3, 'The United States bought Alaska from which country?', ['flag:ru|Russia', 'flag:ca|Canada', 'flag:es|Spain', 'flag:fr|France'], 'It happened in 1867.');
q('geography', 1, 'New York City has a fruit as a nickname. Which one?', ['🍎|The Big Apple', '🍌|The Big Banana', '🍇|The Big Grape'], 'People call New York the Big Apple.');
q('geography', 2, 'Which huge waterfall is in New York State and Canada?', ['Niagara Falls', 'Angel Falls', 'Victoria Falls', 'Iguazu Falls'], 'Boats take visitors close to the falling water.');
q('geography', 3, 'What is the capital of New York State?', ['Albany', 'New York City', 'Buffalo', 'Syracuse'], 'Albany is on the Hudson River.');

/* ---------- Jokes. Every answer is silly; the first one is the punchline. ---------- */
q('jokes', 1, 'What do you call a cat who loves to swim?', ['🐟|A catfish', '🧦|A wet sock', '🥔|A potato'], 'I would rather stay dry, thank you.');
q('jokes', 1, 'What do you call a dinosaur who is sleeping?', ['🦕|A dino-snore', '🥞|A pancake', '🚜|A tractor'], 'Shhh! Do not wake him up!');
q('jokes', 1, 'What kind of music do balloons hate?', ['🎈|Pop music', '🐸|Frog music', '🧀|Cheese music'], 'Pop! There goes the band.');
q('jokes', 1, 'Why did the banana go to the doctor?', ['🍌|It was not peeling well', '👟|It lost a shoe', '🐧|It saw a penguin'], 'Peeling, feeling. They sound alike!');
q('jokes', 1, 'What does a snowman eat for breakfast?', ['❄️|Snowflakes', '🔥|Hot soup', '🧦|Old socks'], 'With ice cold milk!');
q('jokes', 1, 'What do you call a bear with no teeth?', ['🐻|A gummy bear', '🥕|A carrot bear', '🚌|A bus bear'], 'He can still give good hugs.');
q('jokes', 1, 'What is a cat\'s favorite color?', ['💜|Purrr-ple', '🟤|Mud brown', '🟢|Booger green'], 'It is my favorite too. Purrr!');
q('jokes', 1, 'Where do cows go on Friday night?', ['🐄|To the moo-vies', '🛁|To the bathtub', '🌙|To the moon'], 'They always bring popcorn.');
q('jokes', 1, 'What do you call a pig who does karate?', ['🐷|A pork chop', '🎩|A magic hat', '🍓|A strawberry'], 'Hi-ya! Oink!');
q('jokes', 1, 'Why did the teddy bear say no to cake?', ['🧸|He was stuffed', '🚀|He was on the moon', '🐜|He was an ant'], 'Teddy bears are full of stuffing!');
q('jokes', 1, 'What does a cat eat for breakfast?', ['🐭|Mice Krispies', '🪨|Rock soup', '🧼|Soap bubbles'], 'Crunchy and squeaky!');
q('jokes', 1, 'What do you get when a duck sees fireworks?', ['🦆|A fire-quacker', '🥪|A sandwich', '☂️|An umbrella'], 'Quack! Bang! Quack!');
q('jokes', 2, 'Why did the bicycle fall over?', ['🚲|It was two-tired', '🍕|It ate too much pizza', '😂|It heard a joke', '🐝|A bee pushed it'], 'Two tires, too tired!');
q('jokes', 2, 'What do you call cheese that is not yours?', ['🧀|Nacho cheese', '🐭|Mouse money', '🟡|Yellow bricks', '🌙|Moon crumbs'], 'Not your cheese. Nacho cheese!');
q('jokes', 2, 'Why do bees have sticky hair?', ['🐝|They use honeycombs', '🍦|They sleep in ice cream', '🧴|They hate shampoo', '🍭|They wear candy hats'], 'A comb full of honey. Yuck and yum!');
q('jokes', 2, 'What building has the most stories?', ['📚|The library', '🏰|The castle', '🏫|The school', '🏠|My cat house'], 'Every book has a story!');
q('jokes', 2, 'What has hands but cannot clap?', ['🕐|A clock', '🐍|A snake', '🥄|A spoon', '🍉|A watermelon'], 'Tick, tock! No clapping.');
q('jokes', 2, 'What gets wetter the more it dries?', ['🛁|A towel', '🐈|A grumpy cat', '🌵|A cactus', '📺|A TV'], 'It dries you, and it gets wet!');
q('jokes', 2, 'Why did the cookie go to the doctor?', ['🍪|It felt crumby', '🥛|It fell in milk', '👖|It lost its pants', '🐜|An ant kissed it'], 'Crumby means not good, and also full of crumbs!');
q('jokes', 2, 'Why was the math book sad?', ['📕|It had too many problems', '🍌|It wanted a banana', '🌧️|It was raining', '😴|It was bedtime'], 'Do not worry, book. We can solve them!');
q('jokes', 2, 'What do you call a fish with no eye?', ['🐟|A fsh', '🕶️|A cool dude', '🥔|A wet potato', '🚢|A tiny boat'], 'Take the letter i out of fish. Fsh!');
q('jokes', 2, 'How do you make an octopus laugh?', ['🐙|With ten tickles', '🎩|With a tall hat', '🥦|With broccoli', '📞|With a phone call'], 'Ten tickles sounds like tentacles!');
q('jokes', 2, 'Why do cats sit on the computer?', ['🐭|To watch the mouse', '🥖|To bake bread', '🎸|To play guitar', '📬|To mail a letter'], 'I am working! Do not move me.');
q('jokes', 2, 'What is an astronaut\'s favorite part of the computer?', ['🚀|The space bar', '👽|The alien button', '🌮|The taco key', '🧦|The sock drawer'], 'It is the longest key on the keyboard.');
q('jokes', 3, 'Why did the scarecrow win a prize?', ['🌾|He was outstanding in his field', '🐦|He sang with the birds', '🎩|He had the best hat', '🏃|He ran very fast'], 'He was out, standing in his field!');
q('jokes', 3, 'What has a neck but no head?', ['🍾|A bottle', '🦒|A giraffe', '🐢|A turtle', '⛄|A snowman'], 'A shirt has a neck too!');
q('jokes', 3, 'What can travel around the world and stay in one corner?', ['✉️|A stamp', '🐌|A lazy snail', '🧳|A suitcase', '🌪️|A tornado'], 'It sits in the corner of the envelope.');
q('jokes', 3, 'What has many keys but cannot open a door?', ['🎹|A piano', '🏠|A house', '🚗|A car', '🧙|A wizard'], 'Plink, plonk! Still locked.');
q('jokes', 3, 'Why can you never trust an atom?', ['⚛️|Atoms make up everything', '🤥|Atoms have long noses', '🍪|Atoms steal cookies', '🙈|Atoms love to hide'], 'To make up can mean to build, or to invent a story!');
q('jokes', 3, 'What do you call a dinosaur with a great vocabulary?', ['🦖|A thesaurus', '📖|A readosaurus', '🥱|A boredosaurus', '🧠|A brainosaurus'], 'A thesaurus is a book full of words.');
q('jokes', 3, 'What goes up but never comes down?', ['🎂|Your age', '🎈|A balloon', '🐿️|A squirrel', '🛗|An elevator'], 'One more year, one more cake!');
q('jokes', 3, 'What can you catch but never throw?', ['🤧|A cold', '🎾|A ball', '🐟|A fish', '🚌|A bus'], 'Achoo! Cover your nose, please.');
q('jokes', 3, 'What was the cat\'s best subject at school?', ['🏛️|Hiss-tory', '🧮|Meow-thematics', '🎨|Paw-painting', '⚽|Napping'], 'I also got an A in naps.');
q('jokes', 3, 'Why did the music teacher need a ladder?', ['🎶|To reach the high notes', '🐈|To rescue the cat', '💡|To change a light bulb', '🍎|To pick apples'], 'La, la, LA! Very high.');
q('jokes', 3, 'What do you call a cat who tells the best jokes?', ['😹|Hiss-terical', '🐱|Whisker White', '🥇|Sir Meows a Lot', '🎤|DJ Furball'], 'That is me, of course!');
q('jokes', 3, 'What has one eye but cannot see?', ['🪡|A needle', '🏴‍☠️|A pirate', '🥔|A potato', '👾|A monster'], 'The hole in a needle is called its eye. A potato has many eyes!');

/* ---------- Pictures next to the questions. The first match wins, and none of them may show the answer. ---------- */
const ART = [
  [/^Listen/, '👂'], [/MacDonald/, '🚜'], [/little stick/, '🎻'], [/Peter and/, '🐺'], [/Where do we live/, '🏡'], [/covers most/, '🗺️'], [/Finding Nemo/, '🌊'], [/Frozen/, '🏔️'], [/Toy Story/, '🧸'], [/movie Cars/, '🏁'], [/Lion King/, '🌅'], [/Ratatouille/, '🍲'], [/Mermaid/, '🧜‍♀️'],
  [/Cinderella/, '👠'], [/Kung Fu/, '🥋'], [/Dumbo|Mary Poppins/, '🎪'], [/movie Up/, '👴'], [/Inside Out/, '🎭'], [/Moana/, '🛶'], [/In Coco/, '🌼'], [/Beauty and/, '🏰'], [/Ice Age/, '🧊'],
  [/Encanto/, '🕯️'], [/Totoro/, '🌳'], [/movie Rio/, '🎉'], [/animated movie|computer animation|Which studio/, '🎬'], [/Wizard of Oz/, '🌪️'],
  [/Peppa/, '👢'], [/Bluey/, '🎾'], [/SpongeBob/, '🧽'], [/Mickey/, '🎩'], [/Paw Patrol/, '🚒'], [/Pooh/, '🌳'], [/Thomas/, '🛤️'], [/Donald|Huey/, '⚓'], [/Masha/, '👧'], [/Tom and Jerry/, '🧀'],
  [/Popeye/, '⚓'], [/Pikachu/, '🎮'], [/Bugs Bunny/, '🐰'], [/Garfield/, '😼'], [/Smurf/, '🍄'], [/Scooby/, '👻'], [/Flintstones/, '🦴'],
  [/Beatles/, '🎤'], [/Elvis/, '🕺'], [/Michael Jackson/, '🎤'], [/Taylor Swift/, '✨'], [/Shakira/, '💃'], [/Beethoven|Mozart|orchestra/, '🎼'], [/jazz/i, '🎷'], [/country (music|song)/, '🤠'],
  [/Tango/, '👠'], [/Samba/, '🥁'], [/violin/, '🎻'], [/guitar/, '🎸'], [/singing together/, '🎶'], [/water spout/, '🌧️'], [/wheels go/, '🎶'],
  [/Eiffel|Paris|capital of France/, '🥐'], [/Statue of Liberty/, '🗽'], [/London|Big Ben/, '💂'], [/New York City has/, '🗽'], [/taxis|middle of New York|New York State/, '🗽'], [/Golden Gate/, '🌉'],
  [/Rio de Janeiro|Redeemer/, '🌴'], [/Venice/, '🎭'], [/Rome|Colosseum|Romans|Italian island/, '🏛️'], [/Tokyo|sushi|Japan/, '🌸'], [/pizza/, '🍝'], [/Sydney|Australia/, '🌏'], [/Taj Mahal/, '🐘'], [/Great Wall/, '🧱'],
  [/Machu/, '🦙'], [/Berlin Wall/, '🧱'], [/Germany|Neuschwanstein/, '🏰'], [/Etna|Pompeii/, '🏺'], [/Sphinx|Egypt|Nile|pyramids/, '🏜️'], [/hello|Obrigado|language/, '💬'], [/airplane|Wright/, '🛫'], [/suitcase|our clothes/, '👕'],
  [/camping/, '🔥'], [/hands in the snow/, '☃️'], [/goes to space|sky at night/, '✨'], [/sunny day/, '🏖️'], [/tells cars/, '🚦'], [/when it rains/, '🌧️'], [/people across|desert/, '🏜️'], [/under the city/, '🏙️'],
  [/find the way/, '🧭'], [/flies in the sky/, '☁️'], [/on tracks/, '🛤️'], [/on the water/, '🌊'], [/hopping/, '🌏'], [/Brazil/, '🌴'], [/United States/, '🗽'], [/Alabama/, '🏈'], [/California|Hollywood/, '🌴'],
  [/Florida|Kennedy Space/, '🍊'], [/Texas|Lone Star/, '🤠'], [/Hawaii/, '🏄'], [/Alaska/, '🏔️'], [/Canada/, '🍁'], [/moon/, '👩‍🚀'], [/ocean|fish live/, '🐋'], [/coldest|very cold/, '🥶'], [/wild giraffes/, '🦒'],
  [/sun come up/, '🌅'], [/daytime/, '😎'], [/mountain/, '🧗'], [/hot lava/, '🌡️'], [/largest island|an island/, '🌊'], [/boot/, '👢'], [/dinosaur|Tyrannosaurus/, '🦴'], [/kings and queens/, '👑'], [/carriages/, '👸'],
  [/light bulbs/, '💡'], [/warm long ago/, '🥶'], [/Viking/, '🪓'], [/armor/, '⚔️'], [/pirates/, '🦜'], [/wrapped in cloth/, '🏺'], [/Mona Lisa/, '🖼️'], [/Titanic/, '🚢'], [/Columbus/, '🧭'], [/Olympic/, '🏟️'], [/Martin Luther/, '🎙️'],
  [/oldest/, '🕰️'], [/trees/, '🍂'], [/Where do we live|Earth|world/, '🌍'], [/instrument/, '🎶'], [/money/, '👛'],
  [/\bcats?\b|Friday/, '😸'], [/doctor/, '🩺'], [/breakfast/, '🥣'], [/bear/, '🎁'], [/karate/, '🥋'], [/school|book|teacher/, '🏫'],
];
const FALLBACK = { movies: '🍿', cartoon: '📺', music: '🎵', travel: '🧳', geography: '🌍', history: '📜', jokes: '🤣' };
const artOf = x => (ART.find(([re]) => re.test(x.text)) || [0, FALLBACK[x.cat]])[1];

/* ---------- Funny wrong answers. In about half of the turns one of these replaces a wrong answer. ---------- */
const FUNNY = [
  [/^Listen|flag of|How many|which number|[Ww]hich year|^When|up or down/, null],
  [/what color|color are|color is/i, ['🧦|Stinky sock gray', '🥒|Pickle green', '👃|Booger green', '🥜|Peanut butter']],
  [/^Who|, who|which boy|name of (the girl|Nemo|Bluey|Peppa|Popeye|Mickey|the Flint)/, ['🥔|A potato in a hat', '👵|My grandma in pajamas', '🐱|Ziggy, of course!', '🍌|Captain Banana', '🤡|Sir Burps a Lot', '🥒|Doctor Pickle']],
  [/\beat\b|food|munch|bread|fruit/, ['🧦|Sock soup', '🪲|Bug pancakes', '👟|A shoe sandwich', '🧼|Soap salad']],
  [/animal|bird|dinosaur|breed/, ['🧦|A sock with teeth', '🍕|A pizza with legs', '🥔|A barking potato', '🍩|A flying donut']],
  [/grows|train|build|tall mountain|country (music|song).*does/, ['🥒|A dancing pickle', '🥔|A sneezing potato', '🧀|A grumpy cheese']],
  [/^Where|city|town|country|state |state\?|continent|capital|kingdom|ocean|desert|mountain|volcano|island|coldest|park|river/i, ['🧦|The Land of Socks', '🥒|Pickle Town', '🛋️|Under my sofa', '🧀|Cheese Island', '🚽|The potty', '🐾|My litter box']],
  [/./, ['🥒|A dancing pickle', '🥔|A sneezing potato', '🧀|A grumpy cheese', '🧦|A stinky sock', '🍌|A banana in a tutu', '👖|Invisible pants', '🐸|A burping frog']],
];
const funnyFor = x => x.cat === 'jokes' || x.options[0].startsWith('flag:') ? null : FUNNY.find(([re]) => re.test(x.text))[1];

/* ---------- Topics ----------
   What players can pick under each category. A question belongs to a topic when the pattern is found
   in its question or its right answer, so a new question joins its topics by itself. */
const TOPICS = {
  movies: {
    'Movies': {
      'Frozen': /Frozen/, 'Toy Story': /Toy Story/, 'Finding Nemo': /Finding Nemo/, 'Moana': /In Moana/,
      'The Lion King': /Lion King/, 'Encanto': /Encanto/, 'Cars': /movie Cars/, 'The Wizard of Oz': /Wizard of Oz/,
    },
    'Kinds of movies': {
      'Musicals': /Frozen|In Moana|Lion King|Encanto|Wizard of Oz|Little Mermaid|Cinderella|Beauty and the Beast|Mary Poppins|Snow White|movie Rio/,
      'Adventure': /Finding Nemo|Toy Story|In Moana|movie Up|Ice Age|movie Rio/,
      'Comedy': /Toy Story|Finding Nemo|movie Cars|Ice Age|Kung Fu Panda|Ratatouille|Inside Out|movie Rio/,
      'Fantasy': /Frozen|Encanto|Wizard of Oz|Little Mermaid|Cinderella|Beauty and the Beast|Mary Poppins|Snow White|In Coco|Totoro|In Moana/,
    },
  },
  music: {
    'Artists': {
      'The Beatles': /Beatles/, 'Elvis Presley': /Elvis/, 'Michael Jackson': /Michael Jackson/, 'Taylor Swift': /Taylor Swift/,
      'Shakira': /Shakira/, 'Beethoven': /Beethoven/, 'Mozart': /Mozart/,
    },
    'Kinds of music': {
      "Kids' songs": /Which song is this|water spout|Old MacDonald|In the song/,
      'Classical': /Beethoven|Mozart|Peter and the Wolf|orchestra|violin|quartet/i,
      'Rock': /Beatles|Elvis/, 'Pop': /Michael Jackson|Taylor Swift|Shakira/, 'Jazz': /jazz/i,
      'Country': /country (music|song)/, 'Latin': /Samba|Tango|Shakira/,
    },
  },
  travel: {
    'Cities': { 'Paris': /Paris/, 'London': /London/, 'New York': /New York/, 'Rome': /Rome/, 'Rio de Janeiro': /Rio de Janeiro/, 'Tokyo': /Tokyo/, 'Sydney': /Sydney/ },
    'Countries': {
      'Brazil': /Brazil|Rio de Janeiro/, 'United States': /New York|San Francisco/, 'Italy': /Italy|Rome|Venice/, 'Germany': /Germany/,
      'Japan': /Japan|Tokyo/, 'France': /Paris/, 'Australia': /Australia|Sydney/, 'Egypt': /Egypt/,
    },
  },
  geography: {
    'Countries': {
      'Brazil': /Brazil/, 'United States': /United States/, 'Italy': /Ital/, 'Germany': /Germany/,
      'Japan': /Japan/, 'France': /France/, 'Australia': /Australia/, 'Egypt': /Egypt/,
    },
    'States': { 'Alabama': /Alabama/, 'California': /California/, 'Florida': /Florida/, 'Texas': /Texas/, 'Hawaii': /Hawaii/, 'Alaska': /Alaska/, 'New York': /New York/ },
  },
};
const inTopic = (x, group, name) => TOPICS[x.cat][group][name].test(`${x.text} ${x.options[0]}`);
