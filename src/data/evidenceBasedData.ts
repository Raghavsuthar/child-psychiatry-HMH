import { ConditionId, Language } from '../types';

export interface DetailedConditionInfo {
  clinicalName: string;
  classificationNote: string;
  prevalence: string;
  typicalOnset: string;
  subtypesOrForms: string[];
  detailedSigns: string[];
  causesEvidence: string[];
  assessmentTools: string[];
  evidenceBasedTreatments: string[];
  coOccurring: string;
  homeStrategies: string[];
  whenToSeekUrgentHelp: string;
}

export interface PsychiatryOverviewContent {
  sectionTitle: string;
  sectionSubtitle: string;
  introParagraph: string;
  principlesTitle: string;
  principles: Array<{
    title: string;
    description: string;
    icon: string;
    tone: 'teal' | 'amber' | 'navy' | 'white';
  }>;
  teamTitle: string;
  teamSubtitle: string;
  teamMembers: Array<{
    role: string;
    focus: string;
    icon: string;
  }>;
  therapyVsMedsTitle: string;
  therapyVsMedsPoints: string[];
  guidelinesTitle: string;
  guidelinesNote: string;
  guidelinesList: string[];
}

export interface ConditionSectionUI {
  quickFactsLabels: {
    classification: string;
    prevalence: string;
    onset: string;
  };
  subtypesLabel: string;
  signsBulletsLabel: string;
  causesBulletsLabel: string;
  assessmentToolsLabel: string;
  treatmentsBulletsLabel: string;
  coOccurringLabel: string;
  homeStrategiesLabel: string;
  urgentHelpLabel: string;
  evidenceFooterNote: string;
}

export const CONDITION_UI_LABELS: Record<Language, ConditionSectionUI> = {
  en: {
    quickFactsLabels: {
      classification: 'Clinical classification',
      prevalence: 'How common it is',
      onset: 'Typical age noticed',
    },
    subtypesLabel: 'Types & presentations',
    signsBulletsLabel: 'Key signs across home & school',
    causesBulletsLabel: 'Evidence-based causes (and myths ruled out)',
    assessmentToolsLabel: 'Clinical assessment & screening tools',
    treatmentsBulletsLabel: 'Evidence-based treatments & support',
    coOccurringLabel: 'Often occurs alongside',
    homeStrategiesLabel: 'Practical evidence-based steps at home',
    urgentHelpLabel: 'When to seek prompt specialist care',
    evidenceFooterNote:
      'Clinical information aligns with ICD-11, DSM-5-TR, WHO mhGAP, and Indian Psychiatric Society (IPS) / IACAM Child & Adolescent Clinical Practice Guidelines.',
  },
  hi: {
    quickFactsLabels: {
      classification: 'चिकित्सीय वर्गीकरण',
      prevalence: 'यह कितना सामान्य है',
      onset: 'सामान्यतः किस उम्र में दिखता है',
    },
    subtypesLabel: 'प्रकार और रूप',
    signsBulletsLabel: 'घर और स्कूल में प्रमुख संकेत',
    causesBulletsLabel: 'वैज्ञानिक प्रमाणित कारण (और दूर किए गए मिथक)',
    assessmentToolsLabel: 'चिकित्सीय जांच और मानकीकृत उपकरण',
    treatmentsBulletsLabel: 'प्रमाण-आधारित उपचार और सहायता',
    coOccurringLabel: 'अक्सर साथ में होने वाली स्थितियां',
    homeStrategiesLabel: 'घर पर अपनाने योग्य प्रमाणित उपाय',
    urgentHelpLabel: 'कब तुरंत विशेषज्ञ की सलाह लें',
    evidenceFooterNote:
      'यह जानकारी ICD-11, DSM-5-TR, WHO mhGAP और इंडियन साइकियाट्रिक सोसाइटी (IPS) / IACAM के बाल एवं किशोर नैदानिक दिशानिर्देशों पर आधारित है।',
  },
  gu: {
    quickFactsLabels: {
      classification: 'તબીબી વર્ગીકરણ',
      prevalence: 'તે કેટલું સામાન્ય છે',
      onset: 'સામાન્ય રીતે કઈ ઉંમરે દેખાય છે',
    },
    subtypesLabel: 'પ્રકારો અને સ્વરૂપો',
    signsBulletsLabel: 'ઘર અને શાળામાં મુખ્ય લક્ષણો',
    causesBulletsLabel: 'વૈજ્ઞાનિક પુરાવા આધારિત કારણો (અને દૂર થયેલી માન્યતાઓ)',
    assessmentToolsLabel: 'તબીબી મૂલ્યાંકન અને પ્રમાણિત સાધનો',
    treatmentsBulletsLabel: 'પુરાવા-આધારિત સારવાર અને સહાય',
    coOccurringLabel: 'ઘણીવાર સાથે જોવા મળતી સ્થિતિઓ',
    homeStrategiesLabel: 'ઘરે અપનાવી શકાય તેવા વૈજ્ઞાનિક પગલાં',
    urgentHelpLabel: 'ક્યારે તરત જ નિષ્ણાતની સલાહ લેવી',
    evidenceFooterNote:
      'આ માહિતી ICD-11, DSM-5-TR, WHO mhGAP અને ઇન્ડિયન સાઇકિયાટ્રિક સોસાયટી (IPS) / IACAM ના બાળ અને કિશોર ક્લિનિકલ માર્ગદર્શિકા પર આધારિત છે.',
  },
};

export const DETAILED_CONDITIONS: Record<
  Language,
  Record<ConditionId, DetailedConditionInfo>
