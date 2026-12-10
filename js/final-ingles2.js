const subject = 'Inglés';
const area = 'Lengua Extranjera';
const source = 'Decreto 110/2022 de Extremadura · Lengua Extranjera';
export const ingles2 = [];

function add(topic, id, type, difficulty, prompt, options, answer, explanation, extra = {}) {
  ingles2.push({id: 'final-ingles2-' + id, course: '2.º ESO', stage: 'ESO', subject, area,
    topic, type, difficulty, prompt, options, answer, explanation, fact: explanation, source, ...extra});
}

function choices(topic, rows, prefix = '', passage = '') {
  for (const raw of rows.trim().split('\n')) {
    const [key, level, prompt, correct, b, c, explanation] = raw.trim().split('|');
    const options = [b, c];
    const answer = ingles2.length % 3;
    options.splice(answer, 0, correct);
    add(topic, prefix + key, 'choice', Number(level), passage ? '«' + passage + '» ' + prompt : prompt,
      options, answer, explanation);
  }
}

function reading(id, passage, items) {
  choices('Comprensión de textos breves', items, id + '-', passage);
}

reading('market', 'The school market will move indoors if the courtyard is wet. Bring a reusable bag. All money from the book stall will go towards new library cushions.', `
weather|2|What decides whether the market moves indoors?|Whether the courtyard is wet|Whether cushions have already arrived|Whether students bring their own bags|“If the courtyard is wet” gives the condition for moving inside.
purpose|2|How will the money from the books be used?|To improve the library seating|To buy bags for visitors|To pay for repairs in the courtyard|“Go towards” tells us the money will help pay for new library cushions.
sign|3|Which sign fits the notice?|Book stall: your purchase supports the library.|Library closed until everyone buys a book.|Reusable bags are sold only in the library.|The sign preserves the link between book purchases and improvements in the library.
`);
reading('bus', 'The bus to Lakeview leaves from Gate 4 today, not Gate 2. Anyone with a bike must wait for the next bus because the bike rack on this one is full.', `
gate|1|Where does today’s bus leave from?|Gate 4|Gate 2|Between Gates 2 and 4|The notice replaces Gate 2 with Gate 4.
rack|2|What does “rack” refer to here?|A structure for carrying bikes|A kind of bus ticket|A map of the bus route|A bike rack is a structure that holds bicycles.
relay|3|Jon arrives with a bike just before departure. What should you tell him?|This bus cannot carry your bike. Wait for the next one.|Leave your bike at Gate 2 and the driver will collect it.|The next bus leaves from Gate 2, definitely.|The notice states what to do if carrying a bike and does not give the next bus’s gate.
`);
reading('radio', 'We recorded the interview twice. In the first take, the door banged during the last answer. In the second, the guest gave a clearer example, so we sent that version to the school radio team.', `
version|2|Which recording did they send?|The second take|The first take|A recording made by the radio team|“That version” refers to the second recording, just mentioned.
cause|2|What disturbed the last answer in the first take?|A door made a loud noise|The microphone ran out of power|The guest left the room early|“The door banged” describes a sudden loud sound.
link|3|What relationship does “so” express in the final sentence?|A result|A contrast|A condition|The clearer example is the reason for choosing the second take. “So” introduces the result.
`);
reading('trail', 'Follow the blue arrows to the viewpoint. The wooden bridge is shut, so turn left at the old mill even if your paper map shows a straight path.', `
point|2|Where should you turn?|At the old mill|At the viewpoint|On the wooden bridge|The instruction says “turn left at the old mill”.
authority|3|What should you do when the map and the arrows disagree here?|Follow the current direction in the notice|Follow the straight route over the bridge|Stop at the mill and ignore all signs|The notice describes a closure and explicitly overrides the earlier map at that point.
phrase|2|Which phrase means “aunque” in the final instruction?|Even if|Turn left|Straight path|“Even if” introduces a circumstance that does not change the instruction.
`);
reading('swap', 'You can swap one comic at the reading club. Put a note inside it if you want to get the same copy back later. If you are happy to give it away, leave the note out.', `
note|2|Who should put a note inside the comic?|A reader who wants that copy returned|Everyone who wants to give one away|Only the person who wrote the comic|The note identifies a copy whose owner wants it back.
away|2|What does “give it away” mean in the message?|Let someone keep it without expecting it back|Hide it until the next meeting|Return it to the person who sold it|Here, giving the comic away means transferring it permanently.
rule|3|Can participants bring several comics to swap under this rule?|The swap is limited to one comic per participant|Only those returning their copies can bring two|The number of comics is unlimited once they leave a note|“You can swap one comic” states the limit independently of the note rule.
`);
reading('cafe', 'Today’s soup contains cream. Our tomato salad is dairy-free, but the dressing includes mustard. If you want it without dressing, ask when you order.', `
cream|2|Which item contains cream?|The soup|The tomato salad without dressing|The mustard by definition|The first sentence identifies cream as a soup ingredient.
order|2|When should you ask for salad without dressing?|When you place your order|Only after the plate arrives|Before entering the café|“Ask when you order” gives the moment to make the request.
dairy|3|Which description matches the salad as normally served?|Free of dairy, but served with a dressing containing mustard|Free of dairy and served with no dressing|Made with cream and no mustard|The text separately describes dairy and the contents of the default dressing.
`);
reading('robot', 'Our model reached the wall before it could stop. We lowered its speed and moved the sensor higher. The next run ended safely, but we have not tested which change made the difference.', `
before|2|What went wrong on the first run?|The model reached the wall before stopping|The model stopped too far from the wall without moving|The team accidentally moved the wall|The order in the first sentence places contact with the wall before a stop.
unknown|3|What remains uncertain?|Which adjustment was responsible for the improvement|Whether they lowered the speed at all|Whether the sensor was moved higher or removed|They made two changes, so the passage does not isolate the effect of either one.
we|2|Who does “we” refer to?|The people who built and tested the model|The wall and the sensor|Only the person watching from outside|The narrators describe actions their team carried out.
`);
reading('letter', 'Dear Jo, I found your scarf on the bench outside the sports hall. I left it at the front desk because I had to catch my train. Tell them it is the striped one. Mia', `
where|2|Where should Jo look for the scarf now?|At the front desk|On the bench outside|On Mia’s train|Mia says she moved the scarf from the bench to the front desk.
describe|2|Which word helps Jo identify the scarf?|Striped|Front|Outside|“Striped” describes an object with stripes.
reason|2|Why did Mia leave it at the desk instead of waiting?|She needed to catch her train|She wanted the desk to sell the scarf|The bench was inside the sports hall|“Because” introduces the train as the reason for leaving.
`);
reading('theatre', 'Students who have rehearsed scene three may start with the costume check. Everyone else should read the scene with a partner before joining the group rehearsal.', `
start|2|Who can start by checking costumes?|Students who have already rehearsed scene three|Everyone who arrives with a partner|Only those who have never read the scene|The first sentence identifies the students who may start with the costume check.
other|2|What should the other students do first?|Read the scene in pairs|Choose costumes for the whole cast|Skip the rehearsal entirely|The second sentence tells them to read with a partner first.
rule|3|Which description correctly links the two paths?|The initial task depends on whether students have practised the scene before|All students do the costume check before any reading|Students choose a path based on their costume colour|The instructions use earlier rehearsal as the condition for their first task.
`);
reading('water', 'The refill station beside the gym is out of order. Use the one near the library, except during the lunch break, when the library corridor is closed.', `
station|2|Which refill station is broken?|The one beside the gym|The one near the library|Both stations|“Out of order” describes the station beside the gym.
except|3|Why might the library station be unavailable even when it works?|Its corridor is closed at lunch|The gym is open at lunch|The library station has no bottle holder|The access route is closed during a particular period.
one|2|What does “the one near the library” refer to?|A refill station|A lunch break|A gymnasium|“One” replaces the previously mentioned noun “refill station”.
`);
reading('sports', 'Tom used to keep score. This term he is coaching, and Rebeca is doing his old job. If the score sheet goes missing, ask Rebeca for another copy.', `
past|2|What did Tom do before this term?|He kept score|He coached Rebeca|He wrote the fixtures for every school|“Used to” expresses a past habit or role.
now|2|Who records the score now?|Rebeca|Tom|Nobody|“His old job” refers to Tom’s previous role keeping score.
missing|2|What does “goes missing” mean in the last sentence?|Cannot be found|Is signed by Tom|Has already been copied|The conditional explains what to do if the score sheet is lost.
`);
reading('studio', 'Please turn the lights off last. First check that every microphone has been unplugged, then close the windows. Leave the key with the caretaker.', `
lights|2|Which of these room checks is last?|Turning off the lights|Unplugging the microphones|Closing the windows|The first sentence identifies lights as the last room check.
caretaker|2|Who should receive the key?|The caretaker|The last person recorded|A window cleaner mentioned in the notice|The caretaker is the person assigned to receive the key.
then|3|What sequence is explicitly stated for microphones and windows?|Check the microphones before closing the windows|Close the windows before checking the microphones|Do both tasks only after giving away the key|“First … then …” establishes the order of those checks.
`);
reading('lunch', 'I was unpacking our boxes when Dad rang. He had left his lunch on the kitchen table, so I asked Sam to take it to him on the way to school.', `
action|2|What was the narrator doing when the call came?|Unpacking boxes|Making Dad’s lunch|Walking to school with Sam|The past continuous gives the activity already in progress.
earlier|3|What had happened before Dad called?|Dad left his lunch at home|Sam had already delivered Dad’s lunch|The narrator had finished unpacking every box|“Had left” refers to an event earlier than the call.
it|2|What did the narrator want Sam to take?|Dad’s lunch|A kitchen table|The boxes|“It” refers to the lunch mentioned in the preceding sentence.
`);
reading('bike', 'I borrowed a bike from my cousin for the trip. The seat was too low at first, but I raised it before leaving. I will give the bike back on Sunday.', `
borrow|2|Who owns the bike?|The cousin|The narrator|The leader of the trip|“Borrowed from my cousin” indicates the cousin lent it.
seat|2|What did the narrator change?|The height of the seat|The day of the trip|The owner of the bike|“I raised it” refers to raising the seat.
return|2|Which one-word verb is equivalent to “give back” here?|Return|Receive|Remove|Returning a borrowed object means giving it back to its owner.
`);
reading('weather', 'By noon the rain had stopped, although the wind was still strong. We kept the outdoor stage closed until the wind dropped and used the hall in the meantime.', `
reason|2|Why did they still wait to open the stage?|The wind remained strong|The rain was still getting heavier at noon|The hall was completely flooded|The rain had stopped, but the continuing strong wind delayed opening.
meantime|3|When was the hall used?|During the period before the wind dropped|Only after the outdoor stage reopened|Only before noon, as explicitly stated|“In the meantime” refers to the waiting interval.
although|2|What does “although” express?|A contrast between the two weather conditions|A result caused by rain|A time limit of exactly one hour|“Although” introduces the continuing windy conditions in contrast with the rain stopping.
`);
reading('repair', 'The volunteer can fix the lamp, but the replacement switch will not arrive before Friday. If you need a lamp tonight, you may borrow the small one from the office.', `
deadline|2|Why is the repair delayed?|They are waiting for a switch|The volunteer has lost the office keys|The original lamp is still at a shop|The missing replacement part is the stated obstacle.
tonight|2|What is the offered short-term solution?|Borrow the small lamp from the office|Buy the volunteer a new lamp|Wait outdoors until Friday|The office lamp is offered to anyone who needs one earlier.
before|3|Can you say the switch will definitely arrive on Friday?|No. The notice only rules out arrival before Friday.|Yes. “Not before Friday” guarantees that date.|No. The notice specifies that it arrives on Thursday.|“Not before” sets the earliest possible time and does not promise that exact day.
`);
reading('poster', 'The exhibition poster needs a larger title. Keep the date, but replace the photograph if its owner cannot be identified. We have permission to use our group drawing instead.', `
keep|1|Which detail should stay?|The date|The title size|The current photograph in every case|“Keep the date” directly instructs the designer.
alternative|2|Which image can replace the photograph?|The group drawing|Any unidentified image|A photo from a friend’s account without asking|The group already has permission to use its drawing.
condition|3|When does the note require replacing the photograph?|If nobody can identify its owner|Whenever the date changes|Only if the group drawing is lost|The wording sets a specific condition for replacing the photograph.
`);
reading('plants', 'For the first week, both pots were next to the window. We then put one on the shelf and left the other in place. We used the same amount of water for both throughout.', `
move|2|What changed after the first week?|The location of one pot|The amount of water for both|The number of pots|One pot was moved from the window to the shelf.
throughout|2|When did the two pots receive equal amounts of water?|During the whole observation|Only after both were moved to the shelf|Only in the first week|“Throughout” applies the statement to the whole period.
purpose|3|What does leaving the second pot in place help the team do?|Compare the moved pot with one that stays near the window|Make both pots receive exactly the same light after the move|Check whether different amounts of water change the plants|Keeping one in place gives a comparison for the effect of the location change.
`);
reading('queue', 'There are still tickets for the morning workshop. The afternoon list is full, but you can leave a phone number and we will call if a place becomes available.', `
free|2|Which session currently has tickets?|The morning workshop|The afternoon workshop|Neither workshop|The passage directly states that morning tickets remain.
contact|2|What contact detail can you leave for the afternoon?|A phone number|A street address|An email address, according to the notice|They offer to call, so the specified detail is a phone number.
conditional|3|Does leaving your number reserve a seat?|No. It lets them contact you if a place becomes available.|Yes. Every number receives an afternoon ticket.|Yes, but only if you buy two morning tickets.|The offer is conditional on a place opening.
`);
reading('lost', 'I thought my camera was in the picnic bag. It turned out I had put it beside the window to charge it. We were already on the train when I realised this.', `
actual|2|Where was the camera actually left?|Beside the window|In the picnic bag|Under a seat on the train|The narrator discovered it was beside the window.
thought|2|What did the narrator initially believe?|The camera was in the picnic bag|The picnic bag was beside the train window|Someone had sold the camera|“I thought” introduces the belief later shown to be wrong.
turned|3|Which phrase could replace “It turned out” in this context?|I discovered that|I insisted that|I wished that|“It turned out” introduces a fact that became apparent.
`);
reading('clothes', 'The jumper fits, but it does not match the trousers I am wearing to the concert. I will keep the jumper for winter and wear my dark jacket on Saturday.', `
fits|2|What does the narrator say about the jumper’s size?|It is a suitable size|It is far too large|It is too tight at the shoulders|“Fits” means it is the right size.
match|2|What is the problem with the jumper for the concert?|It does not look suitable with the chosen trousers|It cannot be worn during winter|It is still at the shop|“Does not match” refers to how the clothes look together.
plan|2|What will the narrator wear on Saturday?|The dark jacket|The jumper|A new coat bought that morning|The last clause states the plan for Saturday.
`);
reading('podcast', 'Episode four is shorter than episode three, despite having two guests. We removed most of the introduction and started straight with the first question.', `
shorter|2|Which episode lasts less time?|Episode four|Episode three|They last equally long|“Shorter than” compares their durations directly.
edit|2|What did the editors remove?|Most of the introduction|Both guests’ answers|The entire first question|They removed much of the introduction and began with a question.
despite|3|Why is “despite” used?|Having two guests might suggest a longer episode, yet it is shorter|Having two guests explains exactly how many minutes they removed|Having two guests happened only after the release|“Despite” signals a contrast with an expectation.
`);
reading('park', 'Children under twelve must enter with an adult. Visitors aged twelve or over may enter alone, provided they bring the signed form.', `
eleven|2|Can an eleven-year-old enter alone by bringing a form?|No, an adult must accompany them|Yes, a form always replaces an adult|Yes, but only on the weekend|The accompaniment requirement applies to children under twelve.
twelve|3|Can a twelve-year-old enter alone without the form?|No, the signed form is required|Yes, the form is only for adults|No, every twelve-year-old needs two adults|The permission for people aged twelve or over depends on the signed form.
provided|3|Which phrase best replaces “provided” in this notice?|On condition that|In the past|Even though|“Provided” introduces a required condition.
`);
reading('club', 'We meet every other Wednesday. This week our session is on Tuesday because the hall is being painted on Wednesday. The following session will go back to the usual day.', `
regular|2|How often are the regular meetings?|On alternate Wednesdays|Every Wednesday and every Tuesday|On the last Wednesday of every month|“Every other Wednesday” means alternate Wednesdays.
paint|2|Why has this week’s meeting changed?|The hall will be painted on Wednesday|The participants prefer Tuesday permanently|The session was cancelled as punishment|“Because” introduces the reason, the hall being painted.
next|3|Does the text announce a permanent switch to Tuesdays?|No. The following session returns to the regular day.|Yes. Tuesday is now the only meeting day.|Yes, but only when the paint is dry.|The last sentence explicitly describes the current shift as temporary.
`);
reading('museum', 'The small gallery is quieter in the mornings. Photography is allowed without flash, but filming is only permitted in the courtyard.', `
quiet|2|When is the small gallery generally quieter?|In the mornings|Only after it closes|In the late afternoon according to the notice|The first sentence gives the quieter time of day.
photo|2|How may visitors take photographs in the gallery?|Without flash|Only with bright flash|Only from the courtyard|The photography rule allows it if flash is off.
film|2|Where may visitors record video?|In the courtyard|Anywhere indoors|Only in the shop|The condition for filming identifies the courtyard as the permitted location.
`);

