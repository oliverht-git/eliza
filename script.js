var responses = {
	"NOTFOUND" : {
				 "weight" : 0,
				 "responses" : [
						"What does that suggest to you?",
						"I see.",
						"I'm not sure I understand you fully.",
						"Can you elaborate?",
						"That is quite interesting.",
						"Please tell me more.",
						"Let's change focus a bit... Tell me about your family.",
						"Can you elaborate on that?",
						"Why do you say that *?"
					]
				},
	"sorry" : {
				 "weight" : 1,
				 "responses" : ["Please don't apologize.", "Apologies are not necessary.", "Apologies are not required."]},
	"always" : {
				 "weight" : 1,
				 "responses" : ["Can you think of a specific example?"]},
	"because" : {
				 "weight" : 6,
				 "responses" : ["Is that the real reason?"]},
	"maybe" : {
				 "weight" : 1,
				 "responses" : ["You  don't seem very certain."]},
	"i think" : {
				 "weight" : 2,
				 "responses" : ["Do you really think so?"]},
	"you" : {
				 "weight" : 1,
				 "responses" : ["We were discussing you, not me.","Why do you say that about me?","Why do you care whether I \"*\"?"]},
	"yes" : {
				 "weight" : 1,
				 "responses" : ["Why do you think so?","You seem quite positive."]
				},
	"no" : {
				 "weight" : 1,
				 "responses" : ["Why not?","Are you sure?"]},
	"i am" : {
				 "weight" : 1,
				 "responses" : ["I am sorry to hear you are *.","How long have you been *?","Do you believe it is normal to be *?","Do you enjoy being *?","Did you come to me because you are *?"]},
	"i feel" : {
				 "weight" : 4,
				 "responses" : ["Tell me more about such feelings.","Do you often feel *?","Do you enjoy feeling *?","Why do you feel that way?"]},
	"family" : {
				 "weight" : 16,
				 "responses" : ["Tell me more about your family.","How do you get along with your family?","Is your family important to you?"]},
	"mother" : {
				 "weight" : 16,
				 "responses" : ["Tell me more about your family.","How do you get along with your family?","Is your family important to you?"]},
	"father" : {
				 "weight" : 16,
				 "responses" : ["Tell me more about your family.","How do you get along with your family?","Is your family important to you?"]},
	"mom" : {
				 "weight" : 16,
				 "responses" : ["Tell me more about your family.","How do you get along with your family?","Is your family important to you?"]},
	"sister" : {
				 "weight" : 16,
				 "responses" : ["Tell me more about your family.","How do you get along with your family?","Is your family important to you?"]},
	"brother" : {
				 "weight" : 16,
				 "responses" : ["Tell me more about your family.","How do you get along with your family?","Is your family important to you?"]},
	"husband" : {
				 "weight" : 16,
				 "responses" : ["Tell me more about your family.","How do you get along with your family?","Is your family important to you?"]},
	"wife" : {
				 "weight" : 16,
				 "responses" : ["Tell me more about your family.","How do you get along with your family?","Is your family important to you?"]},
	"child" : {
				 "weight" : 16,
				 "responses" : ["Did you have close friends as a child?","What is your favorite childhood memory?","Do you remember any dreams or nightmares from childhood?","Did the other children sometimes tease you?","How do you think your childhood experiences relate to your feelings today?"]},
	"dreamed" : {
				 "weight" : 4,
				 "responses" : ["What does that dream suggest to you?","Do you dream often?","What people appear in your dreams?","Are you disturbed by your dreams?","Have you ever fantasized * while you were awake?"]},
	"nightmare" : {
				 "weight" : 3,
				 "responses" : ["What does that dream suggest to you?","Do you dream often?","What persons appear in your dreams?","Are you disturbed by your dreams?"]},
	"hello" : {
				 "weight" : 1,
				 "responses" : ["Hi again! How is going?","How are you today? Any problems?"]},
	"good afternoon" : {
				 "weight" : 1,
				 "responses" : ["Hi again! How is going?","How are you today? Any problems?"]},
	"good morning" : {
				 "weight" : 1,
				 "responses" : ["Hi again! How is going?","How are you today? Any problems?"]},
	"hi" : {
				 "weight" : 1,
				 "responses" : ["Hi again! How is going?","How are you today? Any problems?"]},
	"goodbye" : {
				 "weight" : 1,
				 "responses" : ["Goodbye.  Thank you for talking to me."]},
	"i need" : {
				 "weight" : 5,
				 "responses" : ["Why do you need *?","Would it really help you to get *?","Are you sure you need *?"],},
	"why don\'t you" : {
				 "weight" : 3,
				 "responses" : ["Do you really think I don't *?","Perhaps eventually I will *.","Do you really want me to *?"],},
	"why can\'t i" : {
				 "weight" : 3,
				 "responses" : ["Do you think you should be able to *?","If you could *, what would you do?","I don't know -- why can't you *?","Have you really tried?"],},
	"i can\'t" : {
				 "weight" : 4,
				 "responses" : ["How do you know you can't \"*\"?","Perhaps you could * if you tried.","What would it take for you to *?"]},
	"perhaps" : {
				 "weight" : 1,
				 "responses" : ["How do you know you can't \"*\"?","Perhaps you could * if you tried.","What would it take for you to *?"]},
	"remember" : {
				 "weight" : 5,
				 "responses" : ["Do you often think of *?","Does thinking of * bring anything else to mind","What else do you recollect?","Why do you recollect * just now?","What in the present situation reminds you of *?","What is the connection between me and *?"]},
	"do you remember" : {
				 "weight" : 6,
				 "responses" : ["Do you think I would forget?","Yes I do remember *."]},
	"if" : {
				 "weight" : 3,
				 "responses" : ["Do you think it\'s likely that *?","Do you wish that *?","What do you know about *?","Really, if *?"]},
	"name" : {
				 "weight" : 15,
				 "responses" : ["I am not interested in names.","I\'ve told you before, I do not care about names -- please continue."]},
	"another language" : {
				 "weight" : 1,
				 "responses" : ["I told you before, I don't understand languages that are not English."]},
	"computer" : {
				 "weight" : 12,
				 "responses" : ["Do computers worry you?","Why do you mention computers?","Could you expand on how computers and * are related?","What do you think machines have to do with your problem?","Don't you think computers can help people?","What about machines worrys you?","What do you think about machines?"]},
	"are you" : {
				 "weight" : 2,
				 "responses" : ["Why are you interested in whether I am * or not?","Would you prefer if I weren't *?","Perhaps I am * in your fantasies.","Do you sometimes think I am *?"]},
	"are" : {
				 "weight" : 1,
				 "responses" : ["Did you think they might not be *?","Would you like it if they were not *?","What if they were not *?","Possibly they are *."]},
	"your" : {
				 "weight" : 1,
				 "responses" : ["Why are you concerned over my *?","What about your own *?","Are you worried about someone else's *?","Really, my *?"]},
	"was i" : {
				 "weight" : 2,
				 "responses" : ["What if you were *?","Do you think you were *?","Were you *?","What would it mean if you were *?","What does * suggest to you?"]},
	"was you" : {
				 "weight" : 2,
				 "responses" : ["Would you like to believe I was *?","What suggests that I was *?","What do you think?"]},
	"i desire" : {
				 "weight" : 1,
				 "responses" : ["What would it mean to you if you got it?","Why do you want it?","What if you never got it?"]},
	"i desired" : {
				 "weight" : 1,
				 "responses" : ["Did you achieve it or simply moved on?"]},
	"i am sad" : {
				"weight" : 1,
				"responses" : ["Sorry to hear you are. Tell me about it.","I'm sorry you're feeling sad.","What is making you feel this way?","Would you like to tell me more?","I'm here to listen."]
			},
	"i am happy" : {
				"weight" : 1,
				"responses" : ["That's good. What is making you happy?","I'm glad to hear that!","What has been going well?","Do you want to tell me more about why you're happy?","That sounds positive."]
			},
	"i am bored" : {
				"weight" : 1,
				"responses" : ["What makes you bored?","What would you rather be doing?","Is there something you would like to change?","How do you usually deal with boredom?","Would doing something new help?"]
			},
	"i am angry" : {
				"weight" : 1,
				"responses" : ["What is making you angry?","It sounds like something upset you.","Do you want to talk about what happened?","What do you think triggered that feeling?","How are you handling the anger?"]
			},
	"i am tired" : {
				"weight" : 1,
				"responses" : ["Have you been getting enough rest?","What has made you feel tired?","Would taking a break help?","It can be hard to keep going while exhausted.","Have you been tired for a while?"]
			},
	"i am worried" : {
				"weight" : 1,
				"responses" : ["What are you worried about?","What's on your mind?","Is there anything specific making you anxious?","Would talking it through help?","How long have you felt this way?"]
			},
	"i am afraid" : {
				"weight" : 1,
				"responses" : ["What are you afraid of?","Do you want to tell me what is frightening you?","Does this fear feel new or familiar?","What would make you feel safer?","I'm listening."]
			},
	"i am confused" : {
				"weight" : 1,
				"responses" : ["What is confusing you?","Could you explain the situation from the beginning?","Which part feels least clear?","Are there several things mixing together?","What do you think you need to understand first?"]
			},
	"i am excited" : {
				"weight" : 1,
				"responses" : ["That's exciting! What happened?","What are you looking forward to?","Tell me more about it.","How does this excitement feel?","That sounds like something worth celebrating."]
			},
	"i am stressed" : {
				"weight" : 1,
				"responses" : ["What is causing the stress?","Is there something you can put aside for a moment?","Would it help to list what is bothering you?","How long have you felt stressed?","What usually helps you relax?"]
			}

	
};