> = {
  en: {
    autism: {
      clinicalName: 'Autism Spectrum Disorder (ASD)',
      classificationNote: 'Neurodevelopmental condition (ICD-11 / DSM-5-TR)',
      prevalence: 'About 1 in 68 to 1 in 100 children globally and in India (INCLEN & WHO estimates)',
      typicalOnset: 'Early signs often appear between 12–24 months; can be identified at any age',
      subtypesOrForms: [
        'Support Level 1 (Requiring support): Speaks in sentences and learns well, yet struggles with back-and-forth social cues, friendships, or sudden routine shifts.',
        'Support Level 2 (Requiring substantial support): Noticeable challenges in verbal and non-verbal communication, narrower interests, and clear distress during transitions.',
        'Support Level 3 (Requiring very substantial support): Very limited spoken speech (may use gestures or picture boards) and high sensory or daily-living support needs.',
      ],
      detailedSigns: [
        'Social communication: Reduced eye contact, not turning consistently to their name by 12 months, limited pointing to share interest ("joint attention"), or difficulty taking turns in play and conversation.',
        'Speech & language patterns: Delayed speech, repeating heard phrases (echolalia), literal understanding of jokes/idioms, or using a parent’s hand as a tool to reach objects.',
        'Restricted interests & routines: Lining up toys instead of pretend play, deep focus on specific topics (trains, fans, numbers), or strong distress when familiar routes or schedules change.',
        'Sensory differences: Covering ears for mixer/traffic noises, avoiding certain clothing textures or food consistencies, hand-flapping, rocking, or spinning objects for comfort.',
      ],
      causesEvidence: [
        'Strong genetic basis: Large twin and genome studies show 70–90% heritability involving many genes that guide early brain wiring before birth.',
        'Early brain development differences: Neuroimaging studies show differences in how social, language, and sensory brain networks connect.',
        'Prenatal & perinatal factors: Advanced parental age, very premature birth, or significant birth complications modestly increase likelihood.',
        'Ruled out by evidence: Large studies of millions of children definitively prove vaccines (including MMR), parenting warmth, or "refrigerator mothering" do NOT cause autism. Excessive screen time does not cause autism, though reducing screens improves language and social engagement.',
      ],
      assessmentTools: [
        'Multi-disciplinary clinical observation and detailed developmental history with parents.',
        'Standardised Indian & international tools: M-CHAT-R/F (16–30 months screening), INCLEN Diagnostic Tool for Autism (INDT-ASD), ISAA (Indian Scale for Assessment of Autism), and CARS-2 / ADOS-2.',
        'Mandatory hearing and vision checks to rule out sensory loss mimicking speech delay; medical or genetic tests only if specific physical or seizure signs are present.',
      ],
      evidenceBasedTreatments: [
        'Early Naturalistic Developmental Behavioral Interventions (NDBI), Early Start Denver Model (ESDM), and structured parent-mediated play training (e.g., WHO Caregiver Skills Training / PASS Plus) have the strongest evidence for improving communication.',
        'Speech & Language Therapy: Builds functional communication—spoken words, gestures, Picture Exchange Communication System (PECS), or AAC apps.',
        'Occupational Therapy & Sensory Integration: Supports daily self-care (dressing, eating, toilet training), fine motor skills, and calm sensory regulation.',
        'School inclusion & RPwD Act (2016) support: Individualized Education Plans (IEPs), visual timetables, and exam accommodations.',
        'Medication note: No medicine "cures" autism. Doctors only consider targeted medication if severe irritability, self-injury, sleep disorder, or co-occurring ADHD/anxiety does not improve with behavioral care.',
      ],
      coOccurring:
        'Speech/language delay, ADHD (30–50%), anxiety, sleep difficulties, feeding selectivity, intellectual disability, or epilepsy (checked only if suspected).',
      homeStrategies: [
        'Join your child’s play on the floor for 15–20 minutes daily—imitate their actions and add one simple word at a time.',
        'Use visual schedules (simple drawings or photos) to preview daily transitions like bath, meals, and school.',
        'Give a 5-minute gentle countdown before ending a preferred activity to prevent sudden overwhelm.',
        'Create a quiet sensory corner at home with soft lighting and calming toys when noises feel too loud.',
      ],
      whenToSeekUrgentHelp:
        'Seek prompt evaluation if your child loses previously spoken words or social smiles at any age, engages in head-banging/self-injury, or shows suspected staring spells/seizures.',
    },

    adhd: {
      clinicalName: 'Attention-Deficit / Hyperactivity Disorder (ADHD)',
      classificationNote: 'Neurodevelopmental condition affecting executive functions (ICD-11 / DSM-5-TR)',
      prevalence: 'Affects roughly 5–7% of school-age children worldwide and in Indian school studies',
      typicalOnset: 'Symptoms begin before age 12 (often noticed in preschool or early primary school)',
      subtypesOrForms: [
        'Predominantly Inattentive Presentation: Easily distracted, daydreams, loses notebooks/pencils, struggles to follow multi-step instructions—often quiet and overlooked, especially in girls.',
        'Predominantly Hyperactive-Impulsive Presentation: Constant fidgeting, climbing, talking nonstop, blurting out answers, or difficulty waiting turns.',
        'Combined Presentation: Meets criteria for both inattention and hyperactivity-impulsivity (the most common form seen in Child OPDs).',
      ],
      detailedSigns: [
        'Attention & executive function: Makes careless mistakes despite knowing the material, starts homework or chores but leaves them unfinished, forgets daily routines, and avoids tasks needing sustained mental effort.',
        'Hyperactivity: Squirms in seat, gets up frequently in class or at meals, runs or climbs excessively in young children, or feels internally restless in teens.',
        'Impulsivity: Interrupts conversations, struggles to wait in line, acts without thinking of safety, or has quick emotional frustration.',
        'Key clinical rule: Symptoms must persist for at least 6 months, appear in two or more settings (e.g., both home and school), and clearly affect learning or relationships.',
      ],
      causesEvidence: [
        'Neurobiology & neurotransmitters: Brain imaging shows slight maturation differences in prefrontal executive networks and dopamine/norepinephrine signaling that regulate focus and impulse braking.',
        'High heritability (~70–80%): ADHD frequently runs in families, though each child’s pattern is unique.',
        'Early biological factors: Very low birth weight, premature birth, prenatal tobacco/alcohol exposure, or early lead exposure increase risk.',
        'Ruled out by evidence: Controlled clinical trials show ADHD is NOT caused by sugar intake, laziness, poor willpower, or bad parenting—though structured routines greatly reduce daily stress.',
      ],
      assessmentTools: [
        'Comprehensive clinical interview with parents and the child, plus structured feedback from class teachers.',
        'Validated rating scales: Vanderbilt ADHD Diagnostic Rating Scales (Parent & Teacher), Conners-3, or INCLEN Diagnostic Tool for ADHD (INDT-ADHD).',
        'Screening for vision, hearing, sleep problems (such as snoring/sleep apnea), iron deficiency, learning difficulties, and anxiety that can look like inattention.',
      ],
      evidenceBasedTreatments: [
        'Preschoolers (under 6 years): Evidence-based Parent Behavior Training (PBT) is the strict first-line treatment; medicine is rarely needed at this age.',
        'School-age children & teens (6–18 years): Best outcomes combine Behavioral Parent Training, classroom accommodations, organizational skills coaching, and—for moderate to severe impairment—safe doctor-monitored medication.',
        'Medications (when indicated): Stimulants (such as methylphenidate) and non-stimulants (atomoxetine, guanfacine/clonidine) have decades of safety and efficacy evidence; doctors monitor height, weight, appetite, sleep, and heart rate regularly.',
        'School supports: Preferential front-row seating away from windows, chunked written instructions, supervised short movement breaks, and extra exam time where eligible.',
      ],
      coOccurring:
        'Specific Learning Disorders (30–45%), Oppositional Defiant Disorder (ODD), anxiety, tic disorders, and sleep onset difficulties.',
      homeStrategies: [
        'Break homework into 10–15 minute sprints followed by a 3-minute stretch or water break.',
        'Give one short, clear instruction at a time while making gentle eye contact—avoid shouting instructions from another room.',
        'Use a visible daily checklist and immediate positive praise ("You finished 5 math sums on your own!") rather than delayed lectures.',
        'Ensure 45–60 minutes of active outdoor physical play daily, which naturally supports focus and better nighttime sleep.',
      ],
      whenToSeekUrgentHelp:
        'Seek prompt care if impulsivity leads to repeated dangerous accidents/injuries, severe school refusal, intense self-criticism ("I am useless"), or severe family conflict.',
    },

    learning: {
      clinicalName: 'Specific Learning Disorder (SLD — Dyslexia, Dysgraphia, Dyscalculia)',
      classificationNote: 'Neurodevelopmental processing difference in children with average or above-average intelligence',
      prevalence: 'Affects about 5–10% of school-going children across India and globally',
      typicalOnset: 'Often becomes clear in Classes 1–4 as reading, spelling, and arithmetic demands increase',
      subtypesOrForms: [
        'Dyslexia (Reading impairment): Difficulty connecting letters to sounds (phonemic awareness), slow/halting reading, guessing words, and weak spelling.',
        'Dysgraphia (Written expression impairment): Illegible or cramped handwriting, poor spacing, mixing capital/small letters, and trouble organizing thoughts onto paper.',
        'Dyscalculia (Mathematics impairment): Struggling with number sense, place value, carrying/borrowing, telling time, or multi-step word problems.',
      ],
      detailedSigns: [
        'Bright & articulate orally, yet school notebook and exam marks fall far below their spoken understanding.',
        'Skips lines while reading, reverses similar letters/numbers (b/d, p/q, 12/21) past age 7–8, or spells the same word differently on the same page.',
        'Takes an unusually long time to copy from the blackboard and becomes exhausted or tearful during homework.',
        'Avoids reading aloud in class, develops morning tummy aches before tests, or begins calling themselves "dumb" or "slow".',
      ],
      causesEvidence: [
        'Neurobiological brain processing: Functional MRI research shows differences in left-hemisphere language, visual-phonological, and numerical processing pathways.',
        'Strong family link: Children with a parent or sibling who struggled with reading or spelling have a higher chance of SLD.',
        'Not caused by low intelligence: By definition, SLD occurs in children with normal intellectual ability, adequate eyesight/hearing, and regular schooling.',
        'Ruled out by evidence: It is NOT caused by laziness, carelessness, or watching television. Repeatedly forcing a child to copy pages 10 times does not fix SLD and harms confidence.',
      ],
      assessmentTools: [
        'Step 1: Vision and hearing screening plus review of school notebooks, report cards, and language medium.',
        'Step 2: Psychoeducational evaluation by a licensed clinical psychologist using IQ testing (e.g., WISC-IV/V India or MISIC) paired with standardized achievement tests (NIMHANS Index for Specific Learning Disabilities, GLAD, or Woodcock-Johnson).',
        'Formal certification (recognized under the RPwD Act 2016) can be obtained through government medical boards for official board exam accommodations.',
      ],
      evidenceBasedTreatments: [
        'Structured Multisensory Remedial Education: Systematic, explicit phonics (Orton-Gillingham / structured literacy methods) and step-by-step math intervention delivered 2–3 times weekly by a trained special educator.',
        'School & Board Accommodations (CBSE, ICSE, State Boards under RPwD Act 2016): Extra exam time (typically 20 minutes per hour), exemption from a second/third language, calculator use for dyscalculia, spelling leniency, or a scribe when needed.',
        'Assistive technology: Audiobooks, text-to-speech readers, graphic organizers, and typing support for older students.',
        'Emotional support: Brief counseling if academic shame has caused secondary anxiety or low self-esteem. Note: No medicine treats SLD directly (unless co-occurring ADHD is also present).',
      ],
      coOccurring:
        'ADHD (up to 40% overlap), developmental coordination difficulties (clumsiness), exam anxiety, and low self-esteem.',
      homeStrategies: [
        'Read stories aloud together daily—let your child follow the text while enjoying the plot without being tested on every word.',
        'Focus on concepts first: let your child explain answers orally before writing, and use coloured highlighters or finger-tracking rulers.',
        'Never compare marks with siblings or classmates; nurture a strength outside academics (art, sports, music, coding, mechanics).',
        'Partner kindly with the class teacher so homework quantity is realistic and encouraging.',
      ],
      whenToSeekUrgentHelp:
        'Seek prompt support if academic struggle triggers persistent school refusal, panic attacks before exams, deep hopelessness, or daily tears and self-blame.',
    },

    anxiety: {
      clinicalName: 'Childhood & Adolescent Anxiety Disorders',
      classificationNote: 'Internalizing emotional disorder (ICD-11 / DSM-5-TR)',
      prevalence: 'Most common childhood mental health condition; affects ~6–10% of children and teens',
      typicalOnset: 'Separation anxiety & phobias often start at ages 5–9; social anxiety and generalized worry rise around ages 10–16',
      subtypesOrForms: [
        'Separation Anxiety Disorder: Intense fear of being away from parents, nightmares of harm to family, or refusing to sleep alone or attend school.',
        'Social Anxiety Disorder: Deep fear of speaking in class, meeting peers, or being judged/embarrassed—sometimes presenting as Selective Mutism in younger children.',
        'Generalized Anxiety Disorder (GAD): Constant "what if?" worrying about exams, health, safety, or making mistakes, paired with muscle tension and poor sleep.',
        'Specific Phobias & Panic Disorder: Extreme fear of specific triggers (dark, injections, dogs) or sudden waves of racing heart and breathlessness (panic attacks).',
      ],
      detailedSigns: [
        'Physical body symptoms: Repeated morning stomach aches, headaches, nausea, sweaty palms, fast heartbeat, or feeling dizzy before school or tests (with normal medical checkups).',
        'Avoidance behaviors: Begging to stay home from school, refusing to answer in class, hiding behind parents, or constantly asking parents for reassurance ("Are you sure I won’t fail?").',
        'Sleep & mood clues: Taking over an hour to fall asleep, frequent nightmares, perfectionism (erasing homework repeatedly), or tearfulness/irritability when pushed into feared situations.',
      ],
      causesEvidence: [
        'Sensitive alarm system: The brain’s threat-detection center (amygdala) fires too easily, treating everyday challenges like real danger.',
        'Genetics & temperament: Inherited anxious traits and naturally cautious ("behaviorally inhibited") temperament in toddlerhood increase vulnerability.',
        'Environmental & academic stress: High exam pressure, bullying, family transitions, illness, or frightening events can trigger or maintain anxiety.',
        'Avoidance loop: While avoiding a feared situation brings brief relief, research shows avoidance accidentally teaches the brain to fear it even more next time.',
      ],
      assessmentTools: [
        'Warm, confidential interviews with both parents and the child/teen separately (older children often hide inner worries to avoid upsetting parents).',
        'Evidence-based screening questionnaires: SCARED (Screen for Child Anxiety Related Disorders) or RCADS (Revised Children’s Anxiety and Depression Scale).',
        'Medical check to rule out physical causes of palpitations, breathlessness, or abdominal pain (e.g., thyroid issues, asthma, anemia, or caffeine overuse).',
      ],
      evidenceBasedTreatments: [
        'Cognitive Behavioral Therapy (CBT) is the gold-standard first-line treatment: teaches children how thoughts, body feelings, and actions connect, plus gradual "brave step" exposure hierarchies.',
        'Parent-led anxiety programs (such as SPACE — Supportive Parenting for Anxious Childhood Emotions): help parents validate feelings while gently reducing accommodation of avoidance.',
        'Relaxation & somatic skills: Slow diaphragmatic breathing, progressive muscle relaxation, and grounding exercises for panic moments.',
        'Medication (when moderate to severe or when CBT alone is not enough): Selective Serotonin Reuptake Inhibitors (SSRIs, e.g., fluoxetine or sertraline) prescribed and closely monitored by a child psychiatrist; research shows CBT + SSRI together gives the highest recovery rates in severe cases.',
      ],
      coOccurring:
        'Depression (especially in teens), ADHD, Specific Learning Disorders, OCD, and somatic symptom complaints.',
      homeStrategies: [
        'Validate without fueling fear: say "I see you feel nervous about the test, AND I know you can handle walking into class" instead of "There is nothing to worry about" or letting them skip school.',
        'Practice 4-4-6 slow belly breathing together when calm so your child can use it during stressful moments.',
        'Build a small "brave ladder": celebrate tiny steps toward a fear (e.g., greeting one classmate, then raising a hand once in class).',
        'Keep sleep schedules steady, limit evening news/social media, and avoid caffeinated energy drinks or excessive tea/coffee.',
      ],
      whenToSeekUrgentHelp:
        'Seek prompt help if anxiety causes complete school refusal lasting more than a week, frequent panic attacks, inability to eat/sleep, or any expression of hopelessness or self-harm.',
    },

    depression: {
      clinicalName: 'Childhood & Adolescent Depressive Disorder',
      classificationNote: 'Mood disorder affecting emotions, energy, sleep, thinking, and daily functioning (ICD-11 / DSM-5-TR)',
      prevalence: 'Affects ~2–3% of younger children and rises to ~5–8% of adolescents (higher during late teen exam years)',
      typicalOnset: 'Can occur in middle childhood, with a sharp increase after puberty (ages 12–18)',
      subtypesOrForms: [
        'Major Depressive Episode: Persistent low mood, irritability, or loss of pleasure lasting most of the day for at least 2 weeks, affecting school, sleep, and relationships.',
        'Persistent Depressive Disorder (Dysthymia): A quieter, chronic gloominess or low self-worth lasting 1 year or more in children and teens.',
        'Key youth difference: Unlike adults who mostly look tearful, depressed children and teens often look persistently irritable, angry, bored, or physically tired.',
      ],
      detailedSigns: [
        'Emotional changes: Lasting sadness, frequent anger/snapping over minor things, feeling empty, guilty, or saying "Nothing matters" or "I’m a burden."',
        'Loss of interest (anhedonia): Stopping favorite sports, music, art, or hanging out with friends; staying locked in their bedroom.',
        'Body & sleep changes: Insomnia, staying awake all night and sleeping all day, noticeable weight/appetite drop or gain, constant fatigue, and unexplained body aches.',
        'Thinking & school impact: Trouble concentrating, sudden drop in school grades, slowed movement/speech, or thoughts about death or self-harm.',
      ],
      causesEvidence: [
        'Biopsychosocial interaction: Depression arises from a combination of biological vulnerability (neurotransmitter and stress-hormone regulation), family history of mood disorders, and life stressors.',
        'Common psychosocial triggers in youth: Bullying or cyberbullying, intense academic/competitive exam pressure, peer rejection, family conflict, bereavement, or chronic physical illness.',
        'Sleep & digital stress: Chronic sleep deprivation and late-night social comparison worsen mood circuits.',
        'Ruled out by evidence: Depression is a real medical health condition—NOT "drama," "attitude," weak faith, or attention-seeking. Telling a teen to "just cheer up" does not cure it.',
      ],
      assessmentTools: [
        'Private, non-judgmental clinical interview with the child/teen alone AND with parents/caregivers.',
        'Validated youth mood scales: PHQ-A (Patient Health Questionnaire for Adolescents), Kutcher Adolescent Depression Scale (KADS), or RCADS.',
        'Routine safety assessment for suicidal thoughts/self-harm, screening for bipolar history or substance use, and basic medical checks (hemoglobin/anemia, vitamin D/B12, thyroid function).',
      ],
      evidenceBasedTreatments: [
        'Mild depression: Active supportive care, structured Behavioral Activation (rebuilding pleasant activities and sleep/exercise routines), family psychoeducation, and evidence-based psychotherapy.',
        'First-line psychotherapies: Cognitive Behavioral Therapy (CBT) and Interpersonal Psychotherapy for Adolescents (IPT-A) have strong clinical trial evidence for helping teens reframe negative thoughts and repair relationships.',
        'Moderate to severe depression: Combining CBT/IPT-A with an evidence-based SSRI antidepressant (fluoxetine has the strongest pediatric evidence base) under specialist supervision. Doctors schedule close follow-up visits during the first 4–8 weeks to monitor safety and improvement.',
        'Family & school coordination: Reducing punitive academic pressure temporarily while recovery begins, and building a written Safety Plan whenever self-harm thoughts exist.',
      ],
      coOccurring:
        'Anxiety disorders (over 50% overlap), ADHD, Learning Disorders, sleep disorders, and in older teens, problematic internet/substance use.',
      homeStrategies: [
        'Listen warmly without rushing to lecture or fix—simple presence ("I am right here with you, and we will get through this together") lowers isolation.',
        'Gently protect daily anchors: regular wake times, sunlight/walking outdoors for 20 minutes, shared family meals, and screens outside the bedroom at night.',
        'Break expectations into tiny achievable wins so your child feels capable rather than overwhelmed.',
        'Remove or lock away sharp objects, excess medicines, or harmful substances at home if there is any concern about self-harm.',
      ],
      whenToSeekUrgentHelp:
        'EMERGENCY: If your child talks about wanting to die, writes goodbye notes, gives away prized items, or cuts/hurts themselves, stay with them, call Tele-MANAS 14416 or Emergency 112 immediately, and visit the nearest hospital OPD/Emergency.',
    },

    behaviour: {
      clinicalName: 'Disruptive Behaviour Disorders (ODD & Conduct Difficulties)',
      classificationNote: 'Externalizing behavioral conditions (ICD-11 / DSM-5-TR)',
      prevalence: 'Oppositional Defiant Disorder (ODD) affects ~3–5% of children; early intervention prevents long-term escalation',
      typicalOnset: 'Often begins in preschool or primary school years (ages 4–10)',
      subtypesOrForms: [
        'Oppositional Defiant Disorder (ODD): Persistent pattern (6+ months) of angry/irritable mood, arguing with adults, actively defying rules, or blaming others.',
        'Conduct Disorder (more severe): Repeated violation of others’ basic rights—physical cruelty/fighting, bullying, stealing, truancy, or destroying property.',
        'Hidden root causes: In Child Psychiatry, "bad behaviour" is often a visible signal of an underlying untreated struggle like ADHD, dyslexia, anxiety, trauma, or language delay.',
      ],
      detailedSigns: [
        'Frequent explosive meltdowns or losing temper over everyday limits (homework, screen turn-off, bedtime).',
        'Arguing intensely with parents or teachers, refusing reasonable requests, or deliberately annoying siblings.',
        'Blaming others for mistakes, high sensitivity/being easily annoyed, or holding grudges.',
        'In severe cases: Hitting/kicking family members, getting suspended from school, lying to avoid consequences, or hanging out with unsafe peer groups.',
      ],
      causesEvidence: [
        'Temperament & emotion regulation: Some children have naturally intense emotional reactivity and weaker executive "braking" skills in the developing brain.',
        'Underlying neurodevelopmental or emotional stress: Up to half of children referred for anger have undiagnosed ADHD, learning frustration, or anxiety underneath.',
        'Coercive family cycles: Research shows harsh yelling, physical punishment, or inconsistent rules between parents/grandparents unintentionally escalate defiance over time.',
        'Environmental stressors: Exposure to domestic conflict, bullying, chronic sleep loss, or excessive violent media raises irritability.',
      ],
      assessmentTools: [
        'Detailed functional behavioral analysis ("ABC" — Antecedent/trigger, Behavior, Consequence) across home and school.',
        'Multi-informant interviews with parents, child, and teachers using validated scales (SDQ — Strengths and Difficulties Questionnaire, Vanderbilt ODD subscale, or CBCL).',
        'Comprehensive screening for hidden ADHD, Specific Learning Disorder, language difficulties, depression, or trauma.',
      ],
      evidenceBasedTreatments: [
        'Parent Management Training (PMT) & Parent-Child Interaction Therapy (PCIT) are the #1 gold-standard evidence-based treatments—teaching calm, warm connection paired with clear, predictable limits.',
        'Child Problem-Solving & Anger Coping Skills Training (CBT-based): Helps older children recognize body anger cues ("anger thermometer"), pause, and express needs with words.',
        'Treating root conditions: When underlying ADHD, dyslexia, or anxiety is treated, behavioral outbursts often drop dramatically.',
        'School behavioral plans: Positive daily behavior report cards and consistent teacher-parent communication. Medication is NOT a first-line fix for defiance alone; it is used only for co-occurring ADHD or severe aggression under specialist review.',
      ],
      coOccurring:
        'ADHD (very common), Specific Learning Disorders, anxiety, depression, and language/communication difficulties.',
      homeStrategies: [
        'Use the "5-to-1 rule": give at least five specific, genuine praises for small positive actions for every one correction.',
        'Spend 10 minutes of daily child-led "Special Time" (no screens, no instructions, no quizzing) to strengthen warmth and cooperation.',
        'Set 3–4 clear, calm household rules agreed upon by all caregivers (parents and grandparents together); use brief logical consequences instead of shouting or hitting.',
        'Pause during peak anger—never try to teach a lesson mid-meltdown; talk calmly once everyone’s heart rate has settled.',
      ],
      whenToSeekUrgentHelp:
        'Seek prompt specialist care if aggression causes physical injury to self, siblings, or parents, involves weapons/fire-setting, running away, or repeated school expulsion.',
    },
  },

  hi: {
    autism: {
      clinicalName: 'ऑटिज्म स्पेक्ट्रम डिसऑर्डर (ASD)',
      classificationNote: 'न्यूरोडेवलपमेंटल स्थिति (ICD-11 / DSM-5-TR)',
      prevalence: 'विश्व स्तर पर और भारत में लगभग 68 से 100 बच्चों में से 1 बच्चा (INCLEN और WHO अनुमान)',
      typicalOnset: 'शुरुआती संकेत अक्सर 12–24 महीनों के बीच दिखाई देते हैं; पहचान किसी भी उम्र में हो सकती है',
      subtypesOrForms: [
        'सहायता स्तर 1 (Support Level 1): बच्चा वाक्यों में बोलता और सीखता है, लेकिन सामाजिक इशारों, दोस्ती या दिनचर्या बदलने में कठिनाई होती है।',
        'सहायता स्तर 2 (Substantial Support): मौखिक और गैर-मौखिक संवाद में स्पष्ट चुनौती, सीमित रुचियां और बदलाव के दौरान अधिक परेशानी।',
        'सहायता स्तर 3 (Very Substantial Support): बहुत सीमित बोलचाल (इशारों या चित्र कार्ड की मदद) और दैनिक कार्यों व संवेदी संतुलन में अधिक सहयोग की आवश्यकता।',
      ],
      detailedSigns: [
        'सामाजिक संवाद: आंख मिलाकर कम देखना, 12 महीने तक नाम पुकारने पर प्रतिक्रिया न देना, रुचि दिखाने के लिए उंगली से इशारा न करना, या खेल में बारी का इंतजार न कर पाना।',
        'बोलने के पैटर्न: बोलने में देरी, सुने हुए शब्दों को दोहराना (Echolalia), या किसी वस्तु को पाने के लिए माता-पिता का हाथ पकड़कर ले जाना।',
        'सीमित रुचियां और दिनचर्या: खिलौनों से कल्पनात्मक खेल की जगह उन्हें कतार में लगाना, पंखे/पहियों पर अधिक ध्यान देना, या रोजमर्रा के बदलाव पर बहुत परेशान होना।',
        'संवेदी अंतर: मिक्सर या ट्रैफिक की तेज आवाज पर कान बंद करना, खास कपड़ों या भोजन की बनावट से बचना, या आराम के लिए हाथ फड़फड़ाना।',
      ],
      causesEvidence: [
        'मजबूत आनुवंशिक आधार: बड़े वैज्ञानिक अध्ययनों से पता चलता है कि 70–90% भूमिका जन्म से पहले मस्तिष्क के विकास से जुड़े जीन की होती है।',
        'मस्तिष्क नेटवर्क का अंतर: न्यूरोइमेजिंग शोध दिखाते हैं कि सामाजिक, भाषा और संवेदी नेटवर्क अलग तरह से जुड़ते हैं।',
        'जन्म के समय के कारक: समय से बहुत पहले जन्म (Prematurity) या जन्म के समय गंभीर जटिलताएं जोखिम को थोड़ा बढ़ा सकती हैं।',
        'वैज्ञानिक रूप से खारिज मिथक: लाखों बच्चों पर हुए शोध साबित करते हैं कि टीके (Vaccines), माता-पिता का प्यार या परवरिश की शैली ऑटिज्म नहीं करती। अत्यधिक स्क्रीन समय ऑटिज्म नहीं करता, पर स्क्रीन कम करने से भाषा विकास बेहतर होता है।',
      ],
      assessmentTools: [
        'माता-पिता से विस्तृत विकास इतिहास और विशेषज्ञ टीम द्वारा बच्चे के खेल व संवाद का अवलोकन।',
        'मानकीकृत भारतीय व अंतर्राष्ट्रीय उपकरण: M-CHAT-R/F (16–30 माह स्क्रीनिंग), INCLEN ऑटिज्म टूल (INDT-ASD), ISAA (भारतीय ऑटिज्म मूल्यांकन स्केल), और CARS-2 / ADOS-2।',
        'सुनने (Hearing) और देखने (Vision) की अनिवार्य जांच ताकि बोलने में देरी का कोई शारीरिक कारण न छूटे।',
      ],
      evidenceBasedTreatments: [
        'शुरुआती विकासात्मक और व्यवहारिक थेरेपी (NDBI, ESDM) और माता-पिता द्वारा खेल-आधारित प्रशिक्षण (WHO Caregiver Skills Training / PASS Plus) के सबसे मजबूत प्रमाण हैं।',
        'स्पीच और लैंग्वेज थेरेपी: बोलचाल, इशारे, चित्र कार्ड (PECS) या संचार ऐप के माध्यम से प्रभावी संवाद विकसित करती है।',
        'ऑक्यूपेशनल थेरेपी और संवेदी सहायता: दैनिक कौशल (कपड़े पहनना, खाना, टॉयलेट ट्रेनिंग) और संवेदी शांतता में मदद करती है।',
        'स्कूल समावेशन और RPwD अधिनियम (2016): व्यक्तिगत शिक्षा योजना (IEP), विजुअल टाइमटेबल और परीक्षा सुविधाएं।',
        'दवाई के बारे में: कोई दवाई ऑटिज्म को "ठीक" नहीं करती। डॉक्टर दवाई तभी सोचते हैं जब तेज चिड़चिड़ापन, खुद को चोट पहुंचाना, नींद की समस्या या साथ में ADHD/चिंता हो।',
      ],
      coOccurring: 'बोलने में देरी, ADHD (30–50%), चिंता, नींद की कठिनाई, खाने में चयनशीलता, या मिर्गी (लक्षण होने पर जांच)।',
      homeStrategies: [
        'रोज 15–20 मिनट फर्श पर बच्चे की रुचि के अनुसार साथ खेलें और एक-एक सरल शब्द जोड़ें।',
        'स्नान, भोजन और स्कूल जैसे बदलावों के लिए चित्रों वाली दिनचर्या (Visual Schedule) का उपयोग करें।',
        'पसंदीदा गतिविधि खत्म होने से 5 मिनट पहले प्यार से सूचना दें ताकि अचानक परेशानी न हो।',
        'घर में एक शांत कोना बनाएं जहां तेज शोर होने पर बच्चा आराम कर सके।',
      ],
      whenToSeekUrgentHelp:
        'यदि किसी भी उम्र में बच्चा पहले से आने वाले शब्द या मुस्कान खो दे, खुद को चोट पहुंचाए (सिर पटकना), या एकटक घूरने/दौरे के संकेत दिखें तो तुरंत जांच कराएं।',
    },

    adhd: {
      clinicalName: 'अटेंशन-डेफिसिट / हाइपरएक्टिविटी डिसऑर्डर (ADHD)',
      classificationNote: 'एग्जीक्यूटिव फंक्शन को प्रभावित करने वाली न्यूरोडेवलपमेंटल स्थिति (ICD-11 / DSM-5-TR)',
      prevalence: 'भारत और दुनिया भर में स्कूल जाने वाले लगभग 5–7% बच्चों में पाया जाता है',
      typicalOnset: 'लक्षण 12 वर्ष की आयु से पहले शुरू होते हैं (अक्सर प्री-स्कूल या प्राथमिक कक्षाओं में दिखते हैं)',
      subtypesOrForms: [
        'मुख्यतः ध्यान की कमी (Inattentive): आसानी से ध्यान भटकना, कॉपी-पेंसिल खोना, निर्देश भूल जाना—यह रूप शांत बच्चों और लड़कियों में अक्सर देर से पहचाना जाता है।',
        'मुख्यतः अतिसक्रियता-आवेगशीलता (Hyperactive-Impulsive): लगातार हिलते-डुलते रहना, बिना रुके बोलना, बारी का इंतजार न कर पाना।',
        'संयुक्त रूप (Combined): ध्यान की कमी और अतिसक्रियता दोनों के लक्षण साथ होना (सबसे सामान्य रूप)।',
      ],
      detailedSigns: [
        'ध्यान और योजना: विषय समझने के बावजूद लापरवाही की गलतियां करना, होमवर्क अधूरा छोड़ना और लंबे काम से बचना।',
        'अतिसक्रियता: कक्षा या खाने की मेज पर बार-बार उठना, हर समय चलते रहना या किशोरों में भीतर से बेचैनी महसूस होना।',
        'आवेगशीलता: बातचीत के बीच बोलना, लाइन में इंतजार न कर पाना और बिना परिणाम सोचे कदम उठाना।',
        'प्रमुख नियम: लक्षण कम से कम 6 महीने से बने हों और घर व स्कूल दोनों जगह स्पष्ट असर डालते हों।',
      ],
      causesEvidence: [
        'मस्तिष्क जीवविज्ञान: प्रीफ्रंटल कॉर्टेक्स नेटवर्क और डोपामाइन/नॉरएपिनेफ्रीन रसायन के संतुलन में अंतर जो ध्यान और संयम को नियंत्रित करते हैं।',
        'आनुवंशिकता (~70–80%): यह अक्सर परिवारों में पीढ़ी दर पीढ़ी देखा जाता है।',
        'शुरुआती कारक: जन्म के समय बहुत कम वजन या समय से पहले जन्म से संभावना बढ़ सकती है।',
        'खारिज मिथक: वैज्ञानिक परीक्षण साबित करते हैं कि मीठा खाने, आलस्य या खराब परवरिश से ADHD नहीं होता।',
      ],
      assessmentTools: [
        'माता-पिता और बच्चे के साथ विस्तृत नैदानिक बातचीत और कक्षा शिक्षकों से संरचित जानकारी।',
        'मानकीकृत स्केल: Vanderbilt ADHD Rating Scale (माता-पिता व शिक्षक), Conners-3, या INCLEN ADHD टूल (INDT-ADHD)।',
        'आंख, कान, नींद की समस्या (खर्राटे), आयरन की कमी, सीखने की कठिनाई और चिंता की जांच।',
      ],
      evidenceBasedTreatments: [
        '6 वर्ष से कम उम्र: माता-पिता के लिए व्यवहार प्रशिक्षण (Parent Behavior Training) पहली और मुख्य चिकित्सा है; इस उम्र में दवा बहुत कम जरूरी होती है।',
        '6–18 वर्ष के बच्चे व किशोर: पैरेंट ट्रेनिंग, कक्षा में सहायता, समय-प्रबंधन कौशल और मध्यम से गंभीर मामलों में डॉक्टर की देखरेख में सुरक्षित दवा का संयोजन सबसे प्रभावी है।',
        'दवाइयां (आवश्यक होने पर): मिथाइलफेनिडेट (Stimulant) या एटोमॉक्सेटिन जैसे गैर-स्टिमुलेंट दशकों के सुरक्षित शोध पर आधारित हैं; डॉक्टर नियमित रूप से लंबाई, वजन, भूख और नींद की निगरानी करते हैं।',
        'स्कूल सहायता: खिड़की से दूर आगे की सीट, छोटे-छोटे निर्देश, छोटे ब्रेक और पात्र होने पर अतिरिक्त परीक्षा समय।',
      ],
      coOccurring: 'सीखने की कठिनाइयां (30–45%), जिद्दी व्यवहार (ODD), चिंता, टिक्स और नींद आने में देरी।',
      homeStrategies: [
        'होमवर्क को 10–15 मिनट के छोटे हिस्सों में बांटें और बीच में 3 मिनट का स्ट्रेच या पानी ब्रेक दें।',
        'पास जाकर और आंख मिलाकर एक बार में एक छोटा निर्देश दें—दूसरे कमरे से आवाज न लगाएं।',
        'दीवार पर स्पष्ट दैनिक चेकलिस्ट लगाएं और छोटे प्रयास की तुरंत तारीफ करें।',
        'रोज 45–60 मिनट बाहर का सक्रिय खेल सुनिश्चित करें, इससे एकाग्रता और नींद दोनों बेहतर होते हैं।',
      ],
      whenToSeekUrgentHelp:
        'यदि आवेग के कारण बार-बार गंभीर चोटें लग रही हों, बच्चा स्कूल जाने से मना करे या खुद को "बेकार" कहने लगे तो शीघ्र विशेषज्ञ से मिलें।',
    },

    learning: {
      clinicalName: 'विशिष्ट सीखने का विकार (SLD — डिस्लेक्सिया, डिस्ग्राफिया, डिस्कैल्कुलिया)',
      classificationNote: 'सामान्य या उच्च बुद्धि वाले बच्चों में अक्षर/संख्या समझने का न्यूरोडेवलपमेंटल अंतर',
      prevalence: 'भारत और विश्व स्तर पर स्कूल जाने वाले लगभग 5–10% बच्चों में पाया जाता है',
      typicalOnset: 'अक्सर कक्षा 1 से 4 के बीच जब पढ़ने, लिखने और गणित का स्तर बढ़ता है',
      subtypesOrForms: [
        'डिस्लेक्सिया (पढ़ने में कठिनाई): अक्षरों को ध्वनियों से जोड़ने में दिक्कत, धीरे या अटककर पढ़ना और वर्तनी में गलतियां।',
        'डिस्ग्राफिया (लिखने में कठिनाई): बहुत अस्पष्ट लिखावट, शब्दों के बीच असमान दूरी और विचारों को कागज पर उतारने में संघर्ष।',
        'डिस्कैल्कुलिया (गणित में कठिनाई): संख्याओं की समझ, हासिल/उधार, समय देखना या शाब्दिक गणित के सवालों में कठिनाई।',
      ],
      detailedSigns: [
        'बोलने और समझने में बहुत तेज, फिर भी कॉपी और परीक्षा के अंक क्षमता से काफी कम।',
        'पढ़ते समय पंक्तियां छूट जाना, 7–8 वर्ष के बाद भी b/d या अंकों को उल्टा लिखना।',
        'ब्लैकबोर्ड से उतारने में बहुत समय लगना और होमवर्क करते समय थकान या रोना आना।',
        'कक्षा में जोर से पढ़ने से बचना और खुद को "मूर्ख" या "कमजोर" समझना।',
      ],
      causesEvidence: [
        'मस्तिष्क प्रसंस्करण का अंतर: fMRI शोध दिखाते हैं कि भाषा और ध्वनि समझने वाले मस्तिष्क मार्ग अलग तरीके से कार्य करते हैं।',
        'पारिवारिक प्रवृत्ति: यदि माता-पिता या भाई-बहन को पढ़ने-लिखने में कठिनाई रही हो तो संभावना अधिक होती है।',
        'बुद्धि की कमी नहीं: SLD केवल सामान्य या उच्च बुद्धि वाले बच्चों में ही पहचाना जाता है।',
        'खारिज मिथक: यह आलस्य या लापरवाही नहीं है। बार-बार एक ही पेज 10 बार लिखवाने से यह ठीक नहीं होता बल्कि आत्मविश्वास टूटता है।',
      ],
      assessmentTools: [
        'चरण 1: आंख व कान की जांच और स्कूल कॉपियों व भाषा माध्यम की समीक्षा।',
        'चरण 2: लाइसेंस प्राप्त क्लिनिकल साइकोलॉजिस्ट द्वारा बुद्धि परीक्षण (WISC/MISIC) और मानकीकृत उपलब्धि जांच (NIMHANS SLD बैटरी या GLAD)।',
        'RPwD अधिनियम 2016 के तहत सरकारी मेडिकल बोर्ड से प्रमाणपत्र प्राप्त कर बोर्ड परीक्षा सुविधाएं ली जा सकती हैं।',
      ],
      evidenceBasedTreatments: [
        'संरचित बहु-संवेदी उपचारात्मक शिक्षण (Multisensory Remedial Education): प्रशिक्षित स्पेशल एजुकेटर के साथ सप्ताह में 2–3 बार फोनिक्स और चरणबद्ध गणित प्रशिक्षण।',
        'स्कूल और बोर्ड सुविधाएं (CBSE, ICSE, राज्य बोर्ड): अतिरिक्त समय (आमतौर पर प्रति घंटे 20 मिनट), दूसरी/तीसरी भाषा में छूट, कैलकुलेटर या राइटर (Scribe) की सुविधा।',
        'सहायक तकनीक: ऑडियोबुक, टेक्स्ट-टू-स्पीच रीडर और विजुअल नोट्स।',
        'भावनात्मक सहयोग: यदि अंकों के कारण तनाव या आत्मविश्वास की कमी हुई हो तो काउंसलिंग। (SLD के लिए सीधी कोई दवा नहीं होती।)',
      ],
      coOccurring: 'ADHD (लगभग 40% मामलों में), लिखने-संतुलन में कठिनाई, परीक्षा चिंता और आत्मविश्वास की कमी।',
      homeStrategies: [
        'रोज मजे के लिए साथ में जोर से कहानी पढ़ें—हर शब्द पर बच्चे की परीक्षा न लें।',
        'पहले उत्तर मौखिक रूप से समझें, फिर छोटे हिस्सों में लिखवाएं और पढ़ने के लिए रंगीन रूलर का प्रयोग करें।',
        'अंकों की तुलना भाई-बहनों से न करें; खेल, संगीत, कला या किसी व्यावहारिक हुनर को बढ़ावा दें।',
        'शिक्षक से शांत संवाद रखें ताकि होमवर्क का बोझ संतुलित रहे।',
      ],
      whenToSeekUrgentHelp:
        'यदि पढ़ाई के तनाव से बच्चा लगातार स्कूल जाने से मना करे, परीक्षा से पहले घबराहट के दौरे आएं या गहरी निराशा दिखे तो तुरंत मिलें।',
    },

    anxiety: {
      clinicalName: 'बचपन और किशोरावस्था के चिंता विकार (Anxiety Disorders)',
      classificationNote: 'आंतरिक भावनात्मक विकार (ICD-11 / DSM-5-TR)',
      prevalence: 'बच्चों में सबसे सामान्य मानसिक स्वास्थ्य स्थिति; लगभग 6–10% बच्चों व किशोरों को प्रभावित करती है',
      typicalOnset: 'अलगाव की चिंता व डर 5–9 वर्ष में; सामाजिक चिंता और सामान्य चिंता 10–16 वर्ष में अधिक दिखती है',
      subtypesOrForms: [
        'अलगाव की चिंता (Separation Anxiety): माता-पिता से दूर होने का गहरा डर, अकेले न सोना या स्कूल जाने से बचना।',
        'सामाजिक चिंता (Social Anxiety): कक्षा में बोलने, नए लोगों से मिलने या मजाक बनने का तेज डर।',
        'सामान्य चिंता (GAD): परीक्षा, सेहत या गलती होने को लेकर लगातार "क्या होगा अगर..." के विचार और नींद में कमी।',
        'विशेष भय और पैनिक (Phobias & Panic): किसी खास चीज से अत्यधिक डर या अचानक दिल तेज धड़कने व सांस फूलने के दौरे।',
      ],
      detailedSigns: [
        'शारीरिक लक्षण: स्कूल या परीक्षा से पहले बार-बार पेट दर्द, सिरदर्द, जी मिचलाना, पसीना आना या चक्कर आना (जबकि मेडिकल रिपोर्ट सामान्य हों)।',
        'बचने का व्यवहार: स्कूल से छुट्टी मांगना, कक्षा में जवाब न देना या बार-बार आश्वासन मांगना ("पक्का मैं फेल नहीं होऊंगा ना?")।',
        'नींद और मूड: सोने में बहुत समय लगना, बुरे सपने, हर काम को परफेक्ट करने की जिद या दबाव पड़ने पर रोना/चिढ़ना।',
      ],
      causesEvidence: [
        'संवेदनशील अलार्म सिस्टम: मस्तिष्क का खतरा पहचानने वाला केंद्र (Amygdala) रोजमर्रा की चुनौतियों पर भी तेज चेतावनी भेजने लगता है।',
        'आनुवंशिकता और स्वभाव: स्वाभाविक रूप से संवेदनशील या सतर्क बच्चों में इसकी संभावना अधिक होती है।',
        'पर्यावरणीय तनाव: अत्यधिक परीक्षा दबाव, बुलिंग, पारिवारिक बदलाव या कोई डरावनी घटना चिंता बढ़ा सकती है।',
        'बचाव का चक्र: डरावनी स्थिति से बार-बार भागने पर तुरंत राहत तो मिलती है, लेकिन मस्तिष्क का डर और पक्का हो जाता है।',
      ],
      assessmentTools: [
        'माता-पिता और बच्चे/किशोर से अलग-अलग शांत व गोपनीय बातचीत।',
        'मानकीकृत प्रश्नावली: SCARED या RCADS स्केल।',
        'थायरॉइड, अस्थमा, एनीमिया या अत्यधिक कैफीन जैसे शारीरिक कारणों की जांच।',
      ],
      evidenceBasedTreatments: [
        'कॉग्निटिव बिहेवियरल थेरेपी (CBT) सबसे प्रमाणित और प्रथम-पंक्ति उपचार है: बच्चे डर के विचारों को पहचानना और छोटे-छोटे साहसी कदम उठाना सीखते हैं।',
        'माता-पिता आधारित कार्यक्रम (जैसे SPACE): सिखाता है कि बच्चे की भावना को समझते हुए उसे डर से भागने के बजाय सामना करने में कैसे मदद करें।',
        'शारीरिक विश्राम तकनीकें: गहरी धीमी सांस (Belly Breathing) और मांसपेशियों को शांत करने का अभ्यास।',
        'दवाइयां (मध्यम से गंभीर मामलों में): विशेषज्ञ की निगरानी में सुरक्षित SSRI (जैसे फ्लुओक्सेटीन या सर्ट्रालाइन); गंभीर चिंता में CBT + दवा के परिणाम सर्वोत्तम होते हैं।',
      ],
      coOccurring: 'अवसाद (विशेषकर किशोरों में), ADHD, सीखने की कठिनाइयां, OCD और शारीरिक दर्द की शिकायतें।',
      homeStrategies: [
        'डर को नकारने के बजाय सहारा दें: कहें "मैं समझता हूं तुम्हें परीक्षा से घबराहट हो रही है, और मुझे भरोसा है तुम कक्षा में बैठ सकते हो।"',
        'शांत समय में रोज 4-4-6 धीमी सांस लेने का अभ्यास साथ में करें।',
        'छोटी "साहस सीढ़ी" बनाएं और हर छोटे कदम की सराहना करें।',
        'नींद का समय तय रखें और शाम को चाय, कॉफी या एनर्जी ड्रिंक से बचें।',
      ],
      whenToSeekUrgentHelp:
        'यदि चिंता के कारण बच्चा एक सप्ताह से अधिक स्कूल न जा पाए, बार-बार पैनिक अटैक आएं, खाना-सोना रुक जाए या निराशा के विचार आएं तो तुरंत मिलें।',
    },

    depression: {
      clinicalName: 'बचपन और किशोरावस्था का अवसाद (Depressive Disorder)',
      classificationNote: 'भावना, ऊर्जा, नींद और सोच को प्रभावित करने वाला मूड विकार (ICD-11 / DSM-5-TR)',
      prevalence: 'छोटे बच्चों में ~2–3% और किशोरों में ~5–8% तक देखा जाता है',
      typicalOnset: 'मध्य बचपन में भी हो सकता है, पर किशोरावस्था (12–18 वर्ष) में तेजी से बढ़ता है',
      subtypesOrForms: [
        'मेजर डिप्रेसिव एपिसोड: कम से कम 2 सप्ताह तक लगातार उदासी, चिड़चिड़ापन या पसंदीदा कामों में रुचि खत्म होना।',
        'लगातार हल्का अवसाद (Dysthymia): बच्चों/किशोरों में 1 वर्ष या अधिक समय तक बनी रहने वाली उदासी और कम आत्मविश्वास।',
        'युवाओं में मुख्य अंतर: बड़ों के विपरीत, अवसादग्रस्त बच्चे और किशोर रोने के बजाय अक्सर लगातार चिड़चिड़े, गुस्सैल या थके हुए दिखते हैं।',
      ],
      detailedSigns: [
        'भावनात्मक बदलाव: लगातार उदासी, छोटी बातों पर गुस्सा, खालीपन या कहना "मेरा कोई महत्व नहीं है"।',
        'रुचि में कमी: पसंदीदा खेल, संगीत या दोस्तों से दूर होकर कमरे में बंद रहना।',
        'शरीर व नींद: रात भर जागना और दिन में सोना, भूख/वजन में बड़ा बदलाव, हर समय थकान।',
        'पढ़ाई व विचार: एकाग्रता में कमी, अंकों में अचानक गिरावट, या मृत्यु व खुद को नुकसान पहुंचाने के विचार।',
      ],
      causesEvidence: [
        'जैविक और सामाजिक कारणों का मेल: मस्तिष्क रसायन, तनाव हार्मोन, पारिवारिक इतिहास और जीवन के तनाव का संयुक्त असर।',
        'प्रमुख कारण: बुलिंग/साइबरबुलिंग, प्रतियोगी परीक्षाओं का अत्यधिक दबाव, दोस्तों से अलगाव, पारिवारिक तनाव या किसी प्रियजन का नुकसान।',
        'नींद की कमी और देर रात तक सोशल मीडिया का तनाव मूड को और प्रभावित करते हैं।',
        'खारिज मिथक: अवसाद एक वास्तविक स्वास्थ्य स्थिति है—यह "नाटक", "बदतमीजी" या कमजोरी नहीं है।',
      ],
      assessmentTools: [
        'किशोर/बच्चे के साथ अकेले गोपनीय बातचीत और माता-पिता से अलग संवाद।',
        'मानकीकृत स्केल: PHQ-A, KADS या RCADS।',
        'स्व-नुकसान की सुरक्षा जांच और एनीमिया, विटामिन D/B12 तथा थायरॉइड की जांच।',
      ],
      evidenceBasedTreatments: [
        'हल्का अवसाद: सहयोगी परामर्श, दैनिक सक्रियता योजना (Behavioral Activation), नियमित नींद व व्यायाम और पारिवारिक मार्गदर्शन।',
        'प्रथम-पंक्ति मनोचिकित्सा: कॉग्निटिव बिहेवियरल थेरेपी (CBT) और इंटरपर्सनल थेरेपी (IPT-A) किशोरों में अत्यंत प्रभावी प्रमाणित हैं।',
        'मध्यम से गंभीर अवसाद: विशेषज्ञ की देखरेख में CBT/IPT-A के साथ सुरक्षित SSRI दवा (फ्लुओक्सेटीन के सबसे मजबूत बाल चिकित्सा प्रमाण हैं) और शुरुआती हफ्तों में नियमित फॉलो-अप।',
        'परिवार व स्कूल सहयोग: ठीक होने के दौरान पढ़ाई का अनावश्यक दबाव कम करना और सुरक्षा योजना (Safety Plan) बनाना।',
      ],
      coOccurring: 'चिंता विकार (50% से अधिक), ADHD, सीखने की कठिनाई, नींद के विकार और अत्यधिक इंटरनेट उपयोग।',
      homeStrategies: [
        'उपदेश दिए बिना प्यार से सुनें—"मैं तुम्हारे साथ हूं, हम मिलकर इससे बाहर निकलेंगे" कहकर अकेलापन कम करें।',
        'सुबह की धूप में 20 मिनट टहलना, साथ भोजन करना और रात में फोन कमरे से बाहर रखना मददगार है।',
        'दैनिक लक्ष्यों को छोटे और आसान हिस्सों में बांटें।',
        'यदि खुद को चोट पहुंचाने की आशंका हो, तो घर में नुकीली वस्तुएं और अतिरिक्त दवाइयां सुरक्षित स्थान पर बंद रखें।',
      ],
      whenToSeekUrgentHelp:
        'आपातकाल: यदि बच्चा मरने की इच्छा जताए, विदाई नोट लिखे या खुद को चोट पहुंचाए, तो उन्हें अकेला न छोड़ें, तुरंत टेली-मानस 14416 या 112 पर कॉल करें और नजदीकी अस्पताल जाएं।',
    },

    behaviour: {
      clinicalName: 'व्यवहार संबंधी विकार (ODD और आचरण कठिनाइयां)',
      classificationNote: 'बाह्य व्यवहारिक स्थितियां (ICD-11 / DSM-5-TR)',
      prevalence: 'ऑपोजिशनल डेफिएंट डिसऑर्डर (ODD) लगभग 3–5% बच्चों में पाया जाता है; शुरुआती मदद बहुत प्रभावी है',
      typicalOnset: 'अक्सर प्री-स्कूल या प्राथमिक स्कूल (4–10 वर्ष) में शुरू होता है',
      subtypesOrForms: [
        'ऑपोजिशनल डेफिएंट डिसऑर्डर (ODD): 6 महीने से अधिक समय तक लगातार चिड़चिड़ापन, बड़ों से बहस करना, नियम न मानना और दूसरों को दोष देना।',
        'कंडक्ट डिसऑर्डर (अधिक गंभीर): बार-बार मारपीट, बुलिंग, चोरी, स्कूल से भागना या संपत्ति को नुकसान पहुंचाना।',
        'छिपे मूल कारण: बाल मनोरोग में "खराब व्यवहार" अक्सर अनपहचाने ADHD, डिस्लेक्सिया, चिंता या तनाव का बाहरी संकेत होता है।',
      ],
      detailedSigns: [
        'होमवर्क, स्क्रीन बंद करने या सोने के समय बार-बार तेज गुस्सा फूटना।',
        'माता-पिता व शिक्षकों से लगातार बहस करना या जानबूझकर भाई-बहनों को चिढ़ाना।',
        'अपनी गलती के लिए दूसरों को दोष देना और बहुत जल्दी नाराज हो जाना।',
        'गंभीर मामलों में: परिवार के सदस्यों पर हाथ उठाना, झूठ बोलना या स्कूल से बार-बार शिकायत आना।',
      ],
      causesEvidence: [
        'भावनात्मक संवेदनशीलता: कुछ बच्चों में भावनाओं की तीव्रता अधिक होती है और मस्तिष्क का संयम तंत्र धीरे विकसित होता है।',
        'अंतर्निहित कारण: गुस्से के लिए आने वाले आधे से अधिक बच्चों में ADHD, सीखने की कठिनाई या चिंता छिपी होती है।',
        'कठोर या असंगत नियम: शोध दिखाते हैं कि चिल्लाने, मारपीट करने या घर के बड़ों के बीच अलग-अलग नियमों से जिद और बढ़ती है।',
        'पर्यावरणीय तनाव: घर में झगड़े, नींद की कमी, बुलिंग या हिंसक वीडियो गेम चिड़चिड़ापन बढ़ाते हैं।',
      ],
      assessmentTools: [
        'व्यवहार विश्लेषण (ABC — कारण, व्यवहार और परिणाम) घर व स्कूल दोनों में।',
        'माता-पिता, बच्चे और शिक्षक से साक्षात्कार और SDQ, Vanderbilt ODD या CBCL स्केल।',
        'छिपे ADHD, सीखने की कठिनाई, भाषा समस्या या अवसाद की पूरी जांच।',
      ],
      evidenceBasedTreatments: [
        'पैरेंट मैनेजमेंट ट्रेनिंग (PMT) और पैरेंट-चाइल्ड इंटरेक्शन थेरेपी (PCIT) नंबर 1 प्रमाणित उपचार हैं—जो प्यार भरे जुड़ाव के साथ शांत व स्पष्ट नियम बनाना सिखाते हैं।',
        'बच्चे के लिए समस्या-समाधान व गुस्सा प्रबंधन (CBT): बच्चे को गुस्से के संकेत पहचानना और शब्दों में बात कहना सिखाता है।',
        'मूल कारण का उपचार: ADHD या सीखने की समस्या का इलाज होने पर गुस्से में भारी कमी आती है।',
        'स्कूल व्यवहार योजना: सकारात्मक दैनिक रिपोर्ट कार्ड। केवल जिद के लिए दवा पहली पसंद नहीं है; दवा तभी दी जाती है जब साथ में ADHD या गंभीर आक्रामकता हो।',
      ],
      coOccurring: 'ADHD (बहुत सामान्य), सीखने की कठिनाई, चिंता, अवसाद और भाषा की कठिनाइयां।',
      homeStrategies: [
        '"5-से-1 नियम" अपनाएं: एक टोकने पर कम से कम पांच छोटे अच्छे व्यवहारों की सच्ची तारीफ करें।',
        'रोज 10 मिनट बच्चे की पसंद का "स्पेशल टाइम" बिताएं—बिना फोन, बिना सलाह और बिना डांट के।',
        'माता-पिता और दादा-दादी मिलकर 3–4 स्पष्ट नियम तय करें; मारपीट या चिल्लाने की जगह शांत व तय परिणाम रखें।',
        'गुस्से के चरम पर उपदेश न दें—दोनों के शांत होने के बाद छोटी और प्यार भरी बात करें।',
      ],
      whenToSeekUrgentHelp:
        'यदि आक्रामकता से खुद को या परिवार को शारीरिक चोट लगे, घर से भागने की प्रवृत्ति हो या स्कूल से बार-बार निष्कासन हो तो तुरंत विशेषज्ञ से मिलें।',
    },
  },

  gu: {
    autism: {
      clinicalName: 'ઓટિઝમ સ્પેક્ટ્રમ ડિસઓર્ડર (ASD)',
      classificationNote: 'ન્યુરોડેવલપમેન્ટલ સ્થિતિ (ICD-11 / DSM-5-TR)',
      prevalence: 'વિશ્વભરમાં અને ભારતમાં આશરે 68 થી 100 બાળકોમાંથી 1 બાળક (INCLEN અને WHO અંદાજ)',
      typicalOnset: 'વહેલા લક્ષણો ઘણીવાર 12–24 મહિનાની વચ્ચે દેખાય છે; ઓળખ કોઈપણ ઉંમરે થઈ શકે છે',
      subtypesOrForms: [
        'સહાય સ્તર 1 (Support Level 1): બાળક વાક્યોમાં બોલે છે અને શીખે છે, પરંતુ સામાજિક સંકેતો, મિત્રતા કે દિનચર્યાના ફેરફારમાં મુશ્કેલી પડે છે.',
        'સહાય સ્તર 2 (Substantial Support): મૌખિક અને બિન-મૌખિક સંવાદમાં સ્પષ્ટ પડકારો, મર્યાદિત રુચિઓ અને ફેરફાર સમયે અસ્વસ્થતા.',
        'સહાય સ્તર 3 (Very Substantial Support): ખૂબ મર્યાદિત વાણી (ઈશારા કે ચિત્ર કાર્ડની મદદ) અને દૈનિક કાર્યો તથા સંવેદનશીલતામાં વધુ સહાયની જરૂર.',
      ],
      detailedSigns: [
        'સામાજિક સંવાદ: આંખનો સંપર્ક ઓછો હોવો, 12 મહિના સુધી નામ બોલાવતા પ્રતિસાદ ન આપવો, રુચિ બતાવવા આંગળીથી ઈશારો ન કરવો.',
        'વાણીની રીત: બોલવામાં વિલંબ, સાંભળેલા શબ્દો દોહરાવવા (Echolalia), કે કોઈ વસ્તુ લેવા માતા-પિતાનો હાથ ખેંચવો.',
        'મર્યાદિત રુચિઓ અને દિનચર્યા: રમકડાંથી કાલ્પનિક રમતને બદલે લાઇનમાં ગોઠવવા, ચોક્કસ વસ્તુઓ પર ઊંડું ધ્યાન, કે રૂટિન બદલાતા અસ્વસ્થ થવું.',
        'સંવેદનાત્મક તફાવત: મિક્સર કે ટ્રાફિકના અવાજથી કાન બંધ કરવા, ચોક્કસ કપડાં કે ખોરાક ટાળવો, કે હાથ ફફડાવવા.',
      ],
      causesEvidence: [
        'મજબૂત આનુવંશિક આધાર: વૈજ્ઞાનિક અભ્યાસો દર્શાવે છે કે 70–90% ભૂમિકા જન્મ પહેલાં મગજના વિકાસ સાથે જોડાયેલા જનીનોની છે.',
        'મગજના જોડાણનો તફાવત: સંશોધનો દર્શાવે છે કે સામાજિક, ભાષા અને સંવેદનાત્મક નેટવર્ક અલગ રીતે જોડાય છે.',
        'જન્મ સમયના પરિબળો: સમય પહેલાં જન્મ કે જન્મ સમયે ગંભીર મુશ્કેલીઓ શક્યતા થોડી વધારી શકે છે.',
        'પુરાવાથી ખારીજ માન્યતાઓ: લાખો બાળકો પરના અભ્યાસો સાબિત કરે છે કે રસીકરણ (Vaccines) કે ઉછેરની રીતથી ઓટિઝમ થતું નથી. સ્ક્રીન ઓછી કરવાથી ભાષાનો વિકાસ સુધરે છે.',
      ],
      assessmentTools: [
        'માતા-પિતા સાથે વિગતવાર વિકાસ ઇતિહાસ અને નિષ્ણાત ટીમ દ્વારા બાળકની રમતનું અવલોકન.',
        'પ્રમાણિત સાધનો: M-CHAT-R/F (16–30 મહિના), INCLEN ઓટિઝમ ટૂલ (INDT-ASD), ISAA, અને CARS-2 / ADOS-2.',
        'સાંભળવાની (Hearing) અને જોવાની (Vision) ફરજિયાત તપાસ જેથી કોઈ શારીરિક કારણ છૂટી ન જાય.',
      ],
      evidenceBasedTreatments: [
        'વહેલી વિકાસાત્મક અને વર્તન થેરાપી (NDBI, ESDM) તથા માતા-પિતા દ્વારા રમત-આધારિત તાલીમ (WHO Caregiver Skills Training) ના સૌથી મજબૂત પુરાવા છે.',
        'સ્પીચ અને લેંગ્વેજ થેરાપી: બોલચાલ, ઈશારા, ચિત્ર કાર્ડ (PECS) કે AAC એપ દ્વારા સંવાદ વિકસાવે છે.',
        'ઓક્યુપેશનલ થેરાપી: દૈનિક કૌશલ્યો (કપડાં પહેરવા, જમવું) અને સંવેદનાત્મક સંતુલનમાં મદદ કરે છે.',
        'શાળા સમાવેશ અને RPwD કાયદો (2016): વ્યક્તિગત શિક્ષણ યોજના (IEP) અને પરીક્ષાની સુવિધાઓ.',
        'દવા વિશે: કોઈ દવા ઓટિઝમને "મટાડતી" નથી. ડોક્ટરો દવા માત્ર ત્યારે જ વિચારે છે જ્યારે તીવ્ર ચીડિયાપણું, સ્વ-નુકસાન, ઊંઘની સમસ્યા કે સાથે ADHD/ચિંતા હોય.',
      ],
      coOccurring: 'વાણીમાં વિલંબ, ADHD (30–50%), ચિંતા, ઊંઘની મુશ્કેલી, ખોરાકમાં પસંદગી, કે ખેંચ (લક્ષણ હોય તો તપાસ).',
      homeStrategies: [
        'દરરોજ 15–20 મિનિટ બાળકની રુચિ મુજબ સાથે રમો અને એક-એક સરળ શબ્દ ઉમેરો.',
        'સ્નાન, ભોજન અને શાળા માટે ચિત્રોવાળી દિનચર્યા (Visual Schedule) વાપરો.',
        'મનપસંદ પ્રવૃત્તિ પૂરી થવાના 5 મિનિટ પહેલાં પ્રેમથી જાણ કરો.',
        'ઘરમાં એક શાંત ખૂણો બનાવો જ્યાં વધુ અવાજ સમયે બાળક આરામ કરી શકે.',
      ],
      whenToSeekUrgentHelp:
        'જો કોઈપણ ઉંમરે બાળક પહેલેથી આવતા શબ્દો કે સ્મિત ગુમાવી દે, પોતાને ઈજા પહોંચાડે, કે ખેંચના સંકેત દેખાય તો તરત તપાસ કરાવો.',
    },

    adhd: {
      clinicalName: 'અટેન્શન-ડેફિસિટ / હાઇપરએક્ટિવિટી ડિસઓર્ડર (ADHD)',
      classificationNote: 'એક્ઝિક્યુટિવ ફંક્શનને અસર કરતી ન્યુરોડેવલપમેન્ટલ સ્થિતિ (ICD-11 / DSM-5-TR)',
      prevalence: 'ભારત અને વિશ્વભરમાં શાળાએ જતા આશરે 5–7% બાળકોમાં જોવા મળે છે',
      typicalOnset: 'લક્ષણો 12 વર્ષની ઉંમર પહેલાં શરૂ થાય છે (ઘણીવાર પ્રી-સ્કૂલ કે પ્રાથમિક શાળામાં)',
      subtypesOrForms: [
        'મુખ્યત્વે ધ્યાનનો અભાવ (Inattentive): સહેલાઈથી ધ્યાન ભટકવું, વસ્તુઓ ખોવી, સૂચના ભૂલી જવી—શાંત બાળકો અને છોકરીઓમાં ઘણીવાર મોડું ઓળખાય છે.',
        'મુખ્યત્વે અતિસક્રિયતા-આવેગશીલતા (Hyperactive-Impulsive): સતત હલનચલન, અવિરત બોલવું, વારાની રાહ ન જોવી.',
        'સંયુક્ત પ્રકાર (Combined): ધ્યાનનો અભાવ અને અતિસક્રિયતા બંને લક્ષણો સાથે હોવા (સૌથી સામાન્ય).',
      ],
      detailedSigns: [
        'ધ્યાન અને આયોજન: વિષય આવડતો હોવા છતાં ઉતાવળની ભૂલો કરવી, હોમવર્ક અધૂરું છોડવું.',
        'અતિસક્રિયતા: વર્ગ કે જમતી વખતે વારંવાર ઊભા થવું, હંમેશા દોડતા રહેવું કે કિશોરોમાં અંદરથી બેચેની.',
        'આવેગશીલતા: વાતચીતમાં વચ્ચે બોલવું, લાઇનમાં રાહ ન જોવી અને વિચાર્યા વગર વર્તવું.',
        'મુખ્ય નિયમ: લક્ષણો ઓછામાં ઓછા 6 મહિનાથી હોય અને ઘર તથા શાળા બંને જગ્યાએ અસર કરતા હોય.',
      ],
      causesEvidence: [
        'મગજનું જીવવિજ્ઞાન: પ્રીફ્રન્ટલ નેટવર્ક અને ડોપામાઇન/નોરએપિનેફ્રિન રસાયણોના સંતુલનમાં તફાવત.',
        'આનુવંશિકતા (~70–80%): તે ઘણીવાર પરિવારોમાં વારસાગત જોવા મળે છે.',
        'શરૂઆતના પરિબળો: જન્મ સમયે ખૂબ ઓછું વજન કે સમય પહેલાં જન્મ.',
        'ખારીજ માન્યતાઓ: વૈજ્ઞાનિક પરીક્ષણો સાબિત કરે છે કે વધુ ખાંડ ખાવાથી, આળસથી કે ખરાબ ઉછેરથી ADHD થતું નથી.',
      ],
      assessmentTools: [
        'માતા-પિતા અને બાળક સાથે વિગતવાર વાતચીત અને વર્ગ શિક્ષકોનો અભિપ્રાય.',
        'પ્રમાણિત સ્કેલ: Vanderbilt ADHD Rating Scale, Conners-3, અથવા INCLEN ADHD ટૂલ.',
        'આંખ, કાન, ઊંઘની સમસ્યા, આયર્નની ઉણપ, શીખવાની મુશ્કેલી અને ચિંતાની તપાસ.',
      ],
      evidenceBasedTreatments: [
        '6 વર્ષથી નાના બાળકો: માતા-પિતા માટે વર્તન તાલીમ (Parent Behavior Training) પ્રથમ પસંદગી છે; આ ઉંમરે દવાની જરૂર ભાગ્યે જ પડે છે.',
        '6–18 વર્ષ: પેરેન્ટ ટ્રેનિંગ, વર્ગખંડની સુવિધા, સમય-વ્યવસ્થાપન અને મધ્યમ થી ગંભીર કિસ્સામાં ડોક્ટરની દેખરેખમાં સુરક્ષિત દવા.',
        'દવાઓ (જરૂર પડ્યે): મિથાઇલફેનિડેટ કે એટોમોક્સેટિનના દાયકાઓના સુરક્ષિત પુરાવા છે; ડોક્ટર ઊંચાઈ, વજન, ભૂખ અને ઊંઘનું નિયમિત નિરીક્ષણ કરે છે.',
        'શાળા સહાય: આગળની બેન્ચ, ટૂંકી સૂચનાઓ, નાના વિરામ અને યોગ્ય હોય ત્યાં વધારાનો પરીક્ષા સમય.',
      ],
      coOccurring: 'શીખવાની મુશ્કેલીઓ (30–45%), જીદ્દી વર્તન (ODD), ચિંતા અને ઊંઘ આવવામાં વિલંબ.',
      homeStrategies: [
        'હોમવર્કને 10–15 મિનિટના ભાગમાં વહેંચો અને વચ્ચે 3 મિનિટનો વિરામ આપો.',
        'પાસે જઈને આંખ મિલાવીને એક સમયે એક ટૂંકી સૂચના આપો.',
        'દેખાય તેવી દૈનિક ચેકલિસ્ટ વાપરો અને નાના પ્રયાસની તરત પ્રશંસા કરો.',
        'રોજ 45–60 મિનિટ બહારની શારીરિક રમત સુનિશ્ચિત કરો.',
      ],
      whenToSeekUrgentHelp:
        'જો આવેગશીલતાથી વારંવાર ગંભીર ઈજાઓ થાય, શાળાએ જવાની ના પાડે કે પોતાને "નકામું" કહે તો તરત નિષ્ણાતને મળો.',
    },

    learning: {
      clinicalName: 'વિશિષ્ટ શીખવાની મુશ્કેલી (SLD — ડિસ્લેક્સિયા, ડિસ્ગ્રાફિયા, ડિસ્કેલ્ક્યુલિયા)',
      classificationNote: 'સામાન્ય કે ઊંચી બુદ્ધિ ધરાવતા બાળકોમાં અક્ષર/અંક સમજવાનો ન્યુરોડેવલપમેન્ટલ તફાવત',
      prevalence: 'ભારત અને વિશ્વમાં શાળાએ જતા આશરે 5–10% બાળકોમાં જોવા મળે છે',
      typicalOnset: 'ઘણીવાર ધોરણ 1 થી 4 માં જ્યારે વાંચન, લેખન અને ગણિતનું સ્તર વધે છે',
      subtypesOrForms: [
        'ડિસ્લેક્સિયા (વાંચનમાં મુશ્કેલી): અક્ષરોને અવાજ સાથે જોડવામાં મુશ્કેલી, ધીમે વાંચવું અને જોડણીની ભૂલો.',
        'ડિસ્ગ્રાફિયા (લેખનમાં મુશ્કેલી): અસ્પષ્ટ અક્ષરો, અંતરની સમસ્યા અને વિચારો કાગળ પર ઉતારવામાં સંઘર્ષ.',
        'ડિસ્કેલ્ક્યુલિયા (ગણિતમાં મુશ્કેલી): સંખ્યાની સમજ, વદ્દી-દશકા, સમય જોવો કે કોયડાના દાખલામાં મુશ્કેલી.',
      ],
      detailedSigns: [
        'મૌખિક વાતચીતમાં ખૂબ હોશિયાર, છતાં નોટબુક અને પરીક્ષાના ગુણ ક્ષમતા કરતાં ઓછા.',
        'વાંચતી વખતે લીટી છૂટી જવી, 7–8 વર્ષ પછી પણ b/d કે અંકો ઊંધા લખવા.',
        'બોર્ડ પરથી ઉતારવામાં ખૂબ સમય લાગવો અને હોમવર્ક સમયે થાક કે રડવું આવવું.',
        'વર્ગમાં મોટેથી વાંચવાનું ટાળવું અને પોતાને "મૂર્ખ" માનવું.',
      ],
      causesEvidence: [
        'મગજની પ્રક્રિયાનો તફાવત: fMRI સંશોધનો દર્શાવે છે કે ભાષા અને અવાજ સમજવાના માર્ગો અલગ રીતે કામ કરે છે.',
        'કૌટુંબિક વારસો: પરિવારમાં કોઈને વાંચન-લેખનની મુશ્કેલી રહી હોય તો શક્યતા વધુ રહે છે.',
        'ઓછી બુદ્ધિ નથી: SLD ફક્ત સામાન્ય કે ઊંચી બુદ્ધિવાળા બાળકોમાં જ ઓળખાય છે.',
        'ખારીજ માન્યતાઓ: તે આળસ કે બેદરકારી નથી. એક જ પાનું 10 વાર લખાવવાથી તે સુધરતું નથી.',
      ],
      assessmentTools: [
        'પગલું 1: આંખ અને કાનની તપાસ તથા શાળાની નોટબુકની સમીક્ષા.',
        'પગલું 2: લાઇસન્સ ધરાવતા ક્લિનિકલ સાઇકોલોજિસ્ટ દ્વારા IQ ટેસ્ટ (WISC/MISIC) અને પ્રમાણિત SLD પરીક્ષણ (NIMHANS બેટરી કે GLAD).',
        'RPwD કાયદો 2016 હેઠળ સરકારી મેડિકલ બોર્ડનું પ્રમાણપત્ર બોર્ડ પરીક્ષામાં સુવિધાઓ અપાવે છે.',
      ],
      evidenceBasedTreatments: [
        'સંરચિત બહુ-સંવેદી ઉપચારાત્મક શિક્ષણ (Remedial Education): તાલીમબદ્ધ સ્પેશિયલ એજ્યુકેટર સાથે અઠવાડિયામાં 2–3 વાર ફોનિક્સ અને ગણિત તાલીમ.',
        'શાળા અને બોર્ડ સુવિધાઓ (CBSE, ICSE, રાજ્ય બોર્ડ): વધારાનો સમય (કલાક દીઠ 20 મિનિટ), બીજી/ત્રીજી ભાષામાં મુક્તિ, કેલ્ક્યુલેટર કે રાઇટરની સુવિધા.',
        'સહાયક ટેકનોલોજી: ઓડિયોબુક અને ટેક્સ્ટ-ટુ-સ્પીચ રીડર.',
        'ભાવનાત્મક સહાય: શૈક્ષણિક તણાવથી આત્મવિશ્વાસ ઘટ્યો હોય તો કાઉન્સેલિંગ. (SLD માટે સીધી કોઈ દવા હોતી નથી.)',
      ],
      coOccurring: 'ADHD (~40%), હસ્તલેખન-સંતુલનની મુશ્કેલી, પરીક્ષાની ચિંતા અને ઓછો આત્મવિશ્વાસ.',
      homeStrategies: [
        'રોજ આનંદ માટે સાથે મોટેથી વાર્તા વાંચો—દરેક શબ્દ પર પરીક્ષા ન લો.',
        'પહેલાં મૌખિક જવાબ સમજો, પછી ટૂંકા ભાગમાં લખાવો.',
        'ભાઈ-બહેનો સાથે ગુણની સરખામણી ન કરો; રમત, સંગીત કે કલા જેવી શક્તિને પ્રોત્સાહન આપો.',
        'શિક્ષક સાથે સહકાર રાખો જેથી હોમવર્કનો બોજ સંતુલિત રહે.',
      ],
      whenToSeekUrgentHelp:
        'જો ભણતરના તણાવથી બાળક શાળાએ જવાની ના પાડે, પરીક્ષા પહેલાં ગભરામણના હુમલા આવે કે ઊંડી નિરાશા દેખાય તો તરત મળો.',
    },

    anxiety: {
      clinicalName: 'બાળપણ અને કિશોરાવસ્થાના ચિંતા વિકાર (Anxiety Disorders)',
      classificationNote: 'આંતરિક ભાવનાત્મક વિકાર (ICD-11 / DSM-5-TR)',
      prevalence: 'બાળકોમાં સૌથી સામાન્ય માનસિક સ્વાસ્થ્ય સ્થિતિ; આશરે 6–10% બાળકો અને કિશોરોને અસર કરે છે',
      typicalOnset: 'અલગાવની ચિંતા 5–9 વર્ષમાં; સામાજિક અને સામાન્ય ચિંતા 10–16 વર્ષમાં વધુ દેખાય છે',
      subtypesOrForms: [
        'અલગાવની ચિંતા (Separation Anxiety): માતા-પિતાથી દૂર રહેવાનો તીવ્ર ડર, એકલા ન સૂવું કે શાળાએ જવાની ના પાડવી.',
        'સામાજિક ચિંતા (Social Anxiety): વર્ગમાં બોલવાનો, નવા મિત્રો બનાવવાનો કે મજાક થવાનો ડર.',
        'સામાન્ય ચિંતા (GAD): પરીક્ષા, આરોગ્ય કે ભૂલ થવા વિશે સતત "શું થશે જો..." ના વિચારો.',
        'વિશિષ્ટ ભય અને પેનિક: કોઈ ખાસ વસ્તુનો અત્યંત ડર કે અચાનક હૃદયના ધબકારા વધવા અને શ્વાસ ફૂલવો.',
      ],
      detailedSigns: [
        'શારીરિક લક્ષણો: શાળા કે પરીક્ષા પહેલાં પેટમાં દુખાવો, માથાનો દુખાવો, ઉબકા કે પરસેવો (તબીબી રિપોર્ટ સામાન્ય હોવા છતાં).',
        'ટાળવાનું વર્તન: શાળાએથી રજા માંગવી, વર્ગમાં જવાબ ન આપવો કે વારંવાર ખાતરી માંગવી.',
        'ઊંઘ અને મૂડ: ઊંઘ આવવામાં વાર લાગવી, ખરાબ સપના, પરફેક્શનિઝમ કે દબાણ સમયે રડવું/ચીડિયાપણું.',
      ],
      causesEvidence: [
        'સંવેદનશીલ એલાર્મ સિસ્ટમ: મગજનું ભય કેન્દ્ર (Amygdala) રોજિંદા પડકારો પર પણ વધુ પડતી ચેતવણી આપે છે.',
        'આનુવંશિકતા અને સ્વભાવ: કુદરતી રીતે સંવેદનશીલ કે સાવચેત બાળકોમાં શક્યતા વધુ હોય છે.',
        'તણાવ: પરીક્ષાનું દબાણ, બુલિંગ, કૌટુંબિક ફેરફાર કે ડરામણી ઘટના.',
        'ટાળવાનું ચક્ર: ડરથી ભાગવાથી ક્ષણિક રાહત મળે છે, પણ મગજનો ડર વધુ મજબૂત થાય છે.',
      ],
      assessmentTools: [
        'માતા-પિતા અને બાળક/કિશોર સાથે અલગ-અલગ શાંત અને ગોપનીય વાતચીત.',
        'પ્રમાણિત પ્રશ્નાવલી: SCARED અથવા RCADS સ્કેલ.',
        'થાઇરોઇડ, અસ્થમા, એનિમિયા કે કેફીન જેવા શારીરિક કારણોની તપાસ.',
      ],
      evidenceBasedTreatments: [
        'કોગ્નિટિવ બિહેવિયરલ થેરાપી (CBT) સૌથી પ્રમાણિત પ્રથમ-હરોળની સારવાર છે: બાળકો ડરના વિચારો ઓળખતા અને નાના હિંમતભર્યા પગલાં ભરતા શીખે છે.',
        'માતા-પિતા આધારિત કાર્યક્રમો (SPACE): લાગણી સમજીને બાળકને ડરનો સામનો કરવામાં મદદ કરવાનું શીખવે છે.',
        'વિશ્રામ તકનીકો: ધીમા ઊંડા શ્વાસ (Belly Breathing) અને સ્નાયુઓને શાંત કરવાનો અભ્યાસ.',
        'દવાઓ (મધ્યમ થી ગંભીર કિસ્સામાં): નિષ્ણાતની દેખરેખમાં સુરક્ષિત SSRI (જેમ કે ફ્લુઓક્સેટિન કે સર્ટ્રાલાઇન); ગંભીર ચિંતામાં CBT + દવા શ્રેષ્ઠ પરિણામ આપે છે.',
      ],
      coOccurring: 'ડિપ્રેશન (ખાસ કરીને કિશોરોમાં), ADHD, શીખવાની મુશ્કેલીઓ અને OCD.',
      homeStrategies: [
        'ડરને નકાર્યા વિના ટેકો આપો: "મને દેખાય છે કે તને પરીક્ષાની ચિંતા છે, અને મને વિશ્વાસ છે કે તું વર્ગમાં બેસી શકીશ."',
        'શાંત સમયે સાથે 4-4-6 ધીમા શ્વાસ લેવાનો અભ્યાસ કરો.',
        'નાની "હિંમતની સીડી" બનાવો અને દરેક નાના પગલાની પ્રશંસા કરો.',
        'ઊંઘનો સમય નિશ્ચિત રાખો અને સાંજે ચા, કોફી કે એનર્જી ડ્રિંક ટાળો.',
      ],
      whenToSeekUrgentHelp:
        'જો ચિંતાથી એક અઠવાડિયાથી વધુ શાળા છૂટી જાય, વારંવાર પેનિક એટેક આવે, ખાવા-ઊંઘવાનું બંધ થાય કે નિરાશાના વિચાર આવે તો તરત મળો.',
    },

    depression: {
      clinicalName: 'બાળપણ અને કિશોરાવસ્થાનો ડિપ્રેશન (Depressive Disorder)',
      classificationNote: 'લાગણી, ઊર્જા, ઊંઘ અને વિચારને અસર કરતો મૂડ વિકાર (ICD-11 / DSM-5-TR)',
      prevalence: 'નાના બાળકોમાં ~2–3% અને કિશોરોમાં ~5–8% જોવા મળે છે',
      typicalOnset: 'બાળપણમાં પણ થઈ શકે છે, પરંતુ કિશોરાવસ્થા (12–18 વર્ષ) માં વધુ વધે છે',
      subtypesOrForms: [
        'મેજર ડિપ્રેસિવ એપિસોડ: ઓછામાં ઓછા 2 અઠવાડિયા સુધી સતત ઉદાસી, ચીડિયાપણું કે મનપસંદ પ્રવૃત્તિમાં રસનો અભાવ.',
        'લાંબા સમયનો હળવો ડિપ્રેશન (Dysthymia): 1 વર્ષ કે તેથી વધુ સમય સુધી રહેતી ઉદાસી અને ઓછો આત્મવિશ્વાસ.',
        'યુવાનોમાં ખાસ તફાવત: પુખ્ત વયના લોકોથી વિપરીત, બાળકો અને કિશોરો રડવાને બદલે ઘણીવાર સતત ચીડિયા, ગુસ્સેલ કે થાકેલા દેખાય છે.',
      ],
      detailedSigns: [
        'ભાવનાત્મક ફેરફાર: સતત ઉદાસી, નાની વાતોમાં ગુસ્સો, ખાલીપણું કે "મારું કોઈ મહત્વ નથી" એમ કહેવું.',
        'રસનો અભાવ: રમત, સંગીત કે મિત્રોથી દૂર થઈને રૂમમાં બંધ રહેવું.',
        'શરીર અને ઊંઘ: આખી રાત જાગવું અને દિવસે સૂવું, ભૂખ કે વજનમાં મોટો ફેરફાર, સતત થાક.',
        'અભ્યાસ અને વિચારો: એકાગ્રતા ઘટવી, ગુણમાં અચાનક ઘટાડો, કે મૃત્યુ અને સ્વ-નુકસાનના વિચારો.',
      ],
      causesEvidence: [
        'જૈવિક અને સામાજિક પરિબળોનો સંગમ: મગજનું રસાયણશાસ્ત્ર, તણાવ હોર્મોન્સ, કૌટુંબિક ઇતિહાસ અને જીવનના તણાવ.',
        'સામાન્ય કારણો: બુલિંગ/સાયબરબુલિંગ, સ્પર્ધાત્મક પરીક્ષાનું દબાણ, મિત્રોથી અલગાવ કે કૌટુંબિક નુકસાન.',
        'ઊંઘની ઉણપ અને મોડી રાતના સોશિયલ મીડિયાનો તણાવ મૂડને વધુ બગાડે છે.',
        'ખારીજ માન્યતાઓ: ડિપ્રેશન વાસ્તવિક આરોગ્ય સ્થિતિ છે—તે "નાટક" કે નબળાઈ નથી.',
      ],
      assessmentTools: [
        'કિશોર/બાળક સાથે ખાનગીમાં ગોપનીય વાતચીત અને માતા-પિતા સાથે અલગ ચર્ચા.',
        'પ્રમાણિત સ્કેલ: PHQ-A, KADS અથવા RCADS.',
        'સ્વ-નુકસાનની સુરક્ષા તપાસ તથા એનિમિયા, વિટામિન D/B12 અને થાઇરોઇડની તપાસ.',
      ],
      evidenceBasedTreatments: [
        'હળવો ડિપ્રેશન: સહાયક કાઉન્સેલિંગ, દૈનિક સક્રિયતા (Behavioral Activation), નિયમિત ઊંઘ-કસરત અને પરિવારનો ટેકો.',
        'પ્રથમ-હરોળની મનોચિકિત્સા: CBT અને ઇન્ટરપર્સનલ થેરાપી (IPT-A) કિશોરોમાં અત્યંત અસરકારક સાબિત થઈ છે.',
        'મધ્યમ થી ગંભીર ડિપ્રેશન: નિષ્ણાતની દેખરેખમાં CBT/IPT-A સાથે સુરક્ષિત SSRI દવા (ફ્લુઓક્સેટિનના સૌથી મજબૂત પુરાવા છે) અને શરૂઆતના અઠવાડિયામાં નિયમિત ફોલો-અપ.',
        'પરિવાર અને શાળાનો સહકાર: સાજા થવાના સમયગાળામાં ભણતરનું દબાણ ઘટાડવું અને સુરક્ષા યોજના (Safety Plan) બનાવવી.',
      ],
      coOccurring: 'ચિંતા વિકાર (50% થી વધુ), ADHD, શીખવાની મુશ્કેલી અને ઊંઘના વિકાર.',
      homeStrategies: [
        'ભાષણ આપ્યા વિના પ્રેમથી સાંભળો—"હું તારી સાથે છું, આપણે સાથે મળીને બહાર નીકળીશું" એમ કહી એકલતા ઘટાડો.',
        'સવારના તડકામાં 20 મિનિટ ચાલવું, સાથે ભોજન કરવું અને રાત્રે ફોન રૂમની બહાર રાખવો.',
        'દૈનિક અપેક્ષાઓને નાના સરળ પગલાંમાં વહેંચો.',
        'જો સ્વ-નુકસાનની શંકા હોય, તો ઘરમાં તીક્ષ્ણ વસ્તુઓ અને વધારાની દવાઓ સુરક્ષિત બંધ રાખો.',
      ],
      whenToSeekUrgentHelp:
        'ઇમરજન્સી: જો બાળક મરવાની વાત કરે, વિદાય નોંધ લખે કે પોતાને ઈજા પહોંચાડે, તો તેમને એકલા ન છોડો, તરત ટેલિ-માનસ 14416 કે 112 પર કૉલ કરો અને નજીકની હોસ્પિટલમાં જાઓ.',
    },

    behaviour: {
      clinicalName: 'વર્તન સંબંધી વિકારો (ODD અને આચરણ મુશ્કેલીઓ)',
      classificationNote: 'બાહ્ય વર્તન સ્થિતિઓ (ICD-11 / DSM-5-TR)',
      prevalence: 'ઓપોઝિશનલ ડેફિયન્ટ ડિસઓર્ડર (ODD) આશરે 3–5% બાળકોમાં જોવા મળે છે; વહેલી મદદ ખૂબ અસરકારક છે',
      typicalOnset: 'ઘણીવાર પ્રી-સ્કૂલ કે પ્રાથમિક શાળા (4–10 વર્ષ) માં શરૂ થાય છે',
      subtypesOrForms: [
        'ઓપોઝિશનલ ડેફિયન્ટ ડિસઓર્ડર (ODD): 6 મહિનાથી વધુ સમય સુધી સતત ચીડિયાપણું, વડીલો સાથે દલીલ, નિયમો ન માનવા અને બીજાને દોષ આપવો.',
        'કન્ડક્ટ ડિસઓર્ડર (વધુ ગંભીર): વારંવાર મારામારી, બુલિંગ, ચોરી, શાળાએથી ભાગી જવું કે મિલકતને નુકસાન.',
        'છુપાયેલા મૂળ કારણો: બાળ મનોરોગમાં "ખરાબ વર્તન" ઘણીવાર અણઓળખાયેલા ADHD, ડિસ્લેક્સિયા, ચિંતા કે તણાવનો સંકેત હોય છે.',
      ],
      detailedSigns: [
        'હોમવર્ક, સ્ક્રીન બંધ કરવા કે સૂવાના સમયે વારંવાર તીવ્ર ગુસ્સો ફૂટવો.',
        'માતા-પિતા અને શિક્ષકો સાથે સતત દલીલ કે જાણીજોઈને ભાઈ-બહેનોને ચીડવવા.',
        'પોતાની ભૂલ માટે બીજાને દોષ આપવો અને ખૂબ જલ્દી નારાજ થવું.',
        'ગંભીર કિસ્સામાં: પરિવારના સભ્યો પર હાથ ઉપાડવો, જૂઠું બોલવું કે શાળામાંથી વારંવાર ફરિયાદ.',
      ],
      causesEvidence: [
        'ભાવનાત્મક તીવ્રતા: કેટલાક બાળકોમાં લાગણીની તીવ્રતા વધુ હોય છે અને મગજની સંયમ શક્તિ ધીમે વિકસે છે.',
        'અંતર્નિહિત કારણો: ગુસ્સા માટે આવતા અડધાથી વધુ બાળકોમાં ADHD, શીખવાની મુશ્કેલી કે ચિંતા છુપાયેલી હોય છે.',
        'કઠોર કે અસંગત નિયમો: સંશોધનો દર્શાવે છે કે બૂમો પાડવી, મારવું કે વડીલો વચ્ચે અલગ નિયમો જીદ વધારે છે.',
        'પर्याવરણીય તણાવ: ઘરનો કલેશ, ઊંઘની ઉણપ, બુલિંગ કે હિંસક મીડિયા ચીડિયાપણું વધારે છે.',
      ],
      assessmentTools: [
        'ઘર અને શાળામાં વર્તન વિશ્લેષણ (ABC — કારણ, વર્તન અને પરિણામ).',
        'માતા-પિતા, બાળક અને શિક્ષક સાથે વાતચીત અને SDQ, Vanderbilt ODD કે CBCL સ્કેલ.',
        'છુપાયેલા ADHD, શીખવાની મુશ્કેલી, ભાષાની સમસ્યા કે ડિપ્રેશનની સંપૂર્ણ તપાસ.',
      ],
      evidenceBasedTreatments: [
        'પેરેન્ટ મેનેજમેન્ટ ટ્રેનિંગ (PMT) અને પેરેન્ટ-ચાઇલ્ડ ઇન્ટરેક્શન થેરાપી (PCIT) નંબર 1 પ્રમાણિત સારવાર છે—જે પ્રેમાળ જોડાણ સાથે શાંત અને સ્પષ્ટ મર્યાદા નક્કી કરતા શીખવે છે.',
        'બાળક માટે સમસ્યા-ઉકેલ અને ગુસ્સાનું નિયંત્રણ (CBT): ગુસ્સાના સંકેત ઓળખવા અને શબ્દોમાં વાત કરતા શીખવવું.',
        'મૂળ કારણની સારવાર: ADHD કે શીખવાની મુશ્કેલીની સારવારથી ગુસ્સામાં મોટો ઘટાડો થાય છે.',
        'શાળા વર્તન યોજના: સકારાત્મક દૈનિક રિપોર્ટ કાર્ડ. માત્ર જીદ માટે દવા પ્રથમ પસંદગી નથી.',
      ],
      coOccurring: 'ADHD (ખૂબ સામાન્ય), શીખવાની મુશ્કેલી, ચિંતા, ડિપ્રેશન અને ભાષાની મુશ્કેલી.',
      homeStrategies: [
        '"5-થી-1 નિયમ" અપનાવો: એક ટકોર સામે ઓછામાં ઓછા પાંચ સારા વર્તનની સાચી પ્રશંસા કરો.',
        'દરરોજ 10 મિનિટ બાળકની પસંદગીનો "સ્પેશિયલ ટાઇમ" વિતાવો—ફોન, સલાહ કે ઠપકા વગર.',
        'માતા-પિતા અને દાદા-દાદી મળીને 3–4 સ્પષ્ટ નિયમો નક્કી કરો; મારવા કે બૂમો પાડવાને બદલે શાંત પરિણામ રાખો.',
        'ગુસ્સાની ચરમસીમાએ ઉપદેશ ન આપો—બંને શાંત થાય પછી ટૂંકી પ્રેમાળ વાત કરો.',
      ],
      whenToSeekUrgentHelp:
        'જો આક્રમકતાથી પોતાને કે પરિવારને શારીરિક ઈજા થાય, ઘરેથી ભાગી જવાની વૃત્તિ હોય કે શાળામાંથી વારંવાર કાઢી મૂકવામાં આવે તો તરત નિષ્ણાતને મળો.',
    },
  },
};

