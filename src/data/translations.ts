import { AgeBandId, ConditionId, Language, PageId } from '../types';

export const IMAGES = {
  heroFamily: `${import.meta.env.BASE_URL}src/assets/images/hero_child_psychiatry_1797056412559.jpg`,
  opdTalk: `${import.meta.env.BASE_URL}src/assets/images/opd_play_assessment_1797056411560.jpg`,
  playTherapy: `${import.meta.env.BASE_URL}src/assets/images/child_play_therapy_1797056415287.jpg`,
  parentsHome: `${import.meta.env.BASE_URL}src/assets/images/family_calm_routine_1797056413544.jpg`,
  teachersCare: `${import.meta.env.BASE_URL}src/assets/images/teacher_student_support_1797056413563.jpg`,
};

export interface ConditionGuide {
  id: ConditionId;
  shortTitle: string;
  shortSubtitle: string;
  mobileSubtitle: string;
  title: string;
  cardTone: 'teal' | 'amber' | 'navy' | 'white';
  what: string;
  signs: string;
  causes: string;
  assessed: string;
  treatment: string;
  home: string;
}

export interface AgeGroupData {
  id: AgeBandId;
  ageRange: string;
  label: string;
  tabLabel: string;
  desktopSummary: string;
  mobileSummary: string;
  cardTone: 'white' | 'amber' | 'navy' | 'teal';
  panelTitle: string;
  signs: string[];
  whenToSeeDesktop: string;
  whenToSeeMobile: string;
}

export interface MythFactItem {
  id: string;
  mythTitle: string;
  factTitle: string;
  factBody: string;
}

export interface ParentTipItem {
  id: string;
  title: string;
  body: string;
  tone: 'white' | 'teal' | 'amber';
}

export interface FamilyGuideItem {
  id: string;
  title: string;
  subtitle: string;
  steps: string[];
}

