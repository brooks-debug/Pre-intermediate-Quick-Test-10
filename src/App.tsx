import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Pre-intermediate';
const TEST_UNIT = '10';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. Jordan’s looking _____ the house for his wallet.'], options: ['around', 'over', 'into'], correct: 0, explanation: '"Looking around" means searching in various places within an area. "Looking over" means inspecting quickly, and "looking into" means investigating a problem.' },
        { id: 'g2', text: ['2. Your boots are dirty! Please take _____ outside.'], options: ['off', 'off them', 'them off'], correct: 2, explanation: '"Take off" is a separable phrasal verb. When the object is a pronoun ("them"), it must go between the verb and the particle ("take them off").' },
        { id: 'g3', text: ['3. Let’s get _____ the house and go for a walk.'], options: ['through', 'out of', 'along'], correct: 1, explanation: '"Out of" expresses movement from inside a place to outside. "Through" means passing from one side to another.' },
        { id: 'g4', text: ['4. This form is in Chinese. I can’t fill _____.'], options: ['it in', 'in it', 'it'], correct: 0, explanation: '"Fill in" is a separable phrasal verb. The pronoun object ("it") must be placed between the verb and the particle ("fill it in").' },
        { id: 'g5', text: ['5. We walked _____ the park.'], options: ['through', 'over', 'under'], correct: 0, explanation: '"Through" is used for movement across a three-dimensional space like a park or a forest. We don\'t usually walk "over" a park.' },
        { id: 'g6', text: ['6. A lot of books _____ into other languages.'], options: ['are translate', 'are translated', 'is translated'], correct: 1, explanation: 'This is a present simple passive sentence. The plural subject ("books") requires "are" plus the past participle "translated".' },
        { id: 'g7', text: ['7. Thousands of disposable coffee cups _____ every day in the UK.'], options: ['are used', 'used', 'are use'], correct: 0, explanation: '"Are used" correctly forms the present simple passive. "Used" alone is active, and "are use" lacks the past participle.' },
        { id: 'g8', text: ['8. When was this castle _____?'], options: ['build', 'built', 'be built'], correct: 1, explanation: 'In a passive question, the past participle is required after the subject. "Built" is the past participle of "build".' },
        { id: 'g9', text: ['9. I can’t find my passport. Please help me _____.'], options: ['look for', 'look it for', 'look for it'], correct: 2, explanation: '"Look for" is an inseparable phrasal verb, meaning the pronoun object ("it") must come after the particle ("for").' },
        { id: 'g10', text: ['10. Here are your shoes. _____.'], options: ['Put them on', 'Put on they', 'Put on them'], correct: 0, explanation: '"Put on" is a separable phrasal verb. The pronoun "them" (replacing shoes) must go between the verb and the particle.' },
        { id: 'g11', text: ['11. Fiat cars _____ in Italy.'], options: ['are make', 'be made', 'are made'], correct: 2, explanation: '"Are made" correctly forms the present simple passive. "Are make" uses the base verb incorrectly, and "be made" is an infinitive.' },
        { id: 'g12', text: ['12. Your towel’s on the floor. Pick _____, please.'], options: ['up it', 'it up', 'up'], correct: 1, explanation: '"Pick up" is a separable phrasal verb. The pronoun object "it" must be placed between the verb and the particle ("pick it up").' },
        { id: 'g13', text: ['13. The film was directed _____ Alfred Hitchcock.'], options: ['for', 'from', 'by'], correct: 2, explanation: 'In a passive sentence, we use the preposition "by" to introduce the agent (the person who did the action).' },
        { id: 'g14', text: ['14. When _____ mobile phones invented?'], options: ['are', 'was', 'were'], correct: 2, explanation: '"Were" is the correct past simple "to be" verb for the plural subject "mobile phones" in this passive question.' },
        { id: 'g15', text: ['15. Don’t jump _____ the pool. The water isn’t deep.'], options: ['into', 'through', 'over'], correct: 0, explanation: '"Into" expresses movement from the outside to the inside of a volume, like a pool. You jump "over" a wall, not a pool.' },
        { id: 'g16', text: ['16. Your phone will break if you don’t _____.'], options: ['look after it', 'look after', 'look it after'], correct: 0, explanation: '"Look after" is an inseparable phrasal verb. The object ("it") must go after the particle ("after").' },
        { id: 'g17', text: ['17. How _____?'], options: ['it’s wine cheese', 'is wine made', 'wine is made'], correct: 1, explanation: '"Is wine made" is the correct word order for a present simple passive question (question word + is/are + subject + past participle).' },
        { id: 'g18', text: ['18. All of the children _____ a present when they left the school.'], options: ['were given', 'did given', 'were gave'], correct: 0, explanation: '"Were given" correctly forms the past simple passive. "Did given" is grammatically incorrect, and "gave" is the past simple active form, not the participle.' },
        { id: 'g19', text: ['19. Who _____ photography?'], options: ['is invented', 'was invented', 'invented'], correct: 2, explanation: '"Invented" is the correct past simple active verb. We are asking who performed the action, so a passive form is not used here.' },
        { id: 'g20', text: ['20. In tennis you hit the ball _____ a net.'], options: ['into', 'along', 'over'], correct: 2, explanation: '"Over" expresses movement above and across an obstacle like a net. Hitting it "into" the net is a mistake in tennis.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) A, B, or C to complete the sentences with the correct preposition.\nb Tick (✓) A, B, or C to complete the sentences.\nc Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'v1', text: ['1. We walked up the hill and then _____ again.'], options: ['down', 'along', 'towards'], correct: 0, explanation: '"Down" is the natural opposite of "up", fitting the context of walking up a hill and returning.' },
        { id: 'v2', text: ['2. Sorry, I’ve broken your cup. It fell _____ the floor.'], options: ['over', 'down', 'onto'], correct: 2, explanation: '"Onto" expresses movement leading to a position on a surface (the floor). "Over" and "down" do not convey hitting a surface in this way.' },
        { id: 'v3', text: ['3. The dog ran _____ the road.'], options: ['across', 'through', 'opposite'], correct: 0, explanation: '"Across" means moving from one side to the other, which is the standard way to describe crossing a road. "Through" is for 3D spaces like forests.' },
        { id: 'v4', text: ['4. Christine fell _____ the river.'], options: ['across', 'into', 'over'], correct: 1, explanation: '"Into" expresses movement resulting in being inside something, like water. You cannot fall "across" a river.' },
        { id: 'v5', text: ['5. Pass the ball _____ me!'], options: ['round', 'along', 'to'], correct: 2, explanation: 'The verb "pass" requires the preposition "to" to indicate the recipient of the object.' },
        { id: 'v6', text: ['6. When I took my phone _____ my pocket, I could see it was broken.'], options: ['past', 'out of', 'off'], correct: 1, explanation: '"Out of" expresses movement from inside a container (the pocket) to the outside. "Off" is for removing things from surfaces.' },
        { id: 'v7', text: ['7. You have to walk _____ six floors to get to our flat.'], options: ['over', 'along', 'up'], correct: 2, explanation: 'To reach a flat on a higher level, you must walk "up" the floors or stairs. "Along" implies horizontal movement.' },
        { id: 'v8', text: ['8. You drove _____ me today, but you didn’t see me.'], options: ['across', 'past', 'through'], correct: 1, explanation: '"Past" means moving further than a point or person without stopping. You cannot drive "across" a person.' },
        { id: 'v9', text: ['9. In athletics you have to run _____ a track.'], options: ['over', 'across', 'round'], correct: 2, explanation: 'Athletics tracks are circular or oval, so athletes run "round" (or around) them. "Across" would mean cutting through the middle.' },
        { id: 'v10', text: ['10. Which road goes _____ the beach?'], options: ['towards', 'into', 'down'], correct: 2, explanation: '"Down" is a common preposition used to describe travelling to a lower geographical point or coast (e.g., "down to the beach"). "Towards" means in the direction of, but "down" is a very strong collocation here.' },
        { id: 'v11', text: ['11. Turn the music _____. It’s too loud.'], options: ['up', 'down', 'on'], correct: 1, explanation: '"Turn down" is the phrasal verb meaning to decrease the volume. "Turn up" would make it louder.' },
        { id: 'v12', text: ['12. We’re looking _____ to our holiday next week.'], options: ['forward', 'out', 'for'], correct: 0, explanation: '"Look forward to" is the fixed phrasal verb meaning to anticipate something with pleasure.' },
        { id: 'v13', text: ['13. You should _____ up smoking. It’s not good for you.'], options: ['stop', 'go', 'give'], correct: 2, explanation: '"Give up" is the phrasal verb meaning to stop a habit. "Stop up" is not a standard phrase in this context.' },
        { id: 'v14', text: ['14. Could you _____ out what time the film starts?'], options: ['put', 'find', 'go'], correct: 1, explanation: '"Find out" is the phrasal verb meaning to discover information. "Put out" means to extinguish a fire.' },
        { id: 'v15', text: ['15. The match will _____ over in ten minutes.'], options: ['have', 'get', 'be'], correct: 2, explanation: '"Be over" is the phrase meaning to finish or end. We do not say "have over" or "get over" in this context.' },
        { id: 'v16', text: ['16. _____ often eat dinner late in the evening.'], options: ['Spanish', 'Spain', 'The Spanish'], correct: 2, explanation: '"The Spanish" is the correct phrase to refer to the people of Spain as a group. "Spanish" alone usually refers to the language.' },
        { id: 'v17', text: ['17. I have a _____ watch.'], options: ['Switzerland', 'Swiss', 'the Swiss'], correct: 1, explanation: '"Swiss" is the adjective describing something from Switzerland. We do not use the country name ("Switzerland") as an adjective.' },
        { id: 'v18', text: ['18. Tobias visited _____ last year.'], options: ['Argentina', 'Argentinian', 'the Argentinian'], correct: 0, explanation: '"Argentina" is the name of the country. "Argentinian" is the adjective or nationality.' },
        { id: 'v19', text: ['19. Cinema was invented by _____ man.'], options: ['a French', 'France', 'the French'], correct: 0, explanation: '"A French man" correctly uses the adjective "French" to describe a single person from France. "The French" refers to the whole nation.' },
        { id: 'v20', text: ['20. _____ love ice hockey.'], options: ['The Russian', 'A Russian', 'The Russians'], correct: 2, explanation: '"The Russians" is the correct plural noun phrase to refer to the people of Russia as a group. "The Russian" refers to a single, specific person.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which word has the same stress pattern? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['Japane<b>s</b>e', 'Engli<b>sh</b>', 'Bel<b>g</b>ian'], correct: 0, explanation: '"Japanese" uses a /z/ sound for the \'s\'. "English" uses /ʃ/ and "Belgian" uses /dʒ/.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['<b>G</b>erman', 'Du<b>tch</b>', '<b>Ch</b>inese'], correct: 0, explanation: '"German" begins with a /dʒ/ (j) sound. "Dutch" and "Chinese" share the /tʃ/ (ch) sound.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['<b>sh</b>oot', 'phy<b>s</b>ical', 'musi<b>c</b>ian'], correct: 1, explanation: '"Physical" uses a /z/ sound for the \'s\'. "Shoot" and "musician" share the /ʃ/ (sh) sound.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['athlete<b>s</b>', 'cycling', 'second<b>s</b>'], correct: 0, explanation: 'The \'s\' in "athletes" is unvoiced /s/ because it follows a voiceless consonant (t). In "seconds," the \'s\' is voiced /z/.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['babie<b>s</b>', 'perform<b>s</b>', 'sport<b>s</b>'], correct: 2, explanation: 'The \'s\' in "sports" is unvoiced /s/ due to the voiceless \'t\'. In "babies" and "performs", the \'s\' makes a voiced /z/ sound.' },
        { id: 'p6', text: ['6. Which word has the same stress pattern as: <b>tennis</b>?'], options: ['a|<b>LONG</b>', '<b>BASE</b>|ball', 'de|<b>FEAT</b>'], correct: 1, explanation: '"Tennis" is stressed on the first syllable (TEN-nis). "Baseball" shares this pattern (BASE-ball). "Along" and "defeat" are stressed on the second syllable.' },
        { id: 'p7', text: ['7. Which word has the same stress pattern as: <b>exercise</b>?'], options: ['ar|<b>RI</b>|vals', 'in|<b>TEN</b>|tion', '<b>VOL</b>|ley|ball'], correct: 2, explanation: '"Exercise" is stressed on the first syllable (EX-er-cise). "Volleyball" shares this pattern (VOL-ley-ball). "Arrivals" and "intention" are stressed on the second syllable.' },
        { id: 'p8', text: ['8. Which word has the same stress pattern as: <b>exciting</b>?'], options: ['foot|<b>BALL</b>|er', '<b>BAS</b>|ket|ball', 'ath|<b>LET</b>|ics'], correct: 2, explanation: '"Exciting" is stressed on the second syllable (ex-CIT-ing). "Athletics" shares this pattern (ath-LET-ics). "Footballer" and "basketball" are stressed on the first syllable.' },
        { id: 'p9', text: ['9. Which word has the same stress pattern as: <b>across</b>?'], options: ['to|<b>WARDS</b>', '<b>O</b>|ver', '<b>UN</b>|der'], correct: 0, explanation: '"Across" is stressed on the second syllable (a-CROSS). "Towards" shares this pattern (to-WARDS). "Over" and "under" are stressed on the first syllable.' },
        { id: 'p10', text: ['10. Which word has the same stress pattern as: <b>identical</b>?'], options: ['<b>IN</b>|ter|est|ing', 'im|<b>ME</b>|di|ate|ly', 'en|er|<b>GET</b>|ic'], correct: 1, explanation: '"Identical" is stressed on the second syllable (i-DEN-ti-cal). "Immediately" is also stressed on the second syllable (im-ME-di-ate-ly), though it has more syllables overall.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}