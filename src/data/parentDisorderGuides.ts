import { ConditionId, Language } from '../types';

export interface HelpfulPhraseSwap {
  insteadOf: string;
  trySaying: string;
}

export interface ParentDisorderGuide {
  id: ConditionId;
  shortLabel: string;
  title: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  reassuranceTitle: string;
  reassuranceBody: string;
  dailySteps: string[];
  helpfulWords: HelpfulPhraseSwap[];
  schoolAndOpdNote: string;
  parentCareReminder: string;
}

export interface ParentDisorderSectionLabels {
  sectionTitle: string;
  sectionSub: string;
  dailyStepsTitle: string;
  helpfulWordsTitle: string;
  insteadOfHeading: string;
  trySayingHeading: string;
  schoolAndOpdTitle: string;
  parentCareTitle: string;
  printGuideCta: string;
  readClinicalCta: string;
  visitOpdCta: string;
  viewParentGuideFromCondition: string;
}

export const PARENT_DISORDER_IMAGES: Record<ConditionId, string> = {
  autism: `${import.meta.env.BASE_URL}src/assets/images/parent_guide_autism_1797058569472.jpg`,
  adhd: `${import.meta.env.BASE_URL}src/assets/images/parent_guide_adhd_1797058570873.jpg`,
  learning: `${import.meta.env.BASE_URL}src/assets/images/parent_guide_learning_1797058571784.jpg`,
  anxiety: `${import.meta.env.BASE_URL}src/assets/images/parent_guide_anxiety_1797058573947.jpg`,
  depression: `${import.meta.env.BASE_URL}src/assets/images/parent_guide_depression_1797058576590.jpg`,
  behaviour: `${import.meta.env.BASE_URL}src/assets/images/parent_guide_behaviour_1797058573121.jpg`,
};

export const PARENT_DISORDER_LABELS: Record<Language, ParentDisorderSectionLabels> = {
  en: {
    sectionTitle: 'Parent Guides by Child Psychiatry Condition',
    sectionSub:
      'Choose a condition below for compassionate, step-by-step home support, helpful everyday words, and gentle reminders for yourself as a parent.',
    dailyStepsTitle: 'What Helps Most at Home',
    helpfulWordsTitle: 'Helpful Words for Hard Moments',
    insteadOfHeading: 'Instead of saying…',
    trySayingHeading: 'Try saying…',
    schoolAndOpdTitle: 'Partnering with School & Our Child Psychiatry OPD',
    parentCareTitle: 'A Gentle Reminder for You',
    printGuideCta: 'Print this parent guide',
    readClinicalCta: 'Read full clinical details',
    visitOpdCta: 'Visit Child Psychiatry OPD',
    viewParentGuideFromCondition: 'Read empathetic Parent Guide for this condition',
  },
  hi: {
    sectionTitle: 'प्रत्येक बाल मनोरोग स्थिति के लिए माता-पिता की मार्गदर्शिका',
    sectionSub:
      'घर पर संवेदनशील और व्यावहारिक मदद, सही शब्दों के चुनाव और माता-पिता के लिए सहानुभूतिपूर्ण मार्गदर्शन के लिए नीचे कोई स्थिति चुनें।',
    dailyStepsTitle: 'घर पर सबसे अधिक क्या मदद करता है',
    helpfulWordsTitle: 'कठिन पलों में सहायक शब्द',
    insteadOfHeading: 'यह कहने के बजाय…',
    trySayingHeading: 'यह कहकर देखें…',
    schoolAndOpdTitle: 'स्कूल और हमारे बाल मनोरोग ओपीडी के साथ सहयोग',
    parentCareTitle: 'माता-पिता के लिए एक प्यार भरा संदेश',
    printGuideCta: 'यह मार्गदर्शिका प्रिंट करें',
    readClinicalCta: 'पूरी चिकित्सीय जानकारी पढ़ें',
    visitOpdCta: 'बाल मनोरोग ओपीडी आएं',
    viewParentGuideFromCondition: 'इस स्थिति के लिए माता-पिता की मार्गदर्शिका पढ़ें',
  },
  gu: {
    sectionTitle: 'દરેક બાળ મનોરોગ સ્થિતિ માટે માતા-પિતાની માર્ગદર્શિકા',
    sectionSub:
      'ઘરે પ્રેમાળ અને વ્યવહારુ મદદ, સહાયક શબ્દો અને માતા-પિતા માટે સહાનુભૂતિપૂર્ણ માર્ગદર્શન મેળવવા નીચેની કોઈપણ સ્થિતિ પસંદ કરો.',
    dailyStepsTitle: 'ઘરે સૌથી વધુ શું મદદ કરે છે',
    helpfulWordsTitle: 'મુશ્કેલ ક્ષણોમાં મદદરૂપ શબ્દો',
    insteadOfHeading: 'આ કહેવાને બદલે…',
    trySayingHeading: 'આ કહીને જુઓ…',
    schoolAndOpdTitle: 'શાળા અને અમારી બાળ મનોરોગ OPD સાથે સહકાર',
    parentCareTitle: 'માતા-પિતા માટે એક હૂંફાળો સંદેશ',
    printGuideCta: 'આ માર્ગદર્શિકા પ્રિન્ટ કરો',
    readClinicalCta: 'સંપૂર્ણ તબીબી માહિતી વાંચો',
    visitOpdCta: 'બાળ મનોરોગ OPD ની મુલાકાત લો',
    viewParentGuideFromCondition: 'આ સ્થિતિ માટે માતા-પિતાની માર્ગદર્શિકા વાંચો',
  },
};

export const PARENT_DISORDER_GUIDES: Record<
  Language,
  Record<ConditionId, ParentDisorderGuide>