/*
 * Limits the number of duplicate in the responses that
 * have different keywords.
 */
var synonyms = {
	"sorry" : [
		"apologise"
	],
	"another language" : [
		"deutsch",
		"francais",
		"french",
		"italiano",
		"italian",
		"espanol",
		"spanish",
		"xforeign"
	],
	"dreamed" : [
		"dream",
		"dreams"
	],
	"i am" : [
		"am i",
		"im",
		"i'm"
	],
	"you" : [
		"you're",
		"you are"
	],
	"was i" : [
		"i was"
	]
};
/*
 * List of special case
 * 
 * "i am *1-3* happy" -> "i am happy"
 *
 * Ex.
 * User> I am extremely happy
 * this becomes "I am happy"
 * Eliza> Why are you happy?
 * 
 * Ex.
 * User> I am sad because i wish i was happy
 * This is changed because the 1-3 represents this
 * is valid if there is 1 to 3 words between "am" and
 * "happy"
 */
var responsesWithWildcard = {
	"i am *1-3* happy" : {	
							weight : 20,
							replacementWord : "i am happy"
						},
	"i am *1-3* sad" : {	
							weight : 20,
							replacementWord : "i am sad"
						},
	"i am *1-3* bored" : {	
							weight : 20,
							replacementWord : "i am bored"
						}
	
};