export interface TeacherSectionItem {
  id: string;
  title: string;
  body: string;
  tone: 'white' | 'teal' | 'amber' | 'navy';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface SiteContent {
  brandName: string;
  departmentName: string;
  hospitalName: string;
  nav: Record<PageId, string>;
  menuOpenLabel: string;
  menuCloseLabel: string;
  crisis: {
    desktopLabel: string;
    mobileLabel: string;
    teleManas: string;
    childline: string;
    emergency: string;
  };
  footer: {
    addressLineDesktop: string;
    addressMobile: string;
    timingsMobile: string;
    phoneMobile: string;
    disclaimer: string;
  };
  home: {
    heroTitle: string;
    heroSub: string;
    heroImageAlt: string;
    ctaSigns: string;
    ctaHelp: string;
    ageSectionTitle: string;
    ageSectionSub: string;
    conditionsTitle: string;
    conditionsSubMobile: string;
    mythsBoxTitle: string;
    mythsTeaser: Array<{ myth: string; fact: string }>;
    mythsCtaDesktop: string;
    mythsCtaMobile: string;
    opdTitle: string;
    opdSubMobile: string;
    opdImageAlt: string;
    opdSteps: Array<{
      icon: string;
      tone: 'teal' | 'amber' | 'navy';
      title: string;
      desktopDesc: string;
      mobileDesc: string;
    }>;
    closingTitle: string;
    closingSub: string;
    closingCta: string;
  };
  knowTheSigns: {
    title: string;
    subDesktop: string;
    subMobile: string;
    whenToSeeLabel: string;
    ageGroups: AgeGroupData[];
    closingTitle: string;
    closingSub: string;
    closingCta: string;
  };
  conditionsPage: {
    title: string;
    subDesktop: string;
    subMobile: string;
    guideBadge: string;
    sectionLabels: {
      what: string;
      signs: string;
      causes: string;
      assessed: string;
      treatment: string;
      home: string;
    };
    items: ConditionGuide[];
    closingTitle: string;
    closingCta: string;
  };
  mythsPage: {
    title: string;
    sub: string;
    mythLabel: string;
    factLabel: string;
    tapToFlip: string;
    tapToReturn: string;
    cards: MythFactItem[];
    closingTitle: string;
    closingCta: string;
  };
  parentsPage: {
    title: string;
    sub: string;
    imageAlt: string;
    tips: ParentTipItem[];
    guidesTitle: string;
    guidesSub: string;
    guideBadge: string;
    closeGuideLabel: string;
    printGuideLabel: string;
    guides: FamilyGuideItem[];
    closingTitle: string;
    closingCta: string;
  };
  teachersPage: {
    title: string;
    sub: string;
    imageAlt: string;
    sections: TeacherSectionItem[];
    closingTitle: string;
    closingCta: string;
  };
  checkInPage: {
    title: string;
    sub: string;
    notDiagnosisTitle: string;
    notDiagnosisBody: string;
    stepOfLabel: (step: number, total: number) => string;
    finalStepLabel: string;
    privacyTag: string;
    backLabel: string;
    q0Title: string;
    ageOptions: Array<{ id: AgeBandId; label: string }>;
    q1ByAge: Record<AgeBandId, string>;
    q1Options: Array<{ value: 'yes' | 'sometimes' | 'no'; label: string }>;
    q2Title: string;
    q2Options: Array<{ value: 'yes' | 'sometimes' | 'no'; label: string }>;
    resultConcernTitle: string;
    resultConcernBody: string;
    resultSteadyTitle: string;
    resultSteadyBody: string;
    findHelpCta: string;
    startOverBtn: string;
    closingTitle: string;
    closingCta: string;
  };
  findHelpPage: {
    title: string;
    sub: string;
    reachTitle: string;
    addressLabel: string;
    addressValue: string;
    timingsLabel: string;
    timingsValue: string;
    phoneLabel: string;
    phoneValue: string;
    mapTitle: string;
    mapSub: string;
    bringTitle: string;
    bringItems: string[];
    expectTitle: string;
    expectBody: string;
    faqTitle: string;
    faqs: FaqItem[];
    helplinesTitleDesktop: string;
    helplinesTitleMobile: string;
    callTeleManas: string;
    callChildline: string;
    callEmergency: string;
    closingTitle: string;
    closingCta: string;
  };
}

export const CONTENT: Record<Language, SiteContent> = {
  en: {
    brandName: 'Child Psychiatry OPD',
    departmentName: 'Department of Child Psychiatry OPD',
    hospitalName: 'Mental Health Hospital, Shahibaug, Ahmedabad',
    nav: {
      home: 'Home',
      'know-the-signs': 'Know the Signs',
      conditions: 'Conditions',
      'myths-facts': 'Myths & Facts',
      'for-parents': 'For Parents',
      'for-teachers': 'For Teachers',
      'check-in-tool': 'Check-in Tool',
      'find-help': 'Find Help',
    },
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
    crisis: {
      desktopLabel: 'Need help now? Free & confidential 24x7 support:',
      mobileLabel: 'Need help now? Free & confidential:',
      teleManas: 'Tele-MANAS 14416 (24x7)',
      childline: 'Childline 1098',
      emergency: 'Emergency 112',
    },
    footer: {
      addressLineDesktop:
        'Department of Child Psychiatry OPD • Mental Health Hospital, Shahibaug, Ahmedabad, Gujarat',
      addressMobile:
        'Department of Child Psychiatry OPD, Mental Health Hospital, Shahibaug, Ahmedabad, Gujarat',
      timingsMobile: 'OPD Timings: Monday to Saturday, Morning OPD (Except Public Holidays)',
      phoneMobile: '24x7 Mental Health Helpline: Tele-MANAS 14416',
      disclaimer: 'This site is for awareness and does not replace assessment by a doctor.',
    },
    home: {
      heroTitle: "Every child's mind matters",
      heroSub:
        "Just like a child's body grows, their feelings, learning, and behaviour grow too. Getting gentle help early makes everyday life happier for your child and your whole family.",
      heroImageAlt: 'Smiling Indian parents and grandmother reading a storybook with a young child',
      ctaSigns: 'Know the Signs',
      ctaHelp: 'Find Help',
      ageSectionTitle: 'Is it a phase or something more?',
      ageSectionSub: "Pick your child's age to see what is typical and when a little extra support helps.",
      conditionsTitle: 'Common concerns we help with',
      conditionsSubMobile: 'Clear, blame-free guides on what each condition is and how you can help at home.',
      mythsBoxTitle: '3 myths, 3 facts',
      mythsTeaser: [
        {
          myth: 'Myth: "Bad parenting causes autism."',
          fact: 'Fact: Autism is a natural brain difference—never caused by parenting.',
        },
        {
          myth: 'Myth: "Children outgrow it, wait."',
          fact: 'Fact: Early support helps children catch up much faster.',
        },
        {
          myth: 'Myth: "Psychiatry means lifelong pills."',
          fact: 'Fact: Most children start with play, talking, and parent guidance.',
        },
      ],
      mythsCtaDesktop: 'Explore Myths & Facts',
      mythsCtaMobile: 'Explore all Myths & Facts',
      opdTitle: 'What happens at the Child OPD',
      opdSubMobile: 'OPD (Outpatient Clinic) visits are calm, friendly, and unhurried.',
      opdImageAlt: 'Friendly Indian doctor talking calmly with a parent and a child drawing with crayons',
      opdSteps: [
        {
          icon: 'door_open',
          tone: 'teal',
          title: '1. Visit',
          desktopDesc: 'Wait in a warm, child-friendly space.',
          mobileDesc: 'Register at the desk and wait in a child-friendly area with toys and books.',
        },
        {
          icon: 'forum',
          tone: 'amber',
          title: '2. Talk',
          desktopDesc: 'Share your concerns privately without judgement.',
          mobileDesc: 'Share your story privately with our team. We listen without judging.',
        },
        {
          icon: 'extension',
          tone: 'navy',
          title: '3. Assessment',
          desktopDesc: 'Gentle play and conversation with your child.',
          mobileDesc: 'We play, draw, or chat gently with your child to understand their strengths.',
        },
        {
          icon: 'checklist',
          tone: 'teal',
          title: '4. Plan',
          desktopDesc: 'Clear steps for home, therapy, or school.',
          mobileDesc: 'You leave with clear home steps, therapy options, or school support.',
        },
      ],
      closingTitle: 'You are not alone, and it is never too early to ask.',
      closingSub: 'Try our 2-minute gentle check-in to see what might help your child next.',
      closingCta: 'Start Gentle Check-in',
    },
    knowTheSigns: {
      title: 'Know the Signs',
      subDesktop: 'Select an age group to see plain-language early signs and gentle guidance on when to see a doctor.',
      subMobile: 'Every child grows at their own pace. Tap an age group below to see gentle early signs and when to talk to a doctor.',
      whenToSeeLabel: 'When to see a doctor',
      ageGroups: [
        {
          id: '0-3',
          ageRange: '0–3 years',
          label: 'Toddlers',
          tabLabel: 'Toddlers (0–3)',
          desktopSummary: 'Responding to name, pointing, and first words.',
          mobileSummary: 'Smiling back, responding to their name, pointing, and first words.',
          cardTone: 'white',
          panelTitle: 'Toddlers (0–3 years)',
          signs: [
            'No big smiles or joyful sounds by 6 months.',
            'Does not turn or respond to their name by 12 months.',
            'No pointing, waving, or reaching out (gestures) by 12–14 months.',
            'No single spoken words by 16 months.',
            'No two-word meaningful phrases (like "mama water") by 24 months.',
            'Any loss of speech, babbling, or social skills at any age.',
          ],
          whenToSeeDesktop: 'Visit our Child OPD soon if you notice these autism early signs—early play and speech support helps greatly.',
          whenToSeeMobile: 'If you notice any of the autism early signs above—especially no response to name by 12 months or losing words—visit our Child OPD (Outpatient Clinic) soon. Early play and speech support helps greatly.',
        },
        {
          id: '3-6',
          ageRange: '3–6 years',
          label: 'Preschool',
          tabLabel: 'Preschool (3–6)',
          desktopSummary: 'Playing with peers, speech clarity, and tantrums.',
          mobileSummary: 'Playing with other children, speech clarity, and big tantrums.',
          cardTone: 'amber',
          panelTitle: 'Preschool (3–6 years)',
          signs: [
            'Speech is very unclear, or finds it hard to speak in simple sentences.',
            'Strongly prefers playing alone and avoids other children.',
            'Very frequent, intense tantrums that last a long time every day.',
            'Cannot sit still even for a favourite story or short meal.',
            'Strong fears that stop them from going to preschool or sleeping.',
          ],
          whenToSeeDesktop: 'Book a visit if tantrums, restlessness, or speech struggles make daily family life very hard for weeks.',
          whenToSeeMobile: 'Book a visit if tantrums, restlessness, or speech struggles make daily family life or preschool very hard for more than a few weeks.',
        },
        {
          id: '6-12',
          ageRange: '6–12 years',
          label: 'School Age',
          tabLabel: 'School Age (6–12)',
          desktopSummary: 'Reading, sitting still, friendships, and school worries.',
          mobileSummary: 'Reading and writing, sitting still in class, friendships, and school worries.',
          cardTone: 'navy',
          panelTitle: 'School Age (6–12 years)',
          signs: [
            'Smart in conversation, yet struggles deeply with reading, spelling, or maths.',
            'Forgets instructions easily, loses school items, or cannot finish homework.',
            'Frequent tummy aches or headaches on school mornings with no physical cause.',
            'Repeated anger outbursts, hitting, or refusing rules at home and school.',
            'Seems sad, quiet, or says "I am stupid" or "Nobody likes me."',
          ],
          whenToSeeDesktop: 'If schoolwork, friendships, or confidence is dropping, an assessment can uncover learning needs or anxiety early.',
          whenToSeeMobile: "If schoolwork, friendships, or your child's confidence is dropping, a gentle assessment can uncover learning needs or anxiety early.",
        },
        {
          id: '12-18',
          ageRange: '12–18 years',
          label: 'Teens',
          tabLabel: 'Teens (12–18)',
          desktopSummary: 'Exam stress, sleep changes, and lasting low mood.',
          mobileSummary: 'Exam stress, sleep changes, pulling away from family, and low mood.',
          cardTone: 'teal',
          panelTitle: 'Teens (12–18 years)',
          signs: [
            'Pulling away from family, friends, or hobbies they used to love.',
            'Sleeping too little or sleeping all day, with big changes in appetite.',
            'Lasting sadness, irritability, or hopelessness for more than 2 weeks.',
            'Extreme fear of exams, failure, or social situations.',
            'Talking about feeling worthless or hurting themselves.',
          ],
          whenToSeeDesktop: 'For self-harm talk, call Tele-MANAS 14416 right away. For lasting mood changes, book a calm visit this week.',
          whenToSeeMobile: 'If your teen mentions self-harm, call Tele-MANAS 14416 right away or visit our OPD. For lasting mood or sleep changes, book a calm consultation this week.',
        },
      ],
      closingTitle: 'Noticing early signs is a strength, not a failure.',
      closingSub: 'Try our gentle 2-minute check-in to see if speaking with a specialist could help.',
      closingCta: 'Try the Check-in Tool',
    },
    conditionsPage: {
      title: 'Conditions',
      subDesktop: 'Select a condition on the left to read a clear, blame-free guide covering signs, causes, assessment, and home support.',
      subMobile: 'Tap any card to read a simple, blame-free guide on what it is, what causes it, and how you can help at home.',
      guideBadge: 'Guide',
      sectionLabels: {
        what: 'What it is',
        signs: 'Common signs',
        causes: 'What causes it (and what does not)',
        assessed: 'How it is assessed',
        treatment: 'Treatment and support',
        home: 'How you can help at home',
      },
      items: [
        {
          id: 'autism',
          shortTitle: 'Autism',
          shortSubtitle: 'Social connection & sensory comfort',
          mobileSubtitle: 'Differences in social connection, speech, and sensory comfort.',
          title: 'Autism (Autism Spectrum)',
          cardTone: 'teal',
          what: "Autism is a natural difference in how a child's brain develops. It shapes how they talk, play, connect with people, and feel sounds or lights.",
          signs: 'Not turning to their name, avoiding eye contact, delayed speech, repeating phrases, or getting upset by loud noises or sudden routine changes.',
          causes: 'It comes from natural brain and genetic differences before birth. Parenting style, mobile phones, or childhood vaccines do NOT cause autism.',
          assessed: 'There are no blood tests or scans. Our doctors watch how your child plays and interacts, and listen closely to your observations at home.',
          treatment: 'Speech therapy, occupational therapy (help with daily skills and senses), and parent-led play training help children communicate and thrive.',
          home: "Follow your child's interests during play, use short clear sentences, keep daily routines steady, and celebrate every small step.",
        },
        {
          id: 'adhd',
          shortTitle: 'ADHD',
          shortSubtitle: 'Attention & high energy',
          mobileSubtitle: 'Trouble sitting still, focusing, or pausing before acting.',
          title: 'ADHD (Attention-Deficit / Hyperactivity)',
          cardTone: 'amber',
          what: "ADHD means a child's brain has a harder time filtering distractions, sitting still, or pausing before acting.",
          signs: "Losing things often, leaving seat in class, interrupting, struggling to finish homework, or seeming always 'on the go'.",
          causes: 'Brain chemistry and family genetics. It is NOT caused by laziness, eating too much sugar, or bad discipline.',
          assessed: 'Doctors talk with parents and teachers, use simple checklists, and observe the child across home and school.',
          treatment: 'Parent coaching, classroom seating/break strategies, behaviour therapy, and sometimes safe doctor-guided medicine.',
          home: 'Break homework into 10-minute chunks, use visual checklists, praise effort immediately, and build daily outdoor play.',
        },
        {
          id: 'learning',
          shortTitle: 'Learning difficulties',
          shortSubtitle: 'Reading, writing, and maths',
          mobileSubtitle: 'Bright children who struggle with reading, writing, or maths.',
          title: 'Learning Difficulties (Dyslexia & more)',
          cardTone: 'navy',
          what: "A bright child's brain processes letters, sounds, or numbers differently, making reading, writing, or maths much harder.",
          signs: 'Mixing up letters, slow reading, messy spelling, or avoiding schoolwork despite being clever in everyday talk.',
          causes: 'Natural differences in how the brain reads symbols. It is NOT low intelligence or lack of effort.',
          assessed: 'A child psychologist gives friendly reading, writing, and puzzle activities—never a scary exam.',
          treatment: 'Specialised remedial teaching (step-by-step reading/maths coaching) and school exam accommodations (like extra time).',
          home: "Read aloud together for fun, avoid comparing marks with siblings, and focus on your child's creative or practical strengths.",
        },
        {
          id: 'anxiety',
          shortTitle: 'Anxiety',
          shortSubtitle: 'Strong, lasting worries',
          mobileSubtitle: 'Strong worries that get in the way of school, sleep, or play.',
          title: 'Anxiety (Strong, Lasting Worries)',
          cardTone: 'white',
          what: 'Every child worries sometimes. Anxiety is when worry feels too big and stops a child from enjoying school, friends, or sleep.',
          signs: "Frequent tummy aches or headaches, clinging to parents, crying before school, or asking 'what if?' again and again.",
          causes: 'A mix of sensitive temperament, stressful events, or school pressure. It is never a sign of weakness.',
          assessed: 'Calm conversations with the child and parents to understand what triggers the worry.',
          treatment: 'Talking therapy (learning calm breathing and brave small steps) and parent guidance. Most children recover very well.',
          home: 'Listen without dismissing their fear, practice slow belly breathing together, and encourage small, gentle steps.',
        },
        {
          id: 'depression',
          shortTitle: 'Depression',
          shortSubtitle: 'Lasting sadness or low energy',
          mobileSubtitle: 'Lasting sadness, tiredness, or loss of interest in favourite things.',
          title: 'Depression (Lasting Low Mood)',
          cardTone: 'white',
          what: 'More than a bad day—depression is a lasting heaviness that makes a child or teen feel tired, empty, or irritable for weeks.',
          signs: 'Pulling away from friends, sleeping too much or too little, dropping grades, or feeling worthless.',
          causes: 'A mix of brain chemistry, ongoing stress, bullying, or family loss. It is a real health condition, not drama.',
          assessed: 'Private, supportive talks with a child psychiatrist or psychologist.',
          treatment: 'Counseling (talking therapy), family support, healthy sleep/routine habits, and doctor-monitored care when needed.',
          home: 'Keep talking gently without lecturing, eat meals together, and let them know you love them unconditionally.',
        },
        {
          id: 'behaviour',
          shortTitle: 'Behaviour problems',
          shortSubtitle: 'Frequent anger or defiance',
          mobileSubtitle: 'Frequent anger, arguing, or difficulty following rules.',
          title: 'Behaviour Problems',
          cardTone: 'white',
          what: 'When anger, arguing, or breaking rules happens almost daily and causes stress at home or school.',
          signs: 'Explosive tantrums, hitting, refusing adult requests, or blaming others.',
          causes: "Often a child's way of showing hidden frustration, learning stress, or unclear boundaries—not 'bad character'.",
          assessed: 'Understanding when and why outbursts happen, and checking for underlying ADHD, learning stress, or worries.',
          treatment: 'Parent-management training (calm, consistent ways to set limits) and helping the child name their feelings.',
          home: 'Stay calm during storms, praise good behaviour right away, and keep clear, predictable household rules.',
        },
      ],
      closingTitle: 'Every child can learn and grow with the right support.',
      closingCta: 'Visit the Child OPD',
    },
    mythsPage: {
      title: 'Myths & Facts',
      sub: 'Tap any card to flip between common myths and the reassuring truth.',
      mythLabel: 'Myth',
      factLabel: 'Fact',
      tapToFlip: 'Tap to see the fact',
      tapToReturn: 'Tap to see the myth again',
      cards: [
        {
          id: 'm1',
          mythTitle: '"Bad parenting causes autism."',
          factTitle: 'Fact: Parenting never causes autism.',
          factBody: "Autism is a natural difference in how a child's brain develops before birth. Loving, attentive parents have autistic children too.",
        },
        {
          id: 'm2',
          mythTitle: '"Vaccines cause autism."',
          factTitle: 'Fact: Vaccines are safe and do NOT cause autism.',
          factBody: "Decades of research across millions of children worldwide prove vaccines protect your child's health and have no link to autism.",
        },
        {
          id: 'm3',
          mythTitle: '"Children outgrow it, just wait."',
          factTitle: 'Fact: Early help works much better than waiting.',
          factBody: "A young child's brain grows fastest in the early years. Getting speech, play, or learning support early helps them catch up smoothly.",
        },
        {
          id: 'm4',
          mythTitle: '"Only weak children get anxious or depressed."',
          factTitle: 'Fact: Anxiety and depression are health conditions, not weakness.',
          factBody: 'Even bright, caring, and strong children can feel overwhelmed. With warm listening and support, they recover and thrive.',
        },
      ],
      closingTitle: 'Knowing the facts lifts the weight off your shoulders.',
      closingCta: 'Read Practical Tips for Parents',
    },
    parentsPage: {
      title: 'For Parents & Grandparents',
      sub: "Small, loving daily habits make a big difference to your child's mood, sleep, and behaviour.",
      imageAlt: 'Smiling Indian father and young son watering a potted plant together',
      tips: [
        {
          id: 'p1',
          title: '1. Steady Daily Routines',
          body: 'Keep wake-up, meal, play, and homework times roughly the same each day. Predictable routines help children feel safe and reduce bedtime battles.',
          tone: 'white',
        },
        {
          id: 'p2',
          title: '2. Calm Screen Time',
          body: 'Avoid phones or TV during meals and for 1 hour before sleep. Under age 2, choose talking, singing, and real-world play instead of screens.',
          tone: 'teal',
        },
        {
          id: 'p3',
          title: '3. Talking About Feelings',
          body: 'Sit beside your child for 10 screen-free minutes daily. Name feelings gently: "It looks like you felt disappointed today" before offering advice.',
          tone: 'white',
        },
        {
          id: 'p4',
          title: '4. Handling Tantrums Calmly',
          body: 'Stay nearby and keep your voice low. Wait until the storm passes, then hug and talk briefly about what to do next time. Never hit or shame.',
          tone: 'amber',
        },
        {
          id: 'p5',
          title: '5. Peaceful Sleep',
          body: 'A warm bath, dim lights, and a short story help the brain wind down. School children need 9–11 hours of sleep; teens need 8–10 hours.',
          tone: 'white',
        },
      ],
      guidesTitle: 'Short One-Page Family Guides',
      guidesSub: 'Simple checklists you can save or read with family members at home.',
      guideBadge: 'Guide',
      closeGuideLabel: 'Close',
      printGuideLabel: 'Print guide',
      guides: [
        {
          id: 'g-bedtime',
          title: 'Calm Bedtime Routine (1-page)',
          subtitle: '4 gentle steps for peaceful nights',
          steps: [
            'Turn off all phones, tablets, and TVs 60 minutes before sleep.',
            'Offer a warm drink or light bath at the same clock time every night.',
            'Dim bedroom lights and spend 10 minutes reading a story or talking calmly about one good thing from the day.',
            'Keep the room quiet and cool; reassure younger children with a comforting goodnight phrase.',
          ],
        },
        {
          id: 'g-play',
          title: 'Screen-Free Play Ideas (0–6 yrs)',
          subtitle: 'Everyday ideas using items already at home',
          steps: [
            'Kitchen helper play: sorting colourful bowls, spoons, or dry pulses safely beside you.',
            'Story & gesture games: sing action rhymes, point to picture books, and pause so your child fills in sounds or words.',
            'Outdoor sensory walk: count trees, spot birds, or jump over chalk lines for 20 minutes daily.',
            'Pretend play: feed a soft toy, drive cardboard boxes, or build simple towers together.',
          ],
        },
        {
          id: 'g-exam',
          title: 'Supporting Exam Stress at Home',
          subtitle: 'Keeping confidence steady during board and school exams',
          steps: [
            'Remind your child that effort matters more than comparing marks with cousins or classmates.',
            'Break study into 35-minute blocks with 10-minute stretch, water, or fresh-air breaks.',
            'Protect 8–9 hours of sleep—tired brains remember far less than rested brains.',
            'Keep meals regular and listen warmly if they feel scared before an exam paper.',
          ],
        },
      ],
      closingTitle: 'You do not have to be a perfect parent—just a present one.',
      closingCta: 'Take the Gentle Check-in',
    },
    teachersPage: {
      title: 'For Teachers',
      sub: "Teachers often notice a child's quiet struggles before anyone else. Your patience can change a child's school life.",
      imageAlt: 'Warm Indian schoolteacher kneeling beside a student desk and smiling encouragingly',
      sections: [
        {
          id: 't1',
          title: 'Spotting a Struggling Child',
          body: 'Look beyond "lazy" or "naughty": notice sudden drops in marks, sitting alone at lunch, frequent nurse visits, avoiding reading aloud, or restless fidgeting.',
          tone: 'white',
        },
        {
          id: 't2',
          title: 'Classroom Strategies',
          body: 'Seat distracted students near the front, give one instruction at a time, allow short movement breaks, and praise effort privately rather than scolding in front of peers.',
          tone: 'teal',
        },
        {
          id: 't3',
          title: 'Talking to Parents Sensitively',
          body: 'Start with what the child does well. Share specific classroom observations calmly ("I noticed Aarav gets tired during reading") rather than labels or diagnoses.',
          tone: 'amber',
        },
        {
          id: 't4',
          title: 'Referral Guidance',
          body: 'Suggest a friendly check-in with the school counsellor or our Child OPD (Outpatient Clinic). A short teacher observation note helps our doctors immensely.',
          tone: 'navy',
        },
      ],
      closingTitle: "One supportive teacher can be a child's turning point.",
      closingCta: 'See How to Refer a Family',
    },
    checkInPage: {
      title: 'Gentle Check-in Tool',
      sub: 'Answer 3 quick questions about your child to help you decide what support might be helpful next.',
      notDiagnosisTitle: 'This is NOT a medical diagnosis',
      notDiagnosisBody: 'There are no scores or labels placed on your child. It simply guides your next step.',
      stepOfLabel: (step, total) => `Step ${step} of ${total}`,
      finalStepLabel: 'Your Next Step',
      privacyTag: 'Private & not saved',
      backLabel: 'Back',
      q0Title: 'How old is your child?',
      ageOptions: [
        { id: '0-3', label: '0–3 years (Toddler)' },
        { id: '3-6', label: '3–6 years (Preschool)' },
        { id: '6-12', label: '6–12 years (School age)' },
        { id: '12-18', label: '12–18 years (Teen)' },
      ],
      q1ByAge: {
        '0-3': 'Have you noticed your toddler not responding to their name, not pointing, or losing words they used before?',
        '3-6': 'Does your preschooler have very frequent tantrums, unclear speech, or trouble playing with other children?',
        '6-12': 'Does your child often seem worried, sad, or struggle with focus and schoolwork for more than two weeks?',
        '12-18': 'Does your teen often seem worried, sad, withdrawn, or struggle with sleep and school stress for more than two weeks?',
      },
      q1Options: [
        { value: 'yes', label: 'Yes, often' },
        { value: 'sometimes', label: 'Sometimes' },
        { value: 'no', label: 'Not really' },
      ],
      q2Title: 'Are these feelings or behaviours making home life, sleep, or school harder?',
      q2Options: [
        { value: 'yes', label: 'Yes, it feels hard' },
        { value: 'sometimes', label: 'A little bit' },
        { value: 'no', label: 'No, things are okay' },
      ],
      resultConcernTitle: 'You may benefit from talking to a specialist',
      resultConcernBody:
        'You do not have to figure this out alone. A calm conversation at our Child OPD (Outpatient Clinic) can give you clear answers and practical steps for home.',
      resultSteadyTitle: 'Things sound steady right now',
      resultSteadyBody:
        'Keep up your warm daily routines and check back anytime if new questions come up. Our Parent & Teacher guides are always here.',
      findHelpCta: 'Find Help Near You',
      startOverBtn: 'Start over',
      closingTitle: 'Asking questions shows how deeply you care.',
      closingCta: 'Read Everyday Tips for Parents',
    },
    findHelpPage: {
      title: 'Find Help',
      sub: 'Our Child OPD (Outpatient Clinic) is a warm, welcoming space. Here is everything you need for your first visit.',
      reachTitle: 'How to Reach Child Psychiatry OPD',
      addressLabel: 'Address:',
      addressValue:
        'Department of Child Psychiatry OPD, Mental Health Hospital, Shahibaug, Ahmedabad, Gujarat',
      timingsLabel: 'OPD Timings:',
      timingsValue:
        'Monday to Saturday, Morning OPD (Please confirm current registration hours at the hospital OPD desk)',
      phoneLabel: 'Enquiry & Support:',
      phoneValue:
        'Hospital OPD Registration Desk, Shahibaug, Ahmedabad • 24x7 Free Helpline: Tele-MANAS 14416',
      mapTitle: 'Mental Health Hospital, Shahibaug, Ahmedabad',
      mapSub: 'Department of Child Psychiatry OPD · Shahibaug, Ahmedabad, Gujarat',
      bringTitle: 'What to Bring',
      bringItems: [
        'Any previous medical or school reports (if you have them).',
        "A short note from your child's teacher, if schoolwork is a concern.",
        "Your child's favourite small toy or snack for waiting comfort.",
      ],
      expectTitle: 'What to Expect',
      expectBody:
        'You will meet a doctor who listens patiently. There are no painful tests—just calm conversation and gentle play or activities with your child.',
      faqTitle: 'Common Questions',
      faqs: [
        {
          id: 'faq1',
          question: 'Will my child be given medicine right away?',
          answer:
            'No. Many children do well with parent guidance, play therapy, speech therapy, or school support alone. Medicine is only suggested when truly needed and always explained clearly.',
          defaultOpen: true,
        },
        {
          id: 'faq2',
          question: 'Is our visit kept private?',
          answer:
            'Yes. Everything you share with our team is strictly confidential and never shared with schools or relatives without your permission.',
        },
      ],
      helplinesTitleDesktop: '24x7 Free Helplines',
      helplinesTitleMobile: '24x7 Free Helplines Across India',
      callTeleManas: 'Call Tele-MANAS 14416',
      callChildline: 'Call Childline 1098',
      callEmergency: 'Emergency 112',
      closingTitle: 'Reaching out is the bravest first step you can take for your child.',
      closingCta: 'Back to Home',
    },
  },

  hi: {
    brandName: 'बाल मनोरोग ओपीडी',
    departmentName: 'बाल मनोरोग ओपीडी विभाग',
    hospitalName: 'मेंटल हेल्थ हॉस्पिटल, शाहीबाग, अहमदाबाद',
    nav: {
      home: 'मुख्य पृष्ठ',
      'know-the-signs': 'संकेत पहचानें',
      conditions: 'समस्याएं और मार्गदर्शन',
      'myths-facts': 'मिथक और सच',
      'for-parents': 'माता-पिता के लिए',
      'for-teachers': 'शिक्षकों के लिए',
      'check-in-tool': 'चेक-इन टूल',
      'find-help': 'मदद पाएं',
    },
    menuOpenLabel: 'नेविगेशन मेनू खोलें',
    menuCloseLabel: 'नेविगेशन मेनू बंद करें',
    crisis: {
      desktopLabel: 'अभी मदद चाहिए? मुफ्त और गोपनीय 24x7 सहायता:',
      mobileLabel: 'अभी मदद चाहिए? मुफ्त और गोपनीय:',
      teleManas: 'टेली-मानस 14416 (24x7)',
      childline: 'चाइल्डलाइन 1098',
      emergency: 'आपातकालीन 112',
    },
    footer: {
      addressLineDesktop:
        'बाल मनोरोग ओपीडी विभाग • मेंटल हेल्थ हॉस्पिटल, शाहीबाग, अहमदाबाद, गुजरात',
      addressMobile:
        'बाल मनोरोग ओपीडी विभाग, मेंटल हेल्थ हॉस्पिटल, शाहीबाग, अहमदाबाद, गुजरात',
      timingsMobile: 'ओपीडी समय: सोमवार से शनिवार, सुबह की ओपीडी (सार्वजनिक अवकाश को छोड़कर)',
      phoneMobile: '24x7 मानसिक स्वास्थ्य हेल्पलाइन: टेली-मानस 14416',
      disclaimer: 'यह वेबसाइट केवल जागरूकता के लिए है और डॉक्टर की जांच का विकल्प नहीं है।',
    },
    home: {
      heroTitle: 'हर बच्चे का मन मायने रखता है',
      heroSub:
        'जैसे बच्चे का शरीर बढ़ता है, वैसे ही उनकी भावनाएं, सीखना और व्यवहार भी बढ़ते हैं। समय पर सही और प्यार भरी मदद मिलने से बच्चे और पूरे परिवार का जीवन खुशहाल होता है।',
      heroImageAlt: 'मुस्कुराते भारतीय माता-पिता और दादी एक छोटे बच्चे के साथ कहानी की किताब पढ़ते हुए',
      ctaSigns: 'संकेत पहचानें',
      ctaHelp: 'मदद पाएं',
      ageSectionTitle: 'क्या यह सिर्फ उम्र का दौर है या कुछ और?',
      ageSectionSub: 'यह जानने के लिए अपने बच्चे की उम्र चुनें कि क्या सामान्य है और कब थोड़ी अतिरिक्त मदद काम आती है।',
      conditionsTitle: 'सामान्य चिंताएं जिनमें हम मदद करते हैं',
      conditionsSubMobile: 'प्रत्येक स्थिति क्या है और आप घर पर कैसे मदद कर सकते हैं, इसकी सरल व दोष-रहित जानकारी।',
      mythsBoxTitle: '3 मिथक, 3 सच',
      mythsTeaser: [
        {
          myth: 'मिथक: "गलत परवरिश से ऑटिज्म होता है।"',
          fact: 'सच: ऑटिज्म मस्तिष्क के विकास में एक प्राकृतिक अंतर है—परवरिश से नहीं होता।',
        },
        {
          myth: 'मिथक: "बच्चे बड़े होकर खुद ठीक हो जाएंगे, इंतजार करें।"',
          fact: 'सच: शुरुआती मदद से बच्चे बहुत तेजी से सीखते और आगे बढ़ते हैं।',
        },
        {
          myth: 'मिथक: "मनोरोग डॉक्टर का मतलब जीवन भर दवाइयां।"',
          fact: 'सच: अधिकतर बच्चों की शुरुआत खेल, बातचीत और माता-पिता के मार्गदर्शन से होती है।',
        },
      ],
      mythsCtaDesktop: 'मिथक और सच देखें',
      mythsCtaMobile: 'सभी मिथक और सच देखें',
      opdTitle: 'चाइल्ड ओपीडी (OPD) में क्या होता है',
      opdSubMobile: 'ओपीडी (बाह्य रोगी क्लिनिक) में मुलाकात शांत, मित्रवत और बिना जल्दबाजी के होती है।',
      opdImageAlt: 'एक मित्रवत भारतीय डॉक्टर माता-पिता से शांति से बात करते हुए और बच्चा क्रेयॉन से चित्र बनाते हुए',
      opdSteps: [
        {
          icon: 'door_open',
          tone: 'teal',
          title: '1. आगमन',
          desktopDesc: 'बच्चों के अनुकूल शांत और आरामदायक स्थान पर प्रतीक्षा करें।',
          mobileDesc: 'डेस्क पर पंजीकरण करें और खिलौनों व किताबों वाले कक्ष में बैठें।',
        },
        {
          icon: 'forum',
          tone: 'amber',
          title: '2. बातचीत',
          desktopDesc: 'बिना किसी झिझक के अपनी चिंताएं गोपनीय रूप से साझा करें।',
          mobileDesc: 'हमारी टीम के साथ अपनी बात निजी तौर पर साझा करें। हम बिना किसी निर्णय के सुनते हैं।',
        },
        {
          icon: 'extension',
          tone: 'navy',
          title: '3. आकलन',
          desktopDesc: 'आपके बच्चे के साथ हल्का-फुल्का खेल और बातचीत।',
          mobileDesc: 'हम बच्चे की क्षमताओं को समझने के लिए उनके साथ खेलते, चित्र बनाते या प्यार से बात करते हैं।',
        },
        {
          icon: 'checklist',
          tone: 'teal',
          title: '4. योजना',
          desktopDesc: 'घर, थेरेपी या स्कूल के लिए स्पष्ट और सरल कदम।',
          mobileDesc: 'आप घर के सरल उपायों, थेरेपी या स्कूल सहायता की स्पष्ट योजना लेकर जाते हैं।',
        },
      ],
      closingTitle: 'आप अकेले नहीं हैं, और मदद मांगने में कभी देर नहीं होती।',
      closingSub: 'यह जानने के लिए हमारा 2-मिनट का सरल चेक-इन आज़माएं कि आगे क्या मददगार हो सकता है।',
      closingCta: 'सरल चेक-इन शुरू करें',
    },
    knowTheSigns: {
      title: 'संकेत पहचानें',
      subDesktop: 'सरल भाषा में शुरुआती संकेत और डॉक्टर से मिलने का सही समय जानने के लिए उम्र चुनें।',
      subMobile: 'हर बच्चा अपनी गति से बढ़ता है। शुरुआती संकेत जानने के लिए नीचे बच्चे की उम्र चुनें।',
      whenToSeeLabel: 'डॉक्टर से कब मिलें',
      ageGroups: [
        {
          id: '0-3',
          ageRange: '0–3 वर्ष',
          label: 'नन्हे बच्चे',
          tabLabel: 'नन्हे बच्चे (0–3)',
          desktopSummary: 'नाम पुकारने पर देखना, उंगली से इशारा करना और पहले शब्द।',
          mobileSummary: 'मुस्कुराना, नाम पुकारने पर देखना, इशारा करना और पहले शब्द।',
          cardTone: 'white',
          panelTitle: 'नन्हे बच्चे (0–3 वर्ष)',
          signs: [
            '6 महीने तक बड़ी मुस्कान या खुशी की आवाज न निकालना।',
            '12 महीने तक अपना नाम पुकारने पर ध्यान न देना।',
            '12–14 महीने तक उंगली से इशारा करना या हाथ हिलाना न सीखना।',
            '16 महीने तक कोई एक शब्द भी न बोलना।',
            '24 महीने तक दो शब्दों के सार्थक वाक्य (जैसे "मम्मा पानी") न बोलना।',
            'किसी भी उम्र में पहले से आती हुई बोली या कौशल का खो जाना।',
          ],
          whenToSeeDesktop: 'यदि आप ये शुरुआती संकेत देखें तो जल्द हमारे चाइल्ड ओपीडी आएं—शुरुआती खेल और स्पीच मदद बहुत असरदार होती है।',
          whenToSeeMobile: 'यदि 12 महीने तक नाम पर प्रतिक्रिया न हो या बच्चा बोलना बंद कर दे, तो जल्द हमारे चाइल्ड ओपीडी आएं। शुरुआती मदद बहुत लाभकारी होती है।',
        },
        {
          id: '3-6',
          ageRange: '3–6 वर्ष',
          label: 'प्री-स्कूल',
          tabLabel: 'प्री-स्कूल (3–6)',
          desktopSummary: 'साथियों के साथ खेलना, बोलने की स्पष्टता और जिद।',
          mobileSummary: 'अन्य बच्चों के साथ खेलना, स्पष्ट बोलना और तेज गुस्सा।',
          cardTone: 'amber',
          panelTitle: 'प्री-स्कूल (3–6 वर्ष)',
          signs: [
            'बोली बहुत अस्पष्ट होना या सरल वाक्यों में बात करने में कठिनाई।',
            'अन्य बच्चों से कतराना और हमेशा अकेले खेलना पसंद करना।',
            'हर दिन बहुत बार और लंबे समय तक तेज गुस्सा या जिद करना।',
            'पसंदीदा कहानी या भोजन के समय भी एक जगह न बैठ पाना।',
            'तेज डर जो स्कूल जाने या सोने में बाधा डालते हों।',
          ],
          whenToSeeDesktop: 'यदि गुस्सा, बेचैनी या बोलने की समस्या कई हफ्तों से परिवार के दैनिक जीवन को कठिन बना रही हो, तो डॉक्टर से मिलें।',
          whenToSeeMobile: 'यदि कई हफ्तों से गुस्सा, बेचैनी या बोलने में कठिनाई घर या प्री-स्कूल को बहुत कठिन बना रही हो, तो सलाह जरूर लें।',
        },
        {
          id: '6-12',
          ageRange: '6–12 वर्ष',
          label: 'स्कूल के बच्चे',
          tabLabel: 'स्कूल के बच्चे (6–12)',
          desktopSummary: 'पढ़ना-लिखना, कक्षा में बैठना, दोस्ती और स्कूल की चिंता।',
          mobileSummary: 'पढ़ने-लिखने में कठिनाई, कक्षा में ध्यान, दोस्ती और स्कूल का डर।',
          cardTone: 'navy',
          panelTitle: 'स्कूल के बच्चे (6–12 वर्ष)',
          signs: [
            'बातचीत में समझदार होने के बावजूद पढ़ने, लिखने या गणित में बहुत संघर्ष करना।',
            'निर्देश जल्दी भूल जाना, सामान खोना या होमवर्क पूरा न कर पाना।',
            'स्कूल जाने की सुबह बिना शारीरिक कारण के पेट दर्द या सिरदर्द होना।',
            'घर या स्कूल में बार-बार गुस्सा करना या नियमों से इनकार करना।',
            'उदास रहना या कहना कि "मैं बेवकूफ हूं" या "मुझसे कोई दोस्ती नहीं करता"।',
          ],
          whenToSeeDesktop: 'यदि पढ़ाई, दोस्ती या आत्मविश्वास कम हो रहा हो, तो जांच से सीखने की जरूरत या चिंता का समय पर पता चल सकता है।',
          whenToSeeMobile: 'यदि पढ़ाई, दोस्ती या बच्चे का आत्मविश्वास घट रहा है, तो शांत आकलन से सीखने की जरूरत या चिंता की समय पर पहचान हो सकती है।',
        },
        {
          id: '12-18',
          ageRange: '12–18 वर्ष',
          label: 'किशोर',
          tabLabel: 'किशोर (12–18)',
          desktopSummary: 'परीक्षा का तनाव, नींद में बदलाव और लगातार उदासी।',
          mobileSummary: 'परीक्षा का तनाव, नींद में बदलाव, परिवार से दूरी और उदासी।',
          cardTone: 'teal',
          panelTitle: 'किशोर (12–18 वर्ष)',
          signs: [
            'परिवार, दोस्तों या पहले से पसंद रहे शौक से दूरी बना लेना।',
            'नींद या भूख में बहुत बड़ा बदलाव आना।',
            '2 सप्ताह से अधिक समय तक लगातार उदासी या चिड़चिड़ापन रहना।',
            'परीक्षा, असफलता या लोगों से मिलने का अत्यधिक डर।',
            'खुद को बेकार समझने या खुद को नुकसान पहुंचाने की बातें करना।',
          ],
          whenToSeeDesktop: 'खुद को नुकसान पहुंचाने की बात होने पर तुरंत टेली-मानस 14416 पर कॉल करें। लगातार उदासी के लिए इसी सप्ताह ओपीडी आएं।',
          whenToSeeMobile: 'यदि किशोर खुद को नुकसान पहुंचाने की बात करे, तो तुरंत टेली-मानस 14416 पर कॉल करें। लगातार उदासी या नींद बदलाव के लिए इस सप्ताह परामर्श लें।',
        },
      ],
      closingTitle: 'शुरुआती संकेतों को पहचानना आपकी ताकत है, कमजोरी नहीं।',
      closingSub: 'यह जानने के लिए हमारा 2-मिनट का सरल चेक-इन आज़माएं कि विशेषज्ञ से बात करना मददगार होगा या नहीं।',
      closingCta: 'चेक-इन टूल आज़माएं',
    },
    conditionsPage: {
      title: 'समस्याएं और मार्गदर्शन',
      subDesktop: 'संकेत, कारण, जांच और घर पर मदद के सरल व दोष-रहित मार्गदर्शन के लिए बाईं ओर से कोई विषय चुनें।',
      subMobile: 'यह क्या है, क्यों होता है और आप घर पर कैसे मदद कर सकते हैं, यह जानने के लिए किसी भी कार्ड पर टैप करें।',
      guideBadge: 'गाइड',
      sectionLabels: {
        what: 'यह क्या है',
        signs: 'सामान्य संकेत',
        causes: 'इसके कारण (और क्या कारण नहीं है)',
        assessed: 'इसकी जांच कैसे होती है',
        treatment: 'उपचार और सहायता',
        home: 'आप घर पर कैसे मदद कर सकते हैं',
      },
      items: [
        {
          id: 'autism',
          shortTitle: 'ऑटिज्म',
          shortSubtitle: 'सामाजिक जुड़ाव और संवेदनशीलता',
          mobileSubtitle: 'बातचीत, जुड़ाव और आवाज/रोशनी की संवेदनशीलता में अंतर।',
          title: 'ऑटिज्म (Autism Spectrum)',
          cardTone: 'teal',
          what: 'ऑटिज्म बच्चे के मस्तिष्क के विकास का एक प्राकृतिक अंतर है। यह तय करता है कि बच्चा कैसे बात करता, खेलता, लोगों से जुड़ता और आवाजों को महसूस करता है।',
          signs: 'नाम पर न मुड़ना, आंख मिलाकर बात न करना, बोलने में देरी, एक ही बात दोहराना, या तेज आवाज से परेशान होना।',
          causes: 'यह जन्म से पहले मस्तिष्क और आनुवंशिक अंतर के कारण होता है। माता-पिता की परवरिश, मोबाइल फोन या टीकों से ऑटिज्म नहीं होता।',
          assessed: 'इसके लिए कोई खून की जांच या स्कैन नहीं होता। डॉक्टर बच्चे के खेलने व बातचीत के तरीके को देखते हैं और घर की बातें सुनते हैं।',
          treatment: 'स्पीच थेरेपी, ऑक्यूपेशनल थेरेपी और माता-पिता के साथ खेल आधारित प्रशिक्षण बच्चों को आगे बढ़ने में मदद करते हैं।',
          home: 'खेलते समय बच्चे की रुचि का साथ दें, छोटे और स्पष्ट वाक्य बोलें, दिनचर्या स्थिर रखें और हर छोटे कदम की सराहना करें।',
        },
        {
          id: 'adhd',
          shortTitle: 'एडीएचडी (ADHD)',
          shortSubtitle: 'ध्यान और अत्यधिक ऊर्जा',
          mobileSubtitle: 'एक जगह बैठने, ध्यान लगाने या रुककर सोचने में कठिनाई।',
          title: 'एडीएचडी (ADHD)',
          cardTone: 'amber',
          what: 'एडीएचडी का अर्थ है कि बच्चे के मस्तिष्क को ध्यान भटकाने वाली चीजों को रोकने, शांत बैठने या सोचकर कदम उठाने में अधिक मेहनत लगती है।',
          signs: 'बार-बार सामान खोना, कक्षा में सीट से उठ जाना, बीच में बोलना, होमवर्क पूरा न कर पाना या हर समय चलते रहना।',
          causes: 'मस्तिष्क रसायन और पारिवारिक आनुवंशिकी। यह आलस्य, ज्यादा मीठा खाने या खराब अनुशासन से नहीं होता।',
          assessed: 'डॉक्टर माता-पिता और शिक्षकों से बात करते हैं, सरल सूची का उपयोग करते हैं और बच्चे के व्यवहार को समझते हैं।',
          treatment: 'माता-पिता का मार्गदर्शन, कक्षा में बैठने की रणनीति, व्यवहार थेरेपी और जरूरत पड़ने पर डॉक्टर की देखरेख में सुरक्षित दवा।',
          home: 'होमवर्क को 10-मिनट के छोटे हिस्सों में बांटें, चित्र वाली सूची बनाएं, तुरंत शाबाशी दें और रोज बाहर खेलने दें।',
        },
        {
          id: 'learning',
          shortTitle: 'सीखने की कठिनाइयां',
          shortSubtitle: 'पढ़ना, लिखना और गणित',
          mobileSubtitle: 'समझदार बच्चे जिन्हें पढ़ने, लिखने या गणित में कठिनाई होती है।',
          title: 'सीखने की कठिनाइयां (डिस्लेक्सिया आदि)',
          cardTone: 'navy',
          what: 'एक समझदार बच्चे का मस्तिष्क अक्षरों, ध्वनियों या संख्याओं को अलग तरीके से समझता है, जिससे पढ़ना, लिखना या गणित कठिन हो जाता है।',
          signs: 'अक्षरों को उल्टा लिखना, धीरे पढ़ना, वर्तनी में गलतियां करना, जबकि बातचीत में बच्चा बहुत तेज हो।',
          causes: 'मस्तिष्क द्वारा अक्षरों को पढ़ने का प्राकृतिक अंतर। यह कम बुद्धि या मेहनत की कमी नहीं है।',
          assessed: 'बाल मनोवैज्ञानिक मित्रवत तरीके से पढ़ने, लिखने और पहेली की गतिविधियों के जरिए आकलन करते हैं।',
          treatment: 'विशेष उपचारात्मक शिक्षण (कदम-दर-कदम कोचिंग) और स्कूल परीक्षा में अतिरिक्त समय जैसी सुविधाएं।',
          home: 'मजे के लिए साथ में जोर से पढ़ें, भाई-बहनों से अंकों की तुलना न करें और बच्चे की रचनात्मक ताकत को बढ़ाएं।',
        },
        {
          id: 'anxiety',
          shortTitle: 'चिंता (Anxiety)',
          shortSubtitle: 'गहरी और लगातार चिंता',
          mobileSubtitle: 'तेज चिंता जो स्कूल, नींद या खेल में बाधा डाले।',
          title: 'चिंता (Strong, Lasting Worries)',
          cardTone: 'white',
          what: 'हर बच्चा कभी-कभी चिंता करता है। जब चिंता बहुत बड़ी हो जाए और स्कूल, दोस्तों या नींद में बाधा डाले, तो मदद जरूरी होती है।',
          signs: 'स्कूल से पहले पेट दर्द या सिरदर्द, माता-पिता से चिपके रहना, रोना या बार-बार "क्या होगा अगर..." पूछना।',
          causes: 'संवेदनशील स्वभाव, तनावपूर्ण घटनाएं या पढ़ाई का दबाव। यह कमजोरी की निशानी नहीं है।',
          assessed: 'बच्चे और माता-पिता के साथ शांत बातचीत से समझा जाता है कि चिंता किस बात से बढ़ती है।',
          treatment: 'बातचीत थेरेपी (शांत सांस लेना और छोटे-छोटे साहसी कदम सीखना) और परिवार का सहयोग। अधिकतर बच्चे पूरी तरह ठीक हो जाते हैं।',
          home: 'डर को अनदेखा किए बिना सुनें, साथ में धीमी सांस लेने का अभ्यास करें और छोटे कदम बढ़ाने का हौसला दें।',
        },
        {
          id: 'depression',
          shortTitle: 'अवसाद (Depression)',
          shortSubtitle: 'लगातार उदासी या थकान',
          mobileSubtitle: 'हफ्तों तक बनी रहने वाली उदासी, थकान या रुचि की कमी।',
          title: 'अवसाद (Lasting Low Mood)',
          cardTone: 'white',
          what: 'यह सिर्फ एक बुरा दिन नहीं है—अवसाद एक गहरी भारी भावना है जो बच्चे या किशोर को हफ्तों तक थका हुआ, उदास या चिड़चिड़ा बना देती है।',
          signs: 'दोस्तों से दूरी बनाना, बहुत कम या बहुत ज्यादा सोना, पढ़ाई में गिरावट या खुद को बेकार समझना।',
          causes: 'मस्तिष्क रसायन, लगातार तनाव, बुलिंग या किसी नुकसान का असर। यह एक वास्तविक स्वास्थ्य स्थिति है, नाटक नहीं।',
          assessed: 'बाल मनोरोग विशेषज्ञ या मनोवैज्ञानिक के साथ निजी और सहयोगी बातचीत।',
          treatment: 'काउंसलिंग, परिवार का साथ, अच्छी नींद की दिनचर्या और जरूरत पड़ने पर डॉक्टर की देखरेख में उपचार।',
          home: 'डांटे बिना प्यार से बात जारी रखें, साथ बैठकर भोजन करें और उन्हें बिना शर्त प्यार का अहसास कराएं।',
        },
        {
          id: 'behaviour',
          shortTitle: 'व्यवहार की समस्याएं',
          shortSubtitle: 'बार-बार गुस्सा या जिद',
          mobileSubtitle: 'लगातार गुस्सा, बहस करना या नियम मानने में कठिनाई।',
          title: 'व्यवहार की समस्याएं',
          cardTone: 'white',
          what: 'जब गुस्सा, बहस करना या नियम तोड़ना लगभग रोज होने लगे और घर या स्कूल में तनाव बढ़ा दे।',
          signs: 'तेज गुस्सा फूटना, मारना, बड़ों की बात न मानना या दूसरों को दोष देना।',
          causes: 'अक्सर यह बच्चे की छिपी हुई निराशा, पढ़ाई के तनाव या अस्पष्ट सीमाओं का संकेत होता है—बुरे चरित्र का नहीं।',
          assessed: 'यह समझना कि गुस्सा कब और क्यों आता है, और इसके पीछे एडीएचडी या सीखने की समस्या की जांच करना।',
          treatment: 'माता-पिता के लिए शांत व नियमबद्ध मार्गदर्शन प्रशिक्षण और बच्चे को अपनी भावनाएं शब्दों में कहना सिखाना।',
          home: 'तूफान के समय शांत रहें, अच्छे व्यवहार की तुरंत तारीफ करें और घर के नियम स्पष्ट व स्थिर रखें।',
        },
      ],
      closingTitle: 'सही सहयोग से हर बच्चा सीख और आगे बढ़ सकता है।',
      closingCta: 'चाइल्ड ओपीडी आएं',
    },
    mythsPage: {
      title: 'मिथक और सच',
      sub: 'आम भ्रम और भरोसेमंद सच के बीच पलटने के लिए किसी भी कार्ड पर टैप करें।',
      mythLabel: 'मिथक',
      factLabel: 'सच',
      tapToFlip: 'सच जानने के लिए टैप करें',
      tapToReturn: 'मिथक दोबारा देखने के लिए टैप करें',
      cards: [
        {
          id: 'm1',
          mythTitle: '"गलत परवरिश से ऑटिज्म होता है।"',
          factTitle: 'सच: परवरिश से कभी ऑटिज्म नहीं होता।',
          factBody: 'ऑटिज्म जन्म से पहले मस्तिष्क के विकास का एक प्राकृतिक अंतर है। प्यार करने वाले माता-पिता के बच्चों में भी ऑटिज्म हो सकता है।',
        },
        {
          id: 'm2',
          mythTitle: '"टीकों (Vaccines) से ऑटिज्म होता है।"',
          factTitle: 'सच: टीके सुरक्षित हैं और ऑटिज्म नहीं करते।',
          factBody: 'दुनिया भर के लाखों बच्चों पर दशकों के शोध ने साबित किया है कि टीके बच्चे की सुरक्षा करते हैं और उनका ऑटिज्म से कोई संबंध नहीं है।',
        },
        {
          id: 'm3',
          mythTitle: '"बच्चे बड़े होकर खुद ठीक हो जाएंगे, इंतजार करें।"',
          factTitle: 'सच: इंतजार करने से बेहतर है समय पर मदद लेना।',
          factBody: 'शुरुआती वर्षों में बच्चे का दिमाग सबसे तेजी से बढ़ता है। जल्दी स्पीच, खेल या सीखने की मदद मिलने से बच्चा आसानी से आगे बढ़ता है।',
        },
        {
          id: 'm4',
          mythTitle: '"सिर्फ कमजोर बच्चों को ही चिंता या अवसाद होता है।"',
          factTitle: 'सच: चिंता और अवसाद स्वास्थ्य स्थितियां हैं, कमजोरी नहीं।',
          factBody: 'होशियार और मजबूत बच्चे भी कभी-कभी दबाव महसूस कर सकते हैं। सही सुनने और मदद से वे पूरी तरह उबरते हैं।',
        },
      ],
      closingTitle: 'सही जानकारी मन से बोझ हल्का कर देती है।',
      closingCta: 'माता-पिता के लिए व्यावहारिक सुझाव पढ़ें',
    },
    parentsPage: {
      title: 'माता-पिता और दादा-दादी के लिए',
      sub: 'रोजमर्रा की छोटी और प्यार भरी आदतें बच्चे के मन, नींद और व्यवहार में बड़ा बदलाव लाती हैं।',
      imageAlt: 'मुस्कुराते भारतीय पिता और छोटा बेटा साथ में गमले के पौधे को पानी देते हुए',
      tips: [
        {
          id: 'p1',
          title: '1. नियमित दैनिक दिनचर्या',
          body: 'जागने, खाने, खेलने और होमवर्क का समय हर दिन लगभग एक जैसा रखें। इससे बच्चे सुरक्षित महसूस करते हैं और सोने के समय जिद कम होती है।',
          tone: 'white',
        },
        {
          id: 'p2',
          title: '2. शांत स्क्रीन समय',
          body: 'खाने के समय और सोने से 1 घंटे पहले फोन या टीवी बंद रखें। 2 साल से छोटे बच्चों के लिए स्क्रीन की जगह बातचीत, गाना और खेल चुनें।',
          tone: 'teal',
        },
        {
          id: 'p3',
          title: '3. भावनाओं पर बात करना',
          body: 'रोज 10 मिनट बिना फोन के बच्चे के पास बैठें। सलाह देने से पहले भावनाओं को नाम दें: "लगता है आज आप थोड़ा निराश थे।"',
          tone: 'white',
        },
        {
          id: 'p4',
          title: '4. जिद और गुस्से को शांति से संभालना',
          body: 'पास रहें और आवाज धीमी रखें। गुस्सा शांत होने पर गले लगाएं और अगली बार क्या करना है इस पर छोटी बात करें। कभी मारें या शर्मिंदा न करें।',
          tone: 'amber',
        },
        {
          id: 'p5',
          title: '5. सुकून भरी नींद',
          body: 'गुनगुना स्नान, धीमी रोशनी और छोटी कहानी दिमाग को शांत करते हैं। स्कूल के बच्चों को 9–11 घंटे और किशोरों को 8–10 घंटे की नींद चाहिए।',
          tone: 'white',
        },
      ],
      guidesTitle: 'एक-पृष्ठ की पारिवारिक गाइड',
      guidesSub: 'सरल चेकलिस्ट जिन्हें आप सहेज सकते हैं या परिवार के साथ पढ़ सकते हैं।',
      guideBadge: 'गाइड',
      closeGuideLabel: 'बंद करें',
      printGuideLabel: 'प्रिंट करें',
      guides: [
        {
          id: 'g-bedtime',
          title: 'सोने की शांत दिनचर्या (1-पृष्ठ)',
          subtitle: 'सुकून भरी रातों के लिए 4 सरल कदम',
          steps: [
            'सोने से 60 मिनट पहले सभी फोन, टैबलेट और टीवी बंद कर दें।',
            'हर रात एक ही समय पर गुनगुना दूध या हल्का स्नान कराएं।',
            'कमरे की रोशनी कम करें और 10 मिनट कहानी पढ़ें या दिन की एक अच्छी बात साझा करें।',
            'कमरा शांत रखें और छोटे बच्चों को प्यार से शुभरात्रि कहें।',
          ],
        },
        {
          id: 'g-play',
          title: 'बिना स्क्रीन के खेल (0–6 वर्ष)',
          subtitle: 'घर की चीजों से रोजमर्रा के खेल',
          steps: [
            'रसोई के सुरक्षित खेल: रंगीन कटोरियों या चम्मचों को छांटना।',
            'कहानी और इशारों के खेल: कविता गाएं और रुकें ताकि बच्चा शब्द पूरा करे।',
            'बाहर की सैर: रोज 20 मिनट पेड़ गिनें, पक्षी देखें या खुली हवा में खेलें।',
            'कल्पना के खेल: खिलौनों को खाना खिलाना या डिब्बों से घर बनाना।',
          ],
        },
        {
          id: 'g-exam',
          title: 'घर पर परीक्षा तनाव में मदद',
          subtitle: 'परीक्षा के समय आत्मविश्वास बनाए रखना',
          steps: [
            'बच्चे को याद दिलाएं कि मेहनत अधिक जरूरी है, दूसरों से अंकों की तुलना न करें।',
            'पढ़ाई को 35-मिनट के हिस्सों में बांटें और बीच में 10 मिनट का आराम दें।',
            '8–9 घंटे की नींद सुनिश्चित करें—थका दिमाग कम याद रख पाता है।',
            'समय पर भोजन दें और यदि बच्चा डरा हुआ लगे तो प्यार से सुनें।',
          ],
        },
      ],
      closingTitle: 'आपको परफेक्ट माता-पिता बनने की जरूरत नहीं है—बस बच्चे के साथ मौजूद रहें।',
      closingCta: 'सरल चेक-इन शुरू करें',
    },
    teachersPage: {
      title: 'शिक्षकों के लिए',
      sub: 'शिक्षक अक्सर किसी भी अन्य व्यक्ति से पहले बच्चे की खामोश कठिनाई को पहचान लेते हैं। आपका धैर्य बच्चे का जीवन बदल सकता है।',
      imageAlt: 'एक स्नेही भारतीय शिक्षिका छात्र की डेस्क के पास झुककर मुस्कुराते हुए प्रोत्साहित कर रही हैं',
      sections: [
        {
          id: 't1',
          title: 'संघर्ष कर रहे बच्चे को पहचानना',
          body: '"आलसी" या "शरारती" कहने से आगे देखें: अंकों में अचानक गिरावट, लंच में अकेले बैठना, बार-बार मेडिकल रूम जाना या जोर से पढ़ने से बचना।',
          tone: 'white',
        },
        {
          id: 't2',
          title: 'कक्षा के उपाय',
          body: 'ध्यान भटकने वाले छात्रों को आगे बिठाएं, एक समय में एक निर्देश दें, छोटे ब्रेक दें और सबके सामने डांटने की बजाय अकेले में प्रोत्साहित करें।',
          tone: 'teal',
        },
        {
          id: 't3',
          title: 'माता-पिता से संवेदनशील बातचीत',
          body: 'शुरुआत बच्चे की खूबियों से करें। किसी लेबल की जगह शांत अवलोकन साझा करें ("मैंने देखा कि आरव पढ़ते समय जल्दी थक जाता है")।',
          tone: 'amber',
        },
        {
          id: 't4',
          title: 'रेफरल मार्गदर्शन',
          body: 'स्कूल काउंसलर या हमारे चाइल्ड ओपीडी से मिलने का सुझाव दें। शिक्षक का एक छोटा सा नोट डॉक्टरों की बहुत मदद करता है।',
          tone: 'navy',
        },
      ],
      closingTitle: 'एक सहयोगी शिक्षक किसी बच्चे के जीवन का सबसे बड़ा मोड़ बन सकता है।',
      closingCta: 'परिवार को मदद कैसे दिलाएं',
    },
    checkInPage: {
      title: 'सरल चेक-इन टूल',
      sub: 'आगे किस तरह की मदद उपयोगी हो सकती है, यह समझने के लिए अपने बच्चे के बारे में 3 छोटे सवालों के जवाब दें।',
      notDiagnosisTitle: 'यह चिकित्सा निदान (Diagnosis) नहीं है',
      notDiagnosisBody: 'आपके बच्चे पर कोई अंक या लेबल नहीं लगाया जाता। यह केवल आपके अगले कदम का मार्गदर्शन करता है।',
      stepOfLabel: (step, total) => `चरण ${step} / ${total}`,
      finalStepLabel: 'आपका अगला कदम',
      privacyTag: 'गोपनीय और सहेजा नहीं जाता',
      backLabel: 'वापस',
      q0Title: 'आपके बच्चे की उम्र क्या है?',
      ageOptions: [
        { id: '0-3', label: '0–3 वर्ष (नन्हे बच्चे)' },
        { id: '3-6', label: '3–6 वर्ष (प्री-स्कूल)' },
        { id: '6-12', label: '6–12 वर्ष (स्कूल के बच्चे)' },
        { id: '12-18', label: '12–18 वर्ष (किशोर)' },
      ],
      q1ByAge: {
        '0-3': 'क्या आपने देखा है कि बच्चा अपने नाम पर ध्यान नहीं देता, इशारा नहीं करता, या पहले बोले जाने वाले शब्द भूल गया है?',
        '3-6': 'क्या आपके प्री-स्कूल बच्चे को बहुत बार तेज गुस्सा आता है, बोली अस्पष्ट है, या अन्य बच्चों के साथ खेलने में कठिनाई होती है?',
        '6-12': 'क्या आपका बच्चा दो सप्ताह से अधिक समय से चिंतित, उदास रहता है या पढ़ाई व ध्यान में संघर्ष कर रहा है?',
        '12-18': 'क्या आपका किशोर दो सप्ताह से अधिक समय से चिंतित, उदास, अलग-थलग रहता है या नींद व परीक्षा के तनाव से जूझ रहा है?',
      },
      q1Options: [
        { value: 'yes', label: 'हां, अक्सर' },
        { value: 'sometimes', label: 'कभी-कभी' },
        { value: 'no', label: 'ज्यादा नहीं' },
      ],
      q2Title: 'क्या इन भावनाओं या व्यवहार से घर का माहौल, नींद या स्कूल कठिन हो रहा है?',
      q2Options: [
        { value: 'yes', label: 'हां, काफी कठिन लगता है' },
        { value: 'sometimes', label: 'थोड़ा बहुत' },
        { value: 'no', label: 'नहीं, सब ठीक है' },
      ],
      resultConcernTitle: 'विशेषज्ञ से बात करना आपके लिए मददगार हो सकता है',
      resultConcernBody:
        'आपको यह सब अकेले नहीं संभालना है। हमारे चाइल्ड ओपीडी में एक शांत बातचीत आपको स्पष्ट उत्तर और घर के लिए व्यावहारिक कदम दे सकती है।',
      resultSteadyTitle: 'अभी स्थिति संतुलित लगती है',
      resultSteadyBody:
        'अपनी प्यार भरी दैनिक दिनचर्या जारी रखें और यदि कोई नया प्रश्न आए तो कभी भी वापस आएं। हमारी माता-पिता और शिक्षक गाइड हमेशा उपलब्ध हैं।',
      findHelpCta: 'अपने पास मदद पाएं',
      startOverBtn: 'फिर से शुरू करें',
      closingTitle: 'सवाल पूछना दिखाता है कि आप अपने बच्चे की कितनी परवाह करते हैं।',
      closingCta: 'माता-पिता के लिए दैनिक सुझाव पढ़ें',
    },
    findHelpPage: {
      title: 'मदद पाएं',
      sub: 'हमारा चाइल्ड ओपीडी (बाह्य रोगी क्लिनिक) एक सुरक्षित और अपनापन देने वाला स्थान है। आपकी पहली मुलाकात के लिए पूरी जानकारी यहां है।',
      reachTitle: 'बाल मनोरोग ओपीडी कैसे पहुंचें',
      addressLabel: 'पता:',
      addressValue:
        'बाल मनोरोग ओपीडी विभाग, मेंटल हेल्थ हॉस्पिटल, शाहीबाग, अहमदाबाद, गुजरात',
      timingsLabel: 'ओपीडी समय:',
      timingsValue:
        'सोमवार से शनिवार, सुबह की ओपीडी (कृपया अस्पताल पंजीकरण डेस्क से वर्तमान समय की पुष्टि करें)',
      phoneLabel: 'संपर्क और सहायता:',
      phoneValue:
        'अस्पताल ओपीडी पंजीकरण डेस्क, शाहीबाग, अहमदाबाद • 24x7 मुफ्त हेल्पलाइन: टेली-मानस 14416',
      mapTitle: 'मेंटल हेल्थ हॉस्पिटल, शाहीबाग, अहमदाबाद',
      mapSub: 'बाल मनोरोग ओपीडी विभाग · शाहीबाग, अहमदाबाद, गुजरात',
      bringTitle: 'साथ क्या लाएं',
      bringItems: [
        'पिछली कोई मेडिकल या स्कूल रिपोर्ट (यदि उपलब्ध हो)।',
        'यदि पढ़ाई की चिंता हो, तो बच्चे के शिक्षक का एक छोटा नोट।',
        'प्रतीक्षा के समय आराम के लिए बच्चे का पसंदीदा छोटा खिलौना या नाश्ता।',
      ],
      expectTitle: 'क्या उम्मीद करें',
      expectBody:
        'आप एक ऐसे डॉक्टर से मिलेंगे जो धैर्य से सुनते हैं। कोई दर्दनाक जांच नहीं होती—सिर्फ शांत बातचीत और बच्चे के साथ हल्का खेल होता है।',
      faqTitle: 'सामान्य प्रश्न',
      faqs: [
        {
          id: 'faq1',
          question: 'क्या मेरे बच्चे को तुरंत दवाई दे दी जाएगी?',
          answer:
            'नहीं। अधिकतर बच्चे माता-पिता के मार्गदर्शन, प्ले थेरेपी, स्पीच थेरेपी या स्कूल सहायता से ही बेहतर हो जाते हैं। दवाई तभी दी जाती है जब वास्तव में जरूरी हो।',
          defaultOpen: true,
        },
        {
          id: 'faq2',
          question: 'क्या हमारी मुलाकात गोपनीय रखी जाएगी?',
          answer:
            'हां। आप हमारी टीम से जो भी साझा करते हैं वह पूरी तरह गोपनीय रहता है और आपकी अनुमति के बिना किसी को नहीं बताया जाता।',
        },
      ],
      helplinesTitleDesktop: '24x7 मुफ्त हेल्पलाइन',
      helplinesTitleMobile: 'पूरे भारत में 24x7 मुफ्त हेल्पलाइन',
      callTeleManas: 'टेली-मानस 14416 पर कॉल करें',
      callChildline: 'चाइल्डलाइन 1098 पर कॉल करें',
      callEmergency: 'आपातकालीन 112',
      closingTitle: 'मदद के लिए हाथ बढ़ाना अपने बच्चे के लिए उठाया गया सबसे साहसी पहला कदम है।',
      closingCta: 'मुख्य पृष्ठ पर वापस जाएं',
    },
  },

  gu: {
    brandName: 'બાળ મનોરોગ OPD',
    departmentName: 'બાળ મનોરોગ OPD વિભાગ',
    hospitalName: 'મેન્ટલ હેલ્થ હોસ્પિટલ, શાહીબાગ, અમદાવાદ',
    nav: {
      home: 'હોમ',
      'know-the-signs': 'લક્ષણો ઓળખો',
      conditions: 'સ્થિતિઓ અને માર્ગદર્શન',
      'myths-facts': 'માન્યતાઓ અને સત્ય',
      'for-parents': 'માતા-પિતા માટે',
      'for-teachers': 'શિક્ષકો માટે',
      'check-in-tool': 'ચેક-ઇન ટૂલ',
      'find-help': 'મદદ મેળવો',
    },
    menuOpenLabel: 'નેવિગેશન મેનૂ ખોલો',
    menuCloseLabel: 'નેવિગેશન મેનૂ બંધ કરો',
    crisis: {
      desktopLabel: 'અત્યારે મદદ જોઈએ છે? મફત અને ગોપનીય 24x7 સહાય:',
      mobileLabel: 'અત્યારે મદદ જોઈએ છે? મફત અને ગોપનીય:',
      teleManas: 'ટેલિ-માનસ 14416 (24x7)',
      childline: 'ચાઇલ્ડલાઇન 1098',
      emergency: 'ઇમરજન્સી 112',
    },
    footer: {
      addressLineDesktop:
        'બાળ મનોરોગ OPD વિભાગ • મેન્ટલ હેલ્થ હોસ્પિટલ, શાહીબાગ, અમદાવાદ, ગુજરાત',
      addressMobile:
        'બાળ મનોરોગ OPD વિભાગ, મેન્ટલ હેલ્થ હોસ્પિટલ, શાહીબાગ, અમદાવાદ, ગુજરાત',
      timingsMobile: 'OPD સમય: સોમવારથી શનિવાર, સવારની OPD (જાહેર રજાઓ સિવાય)',
      phoneMobile: '24x7 માનસિક સ્વાસ્થ્ય હેલ્પલાઇન: ટેલિ-માનસ 14416',
      disclaimer: 'આ વેબસાઇટ માત્ર જાગૃતિ માટે છે અને ડોક્ટરની તપાસનો વિકલ્પ નથી.',
    },
    home: {
      heroTitle: 'દરેક બાળકનું મન મહત્વનું છે',
      heroSub:
        'જેમ બાળકનું શરીર વધે છે, તેમ તેમની લાગણીઓ, શીખવાની ક્ષમતા અને વર્તન પણ વિકસે છે. વહેલી અને પ્રેમાળ મદદ બાળક અને સમગ્ર પરિવારનું જીવન સુખી બનાવે છે.',
      heroImageAlt: 'હસતા ભારતીય માતા-પિતા અને દાદી એક નાના બાળક સાથે વાર્તાની ચોપડી વાંચતા',
      ctaSigns: 'લક્ષણો ઓળખો',
      ctaHelp: 'મદદ મેળવો',
      ageSectionTitle: 'શું આ ઉંમરનો તબક્કો છે કે કંઈક વધુ?',
      ageSectionSub: 'તમારા બાળકની ઉંમર પસંદ કરીને જાણો કે શું સામાન્ય છે અને ક્યારે થોડી મદદ ઉપયોગી થાય છે.',
      conditionsTitle: 'સામાન્ય ચિંતાઓ જેમાં અમે મદદ કરીએ છીએ',
      conditionsSubMobile: 'દરેક સ્થિતિ શું છે અને તમે ઘરે કેવી રીતે મદદ કરી શકો છો તેની સરળ, દોષ-મુક્ત માહિતી.',
      mythsBoxTitle: '3 માન્યતાઓ, 3 સત્ય',
      mythsTeaser: [
        {
          myth: 'માન્યતા: "ખરાબ ઉછેરથી ઓટિઝમ થાય છે."',
          fact: 'સત્ય: ઓટિઝમ મગજના વિકાસનો કુદરતી તફાવત છે—ઉછેરને કારણે ક્યારેય થતું નથી.',
        },
        {
          myth: 'માન્યતા: "બાળકો મોટા થતાં જાતે સુધરી જશે, રાહ જુઓ."',
          fact: 'સત્ય: વહેલી મદદ બાળકોને ખૂબ ઝડપથી આગળ વધવામાં મદદ કરે છે.',
        },
        {
          myth: 'માન્યતા: "મનોચિકિત્સક એટલે જીવનભરની દવાઓ."',
          fact: 'સત્ય: મોટાભાગના બાળકોની શરૂઆત રમત, વાતચીત અને માતા-પિતાના માર્ગદર્શનથી થાય છે.',
        },
      ],
      mythsCtaDesktop: 'માન્યતાઓ અને સત્ય જુઓ',
      mythsCtaMobile: 'બધી માન્યતાઓ અને સત્ય જુઓ',
      opdTitle: 'ચાઇલ્ડ OPD માં શું થાય છે',
      opdSubMobile: 'OPD (આઉટપેશન્ટ ક્લિનિક) મુલાકાતો શાંત, મૈત્રીપૂર્ણ અને ઉતાવળ વગરની હોય છે.',
      opdImageAlt: 'એક મૈત્રીપૂર્ણ ભારતીય ડોક્ટર માતા-પિતા સાથે શાંતિથી વાત કરતા અને બાળક ક્રેયોન્સથી ચિત્ર દોરતું',
      opdSteps: [
        {
          icon: 'door_open',
          tone: 'teal',
          title: '1. મુલાકાત',
          desktopDesc: 'બાળકો માટે અનુકૂળ અને શાંત જગ્યાએ રાહ જુઓ.',
          mobileDesc: 'ડેસ્ક પર નોંધણી કરાવો અને રમકડાં તથા પુસ્તકોવાળા વિસ્તારમાં રાહ જુઓ.',
        },
        {
          icon: 'forum',
          tone: 'amber',
          title: '2. વાતચીત',
          desktopDesc: 'કોઈપણ સંકોચ વિના તમારી ચિંતાઓ ખાનગીમાં જણાવો.',
          mobileDesc: 'અમારી ટીમ સાથે તમારી વાત ખાનગીમાં શેર કરો. અમે કોઈ પણ નિર્ણય વગર સાંભળીએ છીએ.',
        },
        {
          icon: 'extension',
          tone: 'navy',
          title: '3. મૂલ્યાંકન',
          desktopDesc: 'તમારા બાળક સાથે પ્રેમાળ રમત અને વાતચીત.',
          mobileDesc: 'બાળકની ક્ષમતા સમજવા માટે અમે તેમની સાથે રમીએ, ચિત્રો દોરીએ કે પ્રેમથી વાત કરીએ છીએ.',
        },
        {
          icon: 'checklist',
          tone: 'teal',
          title: '4. યોજના',
          desktopDesc: 'ઘર, થેરાપી અથવા શાળા માટે સ્પષ્ટ પગલાં.',
          mobileDesc: 'તમે ઘર માટે સરળ પગલાં, થેરાપી અથવા શાળાની મદદની સ્પષ્ટ યોજના લઈને જાઓ છો.',
        },
      ],
      closingTitle: 'તમે એકલા નથી, અને પૂછવામાં ક્યારેય મોડું થતું નથી.',
      closingSub: 'તમારા બાળકને આગળ શું મદદરૂપ થઈ શકે છે તે જોવા અમારું 2-મિનિટનું સરળ ચેક-ઇન અજમાવો.',
      closingCta: 'સરળ ચેક-ઇન શરૂ કરો',
    },
    knowTheSigns: {
      title: 'લક્ષણો ઓળખો',
      subDesktop: 'સરળ ભાષામાં વહેલા લક્ષણો અને ડોક્ટરને ક્યારે મળવું તે જાણવા ઉંમર પસંદ કરો.',
      subMobile: 'દરેક બાળક પોતાની ગતિએ વિકસે છે. વહેલા લક્ષણો જોવા નીચે ઉંમર પસંદ કરો.',
      whenToSeeLabel: 'ડોક્ટરને ક્યારે મળવું',
      ageGroups: [
        {
          id: '0-3',
          ageRange: '0–3 વર્ષ',
          label: 'નાના બાળકો',
          tabLabel: 'નાના બાળકો (0–3)',
          desktopSummary: 'નામ બોલાવતા જોવું, આંગળીથી ઈશારો કરવો અને પ્રથમ શબ્દો.',
          mobileSummary: 'હસવું, નામ બોલાવતા જોવું, ઈશારો કરવો અને પ્રથમ શબ્દો.',
          cardTone: 'white',
          panelTitle: 'નાના બાળકો (0–3 વર્ષ)',
          signs: [
            '6 મહિના સુધી મોટું સ્મિત કે આનંદના અવાજો ન કરવા.',
            '12 મહિના સુધી પોતાનું નામ બોલાવતા પ્રતિસાદ ન આપવો.',
            '12–14 મહિના સુધી આંગળીથી ઈશારો કરવો કે હાથ હલાવવો નહીં.',
            '16 મહિના સુધી એક પણ શબ્દ ન બોલવો.',
            '24 મહિના સુધી બે શબ્દોના અર્થપૂર્ણ વાક્યો (જેમ કે "મમ્મી પાણી") ન બોલવા.',
            'કોઈપણ ઉંમરે પહેલેથી આવતી વાણી કે કૌશલ્ય ગુમાવી દેવા.',
          ],
          whenToSeeDesktop: 'જો તમને આ લક્ષણો દેખાય તો જલ્દી અમારી ચાઇલ્ડ OPD ની મુલાકાત લો—વહેલી રમત અને સ્પીચ મદદ ખૂબ ઉપયોગી થાય છે.',
          whenToSeeMobile: 'જો 12 મહિના સુધી નામ પર પ્રતિસાદ ન આપે કે બોલવાનું બંધ કરે, તો જલ્દી અમારી ચાઇલ્ડ OPD માં આવો. વહેલી મદદ ખૂબ અસરકારક છે.',
        },
        {
          id: '3-6',
          ageRange: '3–6 વર્ષ',
          label: 'પ્રી-સ્કૂલ',
          tabLabel: 'પ્રી-સ્કૂલ (3–6)',
          desktopSummary: 'મિત્રો સાથે રમવું, સ્પષ્ટ બોલવું અને જીદ.',
          mobileSummary: 'અન્ય બાળકો સાથે રમવું, સ્પષ્ટ બોલવું અને મોટો ગુસ્સો.',
          cardTone: 'amber',
          panelTitle: 'પ્રી-સ્કૂલ (3–6 વર્ષ)',
          signs: [
            'વાણી ખૂબ અસ્પષ્ટ હોવી અથવા સરળ વાક્યો બોલવામાં મુશ્કેલી.',
            'અન્ય બાળકો સાથે રમવાનું ટાળવું અને એકલા રહેવું.',
            'દરરોજ વારંવાર અને લાંબા સમય સુધી તીવ્ર ગુસ્સો કે જીદ.',
            'મનપસંદ વાર્તા કે જમવા માટે પણ શાંતિથી ન બેસી શકવું.',
            'તીવ્ર ડર જે પ્રી-સ્કૂલ જવા કે ઊંઘવામાં અવરોધ ઊભો કરે.',
          ],
          whenToSeeDesktop: 'જો ગુસ્સો, બેચેની કે બોલવાની મુશ્કેલી ઘણા અઠવાડિયા સુધી રોજિંદા જીવનને મુશ્કેલ બનાવે તો મુલાકાત લો.',
          whenToSeeMobile: 'જો અઠવાડિયાઓથી ગુસ્સો, બેચેની કે બોલવામાં મુશ્કેલી ઘર કે પ્રી-સ્કૂલને અઘરું બનાવે તો ડોક્ટરની સલાહ લો.',
        },
        {
          id: '6-12',
          ageRange: '6–12 વર્ષ',
          label: 'શાળાના બાળકો',
          tabLabel: 'શાળાના બાળકો (6–12)',
          desktopSummary: 'વાંચન, વર્ગમાં બેસવું, મિત્રતા અને શાળાની ચિંતા.',
          mobileSummary: 'વાંચન-લેખન, વર્ગમાં ધ્યાન, મિત્રતા અને શાળાની ચિંતા.',
          cardTone: 'navy',
          panelTitle: 'શાળાના બાળકો (6–12 વર્ષ)',
          signs: [
            'વાતચીતમાં હોશિયાર હોવા છતાં વાંચન, લેખન કે ગણિતમાં ખૂબ મુશ્કેલી પડવી.',
            'સૂચનાઓ ભૂલી જવી, વસ્તુઓ ખોવી અથવા હોમવર્ક પૂરું ન કરવું.',
            'શાળાએ જવાની સવારે શારીરિક કારણ વગર પેટમાં દુખાવો કે માથાનો દુખાવો.',
            'ઘરે કે શાળામાં વારંવાર ગુસ્સો કરવો કે નિયમો ન માનવા.',
            'ઉદાસ રહેવું અથવા કહેવું કે "હું મૂર્ખ છું" કે "મને કોઈ પસંદ નથી કરતું".',
          ],
          whenToSeeDesktop: 'જો અભ્યાસ, મિત્રતા કે આત્મવિશ્વાસ ઘટી રહ્યો હોય, તો તપાસ દ્વારા શીખવાની જરૂર કે ચિંતા વહેલા જાણી શકાય છે.',
          whenToSeeMobile: 'જો ભણતર, મિત્રતા કે બાળકનો આત્મવિશ્વાસ ઘટતો હોય, તો શાંત મૂલ્યાંકનથી વહેલી મદદ મળી શકે છે.',
        },
        {
          id: '12-18',
          ageRange: '12–18 વર્ષ',
          label: 'કિશોરો',
          tabLabel: 'કિશોરો (12–18)',
          desktopSummary: 'પરીક્ષાનો તણાવ, ઊંઘમાં ફેરફાર અને સતત ઉદાસી.',
          mobileSummary: 'પરીક્ષાનો તણાવ, ઊંઘમાં ફેરફાર, પરિવારથી દૂરી અને ઉદાસી.',
          cardTone: 'teal',
          panelTitle: 'કિશોરો (12–18 વર્ષ)',
          signs: [
            'પરિવાર, મિત્રો કે પહેલાં ગમતા શોખથી દૂર રહેવું.',
            'ઊંઘ કે ભૂખમાં મોટો ફેરફાર થવો.',
            '2 અઠવાડિયાથી વધુ સમય સુધી સતત ઉદાસી કે ચીડિયાપણું.',
            'પરીક્ષા, નિષ્ફળતા કે સામાજિક પરિસ્થિતિઓનો અત્યંત ડર.',
            'પોતાને નકામા માનવા કે પોતાને નુકસાન પહોંચાડવાની વાતો કરવી.',
          ],
          whenToSeeDesktop: 'સ્વ-નુકસાનની વાત હોય તો તરત ટેલિ-માનસ 14416 પર ફોન કરો. સતત ઉદાસી માટે આ અઠવાડિયે મુલાકાત લો.',
          whenToSeeMobile: 'જો કિશોર પોતાને નુકસાન પહોંચાડવાની વાત કરે, તો તરત ટેલિ-માનસ 14416 પર ફોન કરો. સતત ઉદાસી કે ઊંઘના ફેરફાર માટે આ અઠવાડિયે સલાહ લો.',
        },
      ],
      closingTitle: 'વહેલા લક્ષણો ઓળખવા એ તમારી શક્તિ છે, નિષ્ફળતા નહીં.',
      closingSub: 'નિષ્ણાત સાથે વાત કરવાથી મદદ મળી શકે છે કે કેમ તે જોવા અમારું 2-મિનિટનું સરળ ચેક-ઇન અજમાવો.',
      closingCta: 'ચેક-ઇન ટૂલ અજમાવો',
    },
    conditionsPage: {
      title: 'સ્થિતિઓ અને માર્ગદર્શન',
      subDesktop: 'લક્ષણો, કારણો, તપાસ અને ઘરે મદદ કરવા માટેનું સરળ અને દોષ-મુક્ત માર્ગદર્શન વાંચવા ડાબી બાજુથી પસંદ કરો.',
      subMobile: 'તે શું છે, શા માટે થાય છે અને તમે ઘરે કેવી રીતે મદદ કરી શકો છો તે વાંચવા કોઈપણ કાર્ડ પર ટેપ કરો.',
      guideBadge: 'માર્ગદર્શન',
      sectionLabels: {
        what: 'તે શું છે',
        signs: 'સામાન્ય લક્ષણો',
        causes: 'તેના કારણો (અને શું કારણ નથી)',
        assessed: 'તેની તપાસ કેવી રીતે થાય છે',
        treatment: 'સારવાર અને સહાય',
        home: 'તમે ઘરે કેવી રીતે મદદ કરી શકો છો',
      },
      items: [
        {
          id: 'autism',
          shortTitle: 'ઓટિઝમ',
          shortSubtitle: 'સામાજિક જોડાણ અને સંવેદનશીલતા',
          mobileSubtitle: 'વાતચીત, જોડાણ અને અવાજ/પ્રકાશની સંવેદનશીલતામાં તફાવત.',
          title: 'ઓટિઝમ (Autism Spectrum)',
          cardTone: 'teal',
          what: 'ઓટિઝમ એ બાળકના મગજના વિકાસમાં એક કુદરતી તફાવત છે. તે નક્કી કરે છે કે બાળક કેવી રીતે વાત કરે છે, રમે છે, લોકો સાથે જોડાય છે અને અવાજો અનુભવે છે.',
          signs: 'નામ બોલાવતા ન વળવું, આંખ ન મિલાવવી, બોલવામાં વિલંબ, શબ્દો દોહરાવવા, અથવા મોટા અવાજથી અસ્વસ્થ થવું.',
          causes: 'તે જન્મ પહેલાં મગજ અને જનીનોના કુદરતી તફાવતથી આવે છે. ઉછેર, મોબાઇલ ફોન કે રસીકરણથી ઓટિઝમ થતું નથી.',
          assessed: 'તેના માટે કોઈ લોહીની તપાસ કે સ્કેન નથી. અમારા ડોક્ટરો બાળકની રમત અને વર્તન જુએ છે અને ઘરની માહિતી સાંભળે છે.',
          treatment: 'સ્પીચ થેરાપી, ઓક્યુપેશનલ થેરાપી અને માતા-પિતાની આગેવાની હેઠળની રમત તાલીમ બાળકોને આગળ વધવામાં મદદ કરે છે.',
          home: 'રમત દરમિયાન બાળકની રુચિને અનુસરો, ટૂંકા અને સ્પષ્ટ વાક્યો વાપરો, દિનચર્યા સ્થિર રાખો અને દરેક નાના પગલાની ઉજવણી કરો.',
        },
        {
          id: 'adhd',
          shortTitle: 'ADHD',
          shortSubtitle: 'ધ્યાન અને વધુ પડતી ઊર્જા',
          mobileSubtitle: 'સ્થિર બેસવામાં, ધ્યાન કેન્દ્રિત કરવામાં કે વિચારીને વર્તવામાં મુશ્કેલી.',
          title: 'ADHD (ધ્યાન અને પ્રવૃત્તિ)',
          cardTone: 'amber',
          what: 'ADHD નો અર્થ છે કે બાળકના મગજને વિક્ષેપો દૂર કરવામાં, સ્થિર બેસવામાં કે વિચારીને પગલું ભરવામાં વધુ મુશ્કેલી પડે છે.',
          signs: 'વારંવાર વસ્તુઓ ખોવી, વર્ગમાં સીટ પરથી ઊભા થવું, વચ્ચે બોલવું, હોમવર્ક પૂરું ન કરવું અથવા હંમેશા દોડતા રહેવું.',
          causes: 'મગજનું રસાયણશાસ્ત્ર અને કૌટુંબિક વારસો. તે આળસ, વધુ ખાંડ ખાવાથી કે ખરાબ શિસ્તથી થતું નથી.',
          assessed: 'ડોક્ટરો માતા-પિતા અને શિક્ષકો સાથે વાત કરે છે, સરળ યાદી વાપરે છે અને ઘર તથા શાળામાં બાળકને સમજે છે.',
          treatment: 'માતા-પિતાનું કોચિંગ, વર્ગખંડમાં બેસવાની વ્યૂહરચના, વર્તન થેરાપી અને જરૂર પડ્યે સુરક્ષિત દવા.',
          home: 'હોમવર્કને 10-મિનિટના ભાગોમાં વહેંચો, દ્રશ્ય યાદી વાપરો, પ્રયાસની તરત પ્રશંસા કરો અને રોજ બહાર રમવા દો.',
        },
        {
          id: 'learning',
          shortTitle: 'શીખવાની મુશ્કેલીઓ',
          shortSubtitle: 'વાંચન, લેખન અને ગણિત',
          mobileSubtitle: 'હોશિયાર બાળકો જેમને વાંચન, લેખન કે ગણિતમાં મુશ્કેલી પડે છે.',
          title: 'શીખવાની મુશ્કેલીઓ (ડિસ્લેક્સિયા વગેરે)',
          cardTone: 'navy',
          what: 'હોશિયાર બાળકનું મગજ અક્ષરો, અવાજો કે સંખ્યાઓને અલગ રીતે સમજે છે, જેનાથી વાંચન, લેખન કે ગણિત અઘરું બને છે.',
          signs: 'અક્ષરો ઊંધા લખવા, ધીમે વાંચવું, જોડણીની ભૂલો કરવી, જ્યારે રોજિંદી વાતચીતમાં બાળક હોશિયાર હોય.',
          causes: 'મગજ દ્વારા પ્રતીકો વાંચવાની કુદરતી રીત. તે ઓછી બુદ્ધિ કે મહેનતનો અભાવ નથી.',
          assessed: 'બાળ મનોવિજ્ઞાની મૈત્રીપૂર્ણ વાંચન, લેખન અને કોયડાની પ્રવૃત્તિઓ દ્વારા તપાસ કરે છે.',
          treatment: 'ખાસ ઉપચારાત્મક શિક્ષણ અને શાળાની પરીક્ષામાં વધારાનો સમય જેવી સુવિધાઓ.',
          home: 'આનંદ માટે સાથે મોટેથી વાંચો, ભાઈ-બહેનો સાથે ગુણની સરખામણી ન કરો અને બાળકની સર્જનાત્મક શક્તિ પર ધ્યાન આપો.',
        },
        {
          id: 'anxiety',
          shortTitle: 'ચિંતા (Anxiety)',
          shortSubtitle: 'તીવ્ર અને સતત ચિંતા',
          mobileSubtitle: 'તીવ્ર ચિંતા જે શાળા, ઊંઘ કે રમતમાં અવરોધ ઊભો કરે.',
          title: 'ચિંતા (Strong, Lasting Worries)',
          cardTone: 'white',
          what: 'દરેક બાળક ક્યારેક ચિંતા કરે છે. જ્યારે ચિંતા ખૂબ વધી જાય અને શાળા, મિત્રો કે ઊંઘમાં અવરોધ બને ત્યારે મદદ જરૂરી છે.',
          signs: 'શાળા પહેલાં પેટ કે માથાનો દુખાવો, માતા-પિતાને વળગી રહેવું, રડવું કે વારંવાર "શું થશે જો..." પૂછવું.',
          causes: 'સંવેદનશીલ સ્વભાવ, તણાવપૂર્ણ ઘટનાઓ કે શાળાનું દબાણ. તે ક્યારેય નબળાઈની નિશાની નથી.',
          assessed: 'ચિંતા શેનાથી શરૂ થાય છે તે સમજવા બાળક અને માતા-પિતા સાથે શાંત વાતચીત.',
          treatment: 'વાતચીત થેરાપી (શાંત શ્વાસ લેવો અને નાના હિંમતભર્યા પગલાં) અને માતા-પિતાનું માર્ગદર્શન.',
          home: 'ડરને નકાર્યા વગર સાંભળો, સાથે ધીમા શ્વાસ લેવાનો અભ્યાસ કરો અને નાના પગલાં ભરવા પ્રોત્સાહિત કરો.',
        },
        {
          id: 'depression',
          shortTitle: 'ડિપ્રેશન (Depression)',
          shortSubtitle: 'સતત ઉદાસી અથવા ઓછી ઊર્જા',
          mobileSubtitle: 'અઠવાડિયાઓ સુધી રહેતી ઉદાસી, થાક કે રસનો અભાવ.',
          title: 'ડિપ્રેશન (Lasting Low Mood)',
          cardTone: 'white',
          what: 'માત્ર એક ખરાબ દિવસ નહીં—ડિપ્રેશન એ લાંબા સમયનો ભારેપણાનો ભાવ છે જે બાળક કે કિશોરને અઠવાડિયાઓ સુધી થાકેલા કે ઉદાસ રાખે છે.',
          signs: 'મિત્રોથી દૂર થવું, બહુ ઓછું કે બહુ વધુ ઊંઘવું, અભ્યાસમાં ઘટાડો કે પોતાને નકામા માનવું.',
          causes: 'મગજનું રસાયણશાસ્ત્ર, સતત તણાવ, બુલિંગ કે કૌટુંબિક નુકસાન. આ એક વાસ્તવિક આરોગ્ય સ્થિતિ છે.',
          assessed: 'બાળ મનોચિકિત્સક કે મનોવિજ્ઞાની સાથે ખાનગી અને સહાયક વાતચીત.',
          treatment: 'કાઉન્સેલિંગ, પરિવારનો ટેકો, સ્વસ્થ ઊંઘની ટેવો અને જરૂર પડ્યે ડોક્ટરની દેખરેખમાં સારવાર.',
          home: 'ભાષણ આપ્યા વગર પ્રેમથી વાત ચાલુ રાખો, સાથે ભોજન કરો અને તેમને બિનશરતી પ્રેમનો અહેસાસ કરાવો.',
        },
        {
          id: 'behaviour',
          shortTitle: 'વર્તનની સમસ્યાઓ',
          shortSubtitle: 'વારંવાર ગુસ્સો કે અવજ્ઞા',
          mobileSubtitle: 'વારંવાર ગુસ્સો, દલીલો કે નિયમો પાળવામાં મુશ્કેલી.',
          title: 'વર્તનની સમસ્યાઓ',
          cardTone: 'white',
          what: 'જ્યારે ગુસ્સો, દલીલો કે નિયમો તોડવા લગભગ રોજિંદા બની જાય અને ઘર કે શાળામાં તણાવ ઊભો કરે.',
          signs: 'તીવ્ર ગુસ્સો, મારવું, વડીલોની વાત ન માનવી કે બીજાને દોષ આપવો.',
          causes: 'ઘણીવાર બાળકની છુપાયેલી નિરાશા, ભણતરનો તણાવ કે અસ્પષ્ટ સીમાઓની નિશાની હોય છે—ખરાબ સ્વભાવ નહીં.',
          assessed: 'ગુસ્સો ક્યારે અને કેમ આવે છે તે સમજવું, અને ADHD કે શીખવાની મુશ્કેલીની તપાસ કરવી.',
          treatment: 'માતા-પિતા માટે શાંત અને સુસંગત મર્યાદા નક્કી કરવાની તાલીમ અને બાળકને લાગણીઓ વ્યક્ત કરતા શીખવવું.',
          home: 'તોફાન સમયે શાંત રહો, સારા વર્તનની તરત પ્રશંસા કરો અને ઘરના નિયમો સ્પષ્ટ રાખો.',
        },
      ],
      closingTitle: 'યોગ્ય સહાયથી દરેક બાળક શીખી અને વિકસી શકે છે.',
      closingCta: 'ચાઇલ્ડ OPD ની મુલાકાત લો',
    },
    mythsPage: {
      title: 'માન્યતાઓ અને સત્ય',
      sub: 'સામાન્ય માન્યતાઓ અને સાચી હકીકત વચ્ચે ફેરવવા કોઈપણ કાર્ડ પર ટેપ કરો.',
      mythLabel: 'માન્યતા',
      factLabel: 'સત્ય',
      tapToFlip: 'સત્ય જોવા માટે ટેપ કરો',
      tapToReturn: 'માન્યતા ફરી જોવા ટેપ કરો',
      cards: [
        {
          id: 'm1',
          mythTitle: '"ખરાબ ઉછેરથી ઓટિઝમ થાય છે."',
          factTitle: 'સત્ય: ઉછેરથી ક્યારેય ઓટિઝમ થતું નથી.',
          factBody: 'ઓટિઝમ જન્મ પહેલાં બાળકના મગજના વિકાસનો કુદરતી તફાવત છે. પ્રેમાળ માતા-પિતાના બાળકોમાં પણ ઓટિઝમ હોય છે.',
        },
        {
          id: 'm2',
          mythTitle: '"રસીકરણ (Vaccines) થી ઓટિઝમ થાય છે."',
          factTitle: 'સત્ય: રસી સુરક્ષિત છે અને ઓટિઝમ કરતી નથી.',
          factBody: 'વિશ્વભરના લાખો બાળકો પરના દાયકાઓના સંશોધનો સાબિત કરે છે કે રસી બાળકના સ્વાસ્થ્યનું રક્ષણ કરે છે.',
        },
        {
          id: 'm3',
          mythTitle: '"બાળકો મોટા થતાં સુધરી જશે, રાહ જુઓ."',
          factTitle: 'સત્ય: રાહ જોવા કરતાં વહેલી મદદ વધુ સારી રીતે કામ કરે છે.',
          factBody: 'નાના બાળકનું મગજ શરૂઆતના વર્ષોમાં સૌથી ઝડપથી વિકસે છે. વહેલી મદદથી બાળક સરળતાથી આગળ વધે છે.',
        },
        {
          id: 'm4',
          mythTitle: '"માત્ર નબળા બાળકોને જ ચિંતા કે ડિપ્રેશન થાય છે."',
          factTitle: 'સત્ય: ચિંતા અને ડિપ્રેશન આરોગ્ય સ્થિતિ છે, નબળાઈ નહીં.',
          factBody: 'હોશિયાર અને મજબૂત બાળકો પણ ક્યારેક દબાણ અનુભવી શકે છે. પ્રેમાળ સાંભળવાથી અને સહાયથી તેઓ સંપૂર્ણ સ્વસ્થ થાય છે.',
        },
      ],
      closingTitle: 'સત્ય જાણવાથી તમારા ખભા પરનો ભાર હળવો થાય છે.',
      closingCta: 'માતા-પિતા માટે ઉપયોગી ટિપ્સ વાંચો',
    },
    parentsPage: {
      title: 'માता-પિતા અને દાદા-દાદી માટે',
      sub: 'નાની, પ્રેમાળ રોજિંદી ટેવો તમારા બાળકના મૂડ, ઊંઘ અને વર્તનમાં મોટો ફરક લાવે છે.',
      imageAlt: 'હસતા ભારતીય પિતા અને નાનો પુત્ર સાથે મળીને કૂંડાના છોડને પાણી આપતા',
      tips: [
        {
          id: 'p1',
          title: '1. નિયમિત દૈનિક દિનચર્યા',
          body: 'જાગવા, જમવા, રમવા અને હોમવર્કનો સમય દરરોજ લગભગ સરખો રાખો. નિશ્ચિત દિનચર્યા બાળકોને સુરક્ષિત અનુભવ કરાવે છે.',
          tone: 'white',
        },
        {
          id: 'p2',
          title: '2. શાંત સ્ક્રીન સમય',
          body: 'જમતી વખતે અને ઊંઘવાના 1 કલાક પહેલાં ફોન કે ટીવી ટાળો. 2 વર્ષથી નીચેના બાળકો માટે સ્ક્રીનને બદલે વાતચીત અને રમત પસંદ કરો.',
          tone: 'teal',
        },
        {
          id: 'p3',
          title: '3. લાગણીઓ વિશે વાત કરવી',
          body: 'દરરોજ 10 મિનિટ સ્ક્રીન વગર બાળક પાસે બેસો. સલાહ આપતા પહેલાં લાગણીઓને પ્રેમથી ઓળખો.',
          tone: 'white',
        },
        {
          id: 'p4',
          title: '4. ગુસ્સાને શાંતિથી સંભાળવો',
          body: 'પાસે રહો અને અવાજ ધીમો રાખો. તોફાન શાંત થાય પછી ગળે લગાવો અને વાત કરો. ક્યારેય મારશો કે શરમાવશો નહીં.',
          tone: 'amber',
        },
        {
          id: 'p5',
          title: '5. શાંતિપૂર્ણ ઊંઘ',
          body: 'હૂંફાળું સ્નાન, ધીમો પ્રકાશ અને ટૂંકી વાર્તા મગજને શાંત કરે છે. શાળાના બાળકોને 9–11 કલાક અને કિશોરોને 8–10 કલાકની ઊંઘ જરૂરી છે.',
          tone: 'white',
        },
      ],
      guidesTitle: 'એક-પાનાની કૌટુંબિક માર્ગદર્શિકા',
      guidesSub: 'સરળ ચેકલિસ્ટ જે તમે સાચવી શકો છો અથવા પરિવાર સાથે ઘરે વાંચી શકો છો.',
      guideBadge: 'માર્ગદર્શિકા',
      closeGuideLabel: 'બંધ કરો',
      printGuideLabel: 'પ્રિન્ટ કરો',
      guides: [
        {
          id: 'g-bedtime',
          title: 'શાંત સૂવાની દિનચર્યા (1-પાનું)',
          subtitle: 'શાંતિપૂર્ણ રાત માટે 4 સરળ પગલાં',
          steps: [
            'સૂવાના 60 મિનિટ પહેલાં બધા ફોન, ટેબ્લેટ અને ટીવી બંધ કરો.',
            'દરરોજ રાત્રે એક જ સમયે હૂંફાળું દૂધ કે હળવું સ્નાન કરાવો.',
            'રૂમનો પ્રકાશ ધીમો કરો અને 10 મિનિટ વાર્તા વાંચો અથવા દિવસની સારી વાત કરો.',
            'રૂમ શાંત રાખો અને પ્રેમથી શુભરાત્રી કહો.',
          ],
        },
        {
          id: 'g-play',
          title: 'સ્ક્રીન વગરની રમતો (0–6 વર્ષ)',
          subtitle: 'ઘરની વસ્તુઓથી રોજિંદા વિચારો',
          steps: [
            'રસોડાની રમત: રંગીન વાટકીઓ કે ચમચીઓ ગોઠવવી.',
            'વાર્તા અને ઈશારાની રમતો: જોડકણાં ગાઓ અને બાળકને શબ્દો પૂરા કરવા દો.',
            'બહારની સહેલ: રોજ 20 મિનિટ વૃક્ષો ગણો, પક્ષીઓ જુઓ કે ખુલ્લી હવામાં રમો.',
            'કલ્પનાની રમતો: રમકડાંને જમાડવું કે બ્લોક્સથી ઘર બનાવવું.',
          ],
        },
        {
          id: 'g-exam',
          title: 'ઘરે પરીક્ષાના તણાવમાં સહાય',
          subtitle: 'પરીક્ષા દરમિયાન આત્મવિશ્વાસ ટકાવી રાખવો',
          steps: [
            'બાળકને યાદ અપાવો કે પ્રયાસ વધુ મહત્વનો છે, બીજા સાથે ગુણની સરખામણી ન કરો.',
            'અભ્યાસને 35-મિનિટના ભાગમાં વહેંચો અને વચ્ચે 10 મિનિટનો આરામ આપો.',
            '8–9 કલાકની ઊંઘ જાળવો—થાકેલું મગજ ઓછું યાદ રાખે છે.',
            'નિયમિત ભોજન આપો અને જો બાળક ડરેલું લાગે તો પ્રેમથી સાંભળો.',
          ],
        },
      ],
      closingTitle: 'તમારે પરફેક્ટ માતા-પિતા બનવાની જરૂર નથી—માત્ર હાજર રહેવાની જરૂર છે.',
      closingCta: 'સરળ ચેક-ઇન લો',
    },
    teachersPage: {
      title: 'શિક્ષકો માટે',
      sub: 'શિક્ષકો ઘણીવાર કોઈપણ કરતાં પહેલાં બાળકની શાંત મુશ્કેલીઓને નોંધે છે. તમારી ધીરજ બાળકનું શાળા જીવન બદલી શકે છે.',
      imageAlt: 'એક પ્રેમાળ ભારતીય શિક્ષિકા વિદ્યાર્થીની ડેસ્ક પાસે બેસીને પ્રોત્સાહિત કરતા સ્મિત સાથે',
      sections: [
        {
          id: 't1',
          title: 'સંઘર્ષ કરતા બાળકને ઓળખવું',
          body: '"આળસુ" કે "તોફાની" થી આગળ જુઓ: ગુણમાં અચાનક ઘટાડો, લંચમાં એકલા બેસવું, મોટેથી વાંચવાનું ટાળવું કે અશાંત હલનચલન નોંધો.',
          tone: 'white',
        },
        {
          id: 't2',
          title: 'વર્ગખંડની વ્યૂહરચના',
          body: 'ધ્યાન ભટકતા વિદ્યાર્થીઓને આગળ બેસાડો, એક સમયે એક સૂચના આપો, નાના વિરામ આપો અને ખાનગીમાં પ્રયાસની પ્રશંસા કરો.',
          tone: 'teal',
        },
        {
          id: 't3',
          title: 'માતા-પિતા સાથે સંવેદનશીલ વાતચીત',
          body: 'બાળક જે સારું કરે છે તેનાથી શરૂઆત કરો. લેબલને બદલે શાંતિથી અવલોકનો શેર કરો.',
          tone: 'amber',
        },
        {
          id: 't4',
          title: 'રેફરલ માર્ગદર્શન',
          body: 'શાળાના કાઉન્સેલર અથવા અમારી ચાઇલ્ડ OPD માં મૈત્રીપૂર્ણ મુલાકાતનું સૂચન કરો. શિક્ષકની ટૂંકી નોંધ અમારા ડોક્ટરોને ખૂબ મદદ કરે છે.',
          tone: 'navy',
        },
      ],
      closingTitle: 'એક સહાયક શિક્ષક બાળકના જીવનનો વળાંક બની શકે છે.',
      closingCta: 'પરિવારને કેવી રીતે મદદ કરવી તે જુઓ',
    },
    checkInPage: {
      title: 'સરળ ચેક-ઇન ટૂલ',
      sub: 'આગળ કઈ મદદ ઉપયોગી થઈ શકે તે નક્કી કરવા તમારા બાળક વિશે 3 ઝડપી પ્રશ્નોના જવાબ આપો.',
      notDiagnosisTitle: 'આ તબીબી નિદાન નથી',
      notDiagnosisBody: 'તમારા બાળક પર કોઈ ગુણ કે લેબલ મૂકવામાં આવતા નથી. તે ફક્ત તમારા આગળના પગલાનું માર્ગદર્શન કરે છે.',
      stepOfLabel: (step, total) => `પગલું ${step} / ${total}`,
      finalStepLabel: 'તમારું આગળનું પગલું',
      privacyTag: 'ખાનગી અને સાચવેલ નથી',
      backLabel: 'પાછળ',
      q0Title: 'તમારા બાળકની ઉંમર કેટલી છે?',
      ageOptions: [
        { id: '0-3', label: '0–3 વર્ષ (નાના બાળક)' },
        { id: '3-6', label: '3–6 વર્ષ (પ્રી-સ્કૂલ)' },
        { id: '6-12', label: '6–12 વર્ષ (શાળાની ઉંમર)' },
        { id: '12-18', label: '12–18 વર્ષ (કિશોર)' },
      ],
      q1ByAge: {
        '0-3': 'શું તમે નોંધ્યું છે કે બાળક પોતાના નામ પર પ્રતિસાદ નથી આપતું, ઈશારો નથી કરતું અથવા પહેલાં બોલતા શબ્દો ભૂલી ગયું છે?',
        '3-6': 'શું તમારા પ્રી-સ્કૂલ બાળકને વારંવાર ગુસ્સો આવે છે, વાણી અસ્પષ્ટ છે, કે અન્ય બાળકો સાથે રમવામાં મુશ્કેલી પડે છે?',
        '6-12': 'શું તમારું બાળક બે અઠવાડિયાથી વધુ સમયથી ચિંતિત, ઉદાસ રહે છે કે ધ્યાન અને ભણવામાં સંઘર્ષ કરે છે?',
        '12-18': 'શું તમારો કિશોર બે અઠવાડિયાથી વધુ સમયથી ચિંતિત, ઉદાસ, અલગ રહે છે કે ઊંઘ અને પરીક્ષાના તણાવથી પરેશાન છે?',
      },
      q1Options: [
        { value: 'yes', label: 'હા, વારંવાર' },
        { value: 'sometimes', label: 'ક્યારેક' },
        { value: 'no', label: 'ખાસ નહીં' },
      ],
      q2Title: 'શું આ લાગણીઓ કે વર્તન ઘરનું જીવન, ઊંઘ અથવા શાળાને મુશ્કેલ બનાવી રહ્યા છે?',
      q2Options: [
        { value: 'yes', label: 'હા, મુશ્કેલ લાગે છે' },
        { value: 'sometimes', label: 'થોડું ઘણું' },
        { value: 'no', label: 'ના, બધું બરાબર છે' },
      ],
      resultConcernTitle: 'નિષ્ણાત સાથે વાત કરવાથી તમને ફાયદો થઈ શકે છે',
      resultConcernBody:
        'તમારે આ એકલા ઉકેલવાની જરૂર નથી. અમારી ચાઇલ્ડ OPD માં શાંત વાતચીત તમને સ્પષ્ટ જવાબો અને ઘર માટે ઉપયોગી પગલાં આપી શકે છે.',
      resultSteadyTitle: 'અત્યારે પરિસ્થિતિ સ્થિર લાગે છે',
      resultSteadyBody:
        'તમારી પ્રેમાળ દિનચર્યા ચાલુ રાખો અને જો કોઈ નવા પ્રશ્નો આવે તો ક્યારેય પણ પાછા આવો. અમારી માર્ગદર્શિકા હંમેશા ઉપલબ્ધ છે.',
      findHelpCta: 'તમારી નજીક મદદ શોધો',
      startOverBtn: 'ફરીથી શરૂ કરો',
      closingTitle: 'પ્રશ્નો પૂછવા એ દર્શાવે છે કે તમે કેટલી ઊંડી કાળજી રાખો છો.',
      closingCta: 'માતા-પિતા માટે રોજિંદી ટિપ્સ વાંચો',
    },
    findHelpPage: {
      title: 'મદદ મેળવો',
      sub: 'અમારી ચાઇલ્ડ OPD (આઉટપેશન્ટ ક્લિનિક) એક ઉષ્માભરી અને આવકારદાયક જગ્યા છે. તમારી પ્રથમ મુલાકાત માટેની બધી માહિતી અહીં છે.',
      reachTitle: 'બાળ મનોરોગ OPD સુધી કેવી રીતે પહોંચવું',
      addressLabel: 'સરનામું:',
      addressValue:
        'બાળ મનોરોગ OPD વિભાગ, મેન્ટલ હેલ્થ હોસ્પિટલ, શાહીબાગ, અમદાવાદ, ગુજરાત',
      timingsLabel: 'OPD સમય:',
      timingsValue:
        'સોમવારથી શનિવાર, સવારની OPD (કૃપા કરીને હોસ્પિટલ રજિસ્ટ્રેશન ડેસ્ક પરથી વર્તમાન સમયની ખાતરી કરો)',
      phoneLabel: 'માહિતી અને સહાય:',
      phoneValue:
        'હોસ્પિટલ OPD રજિસ્ટ્રેશન ડેસ્ક, શાહીબાગ, અમદાવાદ • 24x7 મફત હેલ્પલાઇન: ટેલિ-માનસ 14416',
      mapTitle: 'મેન્ટલ હેલ્થ હોસ્પિટલ, શાહીબાગ, અમદાવાદ',
      mapSub: 'બાળ મનોરોગ OPD વિભાગ · શાહીબાગ, અમદાવાદ, ગુજરાત',
      bringTitle: 'સાથે શું લાવવું',
      bringItems: [
        'અગાઉના કોઈપણ તબીબી કે શાળાના રિપોર્ટ (જો તમારી પાસે હોય તો).',
        'જો ભણતરની ચિંતા હોય, તો બાળકના શિક્ષકની ટૂંકી નોંધ.',
        'રાહ જોતી વખતે આરામ માટે બાળકનું મનપસંદ નાનું રમકડું કે નાસ્તો.',
      ],
      expectTitle: 'શું અપેક્ષા રાખવી',
      expectBody:
        'તમે એવા ડોક્ટરને મળશો જે ધીરજથી સાંભળે છે. કોઈ દુઃખદાયક તપાસ નથી—માત્ર શાંત વાતચીત અને બાળક સાથે હળવી રમત.',
      faqTitle: 'સામાન્ય પ્રશ્નો',
      faqs: [
        {
          id: 'faq1',
          question: 'શું મારા બાળકને તરત જ દવા આપવામાં આવશે?',
          answer:
            'ના. ઘણા બાળકો માતા-પિતાના માર્ગદર્શન, પ્લે થેરાપી, સ્પીચ થેરાપી અથવા શાળાની મદદથી સારા થઈ જાય છે. દવા માત્ર જરૂર હોય ત્યારે જ સૂચવવામાં આવે છે.',
          defaultOpen: true,
        },
        {
          id: 'faq2',
          question: 'શું અમારી મુલાકાત ખાનગી રાખવામાં આવે છે?',
          answer:
            'હા. તમે અમારી ટીમ સાથે જે પણ શેર કરો છો તે સંપૂર્ણપણે ગોપનીય રાખવામાં આવે છે અને તમારી પરવાનગી વિના કોઈની સાથે શેર કરવામાં આવતું નથી.',
        },
      ],
      helplinesTitleDesktop: '24x7 મફત હેલ્પલાઇન',
      helplinesTitleMobile: 'સમગ્ર ભારતમાં 24x7 મફત હેલ્પલાઇન',
      callTeleManas: 'ટેલિ-માનસ 14416 પર કૉલ કરો',
      callChildline: 'ચાઇલ્ડલાઇન 1098 પર કૉલ કરો',
      callEmergency: 'ઇમરજન્સી 112',
      closingTitle: 'મદદ માટે આગળ આવવું એ તમારા બાળક માટેનું સૌથી હિંમતભર્યું પ્રથમ પગલું છે.',
      closingCta: 'હોમ પર પાછા જાઓ',
    },
  },
};
