import { useState, useEffect, useRef, useCallback } from "react";

const QUESTIONS = [
  // ─── SECTION 1: Short Answer Q1–30 (1 mark each) ───
  {id:1,section:1,marks:1,
   q:"What is the PRIMARY role of a School Patron in a TVET boarding school?",
   opts:["A. Teaching vocational skills to students","B. Ensuring student welfare, health, and general wellbeing in the dormitory","C. Managing school finances and budgets","D. Coordinating academic examinations"],
   ans:"B"},
  {id:2,section:1,marks:1,
   q:"Which ministry is responsible for public service recruitment in Rwanda?",
   opts:["A. Ministry of Education","B. Ministry of Health","C. Ministry of Public Service and Labour (MIFOTRA)","D. Ministry of Finance and Economic Planning"],
   ans:"C"},
  {id:3,section:1,marks:1,
   q:"RTB in Rwanda's education sector stands for:",
   opts:["A. Rwanda Training Board","B. Rwanda TVET Board","C. Rwanda Technical Bureau","D. Rwanda Teachers Board"],
   ans:"B"},
  {id:4,section:1,marks:1,
   q:"The normal body temperature for a healthy adult is:",
   opts:["A. 35.0°C","B. 36.0°C","C. 37.0°C","D. 38.5°C"],
   ans:"C"},
  {id:5,section:1,marks:1,
   q:"When a student loses consciousness, the FIRST action a Patron should take is:",
   opts:["A. Give the student water to drink","B. Ensure a safe environment and check for responsiveness","C. Call the student's parents immediately","D. Move the student to another room right away"],
   ans:"B"},
  {id:6,section:1,marks:1,
   q:"Student medical records must be treated as:",
   opts:["A. Public information shared with all staff","B. Confidential and shared only with authorised personnel","C. Available to all students upon request","D. Posted on the school notice board for awareness"],
   ans:"B"},
  {id:7,section:1,marks:1,
   q:"TVET stands for:",
   opts:["A. Teachers Vocational Education and Testing","B. Technical Vocational Examination Training","C. Technical and Vocational Education and Training","D. Training for Vocational Education and Technology"],
   ans:"C"},
  {id:8,section:1,marks:1,
   q:"A student approaches you in distress and discloses they are being physically abused at home. As a Patron, you should FIRST:",
   opts:["A. Ignore it as it is a family matter","B. Punish the student for sharing personal information","C. Listen calmly, reassure the student, and report to the relevant school authority","D. Share the information with other students for support"],
   ans:"C"},
  {id:9,section:1,marks:1,
   q:"The normal resting pulse rate for a healthy adult is:",
   opts:["A. 40–50 beats per minute","B. 60–100 beats per minute","C. 110–120 beats per minute","D. 120–140 beats per minute"],
   ans:"B"},
  {id:10,section:1,marks:1,
   q:"Which of the following best describes inclusive education?",
   opts:["A. Education only for students with disabilities","B. Education that excludes students with special needs","C. Education that accommodates all learners regardless of their differences","D. Education provided only in urban schools"],
   ans:"C"},
  {id:11,section:1,marks:1,
   q:"The Rwanda TVET Board (RTB) was established under which institution?",
   opts:["A. Ministry of Health","B. Ministry of Finance","C. Ministry of Education","D. Rwanda Development Board"],
   ans:"C"},
  {id:12,section:1,marks:1,
   q:"What does IPPIS stand for?",
   opts:["A. Integrated Personnel and Payroll Information System","B. International Public Personnel Information System","C. Integrated Public Personnel and Information Service","D. Internal Payroll and Personnel Integration System"],
   ans:"A"},
  {id:13,section:1,marks:1,
   q:"A student with a known allergy to penicillin is prescribed antibiotics. As a Patron, you should:",
   opts:["A. Administer the medication as prescribed without question","B. Alert the school nurse/medical staff immediately about the allergy","C. Give the student a different medication from the first aid kit","D. Send the student home for treatment"],
   ans:"B"},
  {id:14,section:1,marks:1,
   q:"When a fire breaks out in the dormitory, the Patron's FIRST action is to:",
   opts:["A. Call the fire brigade and wait by the door","B. Evacuate all students safely following the emergency plan","C. Try to extinguish the fire single-handedly","D. Save school property before students"],
   ans:"B"},
  {id:15,section:1,marks:1,
   q:"Confidentiality regarding a student's HIV status means:",
   opts:["A. Sharing the information with all teachers for awareness","B. Informing other students to protect them","C. Keeping the information private and sharing only with those who need to know","D. Posting a notice to alert the school community"],
   ans:"C"},
  {id:16,section:1,marks:1,
   q:"A Patron's duty of care towards students includes:",
   opts:["A. Only monitoring students during classroom hours","B. Ensuring physical safety, emotional wellbeing, and appropriate supervision","C. Only providing food and accommodation","D. Managing school finances"],
   ans:"B"},
  {id:17,section:1,marks:1,
   q:"Which of the following is NOT a responsibility of a School Patron?",
   opts:["A. Administering first aid","B. Monitoring student attendance in dormitories","C. Setting and marking academic examinations","D. Conducting health screenings"],
   ans:"C"},
  {id:18,section:1,marks:1,
   q:"CPR stands for:",
   opts:["A. Cardiac Pulmonary Relaxation","B. Cardiopulmonary Resuscitation","C. Cardiac Prevention Response","D. Critical Patient Resuscitation"],
   ans:"B"},
  {id:19,section:1,marks:1,
   q:"A student who frequently refuses to eat and shows significant weight loss may be showing signs of:",
   opts:["A. Increased academic pressure only","B. An eating disorder or health concern requiring professional attention","C. Normal teenage behaviour","D. Laziness that should be addressed with discipline"],
   ans:"B"},
  {id:20,section:1,marks:1,
   q:"Medication in a boarding school should be stored:",
   opts:["A. In the Patron's personal bedroom","B. In a locked, secure medicine cabinet accessible only to authorised personnel","C. In the dormitory common room","D. In the student's personal locker"],
   ans:"B"},
  {id:21,section:1,marks:1,
   q:"A student reports that their roommate has been showing signs of severe depression. As a Patron, you should:",
   opts:["A. Tell the student not to worry about it","B. Immediately assess and refer the student for professional psychological support","C. Punish the depressed student for disturbing others","D. Share the information in the school assembly"],
   ans:"B"},
  {id:22,section:1,marks:1,
   q:"The purpose of conducting regular health screenings for students is to:",
   opts:["A. Punish students who are unhealthy","B. Identify and address health issues early to support student wellbeing","C. Rank students by their health status","D. Reduce the number of students in school"],
   ans:"B"},
  {id:23,section:1,marks:1,
   q:"Student welfare in a boarding school context encompasses:",
   opts:["A. Only physical health","B. Only academic performance","C. Physical health, emotional wellbeing, social development, and safety","D. Only dormitory cleanliness"],
   ans:"C"},
  {id:24,section:1,marks:1,
   q:"The MIFOTRA e-recruitment portal for public service jobs in Rwanda is:",
   opts:["A. jobs.gov.rw","B. recruitment.mifotra.gov.rw","C. careers.rwanda.gov.rw","D. reb.recruitment.gov.rw"],
   ans:"B"},
  {id:25,section:1,marks:1,
   q:"A student with asthma experiences difficulty breathing in the dormitory. The Patron should FIRST:",
   opts:["A. Tell the student to rest and wait for it to pass","B. Help the student use their prescribed inhaler and seek medical assistance if needed","C. Give the student cold water to drink","D. Send the student to class to distract them"],
   ans:"B"},
  {id:26,section:1,marks:1,
   q:"Which of the following best describes the role of the Rwanda Basic Education Board (REB)?",
   opts:["A. Managing TVET institutions","B. Overseeing nursery, primary, and secondary education in Rwanda","C. Recruiting all public servants","D. Managing university education"],
   ans:"B"},
  {id:27,section:1,marks:1,
   q:"In a boarding school, a Patron discovers two students fighting. The MOST appropriate immediate response is to:",
   opts:["A. Join in to physically punish the aggressive student","B. Ignore the situation so students solve it themselves","C. Separate the students safely, ensure no injuries, and report to school administration","D. Expel both students immediately"],
   ans:"C"},
  {id:28,section:1,marks:1,
   q:"The recovery position is used for a patient who is:",
   opts:["A. Conscious and walking around","B. Unconscious but breathing, to keep the airway clear","C. Having a seizure and fully conscious","D. Sitting upright with no breathing difficulties"],
   ans:"B"},
  {id:29,section:1,marks:1,
   q:"Which value is MOST important for a School Patron?",
   opts:["A. Strict punishment to maintain discipline at all times","B. Compassion, professionalism, and commitment to student wellbeing","C. Focusing only on dormitory cleanliness","D. Maintaining distance from students at all times"],
   ans:"B"},
  {id:30,section:1,marks:1,
   q:"A student's personal information shared with a Patron should be:",
   opts:["A. Freely shared with other students for transparency","B. Shared with parents only if the student consents in all cases","C. Kept confidential and handled according to school privacy policies","D. Posted on the school notice board for community awareness"],
   ans:"C"},

  // ─── SECTION 2: Analytical Q31–40 (3 marks each) ───
  {id:31,section:2,marks:3,
   q:"A Patron notices that a particular student has become increasingly withdrawn, is sleeping during the day, has lost interest in activities, and has started giving away personal belongings. These signs MOST likely indicate:",
   opts:["A. The student is preparing to go on a holiday trip","B. The student may be experiencing suicidal ideation and requires immediate professional intervention","C. Normal adolescent behaviour that will pass on its own","D. The student is planning to transfer to another school"],
   ans:"B"},
  {id:32,section:2,marks:3,
   q:"During a night patrol, you discover a student secretly taking unidentified pills. The student claims they are vitamins. As a Patron, the MOST appropriate course of action is:",
   opts:["A. Accept the student's explanation and continue patrol","B. Confiscate the pills, document the incident, inform the nurse, and report to school administration","C. Punish the student physically to discourage future behaviour","D. Share the incident with other students as a warning"],
   ans:"B"},
  {id:33,section:2,marks:3,
   q:"A new student from a rural area is being socially isolated and mocked by peers for their accent and dress. As a Patron, which approach BEST addresses this situation?",
   opts:["A. Tell the new student to adapt quickly or face more isolation","B. Ignore it as students will sort it out themselves","C. Intervene to stop the bullying, support the affected student, and educate students on diversity and inclusion","D. Move the new student to a different dormitory without addressing the behaviour"],
   ans:"C"},
  {id:34,section:2,marks:3,
   q:"A parent aggressively demands immediate access to their child's full medical records and detailed mental health history. The MOST appropriate Patron response is:",
   opts:["A. Provide all records immediately to avoid conflict","B. Refuse to engage and ask the parent to leave the premises","C. Calmly explain the school's privacy policy, direct the parent to the appropriate authority, and ensure the student's rights are protected","D. Share all information to maintain good parent–school relations"],
   ans:"C"},
  {id:35,section:2,marks:3,
   q:"You notice that medical supplies are consistently running low faster than expected, and some medications cannot be accounted for. As a Patron, the BEST course of action is:",
   opts:["A. Assume students are using extra medication for legitimate purposes","B. Document the discrepancies, secure the medicine cabinet, and immediately report to school administration","C. Purchase replacement medication personally without reporting the shortage","D. Accuse specific students without gathering evidence"],
   ans:"B"},
  {id:36,section:2,marks:3,
   q:"A student with diabetes collapses in the dormitory and is unresponsive. Peers report the student skipped all meals that day. As the Patron, the MOST appropriate immediate action is:",
   opts:["A. Give the student water and wait for them to recover","B. Assess for safety, check pulse and breathing, call for medical help immediately, and manage for possible hypoglycaemia if trained","C. Tell other students to carry the student to their bed to rest","D. Wait for the student to regain consciousness naturally"],
   ans:"B"},
  {id:37,section:2,marks:3,
   q:"A senior teacher asks a Patron to falsify a student's health attendance record. The Patron should:",
   opts:["A. Comply to avoid conflict with the senior teacher","B. Refuse, document the request, and report it through appropriate channels","C. Falsify the record but keep a personal copy for protection","D. Ask other Patrons to make the decision collectively"],
   ans:"B"},
  {id:38,section:2,marks:3,
   q:"During a dormitory inspection, you find unsanitary conditions: blocked drains, broken windows, and inadequate ventilation posing health risks. As a Patron, the MOST effective response is:",
   opts:["A. Clean the dormitory personally without informing anyone","B. Document the issues, report to school administration, and follow up to ensure timely action","C. Tell students to manage the conditions themselves","D. Ignore the issues until the next scheduled formal inspection"],
   ans:"B"},
  {id:39,section:2,marks:3,
   q:"A student discloses they are pregnant and begs you not to tell anyone, fearing expulsion. As a Patron, the MOST appropriate action is:",
   opts:["A. Immediately announce the information to all school staff","B. Keep the information completely secret as the student requested","C. Maintain appropriate confidentiality, follow school safeguarding policy, and ensure the student receives medical and psychosocial support","D. Expel the student immediately per school rules"],
   ans:"C"},
  {id:40,section:2,marks:3,
   q:"A Patron notices significant differences in food portions served to students from different districts, suggesting possible discrimination. The MOST appropriate response is:",
   opts:["A. Ignore it as it may be an accidental oversight","B. Immediately report to administration with documented observations and advocate for equal treatment of all students","C. Discuss the matter with parents directly without involving school management","D. Start serving food personally to ensure fairness without formally reporting"],
   ans:"B"},

  // ─── SECTION 3: Case Study Q41–50 (4 marks each) ───
  // Case Study 1 (Q41–45)
  {id:41,section:3,marks:4,
   caseStudy:"CASE STUDY 1\n\nOn a Sunday afternoon, Patron Jean notices that 16-year-old student Amina is lying in the dormitory complaining of severe abdominal pain and vomiting. Amina reports she has not eaten all day. Her skin appears pale and she is sweating profusely. Three other students in the same dormitory have also complained of stomach problems, though less severe. The school nurse is away for the weekend and the nearest health centre is 5 km away.",
   q:"Based on the symptoms described, the MOST likely cause of the students' illness is:",
   opts:["A. Severe examination stress affecting multiple students simultaneously","B. Possible food poisoning or gastroenteritis affecting multiple students","C. Malaria affecting only Amina specifically","D. Normal menstrual cramps in all affected students"],
   ans:"B"},
  {id:42,section:3,marks:4,
   caseStudy:"CASE STUDY 1 (continued)",
   q:"Patron Jean's IMMEDIATE priority after assessing Amina should be:",
   opts:["A. Wait for the nurse to return on Monday","B. Give Amina pain medication from the kit and monitor her overnight","C. Ensure Amina is kept comfortable, hydrated if able, and arrange emergency transport to the health centre","D. Send Amina back to her bed and reassess in the evening"],
   ans:"C"},
  {id:43,section:3,marks:4,
   caseStudy:"CASE STUDY 1 (continued)",
   q:"Regarding the three other students with milder symptoms, Patron Jean should:",
   opts:["A. Ignore them since their symptoms are less severe than Amina's","B. Monitor them closely, document their symptoms, keep them separated from others, and report to administration","C. Ask them to continue with all normal activities as usual","D. Send them home immediately without any documentation"],
   ans:"B"},
  {id:44,section:3,marks:4,
   caseStudy:"CASE STUDY 1 (continued)",
   q:"To prevent further spread of the suspected illness, Patron Jean should:",
   opts:["A. Allow students to continue sharing meals without any changes","B. Isolate affected students, suspend food from the suspected source, ensure hygiene, and inform school management","C. Keep the entire incident secret to avoid panic in the dormitory","D. Close the entire school immediately without notifying any authority"],
   ans:"B"},
  {id:45,section:3,marks:4,
   caseStudy:"CASE STUDY 1 (continued)",
   q:"After the emergency is resolved, Patron Jean should:",
   opts:["A. Not document the incident since it has already been resolved","B. Write a comprehensive incident report including symptoms, actions taken, outcomes, and prevention recommendations","C. Only verbally inform the students to be more careful next time","D. Delete any records of the incident to protect the students' privacy"],
   ans:"B"},
  // Case Study 2 (Q46–50)
  {id:46,section:3,marks:4,
   caseStudy:"CASE STUDY 2\n\nPatron Marie supervises the girls' dormitory at a TVET boarding school. She notices that 17-year-old student Claire, previously active and sociable, has become increasingly quiet over the past two weeks. Claire's roommates report she cries at night and has stopped joining group activities. During a routine inspection, Patron Marie finds bruises on Claire's arms. When asked, Claire says she fell down stairs, but the location and pattern of the bruises do not match this explanation. Claire becomes visibly distressed when Patron Marie asks further questions.",
   q:"The combination of behavioural changes and unexplained injuries suggests that Claire may be:",
   opts:["A. Recovering from normal physical activity in school sport","B. Experiencing a situation involving possible self-harm or abuse requiring urgent attention","C. Simply homesick and still adjusting to boarding life","D. Going through normal teenage mood changes that will resolve"],
   ans:"B"},
  {id:47,section:3,marks:4,
   caseStudy:"CASE STUDY 2 (continued)",
   q:"Patron Marie's FIRST response when speaking with Claire should be:",
   opts:["A. Directly accuse Claire of self-harm based on the bruises","B. Create a safe, private, non-judgmental environment and listen to Claire without pressuring her","C. Immediately call Claire's parents in front of her","D. Share the observations with other students to gather more information"],
   ans:"B"},
  {id:48,section:3,marks:4,
   caseStudy:"CASE STUDY 2 (continued)",
   q:"Regarding the bruises observed, Patron Marie is LEGALLY and ETHICALLY obligated to:",
   opts:["A. Accept Claire's explanation and move on without further action","B. Document the observations carefully and report to the designated child protection officer or school administration","C. Keep the information only between herself and Claire indefinitely","D. Wait for more evidence before taking any formal action"],
   ans:"B"},
  {id:49,section:3,marks:4,
   caseStudy:"CASE STUDY 2 (continued)",
   q:"If Claire discloses that she has been harming herself, Patron Marie should:",
   opts:["A. Punish Claire to discourage the self-harming behaviour","B. Express disappointment to make Claire feel responsible for her actions","C. Respond with empathy, ensure Claire's immediate safety, and arrange urgent referral to a mental health professional","D. Tell Claire's roommates to monitor her closely without professional involvement"],
   ans:"C"},
  {id:50,section:3,marks:4,
   caseStudy:"CASE STUDY 2 (continued)",
   q:"To support Claire's recovery and wellbeing going forward, the MOST comprehensive approach is:",
   opts:["A. Increased punishment and restrictions to prevent recurrence of the behaviour","B. A coordinated support plan involving the school counsellor, medical staff, administration, and careful communication with parents, centred on Claire's best interests","C. Transferring Claire to another school immediately to start fresh","D. Monitoring Claire alone without involving any other professionals"],
   ans:"B"},
];