export const PSYCHIATRY_OVERVIEW: Record<Language, PsychiatryOverviewContent> = {
  en: {
    sectionTitle: 'About Child & Adolescent Psychiatry: Evidence-Based Care',
    sectionSubtitle:
      'Child Psychiatry is a dedicated medical specialty focused on how children’s brains, emotions, learning, and relationships grow from infancy to age 18.',
    introParagraph:
      'According to the World Health Organization (WHO) and India’s National Mental Health Survey, roughly half of all lifelong mental health conditions begin before age 14. Modern child psychiatry follows a biopsychosocial, family-centered approach—looking at a child’s biology, developmental stage, home environment, and school together rather than rushing to labels or medicines.',
    principlesTitle: '4 Pillars of Evidence-Based Child Mental Health Care',
    principles: [
      {
        title: 'Early Neuroplasticity',
        description:
          'A child’s brain builds millions of neural connections every day in early childhood. Evidence shows early speech, play, and learning support produces far stronger lifelong outcomes than "waiting and watching."',
        icon: 'psychology',
        tone: 'teal',
      },
      {
        title: 'Psychosocial Care First',
        description:
          'International guidelines (WHO mhGAP, AACAP, IPS/IACAM) recommend parent guidance, play/behavior therapy, CBT, and school support as the first-line treatment for most childhood concerns.',
        icon: 'diversity_3',
        tone: 'amber',
      },
      {
        title: 'Multi-Informant Assessment',
        description:
          'Accurate understanding never relies on a 5-minute glance or a single test. Doctors combine parent history, direct play/talk with the child, teacher observations, and standardized rating scales.',
        icon: 'fact_check',
        tone: 'navy',
      },
      {
        title: 'Safe, Monitored Medicine Only When Needed',
        description:
          'Medication is considered carefully for moderate-to-severe conditions (like severe ADHD, depression, or severe anxiety) alongside therapy, using pediatric dosing and regular growth/safety checkups.',
        icon: 'verified_user',
        tone: 'white',
      },
    ],
    teamTitle: 'Who You May Meet in a Multidisciplinary Child Guidance Team',
    teamSubtitle:
      'Good child mental health care brings specialists together around your family so your child receives complete support.',
    teamMembers: [
      {
        role: 'Child & Adolescent Psychiatrist',
        focus:
          'Medical doctor specializing in developmental, emotional, and behavioral diagnosis, comprehensive care planning, therapy, and safe medication oversight when needed.',
        icon: 'stethoscope',
      },
      {
        role: 'Clinical Psychologist',
        focus:
          'Conducts standardized IQ, learning (SLD), and autism assessments, and delivers evidence-based talking therapies like CBT, behavioral therapy, and family counseling.',
        icon: 'neurology',
      },
      {
        role: 'Speech & Occupational Therapists',
        focus:
          'Build language, social communication, sensory comfort, handwriting, and everyday independence skills through child-friendly play sessions.',
        icon: 'record_voice_over',
      },
      {
        role: 'Special Educator & Social Worker',
        focus:
          'Provides structured remedial reading/maths coaching and coordinates school accommodations (CBSE, ICSE, State Boards) and family support resources.',
        icon: 'school',
      },
    ],
    therapyVsMedsTitle: 'How Doctors Decide Between Therapy and Medication',
    therapyVsMedsPoints: [
      'Mild to moderate difficulties almost always begin with non-medicine interventions: parent coaching, CBT, play/speech/occupational therapy, sleep hygiene, and school adjustments.',
      'Medicine is discussed openly with parents—covering benefits, side effects, and duration—only when symptoms are severe, unsafe, or continue to hold back learning and daily life despite therapy.',
      'You are always an equal partner in every decision; nothing is ever started without your full understanding and consent.',
    ],
    guidelinesTitle: 'Clinical Standards Behind This Portal',
    guidelinesNote:
      'All educational content on this portal is grounded in peer-reviewed clinical practice frameworks:',
    guidelinesList: [
      'World Health Organization (WHO) mhGAP Intervention Guide (Child & Adolescent Mental & Behavioural Disorders)',
      'ICD-11 (WHO) & DSM-5-TR diagnostic frameworks for neurodevelopmental and emotional conditions',
      'Indian Psychiatric Society (IPS) & Indian Association for Child and Adolescent Mental Health (IACAM) Clinical Practice Guidelines',
      'NIMHANS / INCLEN validated Indian screening tools & Rights of Persons with Disabilities (RPwD) Act 2016 school accommodation norms',
    ],
  },

  hi: {
    sectionTitle: 'बाल एवं किशोर मनोरोग विज्ञान: प्रमाण-आधारित देखभाल',
    sectionSubtitle:
      'बाल मनोरोग (Child Psychiatry) चिकित्सा की एक विशेष शाखा है जो जन्म से 18 वर्ष तक बच्चों के मस्तिष्क, भावनाओं, सीखने और संबंधों के विकास पर केंद्रित है।',
    introParagraph:
      'विश्व स्वास्थ्य संगठन (WHO) और भारत के राष्ट्रीय मानसिक स्वास्थ्य सर्वेक्षण के अनुसार, जीवन भर की लगभग आधी मानसिक स्वास्थ्य स्थितियों की शुरुआत 14 वर्ष की आयु से पहले हो जाती है। आधुनिक बाल मनोरोग विज्ञान बायो-साइको-सोशल और परिवार-केंद्रित मॉडल अपनाता है—जहां दवा या लेबल की जल्दबाजी के बजाय बच्चे के विकास, परिवार और स्कूल को समग्र रूप से समझा जाता है।',
    principlesTitle: 'प्रमाण-आधारित बाल मानसिक स्वास्थ्य के 4 स्तंभ',
    principles: [
      {
        title: 'शुरुआती मस्तिष्क विकास (Neuroplasticity)',
        description:
          'बचपन के शुरुआती वर्षों में मस्तिष्क सबसे तेजी से सीखता है। शोध दिखाते हैं कि "इंतजार करने" के बजाय समय पर स्पीच, खेल और सीखने की मदद जीवन भर बेहतर परिणाम देती है।',
        icon: 'psychology',
        tone: 'teal',
      },
      {
        title: 'पहले मनो-सामाजिक और थेरेपी सहायता',
        description:
          'अंतर्राष्ट्रीय व भारतीय दिशानिर्देश (WHO mhGAP, IPS/IACAM) अधिकतर समस्याओं के लिए माता-पिता के मार्गदर्शन, प्ले थेरेपी, CBT और स्कूल सहयोग को पहली चिकित्सा मानते हैं।',
        icon: 'diversity_3',
        tone: 'amber',
      },
      {
        title: 'समग्र बहु-स्तरीय आकलन',
        description:
          'सही समझ 5 मिनट में नहीं बनती। डॉक्टर माता-पिता के अनुभव, बच्चे के साथ शांत खेल/बातचीत, शिक्षक के अवलोकन और मानकीकृत स्केल को मिलाकर आकलन करते हैं।',
        icon: 'fact_check',
        tone: 'navy',
      },
      {
        title: 'जरूरत होने पर ही सुरक्षित और निगरानीयुक्त दवा',
        description:
          'मध्यम से गंभीर स्थितियों (जैसे गंभीर ADHD, अवसाद या तीव्र चिंता) में थेरेपी के साथ सुरक्षित बाल-चिकित्सा खुराक पर विचार किया जाता है और नियमित वृद्धि व सुरक्षा जांच की जाती है।',
        icon: 'verified_user',
        tone: 'white',
      },
    ],
    teamTitle: 'चाइल्ड गाइडेंस टीम में आपकी मदद करने वाले विशेषज्ञ',
    teamSubtitle:
      'संपूर्ण बाल मानसिक स्वास्थ्य देखभाल में कई विशेषज्ञ आपके परिवार के साथ मिलकर काम करते हैं।',
    teamMembers: [
      {
        role: 'बाल एवं किशोर मनोरोग विशेषज्ञ (Child Psychiatrist)',
        focus:
          'विकासात्मक, भावनात्मक व व्यवहारिक जांच, संपूर्ण उपचार योजना, थेरेपी और जरूरत होने पर सुरक्षित दवा की निगरानी करने वाले डॉक्टर।',
        icon: 'stethoscope',
      },
      {
        role: 'क्लिनिकल साइकोलॉजिस्ट',
        focus:
          'मानकीकृत IQ, सीखने की कठिनाई (SLD) और ऑटिज्म मूल्यांकन तथा CBT, व्यवहार थेरेपी और परिवार काउंसलिंग प्रदान करते हैं।',
        icon: 'neurology',
      },
      {
        role: 'स्पीच और ऑक्यूपेशनल थेरेपिस्ट',
        focus:
          'खेल-आधारित सत्रों के माध्यम से भाषा, सामाजिक संवाद, संवेदी संतुलन, लिखावट और दैनिक आत्मनिर्भरता बढ़ाते हैं।',
        icon: 'record_voice_over',
      },
      {
        role: 'स्पेशल एजुकेटर और सोशल वर्कर',
        focus:
          'पढ़ने-गणित की चरणबद्ध उपचारात्मक कोचिंग और स्कूल व बोर्ड परीक्षा सुविधाओं (RPwD अधिनियम) में परिवार का मार्गदर्शन करते हैं।',
        icon: 'school',
      },
    ],
    therapyVsMedsTitle: 'डॉक्टर थेरेपी और दवा के बीच निर्णय कैसे लेते हैं',
    therapyVsMedsPoints: [
      'हल्की से मध्यम कठिनाइयों की शुरुआत लगभग हमेशा बिना दवा के उपायों से होती है: पैरेंट कोचिंग, CBT, स्पीच/प्ले/ऑक्यूपेशनल थेरेपी और स्कूल सहायता।',
      'दवा पर माता-पिता के साथ पूरी पारदर्शिता से (लाभ, दुष्प्रभाव और अवधि समझाकर) तभी चर्चा होती है जब लक्षण गंभीर हों या थेरेपी के बावजूद दैनिक जीवन व पढ़ाई प्रभावित हो।',
      'हर निर्णय में आप बराबर के भागीदार होते हैं; आपकी पूरी सहमति के बिना कोई उपचार शुरू नहीं किया जाता।',
    ],
    guidelinesTitle: 'इस पोर्टल के नैदानिक मानक',
    guidelinesNote:
      'इस पोर्टल की सभी जानकारी प्रमाणित और विश्वसनीय चिकित्सा दिशानिर्देशों पर आधारित है:',
    guidelinesList: [
      'विश्व स्वास्थ्य संगठन (WHO) mhGAP हस्तक्षेप मार्गदर्शिका (बाल एवं किशोर मानसिक विकार)',
      'ICD-11 (WHO) और DSM-5-TR नैदानिक मानक',
      'इंडियन साइकियाट्रिक सोसाइटी (IPS) और IACAM के बाल एवं किशोर नैदानिक दिशानिर्देश',
      'NIMHANS / INCLEN के प्रमाणित भारतीय मूल्यांकन उपकरण और RPwD अधिनियम 2016 की स्कूल सुविधाएं',
    ],
  },

  gu: {
    sectionTitle: 'બાળ અને કિશોર મનોરોગ વિજ્ઞાન: પુરાવા-આધારિત સંભાળ',
    sectionSubtitle:
      'બાળ મનોરોગ (Child Psychiatry) એ એક વિશિષ્ટ તબીબી શાખા છે જે જન્મથી 18 વર્ષ સુધી બાળકના મગજ, લાગણીઓ, શિક્ષણ અને સંબંધોના વિકાસ પર ધ્યાન કેન્દ્રિત કરે છે.',
    introParagraph:
      'વિશ્વ આરોગ્ય સંસ્થા (WHO) અને ભારતના રાષ્ટ્રીય માનસિક આરોગ્ય સર્વેક્ષણ મુજબ, જીવનભરની લગભગ અડધી માનસિક આરોગ્ય સ્થિતિઓ 14 વર્ષની ઉંમર પહેલાં શરૂ થાય છે. આધુનિક બાળ મનોરોગ વિજ્ઞાન પરિવાર-કેન્દ્રિત અભિગમ અપનાવે છે—જેમાં ઉતાવળમાં લેબલ કે દવા આપવાને બદલે બાળકનો વિકાસ, ઘર અને શાળાને સાથે સમજવામાં આવે છે.',
    principlesTitle: 'પુરાવા-આધારિત બાળ માનસિક સંભાળના 4 આધારસ્તંભ',
    principles: [
      {
        title: 'વહેલો મગજ વિકાસ (Neuroplasticity)',
        description:
          'બાળપણના શરૂઆતના વર્ષોમાં મગજ સૌથી ઝડપથી શીખે છે. સંશોધનો દર્શાવે છે કે "રાહ જોવા" કરતાં સમયસર સ્પીચ, રમત અને શીખવાની મદદ જીવનભર વધુ સારા પરિણામો આપે છે.',
        icon: 'psychology',
        tone: 'teal',
      },
      {
        title: 'પહેલાં મનો-સામાજિક અને થેરાપી સહાય',
        description:
          'આંતરરાષ્ટ્રીય અને ભારતીય માર્ગદર્શિકા (WHO mhGAP, IPS/IACAM) મોટાભાગની સમસ્યાઓ માટે માતા-પિતાનું માર્ગદર્શન, પ્લે થેરાપી, CBT અને શાળા સહાયને પ્રથમ સારવાર માને છે.',
        icon: 'diversity_3',
        tone: 'amber',
      },
      {
        title: 'સંપૂર્ણ બહુ-સ્તરીય મૂલ્યાંકન',
        description:
          'સાચી સમજ 5 મિનિટમાં નથી બનતી. ડોક્ટરો માતા-પિતાનો અનુભવ, બાળક સાથે શાંત રમત/વાતચીત, શિક્ષકના અવલોકન અને પ્રમાણિત સ્કેલને જોડીને મૂલ્યાંકન કરે છે.',
        icon: 'fact_check',
        tone: 'navy',
      },
      {
        title: 'જરૂર હોય ત્યારે જ સુરક્ષિત અને દેખરેખ હેઠળ દવા',
        description:
          'મધ્યમ થી ગંભીર સ્થિતિમાં (જેમ કે ગંભીર ADHD, ડિપ્રેશન કે તીવ્ર ચિંતા) થેરાપી સાથે સુરક્ષિત બાળ-તબીબી માત્રા અને નિયમિત તપાસ સાથે દવા વિચારવામાં આવે છે.',
        icon: 'verified_user',
        tone: 'white',
      },
    ],
    teamTitle: 'ચાઇલ્ડ ગાઇડન્સ ટીમમાં તમને મદદ કરતા નિષ્ણાતો',
    teamSubtitle:
      'ઉત્તમ બાળ માનસિક આરોગ્ય સંભાળમાં વિવિધ નિષ્ણાતો તમારા પરિવાર સાથે મળીને કામ કરે છે.',
    teamMembers: [
      {
        role: 'બાળ અને કિશોર મનોચિકિત્સક (Child Psychiatrist)',
        focus:
          'વિકાસાત્મક, ભાવનાત્મક અને વર્તનની તપાસ, સંપૂર્ણ સારવાર યોજના, થેરાપી અને જરૂર પડ્યે સુરક્ષિત દવાની દેખરેખ રાખતા ડોક્ટર.',
        icon: 'stethoscope',
      },
      {
        role: 'ક્લિનિકલ સાઇકોલોજિસ્ટ',
        focus:
          'પ્રમાણિત IQ, શીખવાની મુશ્કેલી (SLD) અને ઓટિઝમનું મૂલ્યાંકન તથા CBT, વર્તન થેરાપી અને કૌટુંબિક કાઉન્સેલિંગ આપે છે.',
        icon: 'neurology',
      },
      {
        role: 'સ્પીચ અને ઓક્યુપેશનલ થેરાપિસ્ટ',
        focus:
          'રમત-આધારિત સત્રો દ્વારા ભાષા, સામાજિક સંવાદ, સંવેદનાત્મક સંતુલન, હસ્તલેખન અને દૈનિક સ્વાવલંબન વિકસાવે છે.',
        icon: 'record_voice_over',
      },
      {
        role: 'સ્પેશિયલ એજ્યુકેટર અને સોશિયલ વર્કર',
        focus:
          'વાંચન અને ગણિતની ખાસ કોચિંગ તથા શાળા અને બોર્ડ પરીક્ષાની સુવિધાઓ (RPwD કાયદો) માટે પરિવારને મદદ કરે છે.',
        icon: 'school',
      },
    ],
    therapyVsMedsTitle: 'ડોક્ટરો થેરાપી અને દવા વચ્ચે કેવી રીતે નિર્ણય લે છે',
    therapyVsMedsPoints: [
      'હળવી થી મધ્યમ મુશ્કેલીઓની શરૂઆત લગભગ હંમેશા દવા વગરના ઉપાયોથી થાય છે: પેરેન્ટ કોચિંગ, CBT, સ્પીચ/પ્લે/ઓક્યુપેશનલ થેરાપી અને શાળા સહાય.',
      'દવા અંગે માતા-પિતા સાથે સંપૂર્ણ પારદર્શિતાથી (ફાયદા, આડઅસર અને સમયગાળો સમજાવીને) ત્યારે જ ચર્ચા થાય છે જ્યારે લક્ષણો ગંભીર હોય કે થેરાપી છતાં રોજિંદું જીવન પ્રભાવિત થતું હોય.',
      'દરેક નિર્ણયમાં તમે સમાન ભાગીદાર છો; તમારી પૂર્ણ સમજ અને સંમતિ વગર કોઈ સારવાર શરૂ કરવામાં આવતી નથી.',
    ],
    guidelinesTitle: 'આ પોર્ટલના તબીબી ધોરણો',
    guidelinesNote:
      'આ પોર્ટલ પરની બધી શૈક્ષણિક માહિતી પ્રમાણિત ક્લિનિકલ માર્ગદર્શિકા પર આધારિત છે:',
    guidelinesList: [
      'વિશ્વ આરોગ્ય સંસ્થા (WHO) mhGAP માર્ગદર્શિકા (બાળ અને કિશોર માનસિક વિકાર)',
      'ICD-11 (WHO) અને DSM-5-TR નિદાન ધોરણો',
      'ઇન્ડિયન સાઇકિયાટ્રિક સોસાયટી (IPS) અને IACAM ની બાળ અને કિશોર માર્ગદર્શિકા',
      'NIMHANS / INCLEN ના પ્રમાણિત ભારતીય સાધનો અને RPwD કાયદો 2016 ના શાળા નિયમો',
    ],
  },
};