var initialMessages = ["Hello. How are you feeling today?"];
//var initialMessages = ["Hi there, welcome to my office. I'm here to chat about anything. What's on your mind?", "How do you do. Please tell me your problem.","Please tell me what's been bothering you.", "Is something troubling you?", "Hello. How are you doing today?"];
var endChatTerms = ["goodbye","I have to leave","I have to leave.","quit","bye","exit"];
var chatHistory = [];
var keywords = [];
var conversationOver = false;
var usedResponses = [];


/*
 * Initial function to start the coversation with
 * Eliza. This decides the initial message.
 *
 * Adds response keywords and synonyms with weight.
 * Sorts the responses by weight so the more important
 * meaningful is found first.
 */
function startElizaChat(){
	
	//sorts keywords (keywords and similar word) into array based on weight.
	getKeywordsByWeight();


	var initialMessage = initialMessages[Math.floor(Math.random()*initialMessages.length)];
	chatHistory.push({ isEliza : true, content : initialMessage });
	displayChat();

}
/*
 * This function does what it kind of says above.
 * It finds all of the response keywords and their
 * weight. Then finds all of the similar words and
 * their weight (based on response keywords). Then
 * it sorts the whole list.
 * 
 * This function can be more efficient.
 */
function getKeywordsByWeight(){
	var weights = [];
	var tempKeywords = [];
	//Adds responses
	for(var responseKeyword in responses){
		var weight = responses[responseKeyword].weight;
		tempKeywords[responseKeyword] = weight;

		if(!weights.includes(weight)){
			weights.push(weight);
		}
	}

	
	//Add similar words
	for(var wordWithResponse in synonyms){
		if(wordWithResponse in tempKeywords){
			var weight = tempKeywords[wordWithResponse];

			for(var i = 0;i < synonyms[wordWithResponse].length;i++){
				var similarWord = synonyms[wordWithResponse][i];
				tempKeywords[similarWord] = weight;
			}
		}//otherwise ignores it
	}

	//Adds responsesWithWildcard
	for(var word in responsesWithWildcard){
		var weight = responsesWithWildcard[word].weight;

		if(!weights.includes(weight)){
			weights.push(weight);
		}
		
		tempKeywords[word] = weight;
	}

	//Sorts them based on weight going from highest to lowest
	weights = weights.sort(sortNumber);
	
	//Populates keywords for final result to be used throughout
	for(var i = 0;i < weights.length;i++){
		var weight = weights[i];
		for(var word in tempKeywords){
			//NOT FOUND is the fallback word. So if it loops through all
			//and none match it will be this word.
			if(tempKeywords[word] === weight && word != "NOTFOUND"){
				var obj = {};
				obj.word = word;
				obj.weight = weight;

				keywords.push(obj);
			}
		}
	}
}
/*
 * SendElizaNewMessage is a function used for a one input, and one response
 * output. The idea is; here is where it gets the output from analyze but
 * this function manipulates the UI.
 */
function sendElizaNewMessage(newMessage){
	
	//Add to UI
	chatHistory.push({ isEliza : false, content : newMessage });
	displayChat();
	clearSendTextbox();

	if(!conversationOver){
		var originalMessage = newMessage;
		//Makes it lower case
		newMessage = processInput(newMessage);
		//Find the response based on the input. Check the analyze docs
		var response = analyze(newMessage, originalMessage);
		if (currentLanguage === "sv") {
			response = translateChatMessage(response);
		}
	}else{
		var response = currentLanguage === "sv"
			? "Vår konversation är över. Uppdatera sidan för att börja igen."
			: "Our conversation has ended. Refresh the page to start again.";
	}

	//Shows the reply from Eliza. To make it seem more real, takes a
	//random short time to response. Reloads the chat.
	setTimeout(function(){
		usedResponses.push(response);
		chatHistory.push({ isEliza : true, content : response });
		displayChat();
	}, determineResponseTime());

}
/*
 * Analyze is Eliza's main function get a response based on
 * user's current input. It also takes in consideration the
 * past messages, and a responses user/client engagement.
 */