const SECTION_INFO = {
  1: { label: "Section 1", title: "Short Answer Questions", range: "Q1–30", duration: 30 * 60, marks: "1 mark each • 30 marks total", color: "#1a6b3c", light: "#e6f4ec" },
  2: { label: "Section 2", title: "Analytical Questions", range: "Q31–40", duration: 30 * 60, marks: "3 marks each • 30 marks total", color: "#1a4a8a", light: "#e6eef8" },
  3: { label: "Section 3", title: "Case Study Questions", range: "Q41–50", duration: 90 * 60, marks: "4 marks each • 40 marks total", color: "#7a1a6b", light: "#f4e6f1" },
};

function fmt(s) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

export default function PatronExam() {
  const [phase, setPhase] = useState("welcome"); // welcome | exam | results
  const [section, setSection] = useState(1);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(SECTION_INFO[1].duration);
  const [timesUsed, setTimesUsed] = useState({});
  const [flagged, setFlagged] = useState({});
  const timerRef = useRef(null);
  const sectionQs = useCallback((s) => QUESTIONS.filter(q => q.section === s), []);
  const currentQ = sectionQs(section)[qIdx];

  const endSection = useCallback((nextSection) => {
    clearInterval(timerRef.current);
    setTimesUsed(prev => ({ ...prev, [section]: SECTION_INFO[section].duration - timeLeft }));
    if (nextSection <= 3) {
      setSection(nextSection);
      setQIdx(0);
      setTimeLeft(SECTION_INFO[nextSection].duration);
    } else {
      setPhase("results");
    }
  }, [section, timeLeft]);

  useEffect(() => {
    if (phase !== "exam") return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { endSection(section + 1); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase, section, endSection]);

  const calcResults = () => {
    let s1 = 0, s2 = 0, s3 = 0;
    QUESTIONS.forEach(q => {
      if (answers[q.id] === q.ans) {
        if (q.section === 1) s1 += 1;
        else if (q.section === 2) s2 += 3;
        else s3 += 4;
      }
    });
    const total = s1 + s2 + s3;
    return { s1, s2, s3, total, scaled: Math.round(total / 2) };
  };

  const pct = timeLeft / SECTION_INFO[section].duration;
  const timerColor = pct > 0.4 ? "#1a6b3c" : pct > 0.15 ? "#c47a00" : "#b81c1c";

  // ─── WELCOME SCREEN ───
  if (phase === "welcome") return (
    <div style={{ minHeight:"100vh", background:"#f7f5f0", fontFamily:"'Georgia', serif", display:"flex", alignItems:"center", justifyContent:"center", padding:"24px" }}>
      <div style={{ maxWidth:680, width:"100%" }}>
        <div style={{ background:"#1a3a5c", color:"#fff", padding:"32px 36px", borderRadius:"4px 4px 0 0" }}>
          <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:16 }}>
            <div style={{ width:56, height:56, background:"#fff", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <span style={{ fontSize:28 }}>🇷🇼</span>
            </div>
            <div>
              <div style={{ fontSize:11, letterSpacing:2, textTransform:"uppercase", opacity:0.7 }}>Republic of Rwanda</div>
              <div style={{ fontSize:13, fontWeight:"bold", letterSpacing:1 }}>MINISTRY OF PUBLIC SERVICE AND LABOUR</div>
            </div>
          </div>
          <h1 style={{ margin:0, fontSize:22, fontWeight:"bold", lineHeight:1.3 }}>School Patron — Recruitment Practice Examination</h1>
          <div style={{ marginTop:8, opacity:0.8, fontSize:14 }}>Rwanda TVET Board (RTB) • MIFOTRA Format</div>
        </div>

        <div style={{ background:"#fff", border:"1px solid #ddd", borderTop:"none", padding:"28px 36px" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:14, marginBottom:24 }}>
            <tbody>
              {[
                ["Total Questions","50 MCQ (Sections 1, 2 & 3)"],
                ["Total Marks","100 → translated to 50 marks"],
                ["Total Duration","2 hours 30 minutes"],
                ["Question Format","One best answer per question"],
              ].map(([k,v]) => (
                <tr key={k} style={{ borderBottom:"1px solid #eee" }}>
                  <td style={{ padding:"10px 0", color:"#555", width:"45%" }}>{k}</td>
                  <td style={{ padding:"10px 0", fontWeight:"bold" }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, marginBottom:28 }}>
            {[1,2,3].map(s => (
              <div key={s} style={{ background:SECTION_INFO[s].light, border:`1px solid ${SECTION_INFO[s].color}30`, borderRadius:6, padding:"14px 12px", textAlign:"center" }}>
                <div style={{ fontSize:12, fontWeight:"bold", color:SECTION_INFO[s].color, marginBottom:4 }}>{SECTION_INFO[s].label}</div>
                <div style={{ fontSize:11, color:"#444", marginBottom:4 }}>{SECTION_INFO[s].title}</div>
                <div style={{ fontSize:11, color:"#666" }}>{SECTION_INFO[s].range}</div>
                <div style={{ fontSize:11, color:"#666" }}>{fmt(SECTION_INFO[s].duration)} • {SECTION_INFO[s].marks}</div>
              </div>
            ))}
          </div>

          <div style={{ background:"#fff8e6", border:"1px solid #e0c060", borderRadius:6, padding:"14px 16px", fontSize:13, marginBottom:24 }}>
            <strong>⚠️ Instructions:</strong> Select ONE best answer per question. The timer counts down per section. Unanswered questions score zero. Results are instant upon completion.
          </div>

          <button onClick={() => setPhase("exam")} style={{ width:"100%", background:"#1a3a5c", color:"#fff", border:"none", padding:"16px", fontSize:16, fontWeight:"bold", borderRadius:6, cursor:"pointer", letterSpacing:1 }}>
            START EXAMINATION
          </button>
        </div>
      </div>
    </div>
  );

  // ─── RESULTS SCREEN ───
  if (phase === "results") {
    const r = calcResults();
    const grade = r.scaled >= 45 ? "Distinction" : r.scaled >= 35 ? "Pass" : r.scaled >= 25 ? "Borderline" : "Fail";
    const gradeColor = r.scaled >= 45 ? "#1a6b3c" : r.scaled >= 35 ? "#1a4a8a" : r.scaled >= 25 ? "#c47a00" : "#b81c1c";

    return (
      <div style={{ minHeight:"100vh", background:"#f7f5f0", fontFamily:"'Georgia', serif", padding:"24px" }}>
        <div style={{ maxWidth:720, margin:"0 auto" }}>
          <div style={{ background:"#1a3a5c", color:"#fff", padding:"24px 32px", borderRadius:"4px 4px 0 0", textAlign:"center" }}>
            <div style={{ fontSize:13, opacity:0.8, marginBottom:4 }}>Examination Complete — School Patron Practice Test</div>
            <h2 style={{ margin:0, fontSize:24 }}>Your Results</h2>
          </div>

          <div style={{ background:"#fff", border:"1px solid #ddd", borderTop:"none", padding:"32px" }}>
            {/* Score summary */}
            <div style={{ textAlign:"center", marginBottom:32, padding:"24px", background:"#f9f9f9", borderRadius:8, border:"2px solid #ddd" }}>
              <div style={{ fontSize:14, color:"#555", marginBottom:8 }}>FINAL SCORE (Translated)</div>
              <div style={{ fontSize:64, fontWeight:"bold", color:gradeColor, lineHeight:1 }}>{r.scaled}</div>
              <div style={{ fontSize:18, color:"#888" }}>/ 50</div>
              <div style={{ marginTop:12, fontSize:18, fontWeight:"bold", color:gradeColor, letterSpacing:1 }}>{grade}</div>
              <div style={{ fontSize:13, color:"#888", marginTop:4 }}>Raw score: {r.total}/100</div>
            </div>

            {/* Section breakdown */}
            <h3 style={{ fontSize:15, color:"#333", marginBottom:16, borderBottom:"2px solid #eee", paddingBottom:8 }}>Section Breakdown</h3>
            {[
              { s:1, score:r.s1, max:30, label:"Section 1 — Short Answer (Q1–30)" },
              { s:2, score:r.s2, max:30, label:"Section 2 — Analytical (Q31–40)" },
              { s:3, score:r.s3, max:40, label:"Section 3 — Case Studies (Q41–50)" },
            ].map(({ s, score, max, label }) => {
              const pct = score / max;
              return (
                <div key={s} style={{ marginBottom:16 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:6 }}>
                    <span style={{ color:"#333" }}>{label}</span>
                    <span style={{ fontWeight:"bold", color:SECTION_INFO[s].color }}>{score}/{max}</span>
                  </div>
                  <div style={{ height:10, background:"#eee", borderRadius:5, overflow:"hidden" }}>
                    <div style={{ height:"100%", width:`${pct*100}%`, background:SECTION_INFO[s].color, borderRadius:5, transition:"width 1s ease" }} />
                  </div>
                </div>
              );
            })}

            {/* Per-question review */}
            <h3 style={{ fontSize:15, color:"#333", marginTop:28, marginBottom:16, borderBottom:"2px solid #eee", paddingBottom:8 }}>Question Review</h3>
            {[1,2,3].map(s => (
              <div key={s} style={{ marginBottom:24 }}>
                <div style={{ fontSize:13, fontWeight:"bold", color:SECTION_INFO[s].color, marginBottom:10, textTransform:"uppercase", letterSpacing:1 }}>{SECTION_INFO[s].title}</div>
                {sectionQs(s).map(q => {
                  const ua = answers[q.id];
                  const correct = ua === q.ans;
                  return (
                    <div key={q.id} style={{ marginBottom:12, padding:"12px 14px", borderRadius:6, border:`1px solid ${correct ? "#b6dfc9" : "#f0c0c0"}`, background:correct ? "#f4fbf7" : "#fff8f8" }}>
                      <div style={{ display:"flex", gap:10, marginBottom:6, alignItems:"flex-start" }}>
                        <span style={{ fontSize:18, flexShrink:0 }}>{correct ? "✅" : "❌"}</span>
                        <div style={{ fontSize:13, color:"#333", fontWeight:"bold" }}>Q{q.id}. {q.q}</div>
                      </div>
                      <div style={{ fontSize:12, paddingLeft:28 }}>
                        {ua && <div style={{ color: correct ? "#1a6b3c" : "#b81c1c" }}>Your answer: <strong>{q.opts.find(o=>o.startsWith(ua))}</strong></div>}
                        {!ua && <div style={{ color:"#888" }}>Not answered</div>}
                        {!correct && <div style={{ color:"#1a6b3c", marginTop:2 }}>Correct answer: <strong>{q.opts.find(o=>o.startsWith(q.ans))}</strong></div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}

            <button onClick={() => { setPhase("welcome"); setAnswers({}); setSection(1); setQIdx(0); setFlagged({}); setTimesUsed({}); setTimeLeft(SECTION_INFO[1].duration); }}
              style={{ width:"100%", background:"#1a3a5c", color:"#fff", border:"none", padding:"14px", fontSize:15, fontWeight:"bold", borderRadius:6, cursor:"pointer", marginTop:8 }}>
              🔄 Retake Examination
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── EXAM SCREEN ───
  const qs = sectionQs(section);
  const info = SECTION_INFO[section];
  const answered = Object.keys(answers).filter(k => QUESTIONS.find(q=>q.id===parseInt(k))?.section === section).length;

  return (
    <div style={{ minHeight:"100vh", background:"#f2f0ec", fontFamily:"'Georgia', serif" }}>
      {/* Top bar */}
      <div style={{ background:info.color, color:"#fff", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:56, position:"sticky", top:0, zIndex:100 }}>
        <div style={{ fontSize:13 }}>
          <span style={{ fontWeight:"bold" }}>{info.label}: {info.title}</span>
          <span style={{ opacity:0.7, marginLeft:12, fontSize:12 }}>{info.range} • {info.marks}</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:16 }}>
          <div style={{ fontSize:12, opacity:0.8 }}>{answered}/{qs.length} answered</div>
          <div style={{ background: pct < 0.15 ? "#ff4444" : pct < 0.4 ? "#ffb700" : "rgba(255,255,255,0.2)", borderRadius:6, padding:"6px 14px", fontSize:18, fontWeight:"bold", fontFamily:"monospace", minWidth:80, textAlign:"center", animation: pct < 0.15 ? "pulse 1s infinite" : "none" }}>
            {fmt(timeLeft)}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:860, margin:"0 auto", padding:"24px 16px", display:"grid", gridTemplateColumns:"1fr 220px", gap:20 }}>
        {/* Question panel */}
        <div>
          {currentQ.caseStudy && currentQ.caseStudy !== "CASE STUDY 1 (continued)" && currentQ.caseStudy !== "CASE STUDY 2 (continued)" && (
            <div style={{ background:"#fff", border:`2px solid ${info.color}40`, borderLeft:`4px solid ${info.color}`, borderRadius:6, padding:"18px 20px", marginBottom:16, fontSize:13, lineHeight:1.8, color:"#333", whiteSpace:"pre-wrap" }}>
              {currentQ.caseStudy}
            </div>
          )}
          {(currentQ.caseStudy === "CASE STUDY 1 (continued)" || currentQ.caseStudy === "CASE STUDY 2 (continued)") && (
            <div style={{ background:info.light, border:`1px solid ${info.color}40`, borderRadius:6, padding:"10px 16px", marginBottom:16, fontSize:12, color:info.color, fontStyle:"italic" }}>
              📋 {currentQ.caseStudy} — refer to the case study above
            </div>
          )}

          <div style={{ background:"#fff", borderRadius:8, padding:"24px 28px", boxShadow:"0 1px 6px rgba(0,0,0,0.08)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <div style={{ background:info.color, color:"#fff", fontSize:12, fontWeight:"bold", padding:"3px 10px", borderRadius:12 }}>
                Q{currentQ.id} • {currentQ.marks} mark{currentQ.marks > 1 ? "s" : ""}
              </div>
              <button onClick={() => setFlagged(f => ({ ...f, [currentQ.id]: !f[currentQ.id] }))}
                style={{ background:flagged[currentQ.id] ? "#fff3cd" : "#f5f5f5", border:"1px solid #ddd", borderRadius:6, padding:"4px 12px", fontSize:12, cursor:"pointer" }}>
                {flagged[currentQ.id] ? "🚩 Flagged" : "⚑ Flag"}
              </button>
            </div>
            <p style={{ fontSize:15, color:"#222", lineHeight:1.7, margin:"0 0 20px" }}>{currentQ.q}</p>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {currentQ.opts.map(opt => {
                const letter = opt[0];
                const selected = answers[currentQ.id] === letter;
                return (
                  <label key={letter} style={{ display:"flex", alignItems:"flex-start", gap:12, padding:"12px 14px", borderRadius:6, border:`2px solid ${selected ? info.color : "#e0e0e0"}`, background:selected ? info.light : "#fff", cursor:"pointer", transition:"all 0.15s" }}>
                    <div style={{ width:22, height:22, borderRadius:"50%", border:`2px solid ${selected ? info.color : "#bbb"}`, background:selected ? info.color : "#fff", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:1 }}>
                      {selected && <div style={{ width:10, height:10, borderRadius:"50%", background:"#fff" }} />}
                    </div>
                    <input type="radio" name={`q${currentQ.id}`} value={letter} checked={selected} onChange={() => setAnswers(a => ({ ...a, [currentQ.id]: letter }))} style={{ display:"none" }} />
                    <span style={{ fontSize:14, color:"#333", lineHeight:1.6 }}>{opt}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:16, gap:12 }}>
            <button onClick={() => setQIdx(i => Math.max(0, i - 1))} disabled={qIdx === 0}
              style={{ flex:1, padding:"12px", background:"#fff", border:"1px solid #ccc", borderRadius:6, fontSize:14, cursor:qIdx===0?"not-allowed":"pointer", color:qIdx===0?"#aaa":"#333" }}>
              ← Previous
            </button>
            {qIdx < qs.length - 1 ? (
              <button onClick={() => setQIdx(i => i + 1)}
                style={{ flex:1, padding:"12px", background:info.color, color:"#fff", border:"none", borderRadius:6, fontSize:14, cursor:"pointer", fontWeight:"bold" }}>
                Next →
              </button>
            ) : (
              <button onClick={() => endSection(section + 1)}
                style={{ flex:1, padding:"12px", background: section < 3 ? "#c47a00" : "#b81c1c", color:"#fff", border:"none", borderRadius:6, fontSize:14, cursor:"pointer", fontWeight:"bold" }}>
                {section < 3 ? `Submit & Go to Section ${section + 1} →` : "Submit Exam ✓"}
              </button>
            )}
          </div>
        </div>

        {/* Sidebar: question grid */}
        <div>
          <div style={{ background:"#fff", borderRadius:8, padding:"16px", boxShadow:"0 1px 6px rgba(0,0,0,0.08)", position:"sticky", top:72 }}>
            <div style={{ fontSize:12, fontWeight:"bold", color:"#555", marginBottom:12, textTransform:"uppercase", letterSpacing:1 }}>Questions</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(5, 1fr)", gap:6, marginBottom:16 }}>
              {qs.map((q, i) => {
                const isActive = i === qIdx;
                const isAnswered = !!answers[q.id];
                const isFlagged = !!flagged[q.id];
                return (
                  <button key={q.id} onClick={() => setQIdx(i)}
                    style={{ width:"100%", aspectRatio:"1", border:`2px solid ${isActive ? info.color : isAnswered ? info.color+"80" : "#ddd"}`, borderRadius:4, fontSize:12, fontWeight:"bold", cursor:"pointer",
                      background: isActive ? info.color : isAnswered ? info.light : "#f9f9f9",
                      color: isActive ? "#fff" : isAnswered ? info.color : "#666",
                      position:"relative" }}>
                    {q.id}
                    {isFlagged && <span style={{ position:"absolute", top:-3, right:-3, fontSize:8 }}>🚩</span>}
                  </button>
                );
              })}
            </div>
            <div style={{ fontSize:11, color:"#888" }}>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4 }}>
                <div style={{ width:12, height:12, borderRadius:2, background:info.color }} /><span>Current</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4 }}>
                <div style={{ width:12, height:12, borderRadius:2, background:info.light, border:`1px solid ${info.color}80` }} /><span>Answered</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:12, height:12, borderRadius:2, background:"#f9f9f9", border:"1px solid #ddd" }} /><span>Unanswered</span>
              </div>
            </div>

            {/* Section switcher */}
            <div style={{ marginTop:16, borderTop:"1px solid #eee", paddingTop:12 }}>
              <div style={{ fontSize:11, color:"#888", marginBottom:8, textTransform:"uppercase", letterSpacing:1 }}>Sections</div>
              {[1,2,3].map(s => (
                <button key={s} onClick={() => { setSection(s); setQIdx(0); }}
                  style={{ display:"block", width:"100%", padding:"7px 10px", marginBottom:6, textAlign:"left", fontSize:12, borderRadius:5,
                    border:`1px solid ${section===s ? SECTION_INFO[s].color : "#ddd"}`,
                    background: section===s ? SECTION_INFO[s].light : "#fff",
                    color: section===s ? SECTION_INFO[s].color : "#555", cursor:"pointer", fontWeight: section===s ? "bold" : "normal" }}>
                  {SECTION_INFO[s].label}: {SECTION_INFO[s].range}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
    </div>
  );
}