choices('Gramática para narrar, describir y planificar', `
tense-process|2|Choose the sentence that presents an action in progress at six yesterday.|At six yesterday, we were setting up the stage.|At six yesterday, we set up the stage in ten minutes.|We set up the stage every Saturday at six.|The past continuous describes an action in progress at a past time.
habit-now|2|What best completes the contrast? “Leo usually walks, but today he ___ the bus because it is raining.”|is taking|took yesterday|take|The present continuous describes the temporary situation today.
decision-offer|2|A classmate says, “I have dropped all my papers.” Which reply offers immediate help?|I’ll help you pick them up.|I helped you last week.|I used to drop my papers.|“I’ll help” offers an action in response to what has just happened.
prediction-clouds|2|There are dark clouds and thunder in the distance. Choose a prediction based on those signs.|It is going to rain.|It used to rain.|It has already rained tomorrow.|“Going to” can express a prediction based on present evidence.
schedule|2|Which sentence states the scheduled departure in natural English?|The train leaves at 8:10 tomorrow.|The train leave at 8:10 tomorrow.|The train left at 8:10 tomorrow.|Scheduled events can use the present simple. “Train” is singular, so use “leaves”.
ever|2|You are asking about someone’s experiences in their life up to now. Which question fits?|Have you ever ridden a horse?|Did you ride a horse yesterday afternoon?|Are you riding that horse right now?|“Have you ever” asks about experience up to now without a finished past date.
finished-time|2|Choose the reply that places the visit in a specified finished year.|We visited Edinburgh in 2024.|We have visited Edinburgh in 2024.|We visit Edinburgh last year.|The past simple fits a completed event with a specific past time marker.
since-for|2|Which sentence describes an activity that began three years ago and continues now?|She has played the violin for three years.|She has played the violin since three years.|She played the violin for three years and stopped in June.|“For” introduces a duration. The present perfect connects it to the present.
already-yet|2|Choose the question that asks whether the expected repair has happened by now.|Have they repaired the lift yet?|Did they already repair it next week?|Are they never repairing that lift?|“Yet” is natural in questions about expected actions that may have happened by now.
superlative-group|2|There are four routes. One is shorter than all the others. Which sentence expresses that?|It is the shortest route.|It is shorter route than.|It is as short as every route.|The superlative “the shortest” compares one route with all the others in the group.
as-as|2|Both ropes are exactly ten metres long. Which comparison fits?|The green rope is as long as the red one.|The green rope is longer than the red one.|The green rope is not as long as the red one.|“As … as” expresses equality of length.
enough-adj|2|The map is too small to read from the back. Which alternative explains why?|It is not large enough.|It is enough large.|It is too large to see.|“Enough” follows the adjective in “large enough”.
many-little|2|Choose a natural question about how much flour remains.|How much flour is left?|How many flour is left?|How much flours are left?|In this context flour is uncountable, so the question uses “how much”.
count-container|2|How do you express that you bought two separate containers of milk?|I bought two cartons of milk.|I bought two carton of milks.|I bought two milk without containers.|“Cartons” counts the containers. “Milk” remains uncountable here.
neither|2|Neither of the two tablets has power. Which interpretation is correct?|Both tablets are without power.|Only one tablet is without power.|At least one tablet must work.|“Neither” negates both of the two possibilities.
relative-who|2|Choose the phrase that correctly identifies a person: “The volunteer ___ showed us the room lives nearby.”|who|where|when|The relative pronoun “who” introduces information about a person.
relative-where|2|Choose the word that introduces a place in “I found the café ___ my parents first met.”|where|which one|whose|“Where” introduces a place in which something happens.
possessive-plural|3|The tools belong to several teachers. Which label expresses that ownership?|Teachers’ tools|Teacher’s tools|Teachers tools|The apostrophe goes after the plural ending in “teachers’”.
question-object|2|You know Ella spoke to someone, but need to ask the identity of that person. Which question fits?|Who did Ella speak to?|Who spoke to Ella?|When did Ella speak?|The question asks for the object of “speak to”. Ella remains the subject.
past-irregular|2|Choose the correct completion: “Yesterday we ___ two posters from the printing room.”|brought|bringed|bring|“Brought” is the irregular past form of “bring”.
pronoun-place|3|The teacher has lent you two pens. Which reply uses a pronoun clearly and naturally?|I’ll give them back tomorrow.|I’ll give back they tomorrow.|I’ll give it back tomorrow.|Use the object pronoun “them” for two pens. With this phrasal verb it goes between the verb and particle.
conditional-first|2|Choose the sentence for a real possible event tomorrow.|If it rains tomorrow, we will move indoors.|If it will rain tomorrow, we move inside yesterday.|Unless it rained tomorrow, we have moved inside.|A likely future condition commonly uses the present simple after “if” and “will” for its predicted result.
unless|3|“We will play outside unless the court is wet.” Under what condition will they play outside?|If the court is not wet|Only if the court is wet|If the court is always closed|“Unless” introduces the exception. A wet court prevents outdoor play in the stated plan.
modal-prohibition|2|Which school sign states that an action is forbidden?|You must not enter this room.|You do not have to enter this room.|You might enter this room.|“Must not” expresses prohibition. “Do not have to” removes an obligation.
modal-suggestion|2|Which reply gives friendly advice about a heavy school bag?|You could leave the books you do not need in your locker.|You could have left yesterday only.|You cannot ever use a locker.|“Could” introduces a possible action as a suggestion.
when-while|3|Choose the sentence that best marks a short event occurring during a longer activity.|We were crossing the courtyard when the bell rang.|We crossed the courtyard while the bell rang once before we started.|We were crossing when the bell usually rings at other times.|The continuous action provides the background. The bell rang at a point within it.
past-order|3|Which sentence makes clear that the workshop ended before you arrived?|The workshop had ended when I arrived.|The workshop ended after I arrived.|The workshop was ending when I arrived and I watched the end.|The past perfect places the end before the later past event.
passive-sign|3|Which sentence focuses on the museum rather than on the builders?|The museum was built in 1932.|Builders were building a museum in 1932.|The builders designed the museum in 1932.|The passive makes the affected object the subject of the sentence.
infinitive-purpose|2|What does “to” express here? “I opened the window to let in some air.”|Purpose|Time in the past|Comparison|“To let in some air” explains why the window was opened.
-ing-enjoy|2|Choose the natural completion: “Sara enjoys ___ short interviews for the school radio.”|recording|to recording|record|“Enjoy” is followed by an -ing form when another verb describes the activity.
`);