> = {
  en: {
    autism: {
      id: 'autism',
      shortLabel: 'Autism (ASD)',
      title: 'Parent Guide: Supporting a Child with Autism Spectrum Disorder',
      image: PARENT_DISORDER_IMAGES.autism,
      imageAlt:
        'Indian mother sitting calmly at eye level with her young son using simple wooden picture routine cards together',
      imageCaption:
        'Sitting at eye level and using simple visual routine cards turns everyday transitions into calm moments of shared trust.',
      reassuranceTitle: 'First, take a breath—you did not cause this',
      reassuranceBody:
        'Hearing that your child may be on the autism spectrum can bring grief, worry, and endless questions. Your child’s brain simply experiences communication, senses, and routines differently. Your warmth, patience, and everyday play are already the strongest therapy they have.',
      dailySteps: [
        'Follow your child’s lead during 15 minutes of daily floor play—imitate their sounds or play with the toy they love to build joyful back-and-forth connection.',
        'Use simple picture schedules (brush → dress → breakfast → play) and give gentle 2-minute countdown warnings before changing activities.',
        'Speak in short, clear sentences paired with natural gestures or pointing; allow extra quiet seconds for your child to process and respond.',
        'Notice sensory triggers like loud pressure cookers, bright tube lights, or scratchy shirt tags, and offer a quiet cozy spot or soft headphones when overwhelmed.',
        'Celebrate every form of communication—pointing, guiding your hand, picture cards, or single words all count as real progress.',
      ],
      helpfulWords: [
        {
          insteadOf: '"Look at me right now and say it properly!"',
          trySaying: '"I see you pointing to water. Water! Here is your water."',
        },
        {
          insteadOf: '"Stop crying, it is just a small change."',
          trySaying: '"This noise feels very loud. Let us sit in our quiet spot until your body feels safe."',
        },
        {
          insteadOf: '"Why can’t you play like other children?"',
          trySaying: '"You lined up your cars so carefully—can I park this blue car next to yours?"',
        },
      ],
      schoolAndOpdNote:
        'Our Child Psychiatry OPD team—doctors, speech therapists, and occupational therapists—works directly with parents through Parent-Mediated Early Intervention so home becomes a gentle space for growth.',
      parentCareReminder:
        'Progress is measured against your own child’s yesterday—never against another child. Ask a trusted family member for a 30-minute break each week so your own energy stays steady.',
    },
    adhd: {
      id: 'adhd',
      shortLabel: 'ADHD',
      title: 'Parent Guide: Supporting a Child with ADHD',
      image: PARENT_DISORDER_IMAGES.adhd,
      imageAlt:
        'Indian father smiling warmly beside his 8-year-old son at a tidy wooden study desk with a sand timer and notebook',
      imageCaption:
        'Breaking study time into short visual steps with a calm parent nearby builds focus without evening battles.',
      reassuranceTitle: 'Your child is not lazy or deliberately defiant',
      reassuranceBody:
        'It is exhausting to repeat the same instruction ten times a day. Remember that an ADHD brain has a busy accelerator and slower brakes—your child genuinely wants to succeed and feel proud, and they do best when tasks are made visible, short, and encouraging.',
      dailySteps: [
        'Break homework and chores into 10–15 minute chunks using a visible timer, followed by a 5-minute movement break (stretching, drinking water, or jumping jacks).',
        'Give one simple instruction at a time while gently touching their shoulder and making calm eye contact, instead of calling out a list from another room.',
        'Keep a clutter-free study corner with only one notebook and pencil on the desk, and place a simple morning/evening picture checklist on the wall.',
        'Catch your child doing something right every day—immediate, specific praise ("You started your math page right away!") motivates an ADHD brain far more than scolding.',
        'Protect 45 minutes of outdoor physical play and a consistent screen-free bedtime routine to help their busy mind settle naturally.',
      ],
      helpfulWords: [
        {
          insteadOf: '"How many times do I have to tell you? You never listen!"',
          trySaying: '"Step one is putting your shoes on the rack. Tell me when step one is done!"',
        },
        {
          insteadOf: '"Sit still until all three chapters are finished."',
          trySaying: '"Let us set the timer for 10 minutes and finish 5 sums together, then take a 5-minute stretch break."',
        },
        {
          insteadOf: '"You are always careless and losing your things."',
          trySaying: '"Let us keep a bright basket by the door for your bottle and ID card so your brain doesn’t have to remember."',
        },
      ],
      schoolAndOpdNote:
        'Ask teachers for front-row seating away from corridor distractions and short classroom errand breaks. Behavioral Parent Training at our Child Psychiatry OPD helps parents build peaceful routines—and when medication is recommended, our doctors guide families safely step by step.',
      parentCareReminder:
        'Children with ADHD often hear far more corrections than compliments. Aim to give five warm acknowledgments for every single correction, and forgive yourself on the days you lose patience.',
    },
    learning: {
      id: 'learning',
      shortLabel: 'Learning (SLD)',
      title: 'Parent Guide: Supporting a Child with Learning Difficulties',
      image: PARENT_DISORDER_IMAGES.learning,
      imageAlt:
        'Indian mother sitting close beside her 9-year-old daughter reading an illustrated storybook together and tracing lines with her finger',
      imageCaption:
        'Shared, pressure-free reading protects your child’s confidence and keeps curiosity alive even when schoolwork feels hard.',
      reassuranceTitle: 'Bright minds learn in different ways',
      reassuranceBody:
        'Watching a smart, curious child struggle to read, spell, or solve sums—and then start believing they are "stupid"—breaks a parent’s heart. Specific Learning Disorder has nothing to do with intelligence or effort; with the right teaching methods and school accommodations, these children thrive.',
      dailySteps: [
        'Separate "learning to read" from "loving stories"—read chapter books aloud to your child or play audiobooks so they enjoy rich ideas without frustration.',
        'Use multisensory practice: trace tricky spellings in semolina/sand, clap out syllables, use colored ruler strips under reading lines, and use real coins or beads for math.',
        'Protect your child’s self-esteem by praising their effort and nurturing a daily strength outside textbooks—drawing, cricket, music, cooking, or storytelling.',
        'Keep evening study calm and time-limited (stop before tears take over) and communicate honestly with teachers if homework takes more than twice the expected time.',
        'Avoid comparing marks with siblings, cousins, or classmates—shame makes a child shut down, while safety opens the brain to learn.',
      ],
      helpfulWords: [
        {
          insteadOf: '"We just studied this word five minutes ago—why aren’t you trying?"',
          trySaying: '"This word is tricky today. Let us sound it out slowly together—you are working really hard."',
        },
        {
          insteadOf: '"Look at how neatly your cousin writes."',
          trySaying: '"Your ideas in this story are wonderful. Let us work on just two neat lines at a time."',
        },
        {
          insteadOf: '"No playtime until you finish all ten pages."',
          trySaying: '"Let us do one short section now, take a play break, and ask your teacher which questions matter most."',
        },
      ],
      schoolAndOpdNote:
        'A formal psychoeducational assessment through our Child Psychiatry OPD unlocks official school board accommodations (CBSE/GSEB/ICSE)—including extra exam time, spelling leniency, oral assessment, or a writer—so marks reflect your child’s true knowledge.',
      parentCareReminder:
        'Your child’s worth is never defined by a report card. Being the one safe adult who believes in their intelligence changes the entire course of their life.',
    },
    anxiety: {
      id: 'anxiety',
      shortLabel: 'Anxiety',
      title: 'Parent Guide: Supporting a Child with Anxiety',
      image: PARENT_DISORDER_IMAGES.anxiety,
      imageAlt:
        'Indian mother kneeling calmly at eye level holding both hands of her worried 10-year-old child near a sunlit doorway before school',
      imageCaption:
        'Steady, warm reassurance paired with small brave steps teaches a worried mind that fear rises—and safely passes.',
      reassuranceTitle: 'Your child’s fear feels completely real to their body',
      reassuranceBody:
        'Morning stomachaches, clinging at the school gate, or bedtime "what if" questions are not drama or stubbornness—they are a child’s alarm system firing too loudly. Your steady calm tells their nervous system: "You are safe, and we can handle this together."',
      dailySteps: [
        'Validate the feeling first ("I can see your tummy feels tight about school") before gently encouraging a brave step—never mock or dismiss fears.',
        'Practice "smell the flower, blow the candle" (slow 4-second inhale, 6-second exhale) together during calm evenings so it feels familiar when worry strikes.',
        'Build a gentle "Brave Ladder"—instead of avoiding every scary situation (which accidentally makes worry grow), take small repeatable steps and celebrate courage.',
        'Keep goodbye routines at the school gate warm, brief, and predictable ("Hug, smile, I’ll see you at 1 PM") rather than lingering in distress.',
        'Create a 10-minute "Worry Time" in the early evening to talk or draw worries on paper, keeping bedtime calm, cozy, and screen-free.',
      ],
      helpfulWords: [
        {
          insteadOf: '"Don’t be silly, there is nothing to be scared of!"',
          trySaying: '"Your worry alarm is loud right now. I know it feels hard, AND I know you can take one small brave step."',
        },
        {
          insteadOf: '"Okay, stay home today too so you don’t cry."',
          trySaying: '"Let us breathe together and walk to the school gate. Your teacher and I have a gentle plan for you."',
        },
        {
          insteadOf: '"What if you fail? You must stop worrying!"',
          trySaying: '"Let us pause, breathe slowly, and look at just the very next small thing we can do right now."',
        },
      ],
      schoolAndOpdNote:
        'Child-friendly Cognitive Behavioural Therapy (CBT) at our Child Psychiatry OPD has very high success rates—helping children and parents shrink anxiety step by step without rushing or pressure.',
      parentCareReminder:
        'When your child is panicking, your own heart races too. Lowering your voice and slowing your own breath is the single fastest gift you can give both of you.',
    },
    depression: {
      id: 'depression',
      shortLabel: 'Depression',
      title: 'Parent Guide: Supporting a Child or Teen with Depression',
      image: PARENT_DISORDER_IMAGES.depression,
      imageAlt:
        'Indian father sitting peacefully beside his teenage child on a sunlit balcony bench with two warm cups of tea, listening attentively',
      imageCaption:
        'Unhurried, side-by-side moments without lectures let a struggling child or teen feel seen, safe, and less alone.',
      reassuranceTitle: 'Depression is a treatable medical illness—never a failure of character',
      reassuranceBody:
        'When a child or teenager becomes quiet, irritable, tearful, or loses interest in friends and studies, parents often feel helpless or scared of saying the wrong thing. Remember: your steady, non-judgmental presence matters more than having perfect answers.',
      dailySteps: [
        'Spend quiet side-by-side time every day—a short evening walk, sharing tea on the veranda, or cooking together—where talking is welcome but never forced.',
        'Listen twice as much as you advise; reflect back what you hear ("It sounds like school has felt heavy all week") before suggesting solutions.',
        'Support tiny, achievable daily anchors: waking at a regular hour, opening curtains for morning sunlight, eating one warm meal together, and a 10-minute walk.',
        'Temporarily ease extra academic pressure and tuition overload so your child’s energy can go toward healing—marks can always catch up once mood recovers.',
        'Take any mention of hopelessness, feeling like a burden, or wanting to hurt themselves seriously—stay close, remove unsafe items calmly, and seek immediate help.',
      ],
      helpfulWords: [
        {
          insteadOf: '"You have everything—why are you sad? Snap out of it!"',
          trySaying: '"I can see things feel really heavy right now. You don’t have to carry this alone—I am right here with you."',
        },
        {
          insteadOf: '"You are just wasting time on your phone instead of studying."',
          trySaying: '"I’ve noticed you’ve seemed tired and quiet lately. Would you like to sit with me for a bit or take a short walk?"',
        },
        {
          insteadOf: '"Don’t talk nonsense about dying."',
          trySaying: '"Thank you for telling me how much pain you are in. Your life matters deeply to me—let us get help together right now."',
        },
      ],
      schoolAndOpdNote:
        'Evidence-based therapy (CBT / Interpersonal Therapy) and family sessions at our Child Psychiatry OPD help children and teens recover fully. If you ever fear immediate self-harm, call Tele-MANAS 14416 (24x7 free) or visit the hospital immediately.',
      parentCareReminder:
        'Loving a depressed child can feel lonely and frightening. You deserve support too—talk openly with our Child Psychiatry OPD team about how you are holding up.',
    },
    behaviour: {
      id: 'behaviour',
      shortLabel: 'Behaviour',
      title: 'Parent Guide: Supporting a Child with Behavioural & Anger Difficulties',
      image: PARENT_DISORDER_IMAGES.behaviour,
      imageAlt:
        'Calm Indian mother sitting peacefully beside her 7-year-old child in a cozy cushioned corner after an emotional moment',
      imageCaption:
        'Co-regulation first, calm teaching later: children learn self-control best once the emotional storm has passed.',
      reassuranceTitle: 'Behind tough behaviour is usually an overwhelmed child',
      reassuranceBody:
        'Frequent tantrums, arguing, or aggressive outbursts leave parents feeling exhausted, embarrassed, and blamed by others. Remember: intense behaviour is often a child’s clumsy signal of big emotions, frustration, anxiety, or unmet needs—and calm, consistent parenting tools truly transform home life.',
      dailySteps: [
        'Spend 15 minutes of daily "Special Play Time" following your child’s lead with zero corrections—strengthening warm connection dramatically reduces power struggles.',
        'During an outburst, prioritize safety and stay calm like an anchor: lower your voice, keep words brief, and avoid lecturing while the child’s brain is flooded.',
        'Once everyone is calm, gently name the feeling and hold the boundary clearly ("It is okay to feel angry; it is never okay to hit. Next time, squeeze this cushion or ask for a break").',
        'Keep 3–4 simple, consistent house rules agreed upon by all caregivers (parents and grandparents) so expectations feel predictable and fair.',
        'Avoid harsh physical punishment or shaming—research consistently shows calm, predictable natural consequences and genuine praise work far better long-term.',
      ],
      helpfulWords: [
        {
          insteadOf: '"You are such a bad, stubborn child—I am sick of you!"',
          trySaying: '"I love you too much to let you hurt anyone. Let us sit safely until our bodies calm down, then we will talk."',
        },
        {
          insteadOf: '"Stop shouting right now or I will hit you!"',
          trySaying: '"Your voice is very loud and you look really frustrated. I am going to speak softly so we can solve this together."',
        },
        {
          insteadOf: '"Why do you always ruin everything?"',
          trySaying: '"Thank you for putting the toy down when I asked—that took real self-control!"',
        },
      ],
      schoolAndOpdNote:
        'Parent Management Training (PMT) at our Child Psychiatry OPD is the gold-standard evidence-based approach—we also check carefully for hidden triggers like ADHD, anxiety, or learning frustration.',
      parentCareReminder:
        'It is completely human to feel drained during a meltdown. If your child is safe and you feel your own anger rising, take 60 seconds to step aside, drink water, and return calm.',
    },
  },

  hi: {
    autism: {
      id: 'autism',
      shortLabel: 'ऑटिज्म (ASD)',
      title: 'माता-पिता की मार्गदर्शिका: ऑटिज्म स्पेक्ट्रम (ASD) वाले बच्चे की सहायता',
      image: PARENT_DISORDER_IMAGES.autism,
      imageAlt:
        'एक भारतीय मां शांत भाव से अपने छोटे बेटे के बराबर बैठकर चित्र वाले रूटीन कार्ड दिखाती हुई',
      imageCaption:
        'बच्चे की आंखों के स्तर पर बैठकर सरल चित्र कार्ड का उपयोग करने से दिनचर्या के बदलाव शांत और भरोसेमंद बनते हैं।',
      reassuranceTitle: 'सबसे पहले गहरी सांस लें—इसमें आपकी कोई गलती नहीं है',
      reassuranceBody:
        'अपने बच्चे में ऑटिज्म के बारे में सुनकर चिंता और कई सवाल आना स्वाभाविक है। आपके बच्चे का मस्तिष्क संवाद, संवेदनाओं और दिनचर्या को अलग तरह से समझता है। आपका स्नेह, धैर्य और रोज़ाना साथ खेलना उनके लिए सबसे बड़ी ताकत है।',
      dailySteps: [
        'रोज़ाना 15 मिनट बच्चे की पसंद के खेल में उनके साथ जुड़ें—उनकी आवाज़ों या खेल की नकल करके आनंदमय जुड़ाव बढ़ाएं।',
        'सरल चित्र दिनचर्या (ब्रश → कपड़े → नाश्ता → खेल) का उपयोग करें और कोई भी काम बदलने से 2 मिनट पहले शांति से बताएं।',
        'छोटे, स्पष्ट वाक्यों और स्वाभाविक इशारों का प्रयोग करें; बच्चे को समझने और जवाब देने के लिए थोड़ा अतिरिक्त शांत समय दें।',
        'तेज़ आवाज़ (कुकर की सीटी, मिक्सर), तेज़ रोशनी या चुभने वाले कपड़ों जैसे संवेदी कारणों को पहचानें और घबराहट होने पर शांत कोना दें।',
        'संवाद के हर रूप का स्वागत करें—उंगली दिखाना, आपका हाथ पकड़ना, चित्र कार्ड या एक शब्द भी वास्तविक प्रगति है।',
      ],
      helpfulWords: [
        {
          insteadOf: '"मेरी तरफ देखो और ठीक से बोलो!"',
          trySaying: '"मैं देख रही हूं तुम पानी की तरफ इशारा कर रहे हो। पानी! यह लो तुम्हारा पानी।"',
        },
        {
          insteadOf: '"रोना बंद करो, यह तो छोटी सी बात है।"',
          trySaying: '"यह आवाज़ बहुत तेज़ लग रही है। चलो अपने शांत कोने में थोड़ा बैठते हैं।"',
        },
        {
          insteadOf: '"तुम दूसरे बच्चों की तरह क्यों नहीं खेलते?"',
          trySaying: '"तुमने अपनी गाड़ियां कितनी सलीके से लगाई हैं—क्या मैं यह नीली गाड़ी पास रख दूं?"',
        },
      ],
      schoolAndOpdNote:
        'हमारे बाल मनोरोग ओपीडी में डॉक्टर, स्पीच थेरेपिस्ट और ऑक्यूपेशनल थेरेपिस्ट माता-पिता के साथ मिलकर घर-आधारित शुरुआती प्रशिक्षण (Parent-Mediated Intervention) देते हैं।',
      parentCareReminder:
        'प्रगति की तुलना हमेशा अपने बच्चे के कल से करें—दूसरे बच्चों से नहीं। अपनी ऊर्जा बनाए रखने के लिए सप्ताह में कम से कम 30 मिनट का विश्राम अपने लिए जरूर निकालें।',
    },
    adhd: {
      id: 'adhd',
      shortLabel: 'एडीएचडी (ADHD)',
      title: 'माता-पिता की मार्गदर्शिका: एडीएचडी (ADHD) वाले बच्चे की सहायता',
      image: PARENT_DISORDER_IMAGES.adhd,
      imageAlt:
        'एक भारतीय पिता अपने 8 वर्षीय बेटे के पास मेज पर रेत की घड़ी और कॉपी के साथ धैर्यपूर्वक मुस्कुराते हुए',
      imageCaption:
        'पढ़ाई को छोटे-छोटे चरणों और टाइमर में बांटने से बिना झगड़े के ध्यान बढ़ता है।',
      reassuranceTitle: 'आपका बच्चा आलसी या जानबूझकर ज़िद्दी नहीं है',
      reassuranceBody:
        'एक ही बात दिन में दस बार दोहराना थका देने वाला होता है। याद रखें कि ADHD मस्तिष्क में गति तेज़ होती है और ब्रेक धीमे—आपका बच्चा भी सफल होना और आपकी शाबाशी पाना चाहता है। छोटे, स्पष्ट और सकारात्मक कदम उनकी सबसे ज़्यादा मदद करते हैं।',
      dailySteps: [
        'होमवर्क को 10–15 मिनट के छोटे हिस्सों में बांटें और उसके बाद 5 मिनट का हल्का मूवमेंट ब्रेक (स्ट्रेचिंग या पानी पीना) दें।',
        'दूसरे कमरे से आवाज़ लगाने के बजाय पास आकर कंधे पर प्यार से हाथ रखें और एक बार में केवल एक सरल निर्देश दें।',
        'पढ़ाई की मेज को साफ रखें—मेज पर सिर्फ एक किताब और पेंसिल हो, और दीवार पर सुबह-शाम की सरल चेकलिस्ट लगाएं।',
        'हर दिन बच्चे के किसी अच्छे प्रयास की तुरंत और स्पष्ट तारीफ करें—डांट की तुलना में तुरंत प्रोत्साहन ADHD मस्तिष्क पर अधिक असर करता है।',
        'रोज़ाना 45 मिनट खुले में शारीरिक खेल और सोने से पहले स्क्रीन-मुक्त शांत दिनचर्या बनाए रखें।',
      ],
      helpfulWords: [
        {
          insteadOf: '"कितनी बार बताऊं? तुम कभी सुनते ही नहीं!"',
          trySaying: '"पहला कदम है जूते रैक पर रखना। जब यह हो जाए तो मुझे बताना!"',
        },
        {
          insteadOf: '"जब तक तीनों पाठ पूरे न हों, उठना मत।"',
          trySaying: '"चलो 10 मिनट का टाइमर लगाकर पहले 5 सवाल साथ करते हैं, फिर 5 मिनट का ब्रेक लेंगे।"',
        },
        {
          insteadOf: '"तुम हमेशा लापरवाह हो और चीज़ें खो देते हो।"',
          trySaying: '"चलो दरवाज़े के पास एक टोकरी रखते हैं ताकि बोतल और आईडी कार्ड हमेशा वहीं मिलें।"',
        },
      ],
      schoolAndOpdNote:
        'शिक्षकों से आगे की सीट और छोटे ब्रेक का अनुरोध करें। हमारे बाल मनोरोग ओपीडी में पेरेंट ट्रेनिंग से घर का माहौल शांत होता है और जरूरत होने पर डॉक्टर सुरक्षित उपचार का मार्गदर्शन करते हैं।',
      parentCareReminder:
        'ADHD वाले बच्चों को अक्सर तारीफ से ज़्यादा टोकना सुनना पड़ता है। हर एक सुधार के साथ पांच छोटे प्यार भरे शब्द बोलने की कोशिश करें, और कठिन दिनों में खुद को भी माफ करें।',
    },
    learning: {
      id: 'learning',
      shortLabel: 'पढ़ने-लिखने में कठिनाई',
      title: 'माता-पिता की मार्गदर्शिका: सीखने की कठिनाई (SLD) वाले बच्चे की सहायता',
      image: PARENT_DISORDER_IMAGES.learning,
      imageAlt:
        'एक भारतीय मां अपनी 9 वर्षीय बेटी के साथ बैठकर उंगली से पंक्ति दिखाते हुए कहानी की किताब पढ़ती हुई',
      imageCaption:
        'बिना दबाव के साथ मिलकर कहानी पढ़ने से बच्चे का आत्मविश्वास और सीखने का आनंद बना रहता है।',
      reassuranceTitle: 'समझदार बच्चे भी अलग-अलग तरीकों से सीखते हैं',
      reassuranceBody:
        'एक होशियार बच्चे को पढ़ने, वर्तनी या गणित में संघर्ष करते देखना और खुद को "कमज़ोर" समझते देखना माता-पिता के लिए बहुत पीड़ादायक होता है। SLD का बुद्धि से कोई संबंध नहीं है—सही शिक्षण और स्कूल सहायता से ये बच्चे शानदार प्रगति करते हैं।',
      dailySteps: [
        'बच्चे को कहानियां सुनने का आनंद लेने दें—आप खुद ऊंची आवाज़ में किताब पढ़कर सुनाएं या ऑडियो कहानी चलाएं।',
        'बहु-इंद्रिय (Multisensory) तरीकों का उपयोग करें: रेत या सूजी में शब्द लिखना, रंगीन स्केल से पंक्ति पढ़ना और गणित के लिए सिक्के या मोती इस्तेमाल करना।',
        'किताबों से बाहर बच्चे की किसी खूबी (चित्रकारी, खेल, संगीत या कहानी सुनाना) को रोज़ प्रोत्साहित करें ताकि उनका आत्मविश्वास मजबूत रहे।',
        'शाम की पढ़ाई को शांत और सीमित रखें—आंसू आने से पहले रुकें और शिक्षक को बताएं यदि होमवर्क में बहुत अधिक समय लग रहा है।',
        'भाई-बहनों या रिश्तेदारों के बच्चों से अंकों की तुलना बिल्कुल न करें—सुरक्षा और अपनापन मस्तिष्क को सीखने के लिए खोलता है।',
      ],
      helpfulWords: [
        {
          insteadOf: '"अभी पाँच मिनट पहले पढ़ाया था—ध्यान क्यों नहीं देते?"',
          trySaying: '"यह शब्द आज थोड़ा कठिन है। चलो धीरे-धीरे अक्षर मिलाकर साथ पढ़ते हैं—तुम बहुत मेहनत कर रहे हो।"',
        },
        {
          insteadOf: '"देखो तुम्हारे चचेरे भाई की लिखावट कितनी साफ है।"',
          trySaying: '"तुम्हारी कहानी के विचार बहुत अच्छे हैं। चलो अभी सिर्फ दो साफ पंक्तियां लिखते हैं।"',
        },
        {
          insteadOf: '"दस पेज पूरे हुए बिना खेलने नहीं जाओगे।"',
          trySaying: '"चलो अभी एक छोटा हिस्सा करते हैं, फिर खेलने का ब्रेक लेंगे और जरूरी सवालों पर ध्यान देंगे।"',
        },
      ],
      schoolAndOpdNote:
        'हमारे बाल मनोरोग ओपीडी के माध्यम से औपचारिक मूल्यांकन कराने पर स्कूल बोर्ड (CBSE/GSEB/ICSE) में अतिरिक्त समय, वर्तनी में छूट और लेखक जैसी आधिकारिक सुविधाएं मिल सकती हैं।',
      parentCareReminder:
        'बच्चे का मूल्य कभी अंकपत्र से तय नहीं होता। आपका विश्वास कि वे समझदार और सक्षम हैं, उनका पूरा जीवन बदल सकता है।',
    },
    anxiety: {
      id: 'anxiety',
      shortLabel: 'चिंता (Anxiety)',
      title: 'माता-पिता की मार्गदर्शिका: चिंता और डर से जूझ रहे बच्चे की सहायता',
      image: PARENT_DISORDER_IMAGES.anxiety,
      imageAlt:
        'एक भारतीय मां स्कूल जाने से पहले दरवाज़े के पास घुटनों के बल बैठकर अपने 10 वर्षीय बेटे का हाथ थामकर शांत सांस लेने का अभ्यास कराती हुई',
      imageCaption:
        'धीमी सांस और छोटे साहसी कदम बच्चे के मन को सिखाते हैं कि डर आता है और सुरक्षित रूप से गुजर जाता है।',
      reassuranceTitle: 'बच्चे का डर उसके शरीर के लिए बिल्कुल वास्तविक होता है',
      reassuranceBody:
        'सुबह पेट दर्द, स्कूल के गेट पर चिपक जाना या रात में बार-बार चिंता भरे सवाल पूछना बहाना नहीं है—यह बच्चे के भीतर का अलार्म तेज़ बजने का संकेत है। आपका शांत और स्थिर व्यवहार उन्हें सुरक्षा का एहसास देता है।',
      dailySteps: [
        'पहले उनकी भावना को स्वीकार करें ("मैं देख रही हूं स्कूल जाने को लेकर पेट में घबराहट हो रही है") और फिर प्यार से एक छोटे साहसी कदम के लिए प्रोत्साहित करें।',
        'शाम के शांत समय में साथ मिलकर "फूल सूंघो, मोमबत्ती बुझाओ" (धीमी गहरी सांस) का अभ्यास करें ताकि घबराहट में यह आसानी से याद आए।',
        'डर वाली हर परिस्थिति से पूरी तरह बचने के बजाय छोटे-छोटे कदमों की "साहस सीढ़ी" बनाएं और हर छोटी कोशिश की तारीफ करें।',
        'स्कूल के गेट पर विदाई को प्यार भरा, संक्षिप्त और निश्चित रखें ("गले मिलो, मुस्कान, मैं 1 बजे यहीं मिलूंगी")।',
        'शाम को 10 मिनट का "चिंता समय" तय करें जब बच्चा अपनी बातें कह या चित्र बना सके, ताकि सोने का समय शांत और स्क्रीन-मुक्त रहे।',
      ],
      helpfulWords: [
        {
          insteadOf: '"पागल मत बनो, इसमें डरने की क्या बात है!"',
          trySaying: '"अभी तुम्हारे मन का अलार्म तेज़ बज रहा है। यह मुश्किल लग रहा है, और मुझे विश्वास है तुम एक छोटा कदम उठा सकते हो।"',
        },
        {
          insteadOf: '"ठीक है आज भी स्कूल मत जाओ ताकि तुम न रोओ।"',
          trySaying: '"चलो साथ में गहरी सांस लेते हैं और स्कूल के गेट तक चलते हैं। शिक्षक और हमने तुम्हारे लिए आसान योजना बनाई है।"',
        },
        {
          insteadOf: '"अगर फेल हो गए तो क्या होगा? चिंता बंद करो!"',
          trySaying: '"चलो एक पल रुककर धीमी सांस लें और अभी सिर्फ अगला एक छोटा कदम देखें।"',
        },
      ],
      schoolAndOpdNote:
        'हमारे बाल मनोरोग ओपीडी में बच्चों के अनुकूल सीबीटी (CBT) थेरेपी चिंता को कम करने में अत्यंत सफल है और माता-पिता को भी घर के आसान उपाय सिखाती है।',
      parentCareReminder:
        'जब बच्चा घबराता है तो माता-पिता की धड़कन भी बढ़ जाती है। अपनी आवाज़ धीमी रखना और खुद गहरी सांस लेना आप दोनों के लिए सबसे बड़ा सहारा है।',
    },
    depression: {
      id: 'depression',
      shortLabel: 'अवसाद (Depression)',
      title: 'माता-पिता की मार्गदर्शिका: अवसाद या गहरी उदासी से जूझ रहे बच्चे/किशोर की सहायता',
      image: PARENT_DISORDER_IMAGES.depression,
      imageAlt:
        'एक भारतीय पिता धूप वाले बरामदे में बेंच पर अपने किशोर बेटे के पास चाय के दो कप के साथ बैठकर शांत भाव से सुनते हुए',
      imageCaption:
        'बिना उपदेश के साथ बिताए शांत पल एक उदास बच्चे या किशोर को सुरक्षित और अकेलेपन से बाहर महसूस कराते हैं।',
      reassuranceTitle: 'अवसाद एक उपचार योग्य चिकित्सीय स्थिति है—कमज़ोरी नहीं',
      reassuranceBody:
        'जब बच्चा या किशोर चुप, चिड़चिड़ा, निराश हो जाए या दोस्तों और पढ़ाई में रुचि खो दे, तो माता-पिता खुद को असहाय महसूस कर सकते हैं। याद रखें: हर समस्या का तुरंत जवाब देने से ज़्यादा ज़रूरी है आपका बिना जज किए उनके साथ खड़े रहना।',
      dailySteps: [
        'रोज़ाना बिना किसी दबाव के साथ समय बिताएं—शाम की छोटी सैर, बरामदे में चाय या साथ खाना बनाना—जहां बात करने की आज़ादी हो पर मजबूरी नहीं।',
        'सलाह देने से दोगुना सुनें; समाधान बताने से पहले उनकी बात दोहराकर समझ दिखाएं ("लगता है पूरा सप्ताह स्कूल बहुत भारी लगा")।',
        'छोटी दैनिक आदतों में धीरे-धीरे मदद करें: नियमित समय पर उठना, सुबह की धूप, एक गर्म भोजन साथ करना और 10 मिनट टहलना।',
        'ठीक होने के समय पढ़ाई और ट्यूशन का अतिरिक्त दबाव अस्थायी रूप से कम करें—मन स्वस्थ होते ही पढ़ाई फिर संभल जाती है।',
        'निराशा या खुद को नुकसान पहुंचाने की किसी भी बात को गंभीरता से लें—पास रहें, असुरक्षित वस्तुएं शांत भाव से हटाएं और तुरंत विशेषज्ञ सहायता लें।',
      ],
      helpfulWords: [
        {
          insteadOf: '"तुम्हारे पास सब कुछ है—फिर उदास क्यों हो? ठीक से रहो!"',
          trySaying: '"मैं देख सकता हूं कि अभी सब कुछ बहुत भारी लग रहा है। तुम्हें यह अकेले नहीं सहना है—मैं तुम्हारे साथ हूं।"',
        },
        {
          insteadOf: '"पढ़ाई छोड़कर बस फोन में समय बर्बाद कर रहे हो।"',
          trySaying: '"मैंने देखा है कि तुम कुछ दिनों से बहुत थके और चुप लग रहे हो। क्या हम थोड़ी देर साथ बैठें या टहलने चलें?"',
        },
        {
          insteadOf: '"मरने की बेकार बातें मत करो।"',
          trySaying: '"तुमने मुझे अपने दर्द के बारे में बताया इसके लिए धन्यवाद। तुम्हारा जीवन मेरे लिए बहुत अनमोल है—चलो अभी साथ मिलकर मदद लेते हैं।"',
        },
      ],
      schoolAndOpdNote:
        'हमारे बाल मनोरोग ओपीडी में प्रमाण-आधारित थेरेपी (CBT/IPT) और पारिवारिक काउंसलिंग से बच्चे व किशोर पूरी तरह स्वस्थ हो सकते हैं। आपात स्थिति में तुरंत टेली-मानस 14416 (24x7 मुफ्त) पर कॉल करें या अस्पताल आएं।',
      parentCareReminder:
        'उदास बच्चे की देखभाल करते समय माता-पिता भी भीतर से थक जाते हैं। अपनी भावनाओं के बारे में भी हमारे बाल मनोरोग ओपीडी की टीम से खुलकर बात करें।',
    },
    behaviour: {
      id: 'behaviour',
      shortLabel: 'व्यवहार और गुस्सा',
      title: 'माता-पिता की मार्गदर्शिका: गुस्से और व्यवहार की कठिनाइयों वाले बच्चे की सहायता',
      image: PARENT_DISORDER_IMAGES.behaviour,
      imageAlt:
        'एक शांत भारतीय मां कुशन वाले आरामदायक कोने में अपने 7 वर्षीय बच्चे के कंधे पर सहानुभूति से हाथ रखकर बैठी हुई',
      imageCaption:
        'पहले शांत साथ (Co-regulation), फिर सीख: भावनात्मक तूफान थमने के बाद ही बच्चा आत्म-नियंत्रण सीख पाता है।',
      reassuranceTitle: 'कठिन व्यवहार के पीछे अक्सर एक घबराया हुआ बच्चा होता है',
      reassuranceBody:
        'बार-बार ज़िद, बहस या गुस्से के विस्फोट से माता-पिता थक जाते हैं और दूसरों की नज़रों से परेशान महसूस करते हैं। याद रखें कि तेज़ व्यवहार अक्सर बड़ी भावनाओं, निराशा या थकान का संकेत होता है—और शांत, नियमित तरीकों से घर का माहौल सचमुच बदलता है।',
      dailySteps: [
        'रोज़ाना 15 मिनट "स्पेशल प्ले टाइम" रखें जिसमें बिना किसी टोक के बच्चे की पसंद से खेलें—मजबूत जुड़ाव ज़िद और संघर्ष को बहुत कम करता है।',
        'गुस्से के समय सुरक्षा को प्राथमिकता दें और शांत लंगर की तरह खड़े रहें—आवाज़ धीमी रखें और तूफान के बीच लंबा भाषण न दें।',
        'जब दोनों शांत हो जाएं, तब भावना को नाम दें और सीमा स्पष्ट रखें ("गुस्सा आना सामान्य है, पर मारना ठीक नहीं। अगली बार तकिया दबाओ या ब्रेक मांगो")।',
        'माता-पिता और दादा-दादी मिलकर घर के 3–4 सरल, एकसमान नियम रखें ताकि बच्चे को स्पष्टता मिले।',
        'कठोर शारीरिक दंड या शर्मिंदा करने से बचें—शोध दर्शाता है कि शांत, निश्चित परिणाम और सच्ची सराहना दीर्घकाल में कहीं अधिक प्रभावी हैं।',
      ],
      helpfulWords: [
        {
          insteadOf: '"तुम बहुत बुरे और ज़िद्दी बच्चे हो—मैं तंग आ गई हूं!"',
          trySaying: '"मैं तुमसे बहुत प्यार करती हूं, इसलिए किसी को चोट नहीं लगने दे सकती। चलो पहले शांत होकर बैठते हैं, फिर बात करेंगे।"',
        },
        {
          insteadOf: '"अभी चिल्लाना बंद करो वरना मार पड़ेगी!"',
          trySaying: '"तुम्हारी आवाज़ बहुत तेज़ है और तुम बहुत परेशान लग रहे हो। मैं धीरे बोल रही हूं ताकि हम मिलकर हल निकालें।"',
        },
        {
          insteadOf: '"तुम हमेशा सब कुछ बिगाड़ देते हो!"',
          trySaying: '"कहने पर खिलौना नीचे रखने के लिए शाबाश—इसके लिए सचमुच बहुत धैर्य चाहिए था!"',
        },
      ],
      schoolAndOpdNote:
        'हमारे बाल मनोरोग ओपीडी में पेरेंट मैनेजमेंट ट्रेनिंग (PMT) इसका सबसे प्रभावी प्रमाण-आधारित उपाय है—साथ ही हम ADHD, चिंता या पढ़ाई की कठिनाई जैसे छिपे कारणों की भी जांच करते हैं।',
      parentCareReminder:
        'बच्चे के गुस्से के दौरान थक जाना या क्रोध आना पूरी तरह मानवीय है। यदि बच्चा सुरक्षित है और आपको गुस्सा आ रहा हो, तो 60 सेकंड के लिए पानी पीकर शांत मन से लौटें।',
    },
  },

  gu: {
    autism: {
      id: 'autism',
      shortLabel: 'ઓટિઝમ (ASD)',
      title: 'માતા-પિતાની માર્ગદર્શિકા: ઓટિઝમ સ્પેક્ટ્રમ (ASD) ધરાવતા બાળકને સહાય',
      image: PARENT_DISORDER_IMAGES.autism,
      imageAlt:
        'એક ભારતીય માતા શાંતિથી પોતાના નાના દીકરાની બરાબરીએ બેસીને સરળ ચિત્ર રૂટિન કાર્ડ બતાવતી',
      imageCaption:
        'બાળકની આંખોના સ્તરે બેસીને સરળ ચિત્ર કાર્ડ વાપરવાથી રોજિંદા ફેરફારો શાંત અને વિશ્વાસભર્યા બને છે.',
      reassuranceTitle: 'સૌ પ્રથમ ઊંડો શ્વાસ લો—આમાં તમારો કોઈ વાંક નથી',
      reassuranceBody:
        'તમારા બાળકને ઓટિઝમ હોઈ શકે છે તે જાણવાથી ચિંતા અને અસંખ્ય પ્રશ્નો થવા સ્વાભાવિક છે. તમારા બાળકનું મગજ વાતચીત, સંવેદનાઓ અને દિનચર્યાને અલગ રીતે અનુભવે છે. તમારો પ્રેમ, ધીરજ અને રોજિંદી રમત તેમના માટે સૌથી મોટી શક્તિ છે.',
      dailySteps: [
        'રોજ 15 મિનિટ બાળકની પસંદની રમતમાં તેમની સાથે જોડાઓ—તેમના અવાજ કે રમતની નકલ કરીને આનંદદાયક સંવાદ ઊભો કરો.',
        'સરળ ચિત્ર દિનચર્યા (બ્રશ → કપડાં → નાસ્તો → રમત) વાપરો અને પ્રવૃત્તિ બદલતા પહેલાં 2 મિનિટ અગાઉ શાંતિથી જણાવો.',
        'ટૂંકા, સ્પષ્ટ વાક્યો અને કુદરતી ઈશારાઓનો ઉપયોગ કરો; બાળકને સમજવા અને જવાબ આપવા થોડી વધારાની શાંત ક્ષણો આપો.',
        'મોટો અવાજ (કુકરની સીટી, મિક્સર), તેજ પ્રકાશ કે ખૂંચતા કપડાં જેવા સંવેદનાત્મક કારણો ઓળખો અને ગભરામણ થાય ત્યારે શાંત ખૂણો આપો.',
        'સંવાદના દરેક રૂપની ઉજવણી કરો—આંગળી ચીંધવી, તમારો હાથ પકડવો, ચિત્ર કાર્ડ કે એક શબ્દ પણ સાચી પ્રગતિ છે.',
      ],
      helpfulWords: [
        {
          insteadOf: '"મારી સામે જો અને બરાબર બોલ!"',
          trySaying: '"હું જોઉં છું કે તું પાણી તરફ ઈશારો કરે છે. પાણી! આ લે તારું પાણી."',
        },
        {
          insteadOf: '"રડવાનું બંધ કર, આ તો નાનો ફેરફાર છે."',
          trySaying: '"આ અવાજ ખૂબ મોટો લાગે છે. ચાલ આપણે આપણા શાંત ખૂણામાં થોડી વાર બેસીએ."',
        },
        {
          insteadOf: '"તું બીજા બાળકોની જેમ કેમ રમતો નથી?"',
          trySaying: '"તેં તારી ગાડીઓ કેટલી સરસ લાઇનમાં ગોઠવી છે—શું હું આ વાદળી ગાડી બાજુમાં મૂકું?"',
        },
      ],
      schoolAndOpdNote:
        'અમારી બાળ મનોરોગ OPD માં ડોક્ટરો, સ્પીચ થેરાપિસ્ટ અને ઓક્યુપેશનલ થેરાપિસ્ટ માતા-પિતા સાથે મળીને ઘર-આધારિત વહેલી તાલીમ (Parent-Mediated Intervention) આપે છે.',
      parentCareReminder:
        'પ્રગતિની સરખામણી હંમેશા તમારા બાળકની ગઈકાલ સાથે કરો—બીજા બાળકો સાથે ક્યારેય નહીં. તમારી ઊર્જા જાળવી રાખવા અઠવાડિયામાં 30 મિનિટનો વિરામ પોતાના માટે અવશ્ય લો.',
    },
    adhd: {
      id: 'adhd',
      shortLabel: 'ADHD',
      title: 'માતા-પિતાની માર્ગદર્શિકા: ADHD ધરાવતા બાળકને સહાય',
      image: PARENT_DISORDER_IMAGES.adhd,
      imageAlt:
        'એક ભારતીય પિતા પોતાના 8 વર્ષના દીકરાની બાજુમાં રેતીની ઘડિયાળ અને નોટબુક સાથે શાંતિથી હસીને પ્રોત્સાહન આપતા',
      imageCaption:
        'અભ્યાસને ટૂંકા સમયના ટુકડા અને ટાઈમરમાં વહેંચવાથી સાંજના ઝઘડા વિના એકાગ્રતા વધે છે.',
      reassuranceTitle: 'તમારું બાળક આળસુ કે જાણીજોઈને જીદ્દી નથી',
      reassuranceBody:
        'એક જ વાત દિવસમાં દસ વાર કહેવી થકવી નાખનારી હોય છે. યાદ રાખો કે ADHD મગજમાં ઝડપ વધુ હોય છે અને બ્રેક ધીમી—તમારું બાળક પણ સફળ થવા અને તમારી શાબાશી મેળવવા માંગે છે. ટૂંકા, સ્પષ્ટ અને હૂંફાળા પગલાં તેમને સૌથી વધુ મદદ કરે છે.',
      dailySteps: [
        'હોમવર્કને 10–15 મિનિટના નાના ભાગોમાં વહેંચો અને દરેક ભાગ પછી 5 મિનિટનો હળવો હલનચલન બ્રેક (સ્ટ્રેચિંગ કે પાણી પીવું) આપો.',
        'બીજા રૂમમાંથી બૂમ પાડવાને બદલે પાસે આવીને ખભા પર પ્રેમથી હાથ મૂકો અને એક સમયે માત્ર એક જ સરળ સૂચના આપો.',
        'અભ્યાસનું ટેબલ સાફ રાખો—ટેબલ પર ફક્ત એક નોટબુક અને પેન્સિલ હોય, અને દીવાલ પર સવાર-સાંજની સરળ ચેકલિસ્ટ લગાવો.',
        'દરરોજ બાળકના કોઈ સારા પ્રયાસની તરત જ સ્પષ્ટ પ્રશંસા કરો—ઠપકા કરતાં તરતનું પ્રોત્સાહન ADHD મગજને વધુ પ્રેરણા આપે છે.',
        'રોજ 45 મિનિટ ખુલ્લામાં શારીરિક રમત અને સૂતા પહેલાં સ્ક્રીન-મુક્ત શાંત દિનચર્યા જાળવો.',
      ],
      helpfulWords: [
        {
          insteadOf: '"કેટલી વાર કહેવું? તું ક્યારેય સાંભળતો જ નથી!"',
          trySaying: '"પહેલું પગલું બૂટ રેક પર મૂકવાનું છે. એ થઈ જાય એટલે મને કહેજે!"',
        },
        {
          insteadOf: '"ત્રણેય પાઠ પૂરા ન થાય ત્યાં સુધી ઊભો ન થતો."',
          trySaying: '"ચાલ 10 મિનિટનું ટાઈમર મૂકીને પહેલા 5 દાખલા સાથે કરીએ, પછી 5 મિનિટનો બ્રેક લઈશું."',
        },
        {
          insteadOf: '"તું હંમેશા બેદરકાર છે અને વસ્તુઓ ખોઈ નાખે છે."',
          trySaying: '"ચાલ દરવાજા પાસે એક ટોપલી રાખીએ જેથી બોટલ અને આઈડી કાર્ડ હંમેશા ત્યાં જ મળે."',
        },
      ],
      schoolAndOpdNote:
        'શિક્ષકોને આગળની બેન્ચ અને ટૂંકા બ્રેક માટે વિનંતી કરો. અમારી બાળ મનોરોગ OPD માં પેરેન્ટ ટ્રેનિંગથી ઘરમાં શાંતિ વધે છે અને જરૂર હોય ત્યારે ડોક્ટરો સુરક્ષિત માર્ગદર્શન આપે છે.',
      parentCareReminder:
        'ADHD ધરાવતા બાળકોને ઘણીવાર પ્રશંસા કરતાં ટોકવાનું વધુ સાંભળવું પડે છે. દરેક એક સુધારા સામે પાંચ હૂંફાળા શબ્દો કહેવાનો પ્રયાસ કરો, અને મુશ્કેલ દિવસોમાં પોતાને પણ માફ કરો.',
    },
    learning: {
      id: 'learning',
      shortLabel: 'શીખવાની મુશ્કેલી (SLD)',
      title: 'માતા-પિતાની માર્ગદર્શિકા: શીખવાની મુશ્કેલી (SLD) ધરાવતા બાળકને સહાય',
      image: PARENT_DISORDER_IMAGES.learning,
      imageAlt:
        'એક ભારતીય માતા પોતાની 9 વર્ષની દીકરીની બાજુમાં બેસીને આંગળીથી લીટી બતાવતા વાર્તાની ચોપડી વાંચતી',
      imageCaption:
        'દબાણ વગર સાથે વાર્તા વાંચવાથી બાળકનો આત્મવિશ્વાસ અને શીખવાની જિજ્ઞાસા જીવંત રહે છે.',
      reassuranceTitle: 'હોશિયાર બાળકો પણ અલગ-અલગ રીતે શીખે છે',
      reassuranceBody:
        'એક સમજદાર બાળકને વાંચન, જોડણી કે ગણિતમાં સંઘર્ષ કરતું જોવું અને પોતાને "નબળું" માનતું જોવું માતા-પિતા માટે ખૂબ દુઃખદ હોય છે. SLD ને બુદ્ધિ સાથે કોઈ સંબંધ નથી—યોગ્ય શિક્ષણ અને શાળાની સહાયથી આ બાળકો ખૂબ આગળ વધે છે.',
      dailySteps: [
        'બાળકને વાર્તાઓનો આનંદ માણવા દો—તમે મોટેથી ચોપડી વાંચી સંભળાવો અથવા ઓડિયો વાર્તાઓ ચલાવો.',
        'બહુ-ઇન્દ્રિય (Multisensory) પદ્ધતિઓ અપનાવો: રેતી કે રવામાં શબ્દો લખવા, રંગીન પટ્ટીથી લીટી વાંચવી અને ગણિત માટે સિક્કા કે મણકા વાપરવા.',
        'પાઠ્યપુસ્તકો સિવાય બાળકની કોઈ આવડત (ચિત્રકામ, રમત, સંગીત કે વાર્તા) ને રોજ પ્રોત્સાહન આપો જેથી તેમનો આત્મવિશ્વાસ મજબૂત રહે.',
        'સાંજનો અભ્યાસ શાંત અને સમય-મર્યાદિત રાખો—આંસુ આવે તે પહેલાં થોભો અને જો હોમવર્કમાં વધુ સમય લાગે તો શિક્ષક સાથે વાત કરો.',
        'ભાઈ-બહેનો કે સગાસંબંધીના બાળકો સાથે માર્ક્સની સરખામણી ક્યારેય ન કરો—સુરક્ષા અને પ્રેમથી મગજ વધુ સારું શીખે છે.',
      ],
      helpfulWords: [
        {
          insteadOf: '"હમણાં પાંચ મિનિટ પહેલાં શીખવ્યું હતું—ધ્યાન કેમ નથી આપતી?"',
          trySaying: '"આ શબ્દ આજે થોડો અઘરો છે. ચાલ ધીમે-ધીમે અક્ષરો જોડીને સાથે વાંચીએ—તું ખૂબ સરસ મહેનત કરે છે."',
        },
        {
          insteadOf: '"જો તારા પિતરાઈ ભાઈના અક્ષર કેટલા સુંદર છે."',
          trySaying: '"તારી વાર્તાના વિચારો ખૂબ સરસ છે. ચાલ અત્યારે ફક્ત બે જ સ્વચ્છ લીટી લખીએ."',
        },
        {
          insteadOf: '"દસ પાનાં પૂરાં થયા વગર રમવા નહીં જવાય."',
          trySaying: '"ચાલ અત્યારે એક નાનો ભાગ પૂરો કરીએ, પછી રમવાનો બ્રેક લઈશું અને મુખ્ય પ્રશ્નો પર ધ્યાન આપીશું."',
        },
      ],
      schoolAndOpdNote:
        'અમારી બાળ મનોરોગ OPD દ્વારા ઔપચારિક મૂલ્યાંકન કરાવવાથી શાળા બોર્ડ (CBSE/GSEB/ICSE) માં વધારાનો સમય, જોડણીમાં રાહત કે લહિયા જેવી સત્તાવાર સુવિધાઓ મળી શકે છે.',
      parentCareReminder:
        'બાળકનું મૂલ્ય ક્યારેય રિપોર્ટ કાર્ડથી નક્કી થતું નથી. તેમની બુદ્ધિમાં તમારો અતૂટ વિશ્વાસ તેમનું સમગ્ર જીવન ઉજ્જવળ બનાવી શકે છે.',
    },
    anxiety: {
      id: 'anxiety',
      shortLabel: 'ચિંતા (Anxiety)',
      title: 'માતા-પિતાની માર્ગદર્શિકા: ચિંતા અને ડર અનુભવતા બાળકને સહાય',
      image: PARENT_DISORDER_IMAGES.anxiety,
      imageAlt:
        'એક ભારતીય માતા શાળાએ જતાં પહેલાં દરવાજા પાસે ઘૂંટણિયે બેસીને પોતાના 10 વર્ષના દીકરાનો હાથ પકડીને શાંત શ્વાસનો અભ્યાસ કરાવતી',
      imageCaption:
        'ધીમા શ્વાસ અને નાના હિંમતભર્યા પગલાં બાળકના મનને શીખવે છે કે ડર આવે છે અને સુરક્ષિત રીતે શમી જાય છે.',
      reassuranceTitle: 'બાળકનો ડર તેના શરીર માટે સંપૂર્ણપણે વાસ્તવિક હોય છે',
      reassuranceBody:
        'સવારે પેટમાં દુખાવો, શાળાના ગેટ પર વળગી રહેવું કે રાત્રે વારંવાર ચિંતાભર્યા સવાલો પૂછવા એ બહાનું નથી—તે બાળકના મનનું અલાર્મ વધુ જોરથી વાગવાની નિશાની છે. તમારી શાંત અને સ્થિર હાજરી તેમને સુરક્ષાનો અહેસાસ આપે છે.',
      dailySteps: [
        'પહેલા તેમની લાગણીને સ્વીકારો ("મને દેખાય છે કે શાળા વિશે વિચારીને તારા પેટમાં ગભરામણ થાય છે") અને પછી પ્રેમથી એક નાના હિંમતભર્યા પગલા માટે પ્રોત્સાહન આપો.',
        'સાંજના શાંત સમયે સાથે મળીને "ફૂલ સૂંઘો, મીણબત્તી ઓલવો" (ધીમો ઊંડો શ્વાસ) નો અભ્યાસ કરો જેથી ગભરામણ સમયે તે સરળતાથી યાદ આવે.',
        'ડર લાગતી દરેક બાબતથી સંપૂર્ણપણે દૂર રહેવાને બદલે નાના-નાના પગલાંની "હિંમતની સીડી" બનાવો અને દરેક પ્રયાસને બિરદાવો.',
        'શાળાના ગેટ પર વિદાયને પ્રેમાળ, ટૂંકી અને નિશ્ચિત રાખો ("ભેટી પડો, સ્મિત, હું 1 વાગ્યે અહીં જ મળીશ").',
        'સાંજે 10 મિનિટનો "ચિંતા સમય" રાખો જેમાં બાળક પોતાની વાત કહે કે ચિત્ર દોરે, જેથી સૂવાનો સમય શાંત અને સ્ક્રીન-મુક્ત રહે.',
      ],
      helpfulWords: [
        {
          insteadOf: '"ગાંડપણ ન કર, આમાં ડરવા જેવું કંઈ જ નથી!"',
          trySaying: '"અત્યારે તારા મનનું અલાર્મ જોરથી વાગી રહ્યું છે. એ અઘરું લાગે છે, પણ મને વિશ્વાસ છે કે તું એક નાનું પગલું ભરી શકે છે."',
        },
        {
          insteadOf: '"સારું, આજે પણ ઘરે જ રહે જેથી તું રડે નહીં."',
          trySaying: '"ચાલ સાથે ઊંડો શ્વાસ લઈએ અને શાળાના ગેટ સુધી ચાલીએ. શિક્ષક અને મેં તારા માટે સરળ યોજના બનાવી છે."',
        },
        {
          insteadOf: '"નાપાસ થઈશ તો શું થશે? ચિંતા કરવાનું બંધ કર!"',
          trySaying: '"ચાલ એક ક્ષણ થોભીને ધીમો શ્વાસ લઈએ અને અત્યારે ફક્ત આગળનું એક જ નાનું પગલું જોઈએ."',
        },
      ],
      schoolAndOpdNote:
        'અમારી બાળ મનોરોગ OPD માં બાળકોને અનુકૂળ CBT થેરાપી ચિંતા ઘટાડવામાં ખૂબ જ અસરકારક છે અને માતા-પિતાને પણ ઘર માટેના સરળ ઉપાયો શીખવે છે.',
      parentCareReminder:
        'જ્યારે બાળક ગભરાય ત્યારે માતા-પિતાનું હૃદય પણ ઝડપથી ધબકવા લાગે છે. તમારો અવાજ ધીમો રાખવો અને પોતે ઊંડો શ્વાસ લેવો એ બંને માટે સૌથી મોટી મદદ છે.',
    },
    depression: {
      id: 'depression',
      shortLabel: 'ડિપ્રેશન (Depression)',
      title: 'માતા-પિતાની માર્ગદર્શિકા: ડિપ્રેશન કે ઊંડી ઉદાસી અનુભવતા બાળક/કિશોરને સહાય',
      image: PARENT_DISORDER_IMAGES.depression,
      imageAlt:
        'એક ભારતીય પિતા તડકાવાળી બાલ્કનીમાં બેન્ચ પર પોતાના કિશોર દીકરા સાથે ચાના બે કપ લઈને શાંતિથી સાંભળતા',
      imageCaption:
        'કોઈ ઉપદેશ વગર સાથે વિતાવેલી શાંત ક્ષણો ઉદાસ બાળક કે કિશોરને સુરક્ષિત અને એકલતાથી દૂર અનુભવ કરાવે છે.',
      reassuranceTitle: 'ડિપ્રેશન એ સારવાર યોગ્ય તબીબી સ્થિતિ છે—નબળાઈ નહીં',
      reassuranceBody:
        'જ્યારે બાળક કે કિશોર શાંત, ચીડિયા, નિરાશ થઈ જાય કે મિત્રો અને ભણતરમાં રસ ગુમાવે, ત્યારે માતા-પિતા લાચારી અનુભવી શકે છે. યાદ રાખો: દરેક સમસ્યાનો તરત ઉકેલ આપવા કરતાં પણ વધુ મહત્વનું છે કોઈ ટીકા વગર તેમની સાથે ઊભા રહેવું.',
      dailySteps: [
        'દરરોજ કોઈ દબાણ વગર સાથે સમય વિતાવો—સાંજે થોડું ચાલવા જવું, બાલ્કનીમાં ચા પીવી કે સાથે રસોઈ બનાવવી—જ્યાં વાત કરવાની છૂટ હોય પણ ફરજ નહીં.',
        'સલાહ આપવા કરતાં બમણું સાંભળો; ઉકેલ સૂચવતા પહેલાં તેમની લાગણી સમજો ("લાગે છે આખું અઠવાડિયું શાળા ખૂબ ભારે લાગી").',
        'નાની રોજિંદી આદતોમાં હળવેથી મદદ કરો: નિયમિત સમયે ઊઠવું, સવારનો તડકો, એક ગરમ ભોજન સાથે કરવું અને 10 મિનિટ ચાલવું.',
        'સાજા થવાના સમયમાં ભણતર અને ટ્યુશનનું વધારાનું દબાણ થોડા સમય માટે હળવું કરો—મન સ્વસ્થ થતાં અભ્યાસ ફરી પાટે ચડી જાય છે.',
        'નિરાશા કે પોતાને નુકસાન પહોંચાડવાની કોઈપણ વાતને ગંભીરતાથી લો—પાસે રહો, જોખમી વસ્તુઓ શાંતિથી દૂર કરો અને તરત નિષ્ણાતની મદદ લો.',
      ],
      helpfulWords: [
        {
          insteadOf: '"તારી પાસે બધું જ છે—તો ઉદાસ કેમ છે? સીધો રહે!"',
          trySaying: '"હું જોઈ શકું છું કે અત્યારે બધું ખૂબ ભારે લાગી રહ્યું છે. તારે આ એકલા સહન કરવાની જરૂર નથી—હું તારી સાથે છું."',
        },
        {
          insteadOf: '"ભણવાનું મૂકીને બસ ફોનમાં સમય બગાડે છે."',
          trySaying: '"મેં જોયું છે કે તું થોડા દિવસોથી ખૂબ થાકેલો અને ચૂપ લાગે છે. શું આપણે થોડી વાર સાથે બેસીએ કે ચાલવા જઈએ?"',
        },
        {
          insteadOf: '"મરવાની નકામી વાતો ન કર."',
          trySaying: '"તેં મને તારી પીડા વિશે જણાવ્યું તે બદલ આભાર. તારું જીવન મારા માટે ખૂબ અમૂલ્ય છે—ચાલ અત્યારે જ સાથે મળીને મદદ લઈએ."',
        },
      ],
      schoolAndOpdNote:
        'અમારી બાળ મનોરોગ OPD માં પુરાવા-આધારિત થેરાપી (CBT/IPT) અને પારિવારિક કાઉન્સેલિંગથી બાળકો અને કિશોરો સંપૂર્ણ સાજા થઈ શકે છે. કટોકટીમાં તરત ટેલિ-માનસ 14416 (24x7 મફત) પર કૉલ કરો અથવા હોસ્પિટલ આવો.',
      parentCareReminder:
        'ઉદાસ બાળકની સંભાળ રાખતી વખતે માતા-પિતા પણ અંદરથી થાકી જાય છે. તમારી પોતાની લાગણીઓ વિશે પણ અમારી બાળ મનોરોગ OPD ની ટીમ સાથે નિખાલસપણે વાત કરો.',
    },
    behaviour: {
      id: 'behaviour',
      shortLabel: 'વર્તન અને ગુસ્સો',
      title: 'માતા-પિતાની માર્ગદર્શિકા: ગુસ્સા અને વર્તનની મુશ્કેલીઓ ધરાવતા બાળકને સહાય',
      image: PARENT_DISORDER_IMAGES.behaviour,
      imageAlt:
        'એક શાંત ભારતીય માતા કુશનવાળા હૂંફાળા ખૂણામાં પોતાના 7 વર્ષના દીકરાના ખભા પર સહાનુભૂતિથી હાથ રાખીને બેઠેલી',
      imageCaption:
        'પહેલા શાંત સાથ (Co-regulation), પછી શિખામણ: લાગણીનું તોફાન શમ્યા પછી જ બાળક આત્મ-નિયંત્રણ શીખે છે.',
      reassuranceTitle: 'મુશ્કેલ વર્તનની પાછળ મોટે ભાગે એક ગભરાયેલું બાળક હોય છે',
      reassuranceBody:
        'વારંવાર જીદ, દલીલ કે ગુસ્સાના વિસ્ફોટથી માતા-પિતા થાકી જાય છે અને બીજા લોકોના દોષારોપણથી દુઃખી થાય છે. યાદ રાખો કે તીવ્ર વર્તન ઘણીવાર મોટી લાગણીઓ, નિરાશા કે થાકની નિશાની હોય છે—અને શાંત, નિયમિત પદ્ધતિઓથી ઘરનું વાતાવરણ ખરેખર બદલાય છે.',
      dailySteps: [
        'દરરોજ 15 મિનિટ "સ્પેશિયલ પ્લે ટાઇમ" રાખો જેમાં કોઈ ટોક વગર બાળકની પસંદ મુજબ રમો—મજબૂત લાગણીનો સંબંધ જીદ અને સંઘર્ષને ખૂબ ઘટાડે છે.',
        'ગુસ્સાના સમયે સુરક્ષાને પ્રાથમિકતા આપો અને શાંત આધાર બનો—અવાજ ધીમો રાખો અને તોફાન વચ્ચે લાંબુ ભાષણ ન આપો.',
        'જ્યારે બંને શાંત થઈ જાઓ, ત્યારે લાગણીને નામ આપો અને મર્યાદા સ્પષ્ટ રાખો ("ગુસ્સો આવવો સ્વાભાવિક છે, પણ મારવું યોગ્ય નથી. આગલી વખતે ઓશિકું દબાવજે કે બ્રેક માંગજે").',
        'માતા-પિતા અને દાદા-દાદી મળીને ઘરના 3–4 સરળ, એકસમાન નિયમો રાખો જેથી બાળકને સ્પષ્ટતા રહે.',
        'કઠોર શારીરિક સજા કે શરમજનક શબ્દો ટાળો—સંશોધન દર્શાવે છે કે શાંત, નિશ્ચિત પરિણામો અને સાચી પ્રશંસા લાંબા ગાળે વધુ અસરકારક છે.',
      ],
      helpfulWords: [
        {
          insteadOf: '"તું ખૂબ ખરાબ અને જીદ્દી છોકરો છે—હું કંટાળી ગઈ છું!"',
          trySaying: '"હું તને ખૂબ પ્રેમ કરું છું, એટલે કોઈને ઈજા થવા દઈ શકું નહીં. ચાલ પહેલા શાંત થઈને બેસીએ, પછી વાત કરીશું."',
        },
        {
          insteadOf: '"અત્યારે જ બૂમો પાડવાનું બંધ કર નહીંતર માર પડશે!"',
          trySaying: '"તારો અવાજ ખૂબ મોટો છે અને તું બહુ અકળાઈ ગયો લાગે છે. હું ધીમેથી બોલું છું જેથી આપણે સાથે મળીને ઉકેલ લાવીએ."',
        },
        {
          insteadOf: '"તું હંમેશા બધું બગાડી નાખે છે!"',
          trySaying: '"કહેતાંની સાથે રમકડું નીચે મૂકવા બદલ શાબાશ—આ માટે ખરેખર ખૂબ સંયમ જોઈએ!"',
        },
      ],
      schoolAndOpdNote:
        'અમારી બાળ મનોરોગ OPD માં પેરેન્ટ મેનેજમેન્ટ ટ્રેનિંગ (PMT) સૌથી અસરકારક પુરાવા-આધારિત પદ્ધતિ છે—સાથે જ અમે ADHD, ચિંતા કે ભણતરની મુશ્કેલી જેવા છુપાયેલા કારણોની પણ તપાસ કરીએ છીએ.',
      parentCareReminder:
        'બાળકના ગુસ્સા દરમિયાન થાક લાગવો કે ગુસ્સો આવવો સંપૂર્ણપણે માનવીય છે. જો બાળક સુરક્ષિત હોય અને તમને ગુસ્સો આવતો હોય, તો 60 સેકન્ડ માટે પાણી પીને શાંત મનથી પાછા આવો.',
    },
  },
};
