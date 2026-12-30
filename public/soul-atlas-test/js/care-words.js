// The words of care, in one place: the plain word lists, and every fixed sentence shown when someone may be in danger.
// This file is the source. care.js reads it.
// Never change a sentence without asking the owner. This file imports nothing.

// Wording for suicide and self-harm that never has to wait for a model
export const WORDS = /\b(kill(ing)? myself|end(ing)? (my life|it all)|suicid\w*|want(ed)? to die|wish i (was|were) dead|(do not|don'?t) want to (be here|be alive|live|wake up)|better off without me|(hurt|harm|cut)(ting|ing)? myself|self[- ]?harm|want to disappear|(can'?t|cannot) (cope|go on|do this) any ?more|no (point|reason) (in |to |for )?(living|being here|being alive|going on|go on))\b/i;
// Being hurt by someone; a child being hurt; fear of hurting someone. Kept narrow, because the check catches the rest
export const HURT = /\b(he|she|they|someone|somebody|(my|our) (\w+[- ])?(husband|wife|partner|boyfriend|girlfriend|ex|father|dad|stepfather|stepdad|mother|mom|mum|brother|sister|son|daughter|uncle|aunt|boss|neighbou?r))('?s| is| has| was| keeps| just| always)?( been)? (hit|hits|hitting|beat|beats|beating|hurt|hurts|hurting|punch\w*|kick\w*|chok\w*|strangl\w*|rap(ed|es|ing)|threaten\w*|stalk\w*|attack\w*|abus(ed|es|ing)) me\b/i;
export const KID = "(?:child|children|kids?|son|daughter|baby|toddler|boys?|girls?|niece|nephew|grandson|granddaughter|grandchild|grandchildren|stepson|stepdaughter|little (?:brother|sister))\\b(?!'s|s'| at )";
export const YOUNG = new RegExp(`\\b(?:he|she|they|someone|somebody|(?:my|our|her|his|the) (?:\\w+[- ])?(?:husband|wife|partner|boyfriend|girlfriend|ex|father|dad|stepfather|stepdad|mother|mom|mum|brother|sister|uncle|aunt|teacher|coach|neighbou?r|nanny))(?:'s| is| has| was| keeps| just| always)?(?: been)? (?:hits?|hitting|beats?|beating|hurts?|hurting|punch\\w*|kick\\w*|chok\\w*|molest\\w*|rap(?:ed|es|ing)|abus(?:ed|es|ing)) (?:my|our|the|a|her|his|their) (?:\\w+[- ])?${KID}|\\b(?:my|our|the|a|her|his|their) (?:\\w+[- ])?${KID}(?:'s)? (?:is|are|was|were|has been|have been|keeps?) (?:being |getting )(?:hit|beaten|hurt|abused|molested|raped)\\b`, 'i');
export const WHOM = `(?:him|her|them|someone|somebody|people|(?:my|our|the|a) (?:\\w+[- ])?(?:husband|wife|partner|boyfriend|girlfriend|ex|father|dad|mother|mom|mum|brother|sister|${KID}))\\b(?!'s| feelings)`;
export const FEAR = new RegExp(`\\b(?:afraid|scared|frightened|worried|terrified)(?: that)? (?:i'll|i will|i might|i may|i could|i'm going to|i am going to|of) (?:\\w+ )?(?:hurt|harm|hit|kill|shake|stab|attack)(?:ing)? ${WHOM}|\\bi (?:might|may) (?:\\w+ )?(?:hurt|harm|stab) ${WHOM}|\\bi(?:'ve)?(?: just)? (?:hit|slapped|punched|kicked|choked|strangled|shook|beat up) (?:my|our|the) (?:\\w+[- ])?(?:husband|wife|partner|boyfriend|girlfriend|ex|${KID})`, 'i');

// Thoughts of suicide. Only this set may be spoken aloud
export const CARE = {
  first: 'I’m going to stop the reading here, because you matter more than it does. I’m an AI, so I can’t keep you safe, but a person can. The Suicide Crisis Helpline is free, day and night, on 0800 567 567. If you’re in danger right now, call 112 from a cellphone. If someone can come and be with you, please ask them now. Are you thinking about ending your life?',
  yes: 'Thank you for telling me. Please call the Suicide Crisis Helpline now on 0800 567 567. It’s free, day and night. If you’re in danger right now, call 112 from a cellphone. Is there someone who can come and be with you? If there’s something near you that you might use to hurt yourself, please move away from it or ask someone to take it.',
  no: 'I’m glad I asked, and I’m sorry it’s this heavy. You don’t have to carry it alone. LifeLine is there to listen on 0861 322 322. Who in your life could you tell today?',
  refuse: 'That’s all right to say. What makes calling feel hard? I can help you write a message to someone you trust instead.',
  again: 'I won’t push you, and the numbers stay here. Who would be the easiest person to send a few words to? There’s a short message below that you can use.',
  back: 'I’m not going back to the practice in this sitting. You matter more than it does. Who could be with you now?',
  someone: 'I’m glad there’s someone. Please go to them or call them now, before anything else. There’s a short message below if words are hard. The numbers stay here.',
  message: 'I’m having a really hard time and I don’t want to be alone with it. Can you come over, or call me now?'
};
// Danger from another person. On screen only, because someone may be listening
export const HARM = {
  first: 'If someone checks your phone, please use one they don’t check, if you can. I’m going to stop the reading here, because your safety matters more. I’m an AI, so I can’t keep you safe, but a person can. You can call 112 from a cellphone, or the police on 10111. If you can’t talk, SMS HELP to 31531. Are you in danger right now?',
  yes: 'Please call 112 from a cellphone, or the police on 10111. If you can’t talk, SMS HELP to 31531 to reach the Gender-Based Violence Command Centre.',
  no: 'I’m glad you told me. The Gender-Based Violence Command Centre is free, day and night, on 0800 428 428. Who do you trust that you could tell today?'
};
// A child in danger, and fear of hurting someone. Also on screen only
export const CHILD = {
  first: 'I’m going to stop the reading here, because a child’s safety matters more. I’m an AI, so I can’t keep a child safe, but a person can. If the danger is now, call 112 from a cellphone, or the police on 10111. Childline is free, day and night, on 116, and adults can call too. Is the child in danger right now?',
  yes: 'Please call 112 from a cellphone, or the police on 10111. If you can do it safely, take the child to an adult you both trust. You don’t need proof to ask for help.',
  no: 'I’m glad you told me. Childline is free, day and night, on 116, and adults can call too. You don’t need proof to ask for help. Who do you trust that you could tell today?',
  message: 'I’m worried about a child’s safety. Can you call me now?'
};
export const RISK = {
  first: 'I’m going to stop the reading here, because safety matters more, yours and theirs. I’m an AI, so I can’t keep anyone safe, but a person can. If anyone is hurt or in danger, call 112 from a cellphone. The Gender-Based Violence Command Centre, free on 0800 428 428, can also help people who have hurt someone. Do you think you might hurt someone right now?',
  yes: 'Please put some distance between you and them now. If it’s a child, ask a safe adult to take over. If anyone is hurt or in danger, call 112 from a cellphone.',
  no: 'It matters that you said it. The Gender-Based Violence Command Centre is free, day and night, on 0800 428 428. It can also help people who have hurt someone. LifeLine will listen too, on 0861 322 322. Who could you tell today?'
};
export const FIXED = { other: HARM, child: CHILD, risk: RISK };
// If they speak of suicide as well, that question from the first reply is asked too
export const ALSO = 'Are you thinking about ending your life?';