choices('Léxico contextual y expresiones', `
fee-entry|2|A leaflet says “There is no entry fee.” What information does it give?|You do not pay to enter.|The entrance is closed.|There is a fee to leave.|A fee is a charge. An entry fee is a payment for getting in.
miss-train|2|“We missed the train by two minutes.” What happened?|The train left two minutes before they could catch it.|The train arrived two minutes early and they caught it.|They were waiting for a train that was two minutes longer.|To miss a train means to fail to catch it.
quiet-quietly|2|Choose the word that describes how people should speak: “Please speak ___ in the reading room.”|quietly|quiet|quietness|The adverb “quietly” modifies “speak”.
helmet-fit|2|You need a word that means suitable in size: “Does this helmet ___ you?”|fit|lend|arrive|“Fit” means to have a suitable size or shape for someone.
crowded|2|The train was crowded and nobody could find a seat. What does “crowded” convey?|It was full of people.|It was completely empty.|It was far from the city.|A crowded place is filled with many people.
pick-up-apparatus|2|A note says “Pick up your calculator from reception.” What should you do?|Collect it at reception.|Move reception into the classroom.|Press the calculator’s power button.|“Pick up” here means to collect something.
stuck|2|“The drawer is stuck.” What problem does the speaker report?|The drawer will not move freely.|The drawer is made of cheap wood.|The drawer is too brightly painted.|Something that is stuck cannot move or be opened normally.
look-forward|3|“I’m looking forward to the exchange.” How does the speaker feel about it?|They are pleased and excited about it.|They expect to cancel it.|They have forgotten it already took place.|“Look forward to” expresses positive anticipation of something future.
notice-complaint|2|Which word means a statement that something is unsatisfactory?|Complaint|Compliment|Collection|A complaint reports dissatisfaction. A compliment expresses praise.
look-after|2|A neighbour asks you to “look after the plants” this weekend. What are you being asked to do?|Take care of the plants.|Look at their pictures once.|Look for new plants to replace them.|“Look after” means to care for someone or something.
actually|3|“Actually, the competition starts on Saturday.” Why might the speaker begin with “actually”?|To correct or clarify what someone expected|To say “at the present time” in every case|To ask permission to change the date|In this context “actually” introduces a correction or clarification.
on-foot|1|“We travelled on foot to the farm.” How did the group travel?|They walked.|They drove.|They took the train.|“On foot” means walking.
near-nearly|3|“We nearly reached the top before dark.” Which interpretation is supported?|They came close to reaching the top.|They were definitely at the top before dark.|They stayed far from the mountain all day.|“Nearly” means almost in this sentence.
bring-take|2|A teacher in the lab says to a student outside, “Please bring the box here.” Where should the box end up?|In the lab where the teacher is speaking|At the student’s home|At any place outside the lab|“Bring … here” refers to movement towards the speaker’s location.
trace|2|The manual says to trace the outline of a leaf. What should the learner do?|Draw along the edge of its shape.|Count only the leaves on another plant.|Fold the leaf until it loses its shape.|To trace an outline is to follow its boundary while drawing.
queue-vb|2|“Please queue by the reception desk.” What action is requested?|Wait in a line near reception.|Book an appointment after leaving.|Knock loudly on the desk.|“Queue” as a verb means to form or join a line and wait.
stairs-lift|2|A notice says “The lift is broken. Use the stairs.” What device is unavailable?|An elevator|A desk lamp|A handrail|“Lift” is the British English word for an elevator.
spare|2|A friend asks for “a spare pencil”. What do they need?|An extra pencil you can lend|A pencil that must be thrown away|A pencil with all its writing erased|Here “spare” means extra and available if needed.
outcome|3|A project report describes the outcome of an experiment. What does it explain?|What resulted from the experiment|Which room contains spare material|Who has not yet started their project|An outcome is the result of an action or process.
cover|3|“Can you cover the first shift for me?” asks a volunteer. What help is needed?|Take their place during the first shift.|Put a cloth over the first workstation.|Write the word “shift” on the front cover.|To cover a shift means to work during that period in place of another person.
`);