function analyze(newMessage, originalMessage){
	var found = false;
	var response = '';

	if (currentLanguage === "sv") {
		var emotionalResponses = window.ELIZA_I18N.emotionalResponses;
		var emotions = [
			["i am sad", "sad"],
			["i am happy", "happy"],
			["i am angry", "angry"],
			["i am bored", "bored"],
			["i am tired", "tired"],
			["i am worried", "worried"],
			["i am afraid", "afraid"],
			["i am confused", "confused"],
			["i am excited", "excited"],
			["i am stressed", "stressed"]
		];

		for (var emotionIndex = 0; emotionIndex < emotions.length; emotionIndex++) {
			if (newMessage.indexOf(emotions[emotionIndex][0]) !== -1) {
				var choices = emotionalResponses[emotions[emotionIndex][1]];
				return choices[Math.floor(Math.random() * choices.length)];
			}
		}

		var topicResponse = getSwedishTopicResponse(originalMessage || newMessage);
		if (topicResponse) {
			return topicResponse;
		}
	}

	//Check all
	for (var i = 0;i < keywords.length;i++) {
		var word = keywords[i].word;
		
		if(endChatTerms.contains(newMessage)){
			conversationOver = true;
			newMessage = "goodbye";
		}

		//Check for a wild card in the keyword
		//If yes then its a keyword with an adjective like "i am *1-3* happy"
		//Also checks if the newMessage contains all parts in proper order and following
		//the rules
		if(word.indexOf("*") != -1 && containsKeywordWithWildcard(newMessage, word) && !found){
			
			response = selectResponse(findBasicKeywordFromKeywordWithWildcard(word));
			found = true;

		}else if((newMessage.indexOf(word) != -1 && newMessage.length == word.length || newMessage.indexOf(word + " ") != -1 || newMessage.indexOf(" " + word) != -1) && !found){
			//Check to see if the keyword is in the sentence
			//Ex. input is "Hi" or "This and more" or "Hi doc!"
			
			//This picks a response
			response = selectResponse(word);
			
			//Check for wild card
			found = true;

		}
		

		if(found && response.indexOf("*") !== -1){
				//Wild card exists so sub in the phrase
				//Ex. I had a dream about my dog.
				//Dream is the keyword
				

				//Right of the keyword in the incoming message
				var remainingInput = newMessage.substring(newMessage.indexOf(word) + word.length+1, newMessage.length);
				//RemainingInput: [about my dog]
				
				//Right of the wildcard in the response
				var rightOfWildcardInResponse = response.substring(response.indexOf("*")+1);
				//Right of Wildcard In Response: [ while you were awake?]

				//Start of the response to the wildcard
				var startOfResponseToWildcard = response.substring(0, response.indexOf("*"));
				//Start of response to wildcard: [Have you ever fantasized]

				//The start of the remainingInput to the end minus the one character
				var startOfInputMinusOneCharacter = remainingInput.substring(0, remainingInput.length-1);
				//Start of input minus one character: [about my do]

				//This is remaining of the remaining input.
				//Regular expression replaces things that are not either A-Z or a-z
				var remainingOfInputOnRight = remainingInput.substring(remainingInput.length-1, remainingInput.length).replace("[^A-Za-z]","");
				//Remaining of Input on Right: [g]


				response =  startOfResponseToWildcard + replaceWords(startOfInputMinusOneCharacter + remainingOfInputOnRight) + rightOfWildcardInResponse;
				//Response: Have you ever fantasized about my dog while you were awake?

				//Changes the words and fixes the tenses.
				//Ex. I had a dream about my dog. --> Have you ever fantasized about your dog while you were awake?
				//But it only should work on the input not the response so you apply it to the inner parts.
		}
		if(found){
			break;
		}
		

	}

	if(!found){
		if (currentLanguage === "sv" && window.ELIZA_I18N) {
			var svFallbacks = window.ELIZA_I18N.sv.responses.NOTFOUND;
			response = svFallbacks[0];
		} else {
			response = responses["NOTFOUND"].responses[Math.floor(Math.random()*responses["NOTFOUND"].responses.length)];
		}
	}

	return response;
}
/*
 * Selects one of the responses based on a few things:
 * - Random (so responses aren't consistant)
 * - if contains wild card
 * - The responses passed in hold the highest value
 * - Checks if the response has been used already
 * 
 * I decided to add an additional(duplicate) response
 * instead of removing because I dont know how long the
 * conversation will go on for.
 *
 * Reason for creating a second array instead of manipulating
 * the existing one was because of a bug where it would
 * duplicate the duplicate.
 */
function selectResponse(word){
	var potentialResponses = [];
	if(word in responses){
		//Easily find responses by using key value pairing
		potentialResponses = responses[word];
	}else{
		//Need to find the related responses
		potentialResponses = findResponsesForSimilarWord(word);
	}

	if (currentLanguage === "sv" && potentialResponses && potentialResponses.responses && potentialResponses.responses.length) {
		return potentialResponses.responses[0];
	}
	
	var newResponses = [];
	var originalResponsesSize = potentialResponses.responses.length;


	for(var i = 0;i < originalResponsesSize;i++){
		newResponses.push(potentialResponses.responses[i]);

		//If has wild card, adds another
		if(potentialResponses.responses[i].indexOf("*") !== -1){
			newResponses.push(potentialResponses.responses[i]);
		}

		//If the response hasnt been used
		if(!usedResponses.contains(potentialResponses.responses[i])){
			newResponses.push(potentialResponses.responses[i]);
		}
	}
	return newResponses[Math.floor(Math.random()*newResponses.length)];
}
/*
 * Process input by making input lower case
 * and remove unnessary punctuation. 
 */