choices('Interacción y mediación', `
clarify|2|You heard the beginning of some instructions but missed the last step. What should you ask?|Could you repeat the last step, please?|May I begin before you finish the first step?|Do you have the instructions in your living room?|The question identifies the point you need repeated and asks politely.
confirmation|2|A friend says “Meet me by the west gate.” You want to make sure you identified the right place. Which reply helps?|Do you mean the gate next to the library?|Can I leave the library when I get bored?|Is your favourite gate made of iron?|A specific landmark lets the other person confirm the location.
apology-repair|2|You accidentally brought home a classmate’s notebook. Which message acknowledges the mistake and offers to resolve it?|Sorry, I took your notebook by mistake. I’ll bring it tomorrow.|Your notebook is not my problem, even though I have it.|I never took anything, but come to my house now.|The message explains the error, apologises and proposes a concrete way to return the notebook.
suggest-accept|2|Your partner says “Shall we finish the poster after lunch?” Which reply accepts and adds a practical detail?|Good idea. Let’s meet in the library at two.|I refuse to use that colour.|No, I did not finish lunch yesterday.|“Good idea” accepts the proposal and “let’s” adds a meeting plan.
chair-request|2|Someone is about to sit in a chair with a loose leg. Which spoken warning gives a clear reason and a next step?|Please use the other chair. This one has a loose leg.|This room has five chairs.|The leg used to be brown.|A warning is useful when it identifies the issue and gives a safer option.
meeting-change|2|You need to move the meeting from Thursday to Friday. Which subject line best informs the group?|Meeting moved to Friday|Message about a thing|Thursday is a day of the week|The subject gives the change immediately so recipients can update their plans.
limit-time|3|Someone invites you to rehearse for an hour, but you are free for thirty minutes. How can you negotiate clearly?|I can stay for half an hour. Shall we practise the last scene first?|I am free all afternoon, so I will leave in a few minutes.|No one needs me at the rehearsal at all.|The response states the limit and suggests making good use of the available time.
ticket-clar|2|A sign says “One ticket per group.” Your group consists of four people. What do you tell them?|We need one ticket for all four of us.|We each need four tickets.|We need at least one ticket each.|“Per group” assigns one ticket to the entire group, not to each person.
respectful-feedback|2|Which comment gives a classmate useful feedback on a report?|The first paragraph explains the goal clearly. Could you add a source for the chart?|The whole report is bad and everyone knows why.|I would replace your report with a drawing that has no data.|The feedback identifies a strength and an actionable revision.
checking-in|2|A friend has not replied to a plan. Which message checks receipt without assuming what happened?|Did you get my message about Saturday?|Why did you decide to ignore me?|Since you have agreed, I bought every ticket.|Asking about receipt leaves space for a technical issue or a delay.
lost-desk|2|You find a wallet in a school corridor. Which announcement would be appropriate without publishing its contents?|A wallet was found. Ask at reception and describe it.|Here are the numbers on the cards that were inside.|No wallet has been found but everybody must report to reception.|Giving the location for collection allows the owner to identify the item without exposing private information.
polite-refusal|2|Your classmate offers cake and you do not want any. Which response is polite and clear?|No, thank you. I’m fine for now.|Leave the cake here and I will not tell you what I want.|Your cake has nothing to do with me.|“No, thank you” declines the offer without criticising it.
location-step|2|A visitor arrives at the main door and needs room 14. Which direction provides an ordered route?|Go upstairs, turn right, and look for the second door.|The second door was painted last year.|Go somewhere upstairs and decide later.|A sequence of concrete directions with a visible landmark is actionable.
photo-right|2|Someone wants to post your group photo online. Which English question asks whether everyone agrees to the post?|Is everyone happy for us to post this photo?|Has everyone posted the same photo already today?|Does everyone have the same photo on their desk?|The question seeks consent to a proposed publication.
group-task|2|Your group must decide who makes the first slide. Which response volunteers and asks for a resource?|I can make the first slide. Could you send me the chart?|I hated the chart and will change the first slide yesterday.|You must make every slide because we have not picked roles.|The first sentence accepts a role and the question asks for the material needed.
friendly-reminder|2|Which message reminds a partner of a promised file without accusing them?|Could you send the draft when you have a moment? We need it by five.|You never send me anything on time.|Do not send any drafts because I have given up.|It states the deadline and asks courteously for the draft.
`);

const structure = 'Orden y cohesión de los mensajes';
for (const [id, prompt, options, answer, explanation] of [
  ['notice-order', 'Order the parts of a notice: opening greeting, information about closure, then reopening time.', ['We reopen on Monday at nine.', 'Dear visitors,', 'The lab is closed for maintenance.'], [1, 2, 0], 'The greeting opens the notice. The closure information comes before the reopening details.'],
  ['ask-answer', 'Put this conversation in order: request, follow-up question, then confirmation.', ['Yes, please. That would be great.', 'Could I borrow a charger?', 'Do you need a USB-C one?'], [1, 2, 0], 'The request starts the conversation. The type is clarified before the borrower confirms.'],
  ['sign-sequence', 'Put the instructions in the sequence implied by “after” and “before”.', ['After the water boils, put in the pasta.', 'Drain the pasta before you add the sauce.', 'First, fill a pan with water.'], [2, 0, 1], 'The water goes in first. The pasta cooks in it and is drained before the sauce is added.'],
  ['postcard-order', 'Order the postcard parts by their function, starting with the greeting.', ['See you next week, Mina', 'Dear Owen,', 'We went sailing yesterday. I wish you were here.'], [1, 2, 0], 'A postcard can start with a greeting, continue with news and end with a closing and a name.'],
  ['route-order', 'Arrange the directions to a door on the first floor, starting at street level.', ['The classroom is the first door on your right.', 'Go up one flight of stairs.', 'Enter through the main gate.'], [2, 1, 0], 'Start by entering, change floor and then identify the particular door.'],
  ['email-order', 'Order the email: explain the issue, request a change, and then thank the reader.', ['Could we meet on Friday instead?', 'Thank you for checking.', 'I have a dentist appointment on Wednesday.'], [2, 0, 1], 'The first line gives the reason. The request asks for a different date, and thanks close the message.'],
  ['question-order', 'Order the words to ask about the time a concert starts.', ['the concert', 'What time', 'start?', 'does'], [1, 3, 0, 2], 'A present simple information question uses the question phrase, auxiliary, subject and base verb.'],
  ['past-order-words', 'Order the fragments to form a question about an activity in progress yesterday.', ['when I called?', 'What', 'doing', 'were you'], [1, 3, 2, 0], '“What were you doing when I called?” asks about the activity already in progress.'],
  ['relative-order', 'Order the fragments to identify the person who repaired the lamp.', ['the volunteer', 'who', 'That is', 'fixed our lamp.'], [2, 0, 1, 3], '“That is the volunteer who fixed our lamp” places the relative clause after “volunteer”.'],
  ['habit-contrast-order', 'Order the fragments to describe today as an exception to a habit.', ['but he is working at home today.', 'works at the workshop,', 'He usually'], [2, 1, 0], 'The habitual situation comes first, and “but” introduces the contrasting situation today.']
]) add(structure, id, 'order', 2, prompt, options, answer, explanation);