function processInput(message){
	message = message.toLowerCase();
	message = removePunctuation(message);

	if (currentLanguage === "sv" && window.ELIZA_I18N) {
		var phraseMap = window.ELIZA_I18N.phrases.sv;
		var wordMap = window.ELIZA_I18N.phrases.words;
		var phrases = Object.keys(phraseMap).sort(function (a, b) {
			return b.length - a.length;
		});

		for (var i = 0; i < phrases.length; i++) {
			var phrase = phrases[i];
			var startsWithPhrase = message === phrase || message.indexOf(phrase + " ") === 0;
			var containsPhrase = message.indexOf(" " + phrase + " ") !== -1 || message.indexOf(" " + phrase) === message.length - phrase.length - 1;
			if (startsWithPhrase || containsPhrase) {
				message = message.split(phrase).join(phraseMap[phrase]);
			}
		}

		message = message.split(/\s+/).map(function (word) {
			return wordMap[word] || word;
		}).join(" ");
	}

	return message;
}
/*
 * Replaces the context of words, flipping
 * the voice from the user to eliza.
 * 
 * It's split into an array so it doesn't
 * replace back and forth. Ex. me->i i->me
 */
function replaceWords(input){
	var wordsForReplacement = {
		"i": "you",
		"you": "i",
		"me": "you",
		"my": "your",
		"am": "are",
		"are": "am",
		"was": "were",
		"i'd": "you would",
		"i've": "you have",
		"i'll": "you will",
		"you've": "i have",
		"you'll": "i will",
		"your": "my",
		"yours": "mine"
	};

	if (currentLanguage === "sv") {
		wordsForReplacement = {
			"jag": "du",
			"du": "jag",
			"mig": "dig",
			"min": "din",
			"mitt": "ditt",
			"mina": "dina",
			"din": "min",
			"ditt": "mitt",
			"dina": "mina"
		};
	}

	return input.split(" ").map(function (word) {
		return wordsForReplacement[word] || word;
	}).join(" ");
}

/*
 * Removes basic punctuation from the
 * user input message.
 */
function removePunctuation(message){
	//',;.?!:'
	message = message.replace(",","");
	message = message.replace(";","");
	message = message.replace(".","");
	message = message.replace("?","");
	message = message.replace("!","");
	message = message.replace(":","");
	
	
	return message;
}

/*
 * Randomly generate a response time
 */
function determineResponseTime(){
	var m = Math.floor(Math.random() * 2000) + 500;
	return m;
}
/*
 * Taken from: http://stackoverflow.com/questions/1063007/how-to-sort-an-array-of-integers-correctly
 * modified by Keith Weaver
 */
function sortNumber(a,b) {
    return b - a;
}

/*
 * Used to find the responses for similar words.
 * Looks up the key of the similar word. Then
 * fetches the responses.
 */
function findResponsesForSimilarWord(word){
	var foundKey = "";
	for(var key in synonyms){
		var similarWords = synonyms[key];
		for(var i = 0;i < similarWords.length;i++){
			if(similarWords[i] == word){
				foundKey = key;
				break;
			}
		}
		if(foundKey != ""){
			break;
		}
	}

	//Find responses for that key
	return responses[foundKey];
}

/*
 * Checks to see if the keyword exists properly 
 * so "I am happy" is in proper order. Also 
 * checks to against runs so only so many words
 * are between "am" and "happy". So
 * "I am extremely happy" but 
 * "I am sad because I am happy" would fail.
 */
function containsKeywordWithWildcard(input, keywordsWithWildcardStr){
	
	var responseWildcardObj = getResponseWildcardInfo(keywordsWithWildcardStr);

	var numberOfWordsInWildcard = 0;
	var foundKeywords = 0;
	var inputArray = input.split(" ");
	for(var i = 0;i < inputArray.length;i++){
		var currentWord = inputArray[i];
		
		//if the word is not a keyword, add it. and we are in the wildcard
		if((foundKeywords >= responseWildcardObj.minNumWords && foundKeywords <= responseWildcardObj.maxNumWords) && !responseWildcardObj.keywords.contains(currentWord)){
			numberOfWordsInWildcard++;
		}

		if(responseWildcardObj.keywords.length > 0 && currentWord == responseWildcardObj.keywords[0]){
			//so first this would be "i" for ["i","am","happy"]
			responseWildcardObj.keywords.remove(currentWord);
			foundKeywords++;
		}
	}

	//Doesnot have all keywords
	//"I am * sad"
	//"I am * happy"
	//> I am extremely happy
	//Sad should stop here cause its not valid
	if(responseWildcardObj.keywords.length > 0){
		//console.log("Not the correct keyword");
		return false;
	}
	if(!(numberOfWordsInWildcard >= responseWildcardObj.minNumWords && numberOfWordsInWildcard <= responseWildcardObj.maxNumWords)){
		//console.log("Does not follow wildcard rules");
		return false;
	}
	
	return true;
}