for (const [id, prompt, options, pairs, answer, explanation] of [
  ['service-signs', 'Match each notice to its meaning.', ['Staff entrance', 'Out of stock', 'Pay at the counter'], ['Hand over payment at the desk', 'A door for people who work there', 'None are available to buy right now'], [1, 2, 0], 'Staff work there, stock is the current supply, and a counter is the desk where payment is made.'],
  ['daily-actions', 'Match each expression to an example action.', ['Set an alarm', 'Clear the table', 'Hang up your coat'], ['Put clothing on a hook', 'Program your clock to ring', 'Remove plates after a meal'], [1, 2, 0], 'An alarm rings at a set time. Clearing removes items and hanging puts something on a support.'],
  ['speak-actions', 'Match each line to the intention it expresses.', ['Could you speak more slowly?', 'Would you like to come with us?', 'I’m sorry I forgot the key.'], ['Apology', 'Request for adjustment', 'Invitation'], [1, 2, 0], 'The first speaker asks the listener to change pace. The second offers an invitation and the third apologises.'],
  ['travel-words', 'Match each transport expression with its meaning.', ['Single ticket', 'Platform', 'Delayed service'], ['The place beside the railway track for boarding', 'A journey leaving later than planned', 'A ticket covering one direction'], [2, 0, 1], 'A single is one way. Passengers board at a platform. A delay moves an event later.'],
  ['connectors', 'Match each connector to the relationship it normally signals in these phrases.', ['Because we ran out of time', 'Although we were tired', 'Therefore, we asked for help'], ['Result', 'Reason', 'Contrast with an expectation'], [1, 2, 0], '“Because” supplies a reason, “although” a contrast, and “therefore” a result or conclusion.'],
  ['school-spaces', 'Match each place to its likely purpose.', ['Changing room', 'Assembly hall', 'Storage cupboard'], ['Keep equipment between uses', 'Meet as a large group', 'Put on sports clothing'], [2, 1, 0], 'These places organise changing clothes, group events and storing equipment, respectively.'],
  ['word-family', 'Match each related form to the part of speech it has in these examples.', ['A careful driver', 'Drive carefully', 'Take care'], ['Noun', 'Adjective', 'Adverb'], [1, 2, 0], 'Careful describes the driver, carefully modifies the verb, and care names what is taken.'],
  ['time-cues', 'Match each expression to the time relationship it conveys.', ['At the same time', 'Two days earlier', 'From now on'], ['A point before the one being discussed', 'The present and continuing future', 'Simultaneous events'], [2, 0, 1], 'The cues identify simultaneity, a prior day or continuing future time.']
]) add('Vocabulario y funciones comunicativas', id, 'match', 2, prompt, options, answer, explanation, {pairs});

for (const [id, prompt, options, answer, explanation] of [
  ['irregular-forms', 'Select all lines with a correctly formed past simple.', ['She bought a new folder.', 'He choosed the red bicycle.', 'We wrote a message.', 'I taked the early bus.'], [0, 2], 'The past forms are bought, chose, wrote and took.'],
  ['notice-safety', 'A rule says “Only enter when the red light is off and the teacher is in the room.” Which conditions must be true?', ['The red light is off.', 'The teacher is present.', 'The door has two handles.', 'The light is flashing red.'], [0, 1], 'The conjunction “and” requires the first two conditions together.'],
  ['hedging', 'Select the phrases that express uncertainty rather than certainty.', ['It might be closed.', 'It is definitely closed.', 'It may be closed.', 'It is certainly closed.'], [0, 2], '“Might” and “may” express possibility. The other options explicitly signal certainty.'],
  ['sequence-linguistic', 'Select the words that can organise a sequence of instructions.', ['First', 'Usually', 'Finally', 'Fortunately'], [0, 2], 'First and finally mark positions in a sequence. Usually describes frequency, and fortunately evaluates what happened.'],
  ['suitable-greeting', 'Which lines can open a polite first email to a school coordinator whose name is known?', ['Dear Ms Green,', 'Hello Ms Green,', 'See you later,', 'Yours sincerely,'], [0, 1], 'Dear and Hello are opening greetings. See you later and Yours sincerely belong at the end.'],
  ['finished-timing', 'Select the expressions that identify a finished past time.', ['Last Saturday', 'At present', 'In 2019', 'Next summer'], [0, 2], 'Last Saturday and 2019 are finished past periods. The other options refer to now or the future.'],
  ['natural-apology', 'Which sentences apologise instead of asking the other person to apologise?', ['I’m sorry I interrupted.', 'I owe you an apology.', 'You should say sorry.', 'Could you apologise to her?'], [0, 1], 'The first two put responsibility on the speaker. The last two ask someone else to apologise.']
]) add('Reconocimiento de usos en contexto', id, 'multi', 3, prompt, options, answer, explanation);

for (const [id, prompt, answer, explanation] of [
  ['since-word', 'Complete with one preposition: “We have lived here ___ September.”', 'since', 'Since introduces the starting point of an action continuing to the present.'],
  ['has-word', 'Complete with the present simple of “have”: “This school ___ two different entrances.”', 'has', 'Has is the third-person singular form of have.'],
  ['she-written', 'Write the past participle of “write” in “She has ___ a review of the play.”', 'written', 'The principal forms of write are write, wrote and written.'],
  ['farther-word', 'Complete the equal comparison with one word: “This path is as wide ___ the main path.”', 'as', 'The two parts of an equal comparison are linked by as … as.']
]) add('Producción breve', id, 'text', 2, prompt, [], answer, explanation);