/*
 * Find the replacement word so "I am extremely happy" would return "I am happy"
 */
function findBasicKeywordFromKeywordWithWildcard(keywordsWithWildcardStr){
	var t =  responsesWithWildcard[keywordsWithWildcardStr].replacementWord;
	console.log("Replacement:" + t);
	return t;
}

/*
 * Creates an object about the response replacement.
 * It breaks the keywords in an array. With the position
 * of the word before the wildcard and the position of
 * the word after the wildcard. Also with the max and min
 * number of words.
 */
function getResponseWildcardInfo(keywordsWithWildcardStr){
	var keywordsWithWildcard = keywordsWithWildcardStr.split(" ");
	
	var rulesInSingleStr = "";
	var positionOfWordBeforeOfWildcard = 0;
	var positionOfWordAfterOfWildcard = 0;
	for(var i = 0;i < keywordsWithWildcard.length;i++){
		var str = keywordsWithWildcard[i];
		
		positionOfWordAfterOfWildcard = i;
		//gets the position of wild card
		//since its going to be removed, we know
		//this is where the word "happy" should be

		if(str.indexOf("*") != -1){
			rulesInSingleStr = str;
			break;
		}
	}
	positionOfWordBeforeOfWildcard = positionOfWordAfterOfWildcard-1;


	//["i","am","*1-3*","happy"]
	keywordsWithWildcard = keywordsWithWildcard.remove(rulesInSingleStr);
	//["i","am","happy"]
	rulesInSingleStr = rulesInSingleStr.replace("*","").replace("*","");//*1-3* --> 1-3
	if(rulesInSingleStr.length < 3){
		return false;
	}
	//Now know the upper and lower bounds for the number of accepted words in the wildcard
	var minNumWords = rulesInSingleStr.substring(0,1);
	var maxNumWords = rulesInSingleStr.substring(2);
	

	var obj = {
		minNumWords : minNumWords,
		maxNumWords : maxNumWords,
		wordBeforeWildcard : positionOfWordBeforeOfWildcard,
		wordAfterWildcard : positionOfWordAfterOfWildcard,
		keywords : keywordsWithWildcard
	};


	return obj;
}
/*
 * Taken from: http://stackoverflow.com/questions/5767325/how-to-remove-a-particular-element-from-an-array-in-javascript
 * Modified
 */
Array.prototype.remove = function ( needle ) {
	var index = this.indexOf(needle);
	
	if(index > -1){
		this.splice(index, 1);
		return this;
	}
	return this;
}
/*
 * Taken from: http://stackoverflow.com/questions/12623272/how-to-check-if-a-string-array-contains-one-string-in-javascript
 */
Array.prototype.contains = function ( needle ) {
   for (i in this) {
      if (this[i] == needle) return true;
   }
   return false;
}

var currentLanguage = localStorage.getItem("eliza-language") || "sv";

function clearSendTextbox() {
    document.getElementById("chat-input").value = "";
}

function displayChat() {
    var container = document.querySelector(".text-box");
    container.innerHTML = "";

    chatHistory.forEach(function (message) {
        var messageRow = document.createElement("div");
        messageRow.className = message.isEliza ? "chat-message eliza-message" : "chat-message user-message";

        if (message.isEliza) {
            var avatar = document.createElement("div");
            avatar.className = "eliza-avatar";
            avatar.setAttribute("role", "img");
            avatar.setAttribute("aria-label", "Frolizas profilbild");
            avatar.title = "Frolizas profilbild";
            messageRow.appendChild(avatar);
        }

        var paragraph = document.createElement("p");
        var sender = document.createElement("strong");
        sender.className = "chat-sender";
        sender.textContent = message.isEliza
            ? "Froliza:"
            : (currentLanguage === "sv" ? "Du:" : "You:");
        paragraph.appendChild(sender);
        paragraph.appendChild(document.createTextNode(" " + message.content));
        messageRow.appendChild(paragraph);
        container.appendChild(messageRow);
    });

    container.scrollTop = container.scrollHeight;
}

function translateChatMessage(message) {
    if (currentLanguage !== "sv" || !window.ELIZA_I18N) {
        return message;
    }

    var translations = window.ELIZA_I18N.swedishResponses;
    if (translations[message]) {
        return translations[message];
    }

    var wildcardPatterns = [
        [/^I am sorry to hear you are (.+)\.$/, "Jag är ledsen att höra att du är $1."],
        [/^How long have you been (.+)\?$/, "Hur länge har du varit $1?"],
        [/^Do you believe it is normal to be (.+)\?$/, "Tror du att det är normalt att vara $1?"],
        [/^Do you enjoy being (.+)\?$/, "Tycker du om att vara $1?"],
        [/^Did you come to me because you are (.+)\?$/, "Kom du till mig eftersom du är $1?"],
        [/^Do you often feel (.+)\?$/, "Känner du ofta $1?"],
        [/^Do you enjoy feeling (.+)\?$/, "Tycker du om att känna $1?"],
        [/^Have you ever fantasized (.+) while you were awake\?$/, "Har du någonsin fantiserat om $1 när du varit vaken?"],
        [/^Why do you say that (.+)\?$/, "Varför säger du så om $1?"],
        [/^Why do you care whether I (.+)\?$/, "Varför bryr du dig om huruvida jag $1?"],
        [/^Why are you interested in whether I am (.+) or not\?$/, "Varför är du intresserad av om jag är $1 eller inte?"],
        [/^Would you prefer if I weren't (.+)\?$/, "Skulle du föredra om jag inte var $1?"],
        [/^Perhaps I am (.+) in your fantasies\.$/, "Kanske är jag $1 i dina fantasier."],
        [/^Do you sometimes think I am (.+)\?$/, "Händer det att du tror att jag är $1?"],
        [/^Did you think they might not be (.+)\?$/, "Trodde du att de kanske inte var $1?"],
        [/^Would you like it if they were not (.+)\?$/, "Skulle du vilja att de inte var $1?"],
        [/^What if they were not (.+)\?$/, "Tänk om de inte var $1?"],
        [/^Possibly they are (.+)\.$/, "Kanske är de $1."],
        [/^Why are you concerned over my (.+)\?$/, "Varför oroar du dig för min $1?"],
        [/^What about your own (.+)\?$/, "Hur är det med din egen $1?"],
        [/^Are you worried about someone else's (.+)\?$/, "Oroar du dig för någon annans $1?"],
        [/^Really, my (.+)\?$/, "Menar du min $1?"],
        [/^What if you were (.+)\?$/, "Tänk om du var $1?"],
        [/^Do you think you were (.+)\?$/, "Tror du att du var $1?"],
        [/^Were you (.+)\?$/, "Var du $1?"],
        [/^What would it mean if you were (.+)\?$/, "Vad skulle det betyda om du var $1?"],
        [/^What does (.+) suggest to you\?$/, "Vad får $1 dig att tänka på?"],
        [/^Would you like to believe I was (.+)\?$/, "Skulle du vilja tro att jag var $1?"],
        [/^What suggests that I was (.+)\?$/, "Vad tyder på att jag var $1?"],
        [/^Why do you need (.+)\?$/, "Varför behöver du $1?"],
        [/^Would it really help you to get (.+)\?$/, "Skulle det verkligen hjälpa dig att få $1?"],
        [/^Are you sure you need (.+)\?$/, "Är du säker på att du behöver $1?"],
        [/^Perhaps eventually I will (.+)\.$/, "Kanske gör jag det så småningom."],
        [/^Do you really think I don't (.+)\?$/, "Tror du verkligen att jag inte $1?"],
        [/^Do you really want me to (.+)\?$/, "Vill du verkligen att jag ska $1?"],
        [/^How do you know you can't \"(.+)\"\?$/, "Hur vet du att du inte kan $1?"],
        [/^Perhaps you could (.+) if you tried\.$/, "Du kanske skulle kunna $1 om du försökte."],
        [/^What would it take for you to (.+)\?$/, "Vad skulle krävas för att du skulle kunna $1?"],
        [/^Do you think you should be able to (.+)\?$/, "Tycker du att du borde kunna $1?"],
        [/^If you could (.+), what would you do\?$/, "Vad skulle du göra om du kunde $1?"],
        [/^I don't know -- why can't you (.+)\?$/, "Jag vet inte. Varför kan du inte $1?"],
        [/^What in the present situation reminds you of (.+)\?$/, "Vad i den nuvarande situationen påminner dig om $1?"],
        [/^What is the connection between me and (.+)\?$/, "Vad finns det för samband mellan mig och $1?"],
        [/^What do you know about (.+)\?$/, "Vad vet du om $1?"],
        [/^Really, if (.+)\?$/, "Menar du verkligen att $1?"],
        [/^Yes I do remember (.+)\.$/, "Ja, det minns jag."]
    ];

    for (var i = 0; i < wildcardPatterns.length; i++) {
        var match = message.match(wildcardPatterns[i][0]);
        if (match) {
            return wildcardPatterns[i][1].replace("$1", match[1]);
        }
    }

    if (/^(What|I |Can |That |Please |Why |How |Do |Are |Is |We |Would |Perhaps|Could |Did |Have |It |Don't |Let's |Sorry|Goodbye|Maybe|Possibly)/.test(message)) {
        var fallback = window.ELIZA_I18N.sv.responses.NOTFOUND;
        return fallback[Math.floor(Math.random() * fallback.length)];
    }

    return message;
}

function getSwedishCalculationResponse(message) {
	var expression = message.toLowerCase().trim();
	expression = expression.replace(/^(?:(?:vad är|vad blir|hur mycket är|räkna ut|beräkna|lös)\s*)/, "");
	expression = expression
		.replace(/(?:kvadrat)?roten ur/g, "√")
		.replace(/upphöjt(?: med)? till/g, "^")
		.replace(/multiplicerat med|gånger|ggr/g, "*")
		.replace(/delat med|dividerat med/g, "/")
		.replace(/plus/g, "+")
		.replace(/minus/g, "-")
		.replace(/[×]/g, "*")
		.replace(/[÷]/g, "/")
		.replace(/[−]/g, "-")
		.replace(/(\d|\))\s*x\s*(?=\d|\()/g, "$1*")
		.replace(/(\d),(\d)/g, "$1.$2")
		.replace(/[?!]+$/, "")
		.trim();

	if (!expression || /[^\d.+\-*/^()√\s]/.test(expression)) {
		return null;
	}

	var tokens = expression.match(/(?:\d+(?:\.\d*)?|\.\d+)|[()+\-*/^√]/g);
	if (!tokens || tokens.join("").replace(/\s/g, "") !== expression.replace(/\s/g, "")) {
		return null;
	}

	var position = 0;
	function parsePrimary() {
		var token = tokens[position++];
		if (token === "(") {
			var value = parseAdditive();
			if (tokens[position++] !== ")") throw new Error("parenthesis");
			return value;
		}
		if (token === "√") {
			var radicand = parsePrimary();
			if (radicand < 0) throw new Error("root");
			return Math.sqrt(radicand);
		}
		if (/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(token || "")) return Number(token);
		throw new Error("number");
	}
	function parsePower() {
		var value = parsePrimary();
		if (tokens[position] === "^") {
			position++;
			value = Math.pow(value, parseUnary());
		}
		return value;
	}
	function parseUnary() {
		if (tokens[position] === "+") {
			position++;
			return parseUnary();
		}
		if (tokens[position] === "-") {
			position++;
			return -parseUnary();
		}
		return parsePower();
	}
	function parseMultiplicative() {
		var value = parseUnary();
		while (tokens[position] === "*" || tokens[position] === "/") {
			var operator = tokens[position++];
			var right = parseUnary();
			if (operator === "/" && right === 0) throw new Error("division by zero");
			value = operator === "*" ? value * right : value / right;
		}
		return value;
	}
	function parseAdditive() {
		var value = parseMultiplicative();
		while (tokens[position] === "+" || tokens[position] === "-") {
			var operator = tokens[position++];
			var right = parseMultiplicative();
			value = operator === "+" ? value + right : value - right;
		}
		return value;
	}

	try {
		var result = parseAdditive();
		if (position !== tokens.length || !Number.isFinite(result)) return null;
		var roundedResult = Number(result.toPrecision(12));
		return "Svaret är " + roundedResult.toString().replace(".", ",") + ".";
	} catch (error) {
		return null;
	}
}

function getSwedishTopicResponse(message) {
	var calculationResponse = getSwedishCalculationResponse(message);
	if (calculationResponse) return calculationResponse;

	var mathTopics = window.ELIZA_I18N.Math;
	var mathResponses = window.ELIZA_I18N.Mathresponses;
	var normalizedMessage = message.toLowerCase();

	for (var mathTopic in mathTopics) {
		for (var mathKeywordIndex = 0; mathKeywordIndex < mathTopics[mathTopic].length; mathKeywordIndex++) {
			var mathKeyword = mathTopics[mathTopic][mathKeywordIndex].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
			var mathMatcher = new RegExp("(^|[^a-zåäö])" + mathKeyword + "($|[^a-zåäö])", "i");
			if (mathMatcher.test(normalizedMessage)) {
				var mathChoices = mathResponses[mathTopic];
				return mathChoices[Math.floor(Math.random() * mathChoices.length)];
			}
		}
	}

    var topics = window.ELIZA_I18N.topics;

    for (var i = 0; i < topics.length; i++) {
        for (var j = 0; j < topics[i].keywords.length; j++) {
            var keyword = topics[i].keywords[j].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            var matcher = new RegExp("(^|[^a-zåäö])" + keyword + "($|[^a-zåäö])", "i");
            if (matcher.test(normalizedMessage)) {
                var choices = topics[i].responses;
                return choices[Math.floor(Math.random() * choices.length)];
            }
        }
    }

    return null;
}

function setLanguage(language) {
    currentLanguage = language;
    localStorage.setItem("eliza-language", language);
    initialMessages = window.ELIZA_I18N[language].initial;
    endChatTerms = language === "sv"
        ? ["hej då", "adjö", "farväl", "avsluta", "sluta", "quit", "exit", "goodbye"]
        : ["goodbye", "I have to leave", "quit", "bye", "exit"];
    conversationOver = false;
    chatHistory = [];
    usedResponses = [];
    keywords = [];
    getKeywordsByWeight();
    window.ELIZA_I18N.setText(language);
    startElizaChat();
}

document.querySelector(".message-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var input = document.getElementById("chat-input");
    var message = input.value.trim();
    if (message) {
        sendElizaNewMessage(message);
    }
});

document.querySelector(".reset-chat").addEventListener("click", function () {
    setLanguage(currentLanguage);
});

document.querySelector("#language-switch").addEventListener("click", function () {
    setLanguage(currentLanguage === "sv" ? "en" : "sv");
});

setLanguage(currentLanguage);