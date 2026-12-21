"use strict";
/* ============ i18n ============ */
var L = {
en:{
  welcome:"Welcome", loginSub:"Sign in to conduct or sit an online exam.",
  admin:"Admin / Teacher", student:"Student", adminLogin:"Admin login", studentLogin:"Student login",
  pin:"PIN", indexNumber:"Index number", login:"Log in", logout:"Log out",
  dashboard:"Dashboard", students:"Students", exams:"Exams", marking:"Marking", results:"Results",
  settings:"Settings & About", myExams:"My exams",
  totalStudents:"Students", totalExams:"Exams", liveNow:"Live now", upcoming:"Upcoming",
  awaitingMarking:"Awaiting marking", publishedResults:"Published results",
  recentAwaiting:"Submissions awaiting marking", viewAll:"View all", noAwaiting:"Nothing is waiting for marking. Well done!",
  addStudent:"Add student", editStudent:"Edit student", fullName:"Full name", classGrade:"Grade",
  resetPin:"Reset PIN", newPin:"New PIN", save:"Save", cancel:"Cancel", delete:"Delete", edit:"Edit",
  searchStudents:"Search by name, index, grade, batch, district or medium…", importCsv:"Import CSV", downloadTemplate:"CSV template",
  actions:"Actions", confirmDeleteStudent:"Delete this student and their submissions?",
  confirmDeleteExam:"Delete this exam, its questions and all submissions?",
  confirmDeleteQuestion:"Delete this question?", saved:"Saved.", deleted:"Deleted.",
  fillAll:"Please fill in all required fields.", indexExists:"That index number is already used by another student.",
  pinHint:"4–8 digits. The student uses this PIN with their index number to log in.",
  studentsImported:"{n} student(s) imported.", importSkipped:"{n} row(s) skipped (missing data or duplicate index).",
  noStudents:"No students yet.", noStudentsFound:"No students match your search.",
  newExam:"New exam", editExam:"Edit exam", examTitle:"Exam title", subject:"Subject",
  date:"Date", startTime:"Start time", endTime:"End time", durationMin:"Duration (minutes)",
  passMark:"Pass mark (%)", instructions:"Instructions for students", status:"Status",
  draft:"Draft", published:"Published", closed:"Closed",
  attemptsAllowed:"Attempts allowed", resultRelease:"Result release",
  releaseImmediate:"Immediately after marking", releaseTeacher:"Only when teacher publishes",
  duplicate:"Duplicate", questions:"Questions", totalMarks:"Total marks", manageQuestions:"Questions",
  copySuffix:"(Copy)", examSaved:"Exam saved.", endAfterStart:"End time must be after start time.",
  noExams:"No exams yet. Create your first exam.", minutes:"min", questionCount:"{n} question(s)",
  questionBuilder:"Question builder", addQuestion:"Add question", editQuestion:"Edit question",
  questionType:"Question type", mcq:"MCQ", structured:"Structured (typed answer)", upload:"Answer upload (photo / PDF)",
  mcqShort:"MCQ", structuredShort:"Structured", uploadShort:"Upload",
  questionText:"Question", marks:"Marks", maxMarks:"Maximum marks", options:"Options",
  optionN:"Option {n}", addOption:"Add option", removeOption:"Remove",
  correctAnswer:"Correct answer", markingGuide:"Marking guide (teacher only)",
  markingGuideHint:"Key points / model answer. Students never see this.",
  acceptedFiles:"Accepted files", imagesPdf:"Images and PDF",
  moveUp:"Move up", moveDown:"Move down", importJson:"Import questions (JSON)", jsonTemplate:"JSON template",
  noQuestions:"No questions yet. Add MCQ, structured or answer-upload questions.",
  questionSaved:"Question saved.", needTwoOptions:"An MCQ needs at least two options filled in.",
  pickCorrect:"Please select the correct answer.", marksPositive:"Marks must be greater than 0.",
  questionsImported:"{n} question(s) imported.", invalidJson:"That file is not valid question JSON.",
  submissions:"Submissions", selectExam:"Select exam", allExams:"All exams",
  submittedAt:"Submitted", statusSubmitted:"Submitted", statusPublished:"Published",
  statusInProgress:"In progress", markNow:"Mark", review:"Review",
  markingFor:"Marking — {name}", answer:"Student answer", noAnswer:"No answer given.",
  uploadedFile:"Uploaded file", openFile:"Open file", downloadFile:"Download",
  marksAwarded:"Marks awarded", outOf:"/ {n}", feedback:"Feedback to student",
  saveDraftMarking:"Save marking draft", publishResult:"Publish result",
  markingSaved:"Marking draft saved.", resultPublished:"Result published — the student can now see it.",
  mcqAuto:"Auto-marked", correct:"Correct", incorrect:"Incorrect", guideLabel:"Marking guide",
  totalScore:"Total", enterAllMarks:"Enter marks for every structured / upload question before publishing.",
  capNote:"Marks cannot exceed the maximum for the question.",
  noSubmissions:"No submissions yet.", awaitingChip:"Awaiting marking",
  rankList:"Rank list", rank:"Rank", percentage:"Percentage", grade:"Grade", pass:"Pass", fail:"Fail",
  classHighest:"Class highest", classAverage:"Class average", exportCsv:"Export CSV",
  printReport:"Print report", downloadPdf:"Download PDF", openPrintPage:"Open print page", back:"Back",
  reportFor:"Results report", generatedOn:"Generated on {d}", resultStatus:"Status",
  live:"Live", completed:"Completed", availableNow:"Available now", startExam:"Start exam",
  resumeExam:"Resume exam", viewResult:"View result", examInstructions:"Exam instructions",
  startConfirmTitle:"Start this exam?", startNow:"Start now",
  attemptInfo:"Attempt {a} of {b}", oneAttemptNote:"You have only one attempt. The timer starts when you begin and the exam auto-submits when time ends.",
  notYetOpen:"This exam has not opened yet.", examClosedMsg:"This exam is closed.",
  attemptsUsed:"You have used all your attempts for this exam.",
  noUpcoming:"No upcoming exams.", noLive:"No exams are open right now.", noCompleted:"No completed exams yet.",
  questionOf:"Question {a} of {b}", previous:"Previous", next:"Next", flagReview:"Flag for review",
  flagged:"Flagged", answered:"Answered", unanswered:"Unanswered", current:"Current",
  progress:"{a} of {b} answered", timeLeft:"Time left", submitExam:"Submit exam",
  submitConfirmTitle:"Submit your exam?",
  submitConfirmBody:"You answered {a} of {b} question(s). {u} question(s) are still unanswered. You cannot change answers after submitting.",
  confirmSubmit:"Yes, submit", keepWorking:"Keep working",
  typeAnswerHere:"Type your answer here…", uploadAnswer:"Upload your answer",
  uploadHint:"Take a clear photo of your handwritten answer, or upload a PDF. Maximum file size 2 MB.",
  chooseFile:"Choose photo / PDF", replaceFile:"Replace file", removeFile:"Remove file",
  fileTooLarge:"That file is larger than 2 MB. Please upload a smaller photo or PDF.",
  invalidFileType:"Only image files and PDFs are accepted.",
  autosaved:"Answers save automatically on this device.",
  tabWarnings:"Tab switches: {n}", tabWarningNote:"Leaving this tab is recorded as a warning for your teacher. This is a deterrent only, not secure anti-cheating.",
  timeUp:"Time is up — your exam was submitted automatically.",
  submittedOk:"Exam submitted successfully.", awaitingMarkingMsg:"Your structured / uploaded answers are awaiting teacher marking.",
  mcqScore:"MCQ score", yourResult:"Your result", breakdown:"Mark breakdown",
  teacherFeedback:"Teacher feedback", notPublishedYet:"Your final result has not been published yet.",
  scoreLabel:"Score", close:"Close", yesDelete:"Yes, delete", remove:"Remove",
  settingsTitle:"Settings & About", changeAdminPin:"Change Admin PIN", currentPin:"Current PIN", newAdminPin:"New Admin PIN",
  changePin:"Change PIN", pinChanged:"Admin PIN changed.", wrongCurrentPin:"Current PIN is incorrect.",
  language:"Language",
  invalidAdminPin:"Incorrect Admin PIN.", studentNotFound:"No student found with that index number.",
  wrongStudentPin:"Incorrect PIN for that index number.",
  hello:"Hello, {name}", startsAt:"Starts", endsAt:"Ends", passMarkShort:"Pass mark",
  releaseShort:"Results", examWord:"Exam", classLabel:"Class",
  printBlocked:"The print page could not open in this app frame. Use Download PDF, or print this preview from your browser.",
  pdfReady:"PDF downloaded.", csvReady:"CSV downloaded.", templateReady:"Template downloaded.",
  allMcqAuto:"All questions were auto-marked.",
  durationHint:"Countdown given to the student once they start.",
  windowHint:"Students can start only between the start and end time on this date.",
  structuredHint:"Student types the answer. You mark it manually.",
  uploadTypeHint:"Student uploads a photo or PDF of a handwritten answer. You mark it manually.",
  mcqHint:"Auto-marked as soon as the student submits.",
  awaitingCount:"{n} awaiting marking", publishedCount:"{n} published",
  yourAnswer:"Your answer", correctOption:"Correct answer",
  warnSwitch:"Warning: leaving the exam tab was recorded for your teacher.",
  resultFor:"Result — {name}", examDetails:"Exam details",
  questionBank:"Question bank",
  monitor:"Live monitor",
  leaderboard:"Leaderboard",
  notices:"Announcements",
  myProgress:"My progress",
  progressLbl:"Progress",
  analysis:"Analysis",
  payments:"Payments",
  register:"Register",
  bankSub:"Save questions by subject, topic and difficulty, then reuse them in any exam.",
  addBankQuestion:"Add bank question",
  editBankQuestion:"Edit bank question",
  saveToBank:"Save to bank",
  addToExam:"Add to exam",
  fromBank:"From question bank",
  randomDraw:"Random draw from bank",
  topic:"Topic",
  difficulty:"Difficulty",
  easy:"Easy",
  medium:"Medium",
  hard:"Hard",
  allSubjects:"All subjects",
  allTopics:"All topics",
  allDifficulties:"All difficulties",
  allTypes:"All types",
  searchBank:"Search bank questions…",
  noBank:"No bank questions match. Add one or change the filters.",
  bankSaved:"Saved to question bank.",
  addedToExam:"Question added to the exam (a copy).",
  drawCount:"How many questions",
  drawQuestions:"Draw questions",
  drawnMsg:"{n} question(s) drawn from the bank into this exam.",
  chooseExam:"Choose exam",
  confirmDeleteBank:"Delete this bank question? Exams that already copied it keep their copy.",
  excelImport:"Import Excel / CSV",
  excelTemplate:"Excel template (.xlsx)",
  csvTemplateQ:"CSV template",
  importPreview:"Import preview — check before importing",
  importConfirm:"Import valid rows",
  rowsValid:"{n} valid row(s)",
  rowsInvalid:"{n} row(s) with errors — they will not be imported",
  rowLabel:"Row",
  excelHint:"Columns: type, question, marks, option1–option6, correct (A/B/C… or 1/2/3), guide, topic, difficulty, section, negative, model, accepted, pairs. Types: mcq, multi, truefalse, fillblank, matching, structured, upload.",
  importReadFail:"That file could not be read as Excel/CSV. Please use the template.",
  multi:"Multiple-correct (choose all correct)",
  multiShort:"Multi-correct",
  truefalse:"True / False",
  truefalseShort:"True/False",
  fillblank:"Fill in the blank",
  fillblankShort:"Fill blank",
  matching:"Matching pairs",
  matchingShort:"Matching",
  trueWord:"True",
  falseWord:"False",
  acceptedAnswers:"Accepted answers (one per line)",
  acceptedHint:"Student typing is matched without capital/small letter difference.",
  pairs:"Matching pairs",
  pairLeft:"Left item",
  pairRight:"Correct match",
  addPair:"Add pair",
  correctOptions:"Tick every correct option",
  negativeMarks:"Negative marks for a wrong answer",
  negativeHint:"0 = no deduction. Blank answers never lose marks.",
  negativeNote:"Wrong objective answers lose {n} mark(s). Blank answers lose nothing.",
  multiRule:"Multiple-correct scoring: marks × (correct picks − wrong picks) ÷ total correct, minimum 0. No correct pick with wrong picks counts as a wrong answer.",
  selectAllCorrect:"Select all correct answers.",
  matchSelect:"— choose match —",
  needCorrectMulti:"Tick at least one correct option.",
  needAccepted:"Enter at least one accepted answer.",
  needPairs:"Enter at least two complete matching pairs.",
  sections:"Sections (Part A / B / C)",
  sectionTitle:"Section title",
  sectionInstructions:"Section instructions",
  optionalCount:"Answer any (0 = answer all)",
  optionalHint:"If a section has 5 questions and you enter 3, students answer any 3. The best 3 scores count.",
  addSection:"Add section",
  noSection:"No section",
  answerAny:"Answer any {k} of {n} questions. Your best {k} scores in this section count.",
  optionalWarn:"You have answered more than {k} in this section. Only your best {k} scores will count.",
  bestCountNote:"Optional section: best {k} of {n} question scores count toward the total.",
  sectionSubtotal:"Section subtotal",
  questionImage:"Question image / diagram",
  addImage:"Add image",
  replaceImage:"Replace image",
  removeImage:"Remove image",
  paperPdf:"Question-paper PDF",
  paperEnable:"Let students open the question-paper PDF during the exam",
  viewPaper:"Open question paper",
  paperTooLarge:"That PDF is larger than 3 MB and cannot be stored on this device.",
  shuffleQuestions:"Shuffle question order per student (within each section)",
  shuffleOptions:"Shuffle answer options per student",
  accessCode:"Exam access code (optional)",
  accessCodeHint:"Students must type this code to start. Leave blank for no code. Students never see the code itself.",
  enterAccessCode:"Enter the exam access code given by your teacher",
  wrongAccessCode:"That access code is incorrect. Check with your teacher and try again.",
  targetClasses:"Target classes (comma separated, blank = all)",
  targetBatches:"Target batches (comma separated, blank = all)",
  targetStudents:"Or select specific students",
  targetHint:"Only targeted students see this exam. Leave everything blank to show it to all students.",
  batch:"Batch",
  registerTitle:"Student registration",
  registerSub:"Fill this form. Your teacher will approve it and give you an index number and PIN.",
  school:"School",
  district:"District",
  gradeLabel:"Grade", selectGrade:"Select grade", selectBatch:"Select batch",
  selectDistrict:"Select district", allGrades:"All grades",
  allDistricts:"All districts",
  medium:"Medium", selectMedium:"Select medium", allMediums:"All mediums",
  targetMedium:"Target medium",
  targetMediumHint:"All mediums = every student. Or select one or more mediums — only students registered in those mediums can see and start this.",
  notForYourMedium:"This is for a different medium. Check with your teacher.",
  completeProfile:"Complete your profile",
  completeProfileSub:"Please select your grade, batch, district and medium. This is needed once, so you see the right exams for your medium. Your index number, PIN and results stay the same.",
  profileBanner:"Please complete your profile (grade, batch, district, medium) to start new exams and the Daily Quiz.",
  completeNow:"Complete now", doLater:"Do later",
  profileSaved:"Profile saved. Thank you!",
  mediumTamil:"Tamil", mediumSinhala:"Sinhala", mediumEnglish:"English",
  chooseGradeBatchDistrict:"Please select the grade, batch, district and medium.",
  legacyValue:"Current: {v} — please select",
  city:"City",
  phone:"Phone / WhatsApp",
  submitRegistration:"Submit registration",
  regReceived:"Registration received. Wait for your teacher to approve it and give your index number and PIN.",
  pendingRegistrations:"Pending registrations",
  approve:"Approve",
  reject:"Reject",
  duplicatePhone:"That phone number is already registered. Please check with your teacher.",
  regApprovedInfo:"Approved. Give this student privately — Index: {index} · PIN: {pin}",
  noRegistrations:"No pending registrations.",
  liveMonitor:"Live exam monitor",
  notStarted:"Not started",
  inProgressLbl:"In progress",
  answeredCount:"Answered",
  timeUsed:"Time used",
  extendTime:"Extend +10 min",
  reopenAttempt:"Reopen attempt",
  resetAttempt:"Reset attempt",
  confirmReopen:"Reopen this attempt? The student can continue answering with 10 extra minutes.",
  confirmResetAttempt:"Reset this attempt? The student's answers for this attempt will be deleted and they can start again.",
  warningsLbl:"Warnings",
  paymentStatus:"Payment",
  monitorHint:"This list refreshes itself every few seconds. It shows students on this device only.",
  timeExtended:"Time extended by 10 minutes.",
  antiCheat:"Anti-cheat deterrents (optional)",
  fullscreenOpt:"Ask for fullscreen when the exam starts",
  blockCopyOpt:"Block copy / cut / right-click inside the exam",
  watermarkOpt:"Moving watermark with student name, index and time",
  autoSubmitAfter:"Auto-submit after this many warnings (0 = never)",
  deterrentNote:"These are deterrents only, not secure anti-cheating. Real proctoring needs a backend.",
  copyBlocked:"Copying is blocked during this exam. Warning recorded.",
  autoSubmittedWarnings:"Too many warnings — your exam was submitted automatically.",
  addPages:"Add answer pages (photos)",
  cameraCapture:"Take photo with camera",
  pageLabel:"Page {n}",
  pagesCount:"{n} page(s) · {size}",
  compressNote:"Large photos are shrunk automatically before saving, to save device storage.",
  rubric:"Marking rubric",
  rubricLabel:"Criterion",
  rubricPoints:"Points",
  addRubric:"Add criterion",
  commentBank:"Comment bank",
  addComment:"Add comment",
  insertComment:"Insert into feedback",
  commentText:"Ready comment",
  annotate:"Draw on answer",
  saveAnnotation:"Save drawing",
  clearAnnotation:"Clear drawing",
  undo:"Undo",
  annotatedAnswer:"Teacher's marked answer",
  drawHint:"Draw ticks, circles or notes on the student's page with mouse or finger, then Save drawing.",
  annotationSaved:"Drawing saved with the marking.",
  showAnnotations:"Show drawn-on answers to students after publishing",
  modelAnswer:"Model answer / explanation",
  modelHint:"Students see this only after you release model answers and their result is published.",
  modelAnswersRelease:"Release model answers",
  modelAnswersHide:"Hide model answers",
  modelAnswersReleasedMsg:"Model answers released to students with published results.",
  questionAnalysis:"Question analysis",
  attemptsLbl:"Attempts",
  avgScore:"Average score",
  pctCorrect:"% full marks",
  hardest:"Hardest question",
  easiest:"Easiest question",
  optionDistribution:"Option choices",
  topicPerformance:"Topic performance",
  noAnalysis:"No submitted attempts yet, so there is nothing to analyse.",
  averageLbl:"Average",
  bestLbl:"Best",
  rankTrend:"Rank in each exam",
  weakTopics:"Weak topics (below 50%)",
  examsAttempted:"Exams with published results",
  noProgress:"No published results yet. Progress appears after results are published.",
  noWeakTopics:"No weak topics. Keep it up!",
  announcements:"Announcements",
  newAnnouncement:"New announcement",
  announcementTitle:"Title",
  announcementBody:"Message",
  targetAll:"All students",
  targetBatch:"One batch",
  targetClass:"One class",
  targetExam:"Students of one exam",
  targetValue:"Batch / class name",
  whatsappTemplate:"WhatsApp reminder text",
  copyText:"Copy text",
  copied:"Copied. Paste it into WhatsApp.",
  openWhatsapp:"Open WhatsApp",
  whatsappNote:"Automatic WhatsApp sending needs a backend. Copy the text or open WhatsApp and send it yourself.",
  startsIn:"Next exam starts in {time} — {title}",
  noAnnouncements:"No announcements yet.",
  confirmDeleteAnnouncement:"Delete this announcement?",
  fee:"Exam fee (LKR, 0 = free)",
  paymentInstructions:"Payment instructions (bank details etc.)",
  payExam:"Pay / upload proof",
  uploadProof:"Upload payment proof (photo / PDF)",
  proofPending:"Payment proof awaiting approval",
  proofApproved:"Payment approved",
  proofRejected:"Payment rejected — upload a new proof",
  lockedPaid:"This is a paid exam. It unlocks after your payment proof is approved.",
  freeExam:"Free",
  noPayments:"No payment proofs waiting.",
  submitProof:"Submit proof",
  proofSubmitted:"Payment proof submitted. Wait for teacher approval.",
  leaderboardTitle:"Leaderboard & ranks",
  perExam:"Per exam",
  overall:"Overall (all published exams)",
  tieRule:"Ties share the same rank (1, 2, 2, 4). Only published results count; awaiting-marking submissions are excluded.",
  leaderboardHidden:"The leaderboard is not visible to students right now.",
  showToStudents:"Visible to students",
  hideFromStudents:"Hidden from students",
  overallVisible:"Overall leaderboard visible to students",
  allClasses:"All grades",
  allBatches:"All batches",
  yourPosition:"Your position: rank {r} of {n}",
  averagePct:"Average %",
  noLeaderboard:"No published results yet, so the leaderboard is empty.",
  awaitingExcluded:"{n} submission(s) awaiting marking are not counted yet.",
  scope:"Scope",
  allWord:"All",
  viewWord:"View",
  pendingPayments:"Payments awaiting approval",
  pendingRegs:"Registrations awaiting approval",
  objectiveAuto:"Auto-marked objective questions",
  yourPick:"Your answer",
  countedNote:"Counted in total",
  notCountedNote:"Not counted (optional section)"
},
ta:{
  welcome:"வரவேற்கிறோம்", loginSub:"நிகழ்நிலைப் பரீட்சையை நடாத்த அல்லது எழுத உள்நுழையவும்.",
  admin:"நிர்வாகி / ஆசிரியர்", student:"மாணவர்", adminLogin:"நிர்வாகி உள்நுழைவு", studentLogin:"மாணவர் உள்நுழைவு",
  pin:"PIN இலக்கம்", indexNumber:"சுட்டெண்", login:"உள்நுழைக", logout:"வெளியேறுக",
  dashboard:"முகப்புப் பலகை", students:"மாணவர்கள்", exams:"பரீட்சைகள்", marking:"மதிப்பீடு", results:"முடிவுகள்",
  settings:"அமைப்புகள் & விபரம்", myExams:"எனது பரீட்சைகள்",
  totalStudents:"மாணவர்கள்", totalExams:"பரீட்சைகள்", liveNow:"தற்போது நடைபெறுபவை", upcoming:"வரவிருப்பவை",
  awaitingMarking:"மதிப்பீட்டுக்காகக் காத்திருப்பவை", publishedResults:"வெளியிடப்பட்ட முடிவுகள்",
  recentAwaiting:"மதிப்பீட்டுக்காகக் காத்திருக்கும் சமர்ப்பிப்புகள்", viewAll:"அனைத்தையும் பார்க்க", noAwaiting:"மதிப்பீட்டுக்காக எதுவும் காத்திருக்கவில்லை. நன்று!",
  addStudent:"மாணவரைச் சேர்க்க", editStudent:"மாணவர் விபரத்தை மாற்றுக", fullName:"முழுப் பெயர்", classGrade:"தரம்",
  resetPin:"PIN ஐ மீட்டமைக்க", newPin:"புதிய PIN", save:"சேமிக்க", cancel:"இரத்துச் செய்க", delete:"நீக்குக", edit:"மாற்றுக",
  searchStudents:"பெயர், சுட்டெண், தரம், குழு, மாவட்டம் அல்லது மொழி மூலத்தால் தேடுக…", importCsv:"CSV இறக்குமதி", downloadTemplate:"CSV கோப்பு வடிவம்",
  actions:"செயல்கள்", confirmDeleteStudent:"இந்த மாணவரையும் அவரது சமர்ப்பிப்புகளையும் நீக்கவா?",
  confirmDeleteExam:"இந்தப் பரீட்சையையும் அதன் வினாக்களையும் அனைத்துச் சமர்ப்பிப்புகளையும் நீக்கவா?",
  confirmDeleteQuestion:"இந்த வினாவை நீக்கவா?", saved:"சேமிக்கப்பட்டது.", deleted:"நீக்கப்பட்டது.",
  fillAll:"தேவையான அனைத்து விபரங்களையும் நிரப்பவும்.", indexExists:"அந்தச் சுட்டெண் ஏற்கனவே வேறொரு மாணவரால் பயன்படுத்தப்படுகிறது.",
  pinHint:"4–8 இலக்கங்கள். மாணவர் சுட்டெண்ணுடன் இந்த PIN ஐப் பயன்படுத்தி உள்நுழைவார்.",
  studentsImported:"{n} மாணவர்(கள்) இறக்குமதி செய்யப்பட்டனர்.", importSkipped:"{n} வரிசை(கள்) தவிர்க்கப்பட்டன (விபரம் இல்லை அல்லது சுட்டெண் மீண்டும் வந்துள்ளது).",
  noStudents:"இன்னும் மாணவர்கள் இல்லை.", noStudentsFound:"உங்கள் தேடலுக்குப் பொருந்தும் மாணவர்கள் இல்லை.",
  newExam:"புதிய பரீட்சை", editExam:"பரீட்சையை மாற்றுக", examTitle:"பரீட்சையின் தலைப்பு", subject:"பாடம்",
  date:"திகதி", startTime:"ஆரம்ப நேரம்", endTime:"முடிவு நேரம்", durationMin:"கால அளவு (நிமிடங்கள்)",
  passMark:"சித்திப் புள்ளி (%)", instructions:"மாணவர்களுக்கான அறிவுறுத்தல்கள்", status:"நிலை",
  draft:"வரைவு", published:"வெளியிடப்பட்டது", closed:"மூடப்பட்டது",
  attemptsAllowed:"அனுமதிக்கப்படும் முயற்சிகள்", resultRelease:"முடிவு வெளியீடு",
  releaseImmediate:"மதிப்பீட்டின் பின் உடனடியாக", releaseTeacher:"ஆசிரியர் வெளியிடும் போது மட்டும்",
  duplicate:"பிரதி எடுக்க", questions:"வினாக்கள்", totalMarks:"மொத்தப் புள்ளிகள்", manageQuestions:"வினாக்கள்",
  copySuffix:"(பிரதி)", examSaved:"பரீட்சை சேமிக்கப்பட்டது.", endAfterStart:"முடிவு நேரம் ஆரம்ப நேரத்திற்குப் பின் இருக்க வேண்டும்.",
  noExams:"இன்னும் பரீட்சைகள் இல்லை. உங்கள் முதல் பரீட்சையை உருவாக்கவும்.", minutes:"நிமி", questionCount:"{n} வினா(க்கள்)",
  questionBuilder:"வினா உருவாக்கம்", addQuestion:"வினாவைச் சேர்க்க", editQuestion:"வினாவை மாற்றுக",
  questionType:"வினா வகை", mcq:"பல்தேர்வு வினா (MCQ)", structured:"கட்டமைப்பு வினா (தட்டச்சு விடை)", upload:"விடை பதிவேற்றம் (புகைப்படம் / PDF)",
  mcqShort:"MCQ", structuredShort:"கட்டமைப்பு", uploadShort:"பதிவேற்றம்",
  questionText:"வினா", marks:"புள்ளிகள்", maxMarks:"உச்சப் புள்ளிகள்", options:"தெரிவுகள்",
  optionN:"தெரிவு {n}", addOption:"தெரிவைச் சேர்க்க", removeOption:"நீக்குக",
  correctAnswer:"சரியான விடை", markingGuide:"மதிப்பீட்டு வழிகாட்டி (ஆசிரியருக்கு மட்டும்)",
  markingGuideHint:"முக்கிய புள்ளிகள் / மாதிரி விடை. மாணவர்கள் இதை ஒருபோதும் பார்க்க மாட்டார்கள்.",
  acceptedFiles:"ஏற்கப்படும் கோப்புகள்", imagesPdf:"படங்கள் மற்றும் PDF",
  moveUp:"மேலே நகர்த்துக", moveDown:"கீழே நகர்த்துக", importJson:"வினாக்களை இறக்குமதி செய்க (JSON)", jsonTemplate:"JSON கோப்பு வடிவம்",
  noQuestions:"இன்னும் வினாக்கள் இல்லை. MCQ, கட்டமைப்பு அல்லது விடை பதிவேற்ற வினாக்களைச் சேர்க்கவும்.",
  questionSaved:"வினா சேமிக்கப்பட்டது.", needTwoOptions:"MCQ வினாவுக்குக் குறைந்தது இரண்டு தெரிவுகள் நிரப்பப்பட வேண்டும்.",
  pickCorrect:"சரியான விடையைத் தெரிவு செய்யவும்.", marksPositive:"புள்ளிகள் 0 இலும் அதிகமாக இருக்க வேண்டும்.",
  questionsImported:"{n} வினா(க்கள்) இறக்குமதி செய்யப்பட்டன.", invalidJson:"அந்தக் கோப்பு சரியான வினா JSON அல்ல.",
  submissions:"சமர்ப்பிப்புகள்", selectExam:"பரீட்சையைத் தெரிவு செய்க", allExams:"அனைத்துப் பரீட்சைகளும்",
  submittedAt:"சமர்ப்பிக்கப்பட்டது", statusSubmitted:"சமர்ப்பிக்கப்பட்டது", statusPublished:"வெளியிடப்பட்டது",
  statusInProgress:"நடைபெறுகிறது", markNow:"மதிப்பிடுக", review:"மீளாய்வு",
  markingFor:"மதிப்பீடு — {name}", answer:"மாணவரின் விடை", noAnswer:"விடை அளிக்கப்படவில்லை.",
  uploadedFile:"பதிவேற்றப்பட்ட கோப்பு", openFile:"கோப்பைத் திறக்க", downloadFile:"பதிவிறக்குக",
  marksAwarded:"வழங்கப்பட்ட புள்ளிகள்", outOf:"/ {n}", feedback:"மாணவருக்கான கருத்து",
  saveDraftMarking:"மதிப்பீட்டு வரைவைச் சேமிக்க", publishResult:"முடிவை வெளியிடுக",
  markingSaved:"மதிப்பீட்டு வரைவு சேமிக்கப்பட்டது.", resultPublished:"முடிவு வெளியிடப்பட்டது — மாணவர் இப்போது அதைப் பார்க்கலாம்.",
  mcqAuto:"தானாக மதிப்பிடப்பட்டது", correct:"சரி", incorrect:"தவறு", guideLabel:"மதிப்பீட்டு வழிகாட்டி",
  totalScore:"மொத்தம்", enterAllMarks:"வெளியிடுவதற்கு முன் ஒவ்வொரு கட்டமைப்பு / பதிவேற்ற வினாவுக்கும் புள்ளிகளை இடவும்.",
  capNote:"புள்ளிகள் வினாவின் உச்சப் புள்ளிகளை விட அதிகமாக இருக்க முடியாது.",
  noSubmissions:"இன்னும் சமர்ப்பிப்புகள் இல்லை.", awaitingChip:"மதிப்பீட்டுக்காகக் காத்திருக்கிறது",
  rankList:"தரவரிசைப் பட்டியல்", rank:"தரவரிசை", percentage:"சதவீதம்", grade:"தரம் (Grade)", pass:"சித்தி", fail:"சித்தியடையவில்லை",
  classHighest:"வகுப்பின் உயர்ந்த புள்ளி", classAverage:"வகுப்புச் சராசரி", exportCsv:"CSV ஏற்றுமதி",
  printReport:"அறிக்கையை அச்சிடுக", downloadPdf:"PDF பதிவிறக்குக", openPrintPage:"அச்சுப் பக்கத்தைத் திறக்க", back:"பின்செல்க",
  reportFor:"முடிவுகள் அறிக்கை", generatedOn:"{d} அன்று உருவாக்கப்பட்டது", resultStatus:"நிலை",
  live:"நடைபெறுகிறது", completed:"நிறைவடைந்தவை", availableNow:"இப்போது கிடைக்கிறது", startExam:"பரீட்சையை ஆரம்பிக்க",
  resumeExam:"பரீட்சையைத் தொடர்க", viewResult:"முடிவைப் பார்க்க", examInstructions:"பரீட்சை அறிவுறுத்தல்கள்",
  startConfirmTitle:"இந்தப் பரீட்சையை ஆரம்பிக்கவா?", startNow:"இப்போது ஆரம்பிக்க",
  attemptInfo:"முயற்சி {a} / {b}", oneAttemptNote:"உங்களுக்கு ஒரே ஒரு முயற்சி மட்டுமே உண்டு. நீங்கள் ஆரம்பிக்கும் போது நேரம் தொடங்கும்; நேரம் முடிந்ததும் பரீட்சை தானாகச் சமர்ப்பிக்கப்படும்.",
  notYetOpen:"இந்தப் பரீட்சை இன்னும் திறக்கப்படவில்லை.", examClosedMsg:"இந்தப் பரீட்சை மூடப்பட்டுள்ளது.",
  attemptsUsed:"இந்தப் பரீட்சைக்கான உங்கள் அனைத்து முயற்சிகளையும் பயன்படுத்திவிட்டீர்கள்.",
  noUpcoming:"வரவிருக்கும் பரீட்சைகள் இல்லை.", noLive:"தற்போது எந்தப் பரீட்சையும் திறந்திருக்கவில்லை.", noCompleted:"நிறைவடைந்த பரீட்சைகள் இன்னும் இல்லை.",
  questionOf:"வினா {a} / {b}", previous:"முந்தையது", next:"அடுத்தது", flagReview:"மீளாய்வுக்குக் குறிக்க",
  flagged:"குறிக்கப்பட்டது", answered:"விடையளிக்கப்பட்டது", unanswered:"விடையளிக்கப்படவில்லை", current:"தற்போதையது",
  progress:"{b} இல் {a} விடையளிக்கப்பட்டது", timeLeft:"மீதமுள்ள நேரம்", submitExam:"பரீட்சையைச் சமர்ப்பிக்க",
  submitConfirmTitle:"உங்கள் பரீட்சையைச் சமர்ப்பிக்கவா?",
  submitConfirmBody:"நீங்கள் {b} வினா(க்களில்) {a} வினாவுக்கு விடையளித்துள்ளீர்கள். {u} வினா(க்கள்) இன்னும் விடையளிக்கப்படவில்லை. சமர்ப்பித்த பின் விடைகளை மாற்ற முடியாது.",
  confirmSubmit:"ஆம், சமர்ப்பிக்க", keepWorking:"தொடர்ந்து எழுதுக",
  typeAnswerHere:"உங்கள் விடையை இங்கே தட்டச்சு செய்க…", uploadAnswer:"உங்கள் விடையைப் பதிவேற்றுக",
  uploadHint:"உங்கள் கையெழுத்து விடையின் தெளிவான புகைப்படத்தை எடுக்கவும் அல்லது PDF ஐப் பதிவேற்றவும். உச்சக் கோப்பு அளவு 2 MB.",
  chooseFile:"புகைப்படம் / PDF ஐத் தெரிவு செய்க", replaceFile:"கோப்பை மாற்றுக", removeFile:"கோப்பை நீக்குக",
  fileTooLarge:"அந்தக் கோப்பு 2 MB இலும் பெரியது. சிறிய புகைப்படத்தை அல்லது PDF ஐப் பதிவேற்றவும்.",
  invalidFileType:"படக் கோப்புகளும் PDF களும் மட்டுமே ஏற்கப்படும்.",
  autosaved:"விடைகள் இந்தச் சாதனத்தில் தானாகச் சேமிக்கப்படும்.",
  tabWarnings:"தாவல் மாற்றங்கள்: {n}", tabWarningNote:"இந்தத் தாவலை விட்டுச் செல்வது உங்கள் ஆசிரியருக்கான எச்சரிக்கையாகப் பதிவு செய்யப்படும். இது ஒரு தடுப்பு மட்டுமே; பாதுகாப்பான ஏமாற்றுத் தடுப்பு அல்ல.",
  timeUp:"நேரம் முடிந்தது — உங்கள் பரீட்சை தானாகச் சமர்ப்பிக்கப்பட்டது.",
  submittedOk:"பரீட்சை வெற்றிகரமாகச் சமர்ப்பிக்கப்பட்டது.", awaitingMarkingMsg:"உங்கள் கட்டமைப்பு / பதிவேற்ற விடைகள் ஆசிரியர் மதிப்பீட்டுக்காகக் காத்திருக்கின்றன.",
  mcqScore:"MCQ புள்ளிகள்", yourResult:"உங்கள் முடிவு", breakdown:"புள்ளி விபரம்",
  teacherFeedback:"ஆசிரியரின் கருத்து", notPublishedYet:"உங்கள் இறுதி முடிவு இன்னும் வெளியிடப்படவில்லை.",
  scoreLabel:"புள்ளிகள்", close:"மூடுக", yesDelete:"ஆம், நீக்குக", remove:"நீக்குக",
  settingsTitle:"அமைப்புகள் & விபரம்", changeAdminPin:"நிர்வாகி PIN ஐ மாற்றுக", currentPin:"தற்போதைய PIN", newAdminPin:"புதிய நிர்வாகி PIN",
  changePin:"PIN ஐ மாற்றுக", pinChanged:"நிர்வாகி PIN மாற்றப்பட்டது.", wrongCurrentPin:"தற்போதைய PIN தவறானது.",
  language:"மொழி",
  invalidAdminPin:"தவறான நிர்வாகி PIN.", studentNotFound:"அந்தச் சுட்டெண்ணுடன் மாணவர் எவரும் இல்லை.",
  wrongStudentPin:"அந்தச் சுட்டெண்ணுக்கான PIN தவறானது.",
  hello:"வணக்கம், {name}", startsAt:"ஆரம்பம்", endsAt:"முடிவு", passMarkShort:"சித்திப் புள்ளி",
  releaseShort:"முடிவுகள்", examWord:"பரீட்சை", classLabel:"வகுப்பு",
  printBlocked:"இந்தச் செயலிச் சட்டத்திற்குள் அச்சுப் பக்கத்தைத் திறக்க முடியவில்லை. PDF ஐப் பதிவிறக்கவும் அல்லது இந்த முன்னோட்டத்தை உங்கள் உலாவியிலிருந்து அச்சிடவும்.",
  pdfReady:"PDF பதிவிறக்கப்பட்டது.", csvReady:"CSV பதிவிறக்கப்பட்டது.", templateReady:"கோப்பு வடிவம் பதிவிறக்கப்பட்டது.",
  allMcqAuto:"அனைத்து வினாக்களும் தானாக மதிப்பிடப்பட்டன.",
  durationHint:"மாணவர் ஆரம்பித்ததும் வழங்கப்படும் எண்ணிக்கை நேரம்.",
  windowHint:"மாணவர்கள் இந்தத் திகதியில் ஆரம்ப மற்றும் முடிவு நேரத்திற்கு இடையில் மட்டுமே ஆரம்பிக்கலாம்.",
  structuredHint:"மாணவர் விடையைத் தட்டச்சு செய்வார். நீங்கள் கையால் மதிப்பிடுவீர்கள்.",
  uploadTypeHint:"மாணவர் கையெழுத்து விடையின் புகைப்படத்தை அல்லது PDF ஐப் பதிவேற்றுவார். நீங்கள் கையால் மதிப்பிடுவீர்கள்.",
  mcqHint:"மாணவர் சமர்ப்பித்தவுடன் தானாக மதிப்பிடப்படும்.",
  awaitingCount:"{n} மதிப்பீட்டுக்காகக் காத்திருக்கிறது", publishedCount:"{n} வெளியிடப்பட்டது",
  yourAnswer:"உங்கள் விடை", correctOption:"சரியான விடை",
  warnSwitch:"எச்சரிக்கை: பரீட்சைத் தாவலை விட்டுச் சென்றது உங்கள் ஆசிரியருக்காகப் பதிவு செய்யப்பட்டது.",
  resultFor:"முடிவு — {name}", examDetails:"பரீட்சை விபரங்கள்",
  questionBank:"வினா வங்கி",
  monitor:"நேரடி கண்காணிப்பு",
  leaderboard:"முன்னணிப் பட்டியல்",
  notices:"அறிவிப்புகள்",
  myProgress:"எனது முன்னேற்றம்",
  progressLbl:"முன்னேற்றம்",
  analysis:"பகுப்பாய்வு",
  payments:"கட்டணங்கள்",
  register:"பதிவு செய்க",
  bankSub:"பாடம், தலைப்பு மற்றும் கடினத்தன்மையின் அடிப்படையில் வினாக்களைச் சேமித்து, எந்தப் பரீட்சையிலும் மீண்டும் பயன்படுத்தவும்.",
  addBankQuestion:"வங்கி வினாவைச் சேர்க்க",
  editBankQuestion:"வங்கி வினாவை மாற்றுக",
  saveToBank:"வங்கியில் சேமிக்க",
  addToExam:"பரீட்சையில் சேர்க்க",
  fromBank:"வினா வங்கியிலிருந்து",
  randomDraw:"வங்கியிலிருந்து சீரற்ற தெரிவு",
  topic:"தலைப்பு",
  difficulty:"கடினத்தன்மை",
  easy:"இலகு",
  medium:"நடுத்தரம்",
  hard:"கடினம்",
  allSubjects:"அனைத்துப் பாடங்களும்",
  allTopics:"அனைத்துத் தலைப்புகளும்",
  allDifficulties:"அனைத்துக் கடினத்தன்மைகளும்",
  allTypes:"அனைத்து வகைகளும்",
  searchBank:"வங்கி வினாக்களைத் தேடுக…",
  noBank:"பொருந்தும் வங்கி வினாக்கள் இல்லை. ஒன்றைச் சேர்க்கவும் அல்லது வடிகட்டிகளை மாற்றவும்.",
  bankSaved:"வினா வங்கியில் சேமிக்கப்பட்டது.",
  addedToExam:"வினா பரீட்சையில் சேர்க்கப்பட்டது (பிரதி).",
  drawCount:"எத்தனை வினாக்கள்",
  drawQuestions:"வினாக்களைத் தெரிவு செய்க",
  drawnMsg:"{n} வினா(க்கள்) வங்கியிலிருந்து இந்தப் பரீட்சைக்குத் தெரிவு செய்யப்பட்டன.",
  chooseExam:"பரீட்சையைத் தெரிவு செய்க",
  confirmDeleteBank:"இந்த வங்கி வினாவை நீக்கவா? ஏற்கனவே பிரதி எடுத்த பரீட்சைகள் தமது பிரதியை வைத்திருக்கும்.",
  excelImport:"Excel / CSV இறக்குமதி",
  excelTemplate:"Excel கோப்பு வடிவம் (.xlsx)",
  csvTemplateQ:"CSV கோப்பு வடிவம்",
  importPreview:"இறக்குமதி முன்னோட்டம் — இறக்குமதி செய்வதற்கு முன் சரிபார்க்கவும்",
  importConfirm:"சரியான வரிசைகளை இறக்குமதி செய்க",
  rowsValid:"{n} சரியான வரிசை(கள்)",
  rowsInvalid:"{n} வரிசை(களில்) பிழைகள் — அவை இறக்குமதி செய்யப்படாது",
  rowLabel:"வரிசை",
  excelHint:"நிரல்கள்: type, question, marks, option1–option6, correct (A/B/C… அல்லது 1/2/3), guide, topic, difficulty, section, negative, model, accepted, pairs. வகைகள்: mcq, multi, truefalse, fillblank, matching, structured, upload.",
  importReadFail:"அந்தக் கோப்பை Excel/CSV ஆகப் படிக்க முடியவில்லை. மாதிரியைப் பயன்படுத்தவும்.",
  multi:"பல சரியான தெரிவுகள் (சரியான அனைத்தையும் தெரிவு செய்க)",
  multiShort:"பல-சரி",
  truefalse:"சரி / பிழை",
  truefalseShort:"சரி/பிழை",
  fillblank:"வெற்றிடத்தை நிரப்புக",
  fillblankShort:"வெற்றிடம்",
  matching:"பொருத்தும் இணைகள்",
  matchingShort:"பொருத்துதல்",
  trueWord:"சரி",
  falseWord:"பிழை",
  acceptedAnswers:"ஏற்கப்படும் விடைகள் (ஒரு வரிக்கு ஒன்று)",
  acceptedHint:"மாணவர் தட்டச்சு பெரிய/சிறிய எழுத்து வேறுபாடின்றிப் பொருத்தப்படும்.",
  pairs:"பொருத்தும் இணைகள்",
  pairLeft:"இடது உருப்படி",
  pairRight:"சரியான பொருத்தம்",
  addPair:"இணையைச் சேர்க்க",
  correctOptions:"சரியான ஒவ்வொரு தெரிவையும் குறிக்கவும்",
  negativeMarks:"தவறான விடைக்கான எதிர்மறைப் புள்ளிகள்",
  negativeHint:"0 = கழிவு இல்லை. வெற்று விடைகளுக்குப் புள்ளிகள் கழிக்கப்படாது.",
  negativeNote:"தவறான புறநிலை விடைகளுக்கு {n} புள்ளி(கள்) கழிக்கப்படும். வெற்று விடைகளுக்கு எதுவும் கழிக்கப்படாது.",
  multiRule:"பல-சரி புள்ளியிடல்: புள்ளிகள் × (சரியான தெரிவுகள் − தவறான தெரிவுகள்) ÷ மொத்தச் சரிகள், குறைந்தது 0. சரியான தெரிவு இன்றித் தவறான தெரிவுகள் இருந்தால் தவறான விடையாகக் கணிக்கப்படும்.",
  selectAllCorrect:"சரியான அனைத்து விடைகளையும் தெரிவு செய்க.",
  matchSelect:"— பொருத்தத்தைத் தெரிவு செய்க —",
  needCorrectMulti:"குறைந்தது ஒரு சரியான தெரிவையாவது குறிக்கவும்.",
  needAccepted:"குறைந்தது ஒரு ஏற்கப்படும் விடையாவது இடவும்.",
  needPairs:"குறைந்தது இரண்டு முழுமையான பொருத்தும் இணைகளாவது இடவும்.",
  sections:"பகுதிகள் (பகுதி A / B / C)",
  sectionTitle:"பகுதியின் தலைப்பு",
  sectionInstructions:"பகுதி அறிவுறுத்தல்கள்",
  optionalCount:"ஏதாவது விடையளிக்க (0 = அனைத்தும்)",
  optionalHint:"பகுதியில் 5 வினாக்கள் இருந்து 3 என இட்டால், மாணவர்கள் ஏதாவது 3 இற்கு விடையளிப்பார்கள். சிறந்த 3 புள்ளிகள் கணிக்கப்படும்.",
  addSection:"பகுதியைச் சேர்க்க",
  noSection:"பகுதி இல்லை",
  answerAny:"{n} வினாக்களில் ஏதாவது {k} இற்கு விடையளிக்கவும். இந்தப் பகுதியில் உங்கள் சிறந்த {k} புள்ளிகள் கணிக்கப்படும்.",
  optionalWarn:"இந்தப் பகுதியில் {k} இலும் அதிகமாக விடையளித்துள்ளீர்கள். உங்கள் சிறந்த {k} புள்ளிகள் மட்டுமே கணிக்கப்படும்.",
  bestCountNote:"விருப்பப் பகுதி: {n} வினாப் புள்ளிகளில் சிறந்த {k} மொத்தத்தில் கணிக்கப்படும்.",
  sectionSubtotal:"பகுதி உபமொத்தம்",
  questionImage:"வினாப் படம் / வரைபடம்",
  addImage:"படத்தைச் சேர்க்க",
  replaceImage:"படத்தை மாற்றுக",
  removeImage:"படத்தை நீக்குக",
  paperPdf:"வினாத்தாள் PDF",
  paperEnable:"பரீட்சையின் போது மாணவர்கள் வினாத்தாள் PDF ஐத் திறக்க அனுமதிக்க",
  viewPaper:"வினாத்தாளைத் திறக்க",
  paperTooLarge:"அந்த PDF 3 MB இலும் பெரியது; இந்தச் சாதனத்தில் சேமிக்க முடியாது.",
  shuffleQuestions:"ஒவ்வொரு மாணவருக்கும் வினா வரிசையைக் கலக்க (ஒவ்வொரு பகுதிக்குள்ளும்)",
  shuffleOptions:"ஒவ்வொரு மாணவருக்கும் விடைத் தெரிவுகளைக் கலக்க",
  accessCode:"பரீட்சை அணுகல் குறியீடு (விருப்பம்)",
  accessCodeHint:"ஆரம்பிக்க மாணவர்கள் இந்தக் குறியீட்டைத் தட்டச்சு செய்ய வேண்டும். குறியீடு வேண்டாமெனில் வெறுமையாக விடவும். மாணவர்கள் குறியீட்டை ஒருபோதும் பார்க்க மாட்டார்கள்.",
  enterAccessCode:"உங்கள் ஆசிரியர் வழங்கிய பரீட்சை அணுகல் குறியீட்டை இடவும்",
  wrongAccessCode:"அந்த அணுகல் குறியீடு தவறானது. உங்கள் ஆசிரியரிடம் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
  targetClasses:"இலக்கு வகுப்புகள் (காற்புள்ளியால் பிரிக்க, வெறுமை = அனைத்தும்)",
  targetBatches:"இலக்குக் குழுக்கள் (காற்புள்ளியால் பிரிக்க, வெறுமை = அனைத்தும்)",
  targetStudents:"அல்லது குறிப்பிட்ட மாணவர்களைத் தெரிவு செய்க",
  targetHint:"இலக்கு மாணவர்கள் மட்டுமே இந்தப் பரீட்சையைப் பார்ப்பார்கள். அனைத்து மாணவர்களுக்கும் காட்ட எல்லாவற்றையும் வெறுமையாக விடவும்.",
  batch:"குழு",
  registerTitle:"மாணவர் பதிவு",
  registerSub:"இந்தப் படிவத்தை நிரப்பவும். உங்கள் ஆசிரியர் அங்கீகரித்து சுட்டெண்ணும் PIN உம் வழங்குவார்.",
  school:"பாடசாலை",
  district:"மாவட்டம்",
  gradeLabel:"தரம்", selectGrade:"தரத்தைத் தெரிவு செய்க",
  selectBatch:"குழுவைத் தெரிவு செய்க",
  selectDistrict:"மாவட்டத்தைத் தெரிவு செய்க",
  allGrades:"அனைத்துத் தரங்களும்", allDistricts:"அனைத்து மாவட்டங்களும்",
  medium:"மொழி மூலம்", selectMedium:"மொழி மூலத்தைத் தெரிவு செய்க",
  allMediums:"அனைத்து மொழி மூலங்களும்",
  targetMedium:"இலக்கு மொழி மூலம்",
  targetMediumHint:"அனைத்து மொழி மூலங்களும் = எல்லா மாணவர்களும். அல்லது ஒன்று அல்லது அதற்கு மேற்பட்ட மொழி மூலங்களைத் தெரிவு செய்க — அந்த மொழி மூலத்தில் பதிவு செய்த மாணவர்கள் மட்டுமே இதைக் கண்டு ஆரம்பிக்க முடியும்.",
  notForYourMedium:"இது வேறு மொழி மூலத்திற்கானது. உங்கள் ஆசிரியரிடம் கேட்கவும்.",
  completeProfile:"உங்கள் விபரத்தை நிறைவு செய்க",
  completeProfileSub:"உங்கள் தரம், குழு, மாவட்டம் மற்றும் மொழி மூலத்தைத் தெரிவு செய்க. உங்கள் மொழி மூலத்திற்கான சரியான பரீட்சைகளைக் காண இது ஒருமுறை மட்டுமே தேவை. உங்கள் சுட்டெண், PIN மற்றும் முடிவுகள் மாறாது.",
  profileBanner:"புதிய பரீட்சைகளையும் தினசரி வினாடி வினாவையும் ஆரம்பிக்க உங்கள் விபரத்தை (தரம், குழு, மாவட்டம், மொழி மூலம்) நிறைவு செய்க.",
  completeNow:"இப்போது நிறைவு செய்க", doLater:"பின்னர் செய்க",
  profileSaved:"விபரம் சேமிக்கப்பட்டது. நன்றி!",
  mediumTamil:"தமிழ்", mediumSinhala:"சிங்களம்", mediumEnglish:"ஆங்கிலம்",
  chooseGradeBatchDistrict:"தரம், குழு, மாவட்டம் மற்றும் மொழி மூலத்தைத் தெரிவு செய்க.",
  legacyValue:"தற்போதைய மதிப்பு: {v} — தயவுசெய்து தெரிவு செய்க",
  city:"நகரம்",
  phone:"தொலைபேசி / WhatsApp",
  submitRegistration:"பதிவைச் சமர்ப்பிக்க",
  regReceived:"பதிவு பெறப்பட்டது. உங்கள் ஆசிரியர் அங்கீகரித்து சுட்டெண்ணும் PIN உம் வழங்கும் வரை காத்திருக்கவும்.",
  pendingRegistrations:"நிலுவையிலுள்ள பதிவுகள்",
  approve:"அங்கீகரிக்க",
  reject:"நிராகரிக்க",
  duplicatePhone:"அந்தத் தொலைபேசி இலக்கம் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது. உங்கள் ஆசிரியரிடம் சரிபார்க்கவும்.",
  regApprovedInfo:"அங்கீகரிக்கப்பட்டது. இந்த மாணவருக்கு இரகசியமாக வழங்கவும் — சுட்டெண்: {index} · PIN: {pin}",
  noRegistrations:"நிலுவையிலுள்ள பதிவுகள் இல்லை.",
  liveMonitor:"நேரடிப் பரீட்சை கண்காணிப்பு",
  notStarted:"ஆரம்பிக்கவில்லை",
  inProgressLbl:"நடைபெறுகிறது",
  answeredCount:"விடையளித்தவை",
  timeUsed:"பயன்படுத்திய நேரம்",
  extendTime:"10 நிமி நீட்டிக்க",
  reopenAttempt:"முயற்சியை மீண்டும் திறக்க",
  resetAttempt:"முயற்சியை மீட்டமைக்க",
  confirmReopen:"இந்த முயற்சியை மீண்டும் திறக்கவா? மாணவர் மேலதிக 10 நிமிடங்களுடன் தொடர்ந்து விடையளிக்கலாம்.",
  confirmResetAttempt:"இந்த முயற்சியை மீட்டமைக்கவா? இந்த முயற்சிக்கான மாணவரின் விடைகள் நீக்கப்பட்டு, மீண்டும் ஆரம்பிக்கலாம்.",
  warningsLbl:"எச்சரிக்கைகள்",
  paymentStatus:"கட்டணம்",
  monitorHint:"இந்தப் பட்டியல் சில விநாடிகளுக்கு ஒருமுறை தானாகப் புதுப்பிக்கப்படும். இந்தச் சாதனத்திலுள்ள மாணவர்களை மட்டுமே காட்டும்.",
  timeExtended:"நேரம் 10 நிமிடங்கள் நீட்டிக்கப்பட்டது.",
  antiCheat:"ஏமாற்றுத் தடுப்புகள் (விருப்பம்)",
  fullscreenOpt:"பரீட்சை ஆரம்பிக்கும் போது முழுத்திரையைக் கேட்க",
  blockCopyOpt:"பரீட்சைக்குள் நகல் / வெட்டு / வலது சொடுக்கைத் தடுக்க",
  watermarkOpt:"மாணவர் பெயர், சுட்டெண், நேரத்துடன் நகரும் நீர்க்குறி",
  autoSubmitAfter:"இத்தனை எச்சரிக்கைகளின் பின் தானாகச் சமர்ப்பிக்க (0 = ஒருபோதும் இல்லை)",
  deterrentNote:"இவை தடுப்புகள் மட்டுமே; பாதுகாப்பான ஏமாற்றுத் தடுப்பு அல்ல. உண்மையான கண்காணிப்புக்குப் பின்புலச் சேவையகம் தேவை.",
  copyBlocked:"இந்தப் பரீட்சையின் போது நகலெடுப்பது தடுக்கப்பட்டுள்ளது. எச்சரிக்கை பதிவு செய்யப்பட்டது.",
  autoSubmittedWarnings:"அதிக எச்சரிக்கைகள் — உங்கள் பரீட்சை தானாகச் சமர்ப்பிக்கப்பட்டது.",
  addPages:"விடைப் பக்கங்களைச் சேர்க்க (புகைப்படங்கள்)",
  cameraCapture:"கமராவால் புகைப்படம் எடுக்க",
  pageLabel:"பக்கம் {n}",
  pagesCount:"{n} பக்கம்(கள்) · {size}",
  compressNote:"சாதனச் சேமிப்பை மிச்சப்படுத்த, பெரிய புகைப்படங்கள் சேமிப்பதற்கு முன் தானாகச் சிறிதாக்கப்படும்.",
  rubric:"மதிப்பீட்டு அளவுகோல்",
  rubricLabel:"அளவுகோல்",
  rubricPoints:"புள்ளிகள்",
  addRubric:"அளவுகோலைச் சேர்க்க",
  commentBank:"கருத்து வங்கி",
  addComment:"கருத்தைச் சேர்க்க",
  insertComment:"கருத்தில் சேர்க்க",
  commentText:"தயார் கருத்து",
  annotate:"விடையில் வரைய",
  saveAnnotation:"வரைவைச் சேமிக்க",
  clearAnnotation:"வரைவை அழிக்க",
  undo:"மீளச் செய்க",
  annotatedAnswer:"ஆசிரியரின் குறிக்கப்பட்ட விடை",
  drawHint:"சுட்டி அல்லது விரலால் மாணவரின் பக்கத்தில் சரிக்குறிகள், வட்டங்கள் அல்லது குறிப்புகளை வரைந்து, வரைவைச் சேமிக்கவும்.",
  annotationSaved:"வரைவு மதிப்பீட்டுடன் சேமிக்கப்பட்டது.",
  showAnnotations:"வெளியிட்ட பின் வரையப்பட்ட விடைகளை மாணவர்களுக்குக் காட்ட",
  modelAnswer:"மாதிரி விடை / விளக்கம்",
  modelHint:"நீங்கள் மாதிரி விடைகளை வெளியிட்டு, அவர்களின் முடிவு வெளியிடப்பட்ட பின்னரே மாணவர்கள் இதைப் பார்ப்பார்கள்.",
  modelAnswersRelease:"மாதிரி விடைகளை வெளியிடுக",
  modelAnswersHide:"மாதிரி விடைகளை மறைக்க",
  modelAnswersReleasedMsg:"வெளியிடப்பட்ட முடிவுகளுடன் மாதிரி விடைகள் மாணவர்களுக்கு வெளியிடப்பட்டன.",
  questionAnalysis:"வினாப் பகுப்பாய்வு",
  attemptsLbl:"முயற்சிகள்",
  avgScore:"சராசரிப் புள்ளி",
  pctCorrect:"% முழுப் புள்ளிகள்",
  hardest:"கடினமான வினா",
  easiest:"இலகுவான வினா",
  optionDistribution:"தெரிவுத் தேர்வுகள்",
  topicPerformance:"தலைப்புச் செயல்திறன்",
  noAnalysis:"இன்னும் சமர்ப்பிக்கப்பட்ட முயற்சிகள் இல்லை; பகுப்பாய்வு செய்ய எதுவும் இல்லை.",
  averageLbl:"சராசரி",
  bestLbl:"சிறந்தது",
  rankTrend:"ஒவ்வொரு பரீட்சையிலும் தரவரிசை",
  weakTopics:"பலவீனமான தலைப்புகள் (50% இற்குக் கீழ்)",
  examsAttempted:"வெளியிடப்பட்ட முடிவுகளுடன் பரீட்சைகள்",
  noProgress:"இன்னும் வெளியிடப்பட்ட முடிவுகள் இல்லை. முடிவுகள் வெளியிடப்பட்ட பின் முன்னேற்றம் தோன்றும்.",
  noWeakTopics:"பலவீனமான தலைப்புகள் இல்லை. தொடர்ந்து முயலவும்!",
  announcements:"அறிவிப்புகள்",
  newAnnouncement:"புதிய அறிவிப்பு",
  announcementTitle:"தலைப்பு",
  announcementBody:"செய்தி",
  targetAll:"அனைத்து மாணவர்களும்",
  targetBatch:"ஒரு குழு",
  targetClass:"ஒரு வகுப்பு",
  targetExam:"ஒரு பரீட்சையின் மாணவர்கள்",
  targetValue:"குழு / வகுப்புப் பெயர்",
  whatsappTemplate:"WhatsApp நினைவூட்டல் உரை",
  copyText:"உரையை நகலெடுக்க",
  copied:"நகலெடுக்கப்பட்டது. WhatsApp இல் ஒட்டவும்.",
  openWhatsapp:"WhatsApp ஐத் திறக்க",
  whatsappNote:"தானியங்கு WhatsApp அனுப்புதலுக்குப் பின்புலச் சேவையகம் தேவை. உரையை நகலெடுக்கவும் அல்லது WhatsApp ஐத் திறந்து நீங்களே அனுப்பவும்.",
  startsIn:"அடுத்த பரீட்சை {time} இல் ஆரம்பிக்கும் — {title}",
  noAnnouncements:"இன்னும் அறிவிப்புகள் இல்லை.",
  confirmDeleteAnnouncement:"இந்த அறிவிப்பை நீக்கவா?",
  fee:"பரீட்சைக் கட்டணம் (LKR, 0 = இலவசம்)",
  paymentInstructions:"கட்டண அறிவுறுத்தல்கள் (வங்கி விபரங்கள் முதலியன)",
  payExam:"கட்டணம் / சான்றைப் பதிவேற்றுக",
  uploadProof:"கட்டணச் சான்றைப் பதிவேற்றுக (புகைப்படம் / PDF)",
  proofPending:"கட்டணச் சான்று அங்கீகாரத்திற்காகக் காத்திருக்கிறது",
  proofApproved:"கட்டணம் அங்கீகரிக்கப்பட்டது",
  proofRejected:"கட்டணம் நிராகரிக்கப்பட்டது — புதிய சான்றைப் பதிவேற்றுக",
  lockedPaid:"இது கட்டணப் பரீட்சை. உங்கள் கட்டணச் சான்று அங்கீகரிக்கப்பட்ட பின் திறக்கும்.",
  freeExam:"இலவசம்",
  noPayments:"காத்திருக்கும் கட்டணச் சான்றுகள் இல்லை.",
  submitProof:"சான்றைச் சமர்ப்பிக்க",
  proofSubmitted:"கட்டணச் சான்று சமர்ப்பிக்கப்பட்டது. ஆசிரியர் அங்கீகாரத்திற்காகக் காத்திருக்கவும்.",
  leaderboardTitle:"முன்னணிப் பட்டியல் & தரவரிசைகள்",
  perExam:"பரீட்சை வாரியாக",
  overall:"ஒட்டுமொத்தம் (வெளியிடப்பட்ட அனைத்துப் பரீட்சைகளும்)",
  tieRule:"சமநிலைகள் ஒரே தரவரிசையைப் பகிரும் (1, 2, 2, 4). வெளியிடப்பட்ட முடிவுகள் மட்டுமே கணிக்கப்படும்; மதிப்பீட்டுக்காகக் காத்திருப்பவை விலக்கப்படும்.",
  leaderboardHidden:"முன்னணிப் பட்டியல் தற்போது மாணவர்களுக்குக் காட்டப்படவில்லை.",
  showToStudents:"மாணவர்களுக்குக் காட்டப்படும்",
  hideFromStudents:"மாணவர்களிடமிருந்து மறைக்கப்பட்டது",
  overallVisible:"ஒட்டுமொத்த முன்னணிப் பட்டியல் மாணவர்களுக்குக் காட்டப்படும்",
  allClasses:"அனைத்துத் தரங்களும்",
  allBatches:"அனைத்துக் குழுக்களும்",
  yourPosition:"உங்கள் நிலை: {n} இல் தரவரிசை {r}",
  averagePct:"சராசரி %",
  noLeaderboard:"இன்னும் வெளியிடப்பட்ட முடிவுகள் இல்லை; முன்னணிப் பட்டியல் வெறுமையாக உள்ளது.",
  awaitingExcluded:"மதிப்பீட்டுக்காகக் காத்திருக்கும் {n} சமர்ப்பிப்பு(கள்) இன்னும் கணிக்கப்படவில்லை.",
  scope:"எல்லை",
  allWord:"அனைத்தும்",
  viewWord:"பார்க்க",
  pendingPayments:"அங்கீகாரத்திற்காகக் காத்திருக்கும் கட்டணங்கள்",
  pendingRegs:"அங்கீகாரத்திற்காகக் காத்திருக்கும் பதிவுகள்",
  objectiveAuto:"தானாக மதிப்பிடப்பட்ட புறநிலை வினாக்கள்",
  yourPick:"உங்கள் விடை",
  countedNote:"மொத்தத்தில் கணிக்கப்பட்டது",
  notCountedNote:"கணிக்கப்படவில்லை (விருப்பப் பகுதி)"
},
si:{
  welcome:"ආයුබෝවන්", loginSub:"මාර්ගගත විභාගයක් පැවැත්වීමට හෝ ලිවීමට ඇතුළු වන්න.",
  admin:"පරිපාලක / ගුරුවරයා", student:"ශිෂ්‍යයා", adminLogin:"පරිපාලක ඇතුළු වීම", studentLogin:"ශිෂ්‍ය ඇතුළු වීම",
  pin:"PIN අංකය", indexNumber:"දර්ශක අංකය", login:"ඇතුළු වන්න", logout:"ඉවත් වන්න",
  dashboard:"උපකරණ පුවරුව", students:"ශිෂ්‍යයින්", exams:"විභාග", marking:"ලකුණු කිරීම", results:"ප්‍රතිඵල",
  settings:"සැකසුම් සහ විස්තර", myExams:"මගේ විභාග",
  totalStudents:"ශිෂ්‍යයින්", totalExams:"විභාග", liveNow:"දැන් පැවැත්වෙන", upcoming:"ඉදිරි",
  awaitingMarking:"ලකුණු කිරීමට බලා සිටින", publishedResults:"ප්‍රකාශිත ප්‍රතිඵල",
  recentAwaiting:"ලකුණු කිරීමට බලා සිටින ඉදිරිපත් කිරීම්", viewAll:"සියල්ල බලන්න", noAwaiting:"ලකුණු කිරීමට කිසිවක් බලා නොසිටී. හොඳයි!",
  addStudent:"ශිෂ්‍යයෙකු එක් කරන්න", editStudent:"ශිෂ්‍ය විස්තර සංස්කරණය", fullName:"සම්පූර්ණ නම", classGrade:"ශ්‍රේණිය",
  resetPin:"PIN යළි සකසන්න", newPin:"නව PIN", save:"සුරකින්න", cancel:"අවලංගු කරන්න", delete:"මකන්න", edit:"සංස්කරණය",
  searchStudents:"නම, දර්ශක අංකය, ශ්‍රේණිය, කණ්ඩායම, දිස්ත්‍රික්කය හෝ මාධ්‍යය අනුව සොයන්න…", importCsv:"CSV ආනයනය", downloadTemplate:"CSV ගොනු ආකෘතිය",
  actions:"ක්‍රියා", confirmDeleteStudent:"මෙම ශිෂ්‍යයා සහ ඔහුගේ ඉදිරිපත් කිරීම් මකන්නද?",
  confirmDeleteExam:"මෙම විභාගය, එහි ප්‍රශ්න සහ සියලු ඉදිරිපත් කිරීම් මකන්නද?",
  confirmDeleteQuestion:"මෙම ප්‍රශ්නය මකන්නද?", saved:"සුරැකුණි.", deleted:"මැකුණි.",
  fillAll:"අවශ්‍ය සියලු විස්තර පුරවන්න.", indexExists:"එම දර්ශක අංකය දැනටමත් වෙනත් ශිෂ්‍යයෙකු භාවිතා කරයි.",
  pinHint:"ඉලක්කම් 4–8. ශිෂ්‍යයා දර්ශක අංකය සමඟ මෙම PIN එක භාවිතා කර ඇතුළු වේ.",
  studentsImported:"ශිෂ්‍යයින් {n} දෙනෙකු ආනයනය විය.", importSkipped:"පේළි {n} ක් මඟ හැරුණි (දත්ත නැත හෝ දර්ශක අංකය ද්විත්වය).",
  noStudents:"තවම ශිෂ්‍යයින් නැත.", noStudentsFound:"ඔබේ සෙවුමට ගැළපෙන ශිෂ්‍යයින් නැත.",
  newExam:"නව විභාගය", editExam:"විභාගය සංස්කරණය", examTitle:"විභාගයේ මාතෘකාව", subject:"විෂයය",
  date:"දිනය", startTime:"ආරම්භක වේලාව", endTime:"අවසන් වේලාව", durationMin:"කාලය (මිනිත්තු)",
  passMark:"සාමාර්ථ ලකුණු (%)", instructions:"ශිෂ්‍යයින් සඳහා උපදෙස්", status:"තත්ත්වය",
  draft:"කෙටුම්පත", published:"ප්‍රකාශිතයි", closed:"වසා ඇත",
  attemptsAllowed:"අවසර ඇති උත්සාහයන්", resultRelease:"ප්‍රතිඵල නිකුත් කිරීම",
  releaseImmediate:"ලකුණු කළ වහාම", releaseTeacher:"ගුරුවරයා ප්‍රකාශ කරන විට පමණි",
  duplicate:"අනුපිටපතක් සාදන්න", questions:"ප්‍රශ්න", totalMarks:"මුළු ලකුණු", manageQuestions:"ප්‍රශ්න",
  copySuffix:"(අනුපිටපත)", examSaved:"විභාගය සුරැකුණි.", endAfterStart:"අවසන් වේලාව ආරම්භක වේලාවට පසුව විය යුතුය.",
  noExams:"තවම විභාග නැත. ඔබේ පළමු විභාගය සාදන්න.", minutes:"මිනි", questionCount:"ප්‍රශ්න {n} ක්",
  questionBuilder:"ප්‍රශ්න සෑදීම", addQuestion:"ප්‍රශ්නයක් එක් කරන්න", editQuestion:"ප්‍රශ්නය සංස්කරණය",
  questionType:"ප්‍රශ්න වර්ගය", mcq:"බහුවරණ (MCQ)", structured:"ව්‍යුහගත (ටයිප් කරන පිළිතුර)", upload:"පිළිතුරු උඩුගත කිරීම (ඡායාරූපය / PDF)",
  mcqShort:"MCQ", structuredShort:"ව්‍යුහගත", uploadShort:"උඩුගත",
  questionText:"ප්‍රශ්නය", marks:"ලකුණු", maxMarks:"උපරිම ලකුණු", options:"තේරීම්",
  optionN:"තේරීම {n}", addOption:"තේරීමක් එක් කරන්න", removeOption:"ඉවත් කරන්න",
  correctAnswer:"නිවැරදි පිළිතුර", markingGuide:"ලකුණු කිරීමේ මාර්ගෝපදේශය (ගුරුවරයාට පමණි)",
  markingGuideHint:"ප්‍රධාන කරුණු / ආදර්ශ පිළිතුර. ශිෂ්‍යයින් මෙය කිසිවිටෙක නොදකිති.",
  acceptedFiles:"පිළිගන්නා ගොනු", imagesPdf:"රූප සහ PDF",
  moveUp:"ඉහළට ගෙන යන්න", moveDown:"පහළට ගෙන යන්න", importJson:"ප්‍රශ්න ආනයනය (JSON)", jsonTemplate:"JSON ගොනු ආකෘතිය",
  noQuestions:"තවම ප්‍රශ්න නැත. MCQ, ව්‍යුහගත හෝ පිළිතුරු උඩුගත ප්‍රශ්න එක් කරන්න.",
  questionSaved:"ප්‍රශ්නය සුරැකුණි.", needTwoOptions:"MCQ ප්‍රශ්නයකට අවම වශයෙන් තේරීම් දෙකක් පුරවිය යුතුය.",
  pickCorrect:"නිවැරදි පිළිතුර තෝරන්න.", marksPositive:"ලකුණු 0 ට වඩා වැඩි විය යුතුය.",
  questionsImported:"ප්‍රශ්න {n} ක් ආනයනය විය.", invalidJson:"එම ගොනුව වලංගු ප්‍රශ්න JSON එකක් නොවේ.",
  submissions:"ඉදිරිපත් කිරීම්", selectExam:"විභාගය තෝරන්න", allExams:"සියලු විභාග",
  submittedAt:"ඉදිරිපත් කළේ", statusSubmitted:"ඉදිරිපත් කර ඇත", statusPublished:"ප්‍රකාශිතයි",
  statusInProgress:"සිදුවෙමින් පවතී", markNow:"ලකුණු කරන්න", review:"සමාලෝචනය",
  markingFor:"ලකුණු කිරීම — {name}", answer:"ශිෂ්‍ය පිළිතුර", noAnswer:"පිළිතුරක් ලබා දී නැත.",
  uploadedFile:"උඩුගත කළ ගොනුව", openFile:"ගොනුව අරින්න", downloadFile:"බාගන්න",
  marksAwarded:"ලබා දුන් ලකුණු", outOf:"/ {n}", feedback:"ශිෂ්‍යයාට ප්‍රතිපෝෂණය",
  saveDraftMarking:"ලකුණු කෙටුම්පත සුරකින්න", publishResult:"ප්‍රතිඵලය ප්‍රකාශ කරන්න",
  markingSaved:"ලකුණු කෙටුම්පත සුරැකුණි.", resultPublished:"ප්‍රතිඵලය ප්‍රකාශ විය — ශිෂ්‍යයාට දැන් එය දැකිය හැක.",
  mcqAuto:"ස්වයංක්‍රීයව ලකුණු විය", correct:"නිවැරදියි", incorrect:"වැරදියි", guideLabel:"ලකුණු කිරීමේ මාර්ගෝපදේශය",
  totalScore:"එකතුව", enterAllMarks:"ප්‍රකාශ කිරීමට පෙර සෑම ව්‍යුහගත / උඩුගත ප්‍රශ්නයකටම ලකුණු දාන්න.",
  capNote:"ලකුණු ප්‍රශ්නයේ උපරිම ලකුණුවලට වඩා වැඩි විය නොහැක.",
  noSubmissions:"තවම ඉදිරිපත් කිරීම් නැත.", awaitingChip:"ලකුණු කිරීමට බලා සිටී",
  rankList:"ස්ථාන ලැයිස්තුව", rank:"ස්ථානය", percentage:"ප්‍රතිශතය", grade:"ශ්‍රේණිය (Grade)", pass:"සාමාර්ථය", fail:"අසාමාර්ථය",
  classHighest:"පන්තියේ ඉහළම ලකුණු", classAverage:"පන්ති සාමාන්‍යය", exportCsv:"CSV අපනයනය",
  printReport:"වාර්තාව මුද්‍රණය", downloadPdf:"PDF බාගන්න", openPrintPage:"මුද්‍රණ පිටුව අරින්න", back:"ආපසු",
  reportFor:"ප්‍රතිඵල වාර්තාව", generatedOn:"{d} දින සාදන ලදී", resultStatus:"තත්ත්වය",
  live:"පැවැත්වෙමින්", completed:"අවසන් කළ", availableNow:"දැන් ලබා ගත හැක", startExam:"විභාගය අරඹන්න",
  resumeExam:"විභාගය දිගටම කරන්න", viewResult:"ප්‍රතිඵලය බලන්න", examInstructions:"විභාග උපදෙස්",
  startConfirmTitle:"මෙම විභාගය අරඹන්නද?", startNow:"දැන් අරඹන්න",
  attemptInfo:"උත්සාහය {a} / {b}", oneAttemptNote:"ඔබට ඇත්තේ එක් උත්සාහයක් පමණි. ඔබ අරඹන විට කාලය ගණන් ගැනීම ආරම්භ වන අතර කාලය අවසන් වූ විට විභාගය ස්වයංක්‍රීයව ඉදිරිපත් වේ.",
  notYetOpen:"මෙම විභාගය තවම විවෘත වී නැත.", examClosedMsg:"මෙම විභාගය වසා ඇත.",
  attemptsUsed:"මෙම විභාගය සඳහා ඔබේ සියලු උත්සාහයන් භාවිතා කර ඇත.",
  noUpcoming:"ඉදිරි විභාග නැත.", noLive:"දැනට කිසිදු විභාගයක් විවෘතව නැත.", noCompleted:"අවසන් කළ විභාග තවම නැත.",
  questionOf:"ප්‍රශ්නය {a} / {b}", previous:"පෙර", next:"ඊළඟ", flagReview:"සමාලෝචනයට සලකුණු කරන්න",
  flagged:"සලකුණු කර ඇත", answered:"පිළිතුරු දී ඇත", unanswered:"පිළිතුරු දී නැත", current:"වත්මන්",
  progress:"{b} න් {a} කට පිළිතුරු දී ඇත", timeLeft:"ඉතිරි කාලය", submitExam:"විභාගය ඉදිරිපත් කරන්න",
  submitConfirmTitle:"ඔබේ විභාගය ඉදිරිපත් කරන්නද?",
  submitConfirmBody:"ඔබ ප්‍රශ්න {b} න් {a} කට පිළිතුරු දී ඇත. ප්‍රශ්න {u} කට තවම පිළිතුරු දී නැත. ඉදිරිපත් කළ පසු පිළිතුරු වෙනස් කළ නොහැක.",
  confirmSubmit:"ඔව්, ඉදිරිපත් කරන්න", keepWorking:"දිගටම ලියන්න",
  typeAnswerHere:"ඔබේ පිළිතුර මෙහි ටයිප් කරන්න…", uploadAnswer:"ඔබේ පිළිතුර උඩුගත කරන්න",
  uploadHint:"ඔබේ අත්අකුරු පිළිතුරේ පැහැදිලි ඡායාරූපයක් ගන්න, නැතහොත් PDF එකක් උඩුගත කරන්න. උපරිම ගොනු ප්‍රමාණය 2 MB.",
  chooseFile:"ඡායාරූපය / PDF තෝරන්න", replaceFile:"ගොනුව මාරු කරන්න", removeFile:"ගොනුව ඉවත් කරන්න",
  fileTooLarge:"එම ගොනුව 2 MB ට වඩා විශාලය. කුඩා ඡායාරූපයක් හෝ PDF එකක් උඩුගත කරන්න.",
  invalidFileType:"රූප ගොනු සහ PDF පමණක් පිළිගනු ලැබේ.",
  autosaved:"පිළිතුරු මෙම උපාංගයේ ස්වයංක්‍රීයව සුරැකේ.",
  tabWarnings:"ටැබ් මාරු කිරීම්: {n}", tabWarningNote:"මෙම ටැබයෙන් ඉවත් වීම ඔබේ ගුරුවරයා සඳහා අනතුරු ඇඟවීමක් ලෙස සටහන් වේ. මෙය වැළැක්වීමක් පමණි; ආරක්ෂිත වංචා වැළැක්වීමක් නොවේ.",
  timeUp:"කාලය අවසන් — ඔබේ විභාගය ස්වයංක්‍රීයව ඉදිරිපත් විය.",
  submittedOk:"විභාගය සාර්ථකව ඉදිරිපත් විය.", awaitingMarkingMsg:"ඔබේ ව්‍යුහගත / උඩුගත පිළිතුරු ගුරු ලකුණු කිරීමට බලා සිටී.",
  mcqScore:"MCQ ලකුණු", yourResult:"ඔබේ ප්‍රතිඵලය", breakdown:"ලකුණු විස්තරය",
  teacherFeedback:"ගුරු ප්‍රතිපෝෂණය", notPublishedYet:"ඔබේ අවසන් ප්‍රතිඵලය තවම ප්‍රකාශ කර නැත.",
  scoreLabel:"ලකුණු", close:"වසන්න", yesDelete:"ඔව්, මකන්න", remove:"ඉවත් කරන්න",
  settingsTitle:"සැකසුම් සහ විස්තර", changeAdminPin:"පරිපාලක PIN එක මාරු කරන්න", currentPin:"වත්මන් PIN", newAdminPin:"නව පරිපාලක PIN",
  changePin:"PIN එක මාරු කරන්න", pinChanged:"පරිපාලක PIN එක මාරු විය.", wrongCurrentPin:"වත්මන් PIN එක වැරදිය.",
  language:"භාෂාව",
  invalidAdminPin:"වැරදි පරිපාලක PIN එකකි.", studentNotFound:"එම දර්ශක අංකය ඇති ශිෂ්‍යයෙකු නැත.",
  wrongStudentPin:"එම දර්ශක අංකය සඳහා PIN එක වැරදිය.",
  hello:"ආයුබෝවන්, {name}", startsAt:"ආරම්භය", endsAt:"අවසානය", passMarkShort:"සාමාර්ථ ලකුණු",
  releaseShort:"ප්‍රතිඵල", examWord:"විභාගය", classLabel:"පන්තිය",
  printBlocked:"මෙම යෙදුම් රාමුව තුළ මුද්‍රණ පිටුව විවෘත කළ නොහැකි විය. PDF එක බාගන්න, නැතහොත් මෙම පෙරදසුන ඔබේ බ්‍රවුසරයෙන් මුද්‍රණය කරන්න.",
  pdfReady:"PDF එක බාගැනුණි.", csvReady:"CSV එක බාගැනුණි.", templateReady:"ගොනු ආකෘතිය බාගැනුණි.",
  allMcqAuto:"සියලු ප්‍රශ්න ස්වයංක්‍රීයව ලකුණු විය.",
  durationHint:"ශිෂ්‍යයා ආරම්භ කළ පසු ලබා දෙන ගණන් ගැනීමේ කාලය.",
  windowHint:"ශිෂ්‍යයින්ට මෙම දිනයේ ආරම්භක සහ අවසන් වේලාව අතර පමණක් ආරම්භ කළ හැක.",
  structuredHint:"ශිෂ්‍යයා පිළිතුර ටයිප් කරයි. ඔබ අතින් ලකුණු කරයි.",
  uploadTypeHint:"ශිෂ්‍යයා අත්අකුරු පිළිතුරේ ඡායාරූපයක් හෝ PDF එකක් උඩුගත කරයි. ඔබ අතින් ලකුණු කරයි.",
  mcqHint:"ශිෂ්‍යයා ඉදිරිපත් කළ වහාම ස්වයංක්‍රීයව ලකුණු වේ.",
  awaitingCount:"{n} ක් ලකුණු කිරීමට බලා සිටී", publishedCount:"{n} ක් ප්‍රකාශිතයි",
  yourAnswer:"ඔබේ පිළිතුර", correctOption:"නිවැරදි පිළිතුර",
  warnSwitch:"අනතුරු ඇඟවීම: විභාග ටැබයෙන් ඉවත් වීම ඔබේ ගුරුවරයා සඳහා සටහන් විය.",
  resultFor:"ප්‍රතිඵලය — {name}", examDetails:"විභාග විස්තර",
  questionBank:"ප්‍රශ්න බැංකුව",
  monitor:"සජීවී නිරීක්ෂණය",
  leaderboard:"ප්‍රමුඛ පුවරුව",
  notices:"නිවේදන",
  myProgress:"මගේ ප්‍රගතිය",
  progressLbl:"ප්‍රගතිය",
  analysis:"විශ්ලේෂණය",
  payments:"ගෙවීම්",
  register:"ලියාපදිංචි වන්න",
  bankSub:"විෂයය, මාතෘකාව සහ දුෂ්කරතාව අනුව ප්‍රශ්න සුරකින්න, පසුව ඕනෑම විභාගයක නැවත භාවිතා කරන්න.",
  addBankQuestion:"බැංකු ප්‍රශ්නයක් එක් කරන්න",
  editBankQuestion:"බැංකු ප්‍රශ්නය සංස්කරණය",
  saveToBank:"බැංකුවට සුරකින්න",
  addToExam:"විභාගයට එක් කරන්න",
  fromBank:"ප්‍රශ්න බැංකුවෙන්",
  randomDraw:"බැංකුවෙන් අහඹු තේරීම",
  topic:"මාතෘකාව",
  difficulty:"දුෂ්කරතාව",
  easy:"පහසු",
  medium:"මධ්‍යම",
  hard:"අමාරු",
  allSubjects:"සියලු විෂයන්",
  allTopics:"සියලු මාතෘකා",
  allDifficulties:"සියලු දුෂ්කරතා",
  allTypes:"සියලු වර්ග",
  searchBank:"බැංකු ප්‍රශ්න සොයන්න…",
  noBank:"ගැළපෙන බැංකු ප්‍රශ්න නැත. එකක් එක් කරන්න හෝ පෙරහන් වෙනස් කරන්න.",
  bankSaved:"ප්‍රශ්න බැංකුවට සුරැකුණි.",
  addedToExam:"ප්‍රශ්නය විභාගයට එක් විය (අනුපිටපතක්).",
  drawCount:"ප්‍රශ්න කීයක්ද",
  drawQuestions:"ප්‍රශ්න තෝරන්න",
  drawnMsg:"බැංකුවෙන් ප්‍රශ්න {n} ක් මෙම විභාගයට තෝරා ගැනුණි.",
  chooseExam:"විභාගය තෝරන්න",
  confirmDeleteBank:"මෙම බැංකු ප්‍රශ්නය මකන්නද? දැනටමත් පිටපත් කළ විභාගවල පිටපත රැඳේ.",
  excelImport:"Excel / CSV ආනයනය",
  excelTemplate:"Excel ගොනු ආකෘතිය (.xlsx)",
  csvTemplateQ:"CSV ගොනු ආකෘතිය",
  importPreview:"ආනයන පෙරදසුන — ආනයනයට පෙර පරීක්ෂා කරන්න",
  importConfirm:"නිවැරදි පේළි ආනයනය කරන්න",
  rowsValid:"නිවැරදි පේළි {n} ක්",
  rowsInvalid:"දෝෂ ඇති පේළි {n} ක් — ඒවා ආනයනය නොවේ",
  rowLabel:"පේළිය",
  excelHint:"තීරු: type, question, marks, option1–option6, correct (A/B/C… හෝ 1/2/3), guide, topic, difficulty, section, negative, model, accepted, pairs. වර්ග: mcq, multi, truefalse, fillblank, matching, structured, upload.",
  importReadFail:"එම ගොනුව Excel/CSV ලෙස කියවිය නොහැකි විය. ආකෘතිය භාවිතා කරන්න.",
  multi:"බහු-නිවැරදි (නිවැරදි සියල්ල තෝරන්න)",
  multiShort:"බහු-නිවැරදි",
  truefalse:"සත්‍ය / අසත්‍ය",
  truefalseShort:"සත්‍ය/අසත්‍ය",
  fillblank:"හිස්තැන පුරවන්න",
  fillblankShort:"හිස්තැන",
  matching:"ගැළපුම් යුගල",
  matchingShort:"ගැළපුම",
  trueWord:"සත්‍ය",
  falseWord:"අසත්‍ය",
  acceptedAnswers:"පිළිගන්නා පිළිතුරු (පේළියකට එකක්)",
  acceptedHint:"ශිෂ්‍ය ටයිප් කිරීම ලොකු/කුඩා අකුරු වෙනස නොසලකා ගැළපේ.",
  pairs:"ගැළපුම් යුගල",
  pairLeft:"වම් අයිතමය",
  pairRight:"නිවැරදි ගැළපුම",
  addPair:"යුගලයක් එක් කරන්න",
  correctOptions:"නිවැරදි සෑම තේරීමක්ම සලකුණු කරන්න",
  negativeMarks:"වැරදි පිළිතුරකට සෘණ ලකුණු",
  negativeHint:"0 = අඩු කිරීමක් නැත. හිස් පිළිතුරුවලට ලකුණු අඩු නොවේ.",
  negativeNote:"වැරදි වෛෂයික පිළිතුරුවලට ලකුණු {n} ක් අඩු වේ. හිස් පිළිතුරුවලට කිසිවක් අඩු නොවේ.",
  multiRule:"බහු-නිවැරදි ලකුණු: ලකුණු × (නිවැරදි තේරීම් − වැරදි තේරීම්) ÷ මුළු නිවැරදි, අවමය 0. නිවැරදි තේරීමක් නැතිව වැරදි තේරීම් ඇත්නම් වැරදි පිළිතුරක් ලෙස සැලකේ.",
  selectAllCorrect:"නිවැරදි සියලු පිළිතුරු තෝරන්න.",
  matchSelect:"— ගැළපුම තෝරන්න —",
  needCorrectMulti:"අවම වශයෙන් එක් නිවැරදි තේරීමක් සලකුණු කරන්න.",
  needAccepted:"අවම වශයෙන් එක් පිළිගන්නා පිළිතුරක් ඇතුළත් කරන්න.",
  needPairs:"අවම වශයෙන් සම්පූර්ණ ගැළපුම් යුගල දෙකක් ඇතුළත් කරන්න.",
  sections:"කොටස් (A / B / C කොටස)",
  sectionTitle:"කොටසේ මාතෘකාව",
  sectionInstructions:"කොටසේ උපදෙස්",
  optionalCount:"ඕනෑම ගණනකට පිළිතුරු දෙන්න (0 = සියල්ල)",
  optionalHint:"කොටසේ ප්‍රශ්න 5 ක් ඇති විට 3 ඇතුළත් කළහොත් ශිෂ්‍යයින් ඕනෑම 3 කට පිළිතුරු දෙයි. හොඳම ලකුණු 3 ගණන් ගැනේ.",
  addSection:"කොටසක් එක් කරන්න",
  noSection:"කොටසක් නැත",
  answerAny:"ප්‍රශ්න {n} න් ඕනෑම {k} කට පිළිතුරු දෙන්න. මෙම කොටසේ ඔබේ හොඳම ලකුණු {k} ගණන් ගැනේ.",
  optionalWarn:"මෙම කොටසේ {k} ට වඩා පිළිතුරු දී ඇත. ඔබේ හොඳම ලකුණු {k} පමණක් ගණන් ගැනේ.",
  bestCountNote:"විකල්ප කොටස: ප්‍රශ්න ලකුණු {n} න් හොඳම {k} මුළු එකතුවට ගණන් ගැනේ.",
  sectionSubtotal:"කොටසේ උප එකතුව",
  questionImage:"ප්‍රශ්න රූපය / රූප සටහන",
  addImage:"රූපය එක් කරන්න",
  replaceImage:"රූපය වෙනස් කරන්න",
  removeImage:"රූපය ඉවත් කරන්න",
  paperPdf:"ප්‍රශ්න පත්‍ර PDF",
  paperEnable:"විභාගය අතරතුර ශිෂ්‍යයින්ට ප්‍රශ්න පත්‍ර PDF එක විවෘත කිරීමට ඉඩ දෙන්න",
  viewPaper:"ප්‍රශ්න පත්‍රය විවෘත කරන්න",
  paperTooLarge:"එම PDF එක 3 MB ට වඩා විශාලය; මෙම උපාංගයේ ගබඩා කළ නොහැක.",
  shuffleQuestions:"ශිෂ්‍යයා අනුව ප්‍රශ්න පිළිවෙල මිශ්‍ර කරන්න (සෑම කොටසක් තුළම)",
  shuffleOptions:"ශිෂ්‍යයා අනුව පිළිතුරු තේරීම් මිශ්‍ර කරන්න",
  accessCode:"විභාග ප්‍රවේශ කේතය (විකල්ප)",
  accessCodeHint:"ආරම්භ කිරීමට ශිෂ්‍යයින් මෙම කේතය ටයිප් කළ යුතුය. කේතයක් අවශ්‍ය නැත්නම් හිස්ව තබන්න. ශිෂ්‍යයින් කේතය කිසිවිටෙක නොදකී.",
  enterAccessCode:"ඔබේ ගුරුවරයා දුන් විභාග ප්‍රවේශ කේතය ඇතුළත් කරන්න",
  wrongAccessCode:"එම ප්‍රවේශ කේතය වැරදිය. ඔබේ ගුරුවරයාගෙන් විමසා නැවත උත්සාහ කරන්න.",
  targetClasses:"ඉලක්ක පන්ති (කොමාවෙන් වෙන් කරන්න, හිස් = සියල්ල)",
  targetBatches:"ඉලක්ක කණ්ඩායම් (කොමාවෙන් වෙන් කරන්න, හිස් = සියල්ල)",
  targetStudents:"හෝ නිශ්චිත ශිෂ්‍යයින් තෝරන්න",
  targetHint:"ඉලක්කගත ශිෂ්‍යයින් පමණක් මෙම විභාගය දකී. සියලු ශිෂ්‍යයින්ට පෙන්වීමට සියල්ල හිස්ව තබන්න.",
  batch:"කණ්ඩායම",
  registerTitle:"ශිෂ්‍ය ලියාපදිංචිය",
  registerSub:"මෙම ආකෘතිය පුරවන්න. ඔබේ ගුරුවරයා අනුමත කර දර්ශක අංකයක් සහ PIN එකක් ලබා දේ.",
  school:"පාසල",
  district:"දිස්ත්‍රික්කය",
  gradeLabel:"ශ්‍රේණිය", selectGrade:"ශ්‍රේණිය තෝරන්න",
  selectBatch:"කණ්ඩායම තෝරන්න", selectDistrict:"දිස්ත්‍රික්කය තෝරන්න",
  allGrades:"සියලු ශ්‍රේණි", allDistricts:"සියලු දිස්ත්‍රික්ක",
  medium:"මාධ්‍යය", selectMedium:"මාධ්‍යය තෝරන්න",
  allMediums:"සියලු මාධ්‍ය",
  targetMedium:"ඉලක්ක මාධ්‍යය",
  targetMediumHint:"සියලු මාධ්‍ය = සෑම ශිෂ්‍යයෙකුම. නැතහොත් මාධ්‍ය එකක් හෝ කිහිපයක් තෝරන්න — එම මාධ්‍යයෙන් ලියාපදිංචි වූ ශිෂ්‍යයින්ට පමණක් මෙය දැක ආරම්භ කළ හැක.",
  notForYourMedium:"මෙය වෙනත් මාධ්‍යයක් සඳහාය. ඔබේ ගුරුවරයාගෙන් විමසන්න.",
  completeProfile:"ඔබේ පැතිකඩ සම්පූර්ණ කරන්න",
  completeProfileSub:"කරුණාකර ඔබේ ශ්‍රේණිය, කණ්ඩායම, දිස්ත්‍රික්කය සහ මාධ්‍යය තෝරන්න. ඔබේ මාධ්‍යයට ගැලපෙන විභාග දැකීමට මෙය එක් වරක් පමණක් අවශ්‍ය වේ. ඔබේ දර්ශක අංකය, PIN එක සහ ප්‍රතිඵල එලෙසම පවතී.",
  profileBanner:"නව විභාග සහ දෛනික ප්‍රශ්නාවලිය ආරම්භ කිරීමට ඔබේ පැතිකඩ (ශ්‍රේණිය, කණ්ඩායම, දිස්ත්‍රික්කය, මාධ්‍යය) සම්පූර්ණ කරන්න.",
  completeNow:"දැන් සම්පූර්ණ කරන්න", doLater:"පසුව කරන්න",
  profileSaved:"පැතිකඩ සුරකින ලදී. ස්තූතියි!",
  mediumTamil:"දෙමළ", mediumSinhala:"සිංහල", mediumEnglish:"ඉංග්‍රීසි",
  chooseGradeBatchDistrict:"කරුණාකර ශ්‍රේණිය, කණ්ඩායම, දිස්ත්‍රික්කය සහ මාධ්‍යය තෝරන්න.",
  legacyValue:"වත්මන් අගය: {v} — කරුණාකර තෝරන්න",
  city:"නගරය",
  phone:"දුරකථන / WhatsApp",
  submitRegistration:"ලියාපදිංචිය ඉදිරිපත් කරන්න",
  regReceived:"ලියාපදිංචිය ලැබුණි. ගුරුවරයා අනුමත කර දර්ශක අංකය සහ PIN එක ලබා දෙන තුරු බලා සිටින්න.",
  pendingRegistrations:"බලාපොරොත්තු වන ලියාපදිංචි",
  approve:"අනුමත කරන්න",
  reject:"ප්‍රතික්ෂේප කරන්න",
  duplicatePhone:"එම දුරකථන අංකය දැනටමත් ලියාපදිංචි වී ඇත. ගුරුවරයාගෙන් විමසන්න.",
  regApprovedInfo:"අනුමත විය. මෙම ශිෂ්‍යයාට රහසිගතව දෙන්න — දර්ශක අංකය: {index} · PIN: {pin}",
  noRegistrations:"බලාපොරොත්තු වන ලියාපදිංචි නැත.",
  liveMonitor:"සජීවී විභාග නිරීක්ෂණය",
  notStarted:"ආරම්භ කර නැත",
  inProgressLbl:"සිදුවෙමින් පවතී",
  answeredCount:"පිළිතුරු දුන්",
  timeUsed:"භාවිත කළ කාලය",
  extendTime:"+ මිනි 10 දීර්ඝ කරන්න",
  reopenAttempt:"උත්සාහය නැවත විවෘත කරන්න",
  resetAttempt:"උත්සාහය යළි සකසන්න",
  confirmReopen:"මෙම උත්සාහය නැවත විවෘත කරන්නද? ශිෂ්‍යයාට අමතර මිනිත්තු 10 ක් සමඟ දිගටම පිළිතුරු දිය හැක.",
  confirmResetAttempt:"මෙම උත්සාහය යළි සකසන්නද? මෙම උත්සාහයේ ශිෂ්‍ය පිළිතුරු මැකී, නැවත ආරම්භ කළ හැක.",
  warningsLbl:"අවවාද",
  paymentStatus:"ගෙවීම",
  monitorHint:"මෙම ලැයිස්තුව තත්පර කිහිපයකට වරක් තනිවම යාවත්කාලීන වේ. මෙම උපාංගයේ ශිෂ්‍යයින් පමණක් පෙන්වයි.",
  timeExtended:"කාලය මිනිත්තු 10 කින් දීර්ඝ විය.",
  antiCheat:"වංචා වැළැක්වීම් (විකල්ප)",
  fullscreenOpt:"විභාගය ආරම්භයේදී පූර්ණ තිරය ඉල්ලන්න",
  blockCopyOpt:"විභාගය තුළ පිටපත් / කැපීම / දකුණු ක්ලික් අවහිර කරන්න",
  watermarkOpt:"ශිෂ්‍ය නම, දර්ශක අංකය සහ වේලාව සහිත චලනය වන ජල සලකුණ",
  autoSubmitAfter:"මෙතරම් අවවාදවලින් පසු ස්වයංක්‍රීයව ඉදිරිපත් කරන්න (0 = කිසිවිටෙක නැත)",
  deterrentNote:"මේවා වැළැක්වීම් පමණි; ආරක්ෂිත වංචා වැළැක්වීමක් නොවේ. සැබෑ නිරීක්ෂණයට පසුබිම් සේවාදායකයක් අවශ්‍යය.",
  copyBlocked:"මෙම විභාගය අතරතුර පිටපත් කිරීම අවහිර කර ඇත. අවවාදය සටහන් විය.",
  autoSubmittedWarnings:"අවවාද වැඩියි — ඔබේ විභාගය ස්වයංක්‍රීයව ඉදිරිපත් විය.",
  addPages:"පිළිතුරු පිටු එක් කරන්න (ඡායාරූප)",
  cameraCapture:"කැමරාවෙන් ඡායාරූපයක් ගන්න",
  pageLabel:"පිටුව {n}",
  pagesCount:"පිටු {n} ක් · {size}",
  compressNote:"උපාංග ගබඩාව ඉතිරි කිරීමට, විශාල ඡායාරූප සුරැකීමට පෙර තනිවම කුඩා වේ.",
  rubric:"ලකුණු කිරීමේ නිර්ණායක",
  rubricLabel:"නිර්ණායකය",
  rubricPoints:"ලකුණු",
  addRubric:"නිර්ණායකයක් එක් කරන්න",
  commentBank:"අදහස් බැංකුව",
  addComment:"අදහසක් එක් කරන්න",
  insertComment:"ප්‍රතිචාරයට ඇතුළත් කරන්න",
  commentText:"සූදානම් අදහස",
  annotate:"පිළිතුර මත අඳින්න",
  saveAnnotation:"ඇඳීම සුරකින්න",
  clearAnnotation:"ඇඳීම මකන්න",
  undo:"අහෝසි කරන්න",
  annotatedAnswer:"ගුරුවරයා සලකුණු කළ පිළිතුර",
  drawHint:"මූසිකයෙන් හෝ ඇඟිල්ලෙන් ශිෂ්‍ය පිටුවේ සලකුණු, කව හෝ සටහන් අඳින්න, පසුව ඇඳීම සුරකින්න.",
  annotationSaved:"ඇඳීම ලකුණු කිරීම සමඟ සුරැකුණි.",
  showAnnotations:"ප්‍රකාශයෙන් පසු ඇඳි පිළිතුරු ශිෂ්‍යයින්ට පෙන්වන්න",
  modelAnswer:"ආදර්ශ පිළිතුර / පැහැදිලි කිරීම",
  modelHint:"ඔබ ආදර්ශ පිළිතුරු නිකුත් කර ඔවුන්ගේ ප්‍රතිඵලය ප්‍රකාශ කළ පසුව පමණක් ශිෂ්‍යයින් මෙය දකී.",
  modelAnswersRelease:"ආදර්ශ පිළිතුරු නිකුත් කරන්න",
  modelAnswersHide:"ආදර්ශ පිළිතුරු සඟවන්න",
  modelAnswersReleasedMsg:"ප්‍රකාශිත ප්‍රතිඵල ඇති ශිෂ්‍යයින්ට ආදර්ශ පිළිතුරු නිකුත් විය.",
  questionAnalysis:"ප්‍රශ්න විශ්ලේෂණය",
  attemptsLbl:"උත්සාහයන්",
  avgScore:"සාමාන්‍ය ලකුණු",
  pctCorrect:"% සම්පූර්ණ ලකුණු",
  hardest:"අමාරුම ප්‍රශ්නය",
  easiest:"පහසුම ප්‍රශ්නය",
  optionDistribution:"තේරීම් ව්‍යාප්තිය",
  topicPerformance:"මාතෘකා කාර්ය සාධනය",
  noAnalysis:"තවම ඉදිරිපත් කළ උත්සාහයන් නැත; විශ්ලේෂණයට කිසිවක් නැත.",
  averageLbl:"සාමාන්‍යය",
  bestLbl:"හොඳම",
  rankTrend:"සෑම විභාගයකම ස්ථානය",
  weakTopics:"දුර්වල මාතෘකා (50% ට අඩු)",
  examsAttempted:"ප්‍රකාශිත ප්‍රතිඵල ඇති විභාග",
  noProgress:"තවම ප්‍රකාශිත ප්‍රතිඵල නැත. ප්‍රතිඵල ප්‍රකාශ කළ පසු ප්‍රගතිය පෙනේ.",
  noWeakTopics:"දුර්වල මාතෘකා නැත. දිගටම යන්න!",
  announcements:"නිවේදන",
  newAnnouncement:"නව නිවේදනය",
  announcementTitle:"මාතෘකාව",
  announcementBody:"පණිවිඩය",
  targetAll:"සියලු ශිෂ්‍යයින්",
  targetBatch:"එක් කණ්ඩායමක්",
  targetClass:"එක් පන්තියක්",
  targetExam:"එක් විභාගයක ශිෂ්‍යයින්",
  targetValue:"කණ්ඩායම් / පන්ති නම",
  whatsappTemplate:"WhatsApp සිහි කැඳවීම් පෙළ",
  copyText:"පෙළ පිටපත් කරන්න",
  copied:"පිටපත් විය. WhatsApp හි අලවන්න.",
  openWhatsapp:"WhatsApp විවෘත කරන්න",
  whatsappNote:"ස්වයංක්‍රීය WhatsApp යැවීමට පසුබිම් සේවාදායකයක් අවශ්‍යය. පෙළ පිටපත් කරන්න හෝ WhatsApp විවෘත කර ඔබම යවන්න.",
  startsIn:"ඊළඟ විභාගය {time} කින් ආරම්භ වේ — {title}",
  noAnnouncements:"තවම නිවේදන නැත.",
  confirmDeleteAnnouncement:"මෙම නිවේදනය මකන්නද?",
  fee:"විභාග ගාස්තුව (LKR, 0 = නොමිලේ)",
  paymentInstructions:"ගෙවීම් උපදෙස් (බැංකු විස්තර ආදිය)",
  payExam:"ගෙවන්න / සාක්ෂිය උඩුගත කරන්න",
  uploadProof:"ගෙවීම් සාක්ෂිය උඩුගත කරන්න (ඡායාරූපය / PDF)",
  proofPending:"ගෙවීම් සාක්ෂිය අනුමැතියට බලා සිටී",
  proofApproved:"ගෙවීම අනුමත විය",
  proofRejected:"ගෙවීම ප්‍රතික්ෂේප විය — නව සාක්ෂියක් උඩුගත කරන්න",
  lockedPaid:"මෙය ගෙවීම් විභාගයකි. ඔබේ ගෙවීම් සාක්ෂිය අනුමත වූ පසු විවෘත වේ.",
  freeExam:"නොමිලේ",
  noPayments:"බලා සිටින ගෙවීම් සාක්ෂි නැත.",
  submitProof:"සාක්ෂිය ඉදිරිපත් කරන්න",
  proofSubmitted:"ගෙවීම් සාක්ෂිය ඉදිරිපත් විය. ගුරු අනුමැතියට බලා සිටින්න.",
  leaderboardTitle:"ප්‍රමුඛ පුවරුව සහ ස්ථාන",
  perExam:"විභාගය අනුව",
  overall:"සමස්තය (ප්‍රකාශිත සියලු විභාග)",
  tieRule:"සම ලකුණු එකම ස්ථානය බෙදා ගනී (1, 2, 2, 4). ප්‍රකාශිත ප්‍රතිඵල පමණක් ගණන් ගැනේ; ලකුණු කිරීමට බලා සිටින ඒවා ඉවත් කෙරේ.",
  leaderboardHidden:"ප්‍රමුඛ පුවරුව දැන් ශිෂ්‍යයින්ට නොපෙනේ.",
  showToStudents:"ශිෂ්‍යයින්ට පෙනේ",
  hideFromStudents:"ශිෂ්‍යයින්ගෙන් සඟවා ඇත",
  overallVisible:"සමස්ත ප්‍රමුඛ පුවරුව ශිෂ්‍යයින්ට පෙනේ",
  allClasses:"සියලු ශ්‍රේණි",
  allBatches:"සියලු කණ්ඩායම්",
  yourPosition:"ඔබේ ස්ථානය: {n} න් {r} වන ස්ථානය",
  averagePct:"සාමාන්‍ය %",
  noLeaderboard:"තවම ප්‍රකාශිත ප්‍රතිඵල නැත; ප්‍රමුඛ පුවරුව හිස්ය.",
  awaitingExcluded:"ලකුණු කිරීමට බලා සිටින ඉදිරිපත් කිරීම් {n} ක් තවම ගණන් ගෙන නැත.",
  scope:"විෂය පථය",
  allWord:"සියල්ල",
  viewWord:"බලන්න",
  pendingPayments:"අනුමැතියට බලා සිටින ගෙවීම්",
  pendingRegs:"අනුමැතියට බලා සිටින ලියාපදිංචි",
  objectiveAuto:"ස්වයංක්‍රීයව ලකුණු කළ වෛෂයික ප්‍රශ්න",
  yourPick:"ඔබේ පිළිතුර",
  countedNote:"මුළු එකතුවට ගණන් ගැනුණි",
  notCountedNote:"ගණන් ගෙන නැත (විකල්ප කොටස)"
}};


/* ============ v3 strings: menu / timetable / blueprint ============ */
Object.assign(L.en,{
  systemName:"ICT Pulse", home:"Home", more:"More", menu:"Menu",
  grpOverview:"Overview", grpExams:"Exams", grpStudents:"Students",
  grpResults:"Results", grpSystem:"System", grpMyLearning:"My learning",
  timetable:"Timetable", blueprint:"Paper blueprint", registrations:"Registrations",
  paymentsMenu:"Payments", modelAnswers:"Model answers",
  collapseMenu:"Collapse menu", expandMenu:"Expand menu",
  nextExam:"Next exam", viewTimetable:"View timetable", quickActions:"Quick actions",
  noModelAnswers:"No model answers have been released for your published results yet.",
  modelForExam:"Model answers — {title}",
  timetableSub:"All exams by date and time. Tap an exam to open it.",
  listView:"List", weekView:"Week", monthView:"Month", today:"Today",
  prevPeriod:"Previous", nextPeriod:"Next", allStatuses:"All statuses",
  noTimetable:"No exams match these filters.", viewDetails:"Details",
  startsInShort:"Starts in {time}", clashBadge:"Time clash",
  clashTitle:"Exam time clash",
  clashBody:"This exam overlaps another published exam for the same students:",
  clashLine:"{title} — {date}, {start} – {end}",
  saveAnyway:"Save anyway", goBack:"Go back",
  blueprintTitle:"Paper blueprint generator",
  blueprintSub:"Set rules by topic, difficulty, type and marks. Questions are drawn only from the question bank — wrong topics or difficulties are never substituted.",
  blueprintName:"Blueprint / paper name", targetMarks:"Target total marks",
  blueprintRules:"Blueprint rules", addRule:"Add rule", ruleLabel:"Rule {n}",
  anyTopic:"Any topic", anyDifficulty:"Any difficulty", anyType:"Any type",
  countLbl:"Questions needed", marksEach:"Marks each", ruleMarks:"Rule marks",
  availableInBank:"{n} in bank", totalQuestions:"Total questions",
  plannedMarks:"Planned marks", topicBalance:"Topic balance",
  difficultyBalance:"Difficulty balance", generatePaper:"Generate paper",
  regenerate:"Regenerate", previewPaper:"Generated paper preview",
  noPreview:"No paper generated yet. Set your rules, then tap Generate paper.",
  replaceQuestion:"Replace", shortageTitle:"Not enough questions in the bank",
  shortageLine:"{topic} · {difficulty} · {type}: needed {need}, available {have}",
  shortageNote:"Add more questions to the question bank, or reduce this rule. Nothing was substituted.",
  exactTarget:"Matches the target total.", overTarget:"{n} marks over the target.",
  underTarget:"{n} marks under the target.",
  saveAsExam:"Save as new exam draft", addToExisting:"Add to existing exam",
  chooseSection:"Section (optional)", createDraftExam:"Create draft exam",
  addQuestionsBtn:"Add questions", blueprintAdded:"{n} question(s) added to the exam as copies. The bank is unchanged.",
  blueprintSavedExam:"Draft exam created with {n} question(s). The bank is unchanged.",
  blueprintNameReq:"Give the blueprint a name first.",
  rulesReq:"Add at least one rule with a question count above 0.",
  noReplacement:"No other matching question is available in the bank to replace this one.",
  selectedFromRule:"Rule {n}", generateFirst:"Generate the paper first.",
  shortageBlocks:"The paper has shortages. You can still save the questions that were found."
});
Object.assign(L.ta,{
  systemName:"ICT Pulse", home:"முகப்பு", more:"மேலும்", menu:"பட்டியல்",
  grpOverview:"மேலோட்டம்", grpExams:"பரீட்சைகள்", grpStudents:"மாணவர்கள்",
  grpResults:"முடிவுகள்", grpSystem:"முறைமை", grpMyLearning:"எனது கற்றல்",
  timetable:"கால அட்டவணை", blueprint:"வினாத்தாள் வரைவு", registrations:"பதிவுகள்",
  paymentsMenu:"கொடுப்பனவுகள்", modelAnswers:"மாதிரி விடைகள்",
  collapseMenu:"பட்டியலைச் சுருக்குக", expandMenu:"பட்டியலை விரிக்க",
  nextExam:"அடுத்த பரீட்சை", viewTimetable:"கால அட்டவணையைப் பார்க்க",
  quickActions:"விரைவுச் செயல்கள்",
  noModelAnswers:"உங்கள் வெளியிடப்பட்ட முடிவுகளுக்கு இன்னும் மாதிரி விடைகள் வெளியிடப்படவில்லை.",
  modelForExam:"மாதிரி விடைகள் — {title}",
  timetableSub:"திகதி மற்றும் நேரப்படி அனைத்துப் பரீட்சைகளும். திறக்கப் பரீட்சையைத் தொடவும்.",
  listView:"பட்டியல்", weekView:"வாரம்", monthView:"மாதம்", today:"இன்று",
  prevPeriod:"முந்தையது", nextPeriod:"அடுத்தது", allStatuses:"அனைத்து நிலைகளும்",
  noTimetable:"இந்த வடிப்பான்களுக்குப் பொருந்தும் பரீட்சைகள் இல்லை.", viewDetails:"விபரங்கள்",
  startsInShort:"{time} இல் ஆரம்பிக்கும்", clashBadge:"நேர மோதல்",
  clashTitle:"பரீட்சை நேர மோதல்",
  clashBody:"இந்தப் பரீட்சை அதே மாணவர்களுக்கான வேறொரு வெளியிடப்பட்ட பரீட்சையுடன் நேரத்தில் மோதுகிறது:",
  clashLine:"{title} — {date}, {start} – {end}",
  saveAnyway:"எப்படியும் சேமிக்க", goBack:"பின்செல்க",
  blueprintTitle:"வினாத்தாள் வரைவு உருவாக்கி",
  blueprintSub:"தலைப்பு, கடினத்தன்மை, வகை மற்றும் புள்ளிகளால் விதிகளை அமைக்கவும். வினாக்கள் வினா வங்கியிலிருந்து மட்டுமே எடுக்கப்படும் — தவறான தலைப்பு அல்லது கடினத்தன்மை ஒருபோதும் மாற்றப்படாது.",
  blueprintName:"வரைவு / வினாத்தாள் பெயர்", targetMarks:"இலக்கு மொத்தப் புள்ளிகள்",
  blueprintRules:"வரைவு விதிகள்", addRule:"விதியைச் சேர்க்க", ruleLabel:"விதி {n}",
  anyTopic:"எந்தத் தலைப்பும்", anyDifficulty:"எந்தக் கடினத்தன்மையும்", anyType:"எந்த வகையும்",
  countLbl:"தேவையான வினாக்கள்", marksEach:"ஒவ்வொன்றுக்கும் புள்ளிகள்", ruleMarks:"விதிப் புள்ளிகள்",
  availableInBank:"வங்கியில் {n}", totalQuestions:"மொத்த வினாக்கள்",
  plannedMarks:"திட்டமிட்ட புள்ளிகள்", topicBalance:"தலைப்புச் சமநிலை",
  difficultyBalance:"கடினத்தன்மைச் சமநிலை", generatePaper:"வினாத்தாளை உருவாக்குக",
  regenerate:"மீண்டும் உருவாக்குக", previewPaper:"உருவாக்கப்பட்ட வினாத்தாள் முன்னோட்டம்",
  noPreview:"இன்னும் வினாத்தாள் உருவாக்கப்படவில்லை. விதிகளை அமைத்து, வினாத்தாளை உருவாக்குக என்பதைத் தொடவும்.",
  replaceQuestion:"மாற்றுக", shortageTitle:"வங்கியில் போதுமான வினாக்கள் இல்லை",
  shortageLine:"{topic} · {difficulty} · {type}: தேவை {need}, கிடைப்பது {have}",
  shortageNote:"வினா வங்கியில் மேலும் வினாக்களைச் சேர்க்கவும் அல்லது இந்த விதியைக் குறைக்கவும். எதுவும் மாற்றப்படவில்லை.",
  exactTarget:"இலக்கு மொத்தத்துடன் பொருந்துகிறது.", overTarget:"இலக்கை விட {n} புள்ளிகள் அதிகம்.",
  underTarget:"இலக்கை விட {n} புள்ளிகள் குறைவு.",
  saveAsExam:"புதிய பரீட்சை வரைவாகச் சேமிக்க", addToExisting:"இருக்கும் பரீட்சையில் சேர்க்க",
  chooseSection:"பகுதி (விருப்பம்)", createDraftExam:"வரைவுப் பரீட்சையை உருவாக்குக",
  addQuestionsBtn:"வினாக்களைச் சேர்க்க",
  blueprintAdded:"{n} வினா(க்கள்) பிரதிகளாகப் பரீட்சையில் சேர்க்கப்பட்டன. வங்கி மாறவில்லை.",
  blueprintSavedExam:"{n} வினா(க்களுடன்) வரைவுப் பரீட்சை உருவாக்கப்பட்டது. வங்கி மாறவில்லை.",
  blueprintNameReq:"முதலில் வரைவுக்குப் பெயர் கொடுக்கவும்.",
  rulesReq:"0 இலும் அதிக வினா எண்ணிக்கையுடன் குறைந்தது ஒரு விதியைச் சேர்க்கவும்.",
  noReplacement:"இதை மாற்ற வங்கியில் வேறு பொருந்தும் வினா இல்லை.",
  selectedFromRule:"விதி {n}", generateFirst:"முதலில் வினாத்தாளை உருவாக்கவும்.",
  shortageBlocks:"வினாத்தாளில் பற்றாக்குறைகள் உள்ளன. கிடைத்த வினாக்களை இன்னும் சேமிக்கலாம்."
});
Object.assign(L.si,{
  systemName:"ICT Pulse", home:"මුල් පිටුව", more:"තවත්", menu:"මෙනුව",
  grpOverview:"දළ විශ්ලේෂණය", grpExams:"විභාග", grpStudents:"ශිෂ්‍යයින්",
  grpResults:"ප්‍රතිඵල", grpSystem:"පද්ධතිය", grpMyLearning:"මගේ ඉගෙනුම",
  timetable:"කාලසටහන", blueprint:"ප්‍රශ්න පත්‍ර සැලැස්ම", registrations:"ලියාපදිංචි",
  paymentsMenu:"ගෙවීම්", modelAnswers:"ආදර්ශ පිළිතුරු",
  collapseMenu:"මෙනුව හකුළන්න", expandMenu:"මෙනුව දිග හරින්න",
  nextExam:"ඊළඟ විභාගය", viewTimetable:"කාලසටහන බලන්න",
  quickActions:"ඉක්මන් ක්‍රියා",
  noModelAnswers:"ඔබේ ප්‍රකාශිත ප්‍රතිඵල සඳහා තවම ආදර්ශ පිළිතුරු නිකුත් කර නැත.",
  modelForExam:"ආදර්ශ පිළිතුරු — {title}",
  timetableSub:"දිනය හා වේලාව අනුව සියලු විභාග. විවෘත කිරීමට විභාගයක් තට්ටු කරන්න.",
  listView:"ලැයිස්තුව", weekView:"සතිය", monthView:"මාසය", today:"අද",
  prevPeriod:"පෙර", nextPeriod:"ඊළඟ", allStatuses:"සියලු තත්ත්ව",
  noTimetable:"මෙම පෙරහන්වලට ගැළපෙන විභාග නැත.", viewDetails:"විස්තර",
  startsInShort:"{time} කින් ආරම්භ වේ", clashBadge:"වේලා ගැටුම",
  clashTitle:"විභාග වේලා ගැටුම",
  clashBody:"මෙම විභාගය එම ශිෂ්‍යයින් සඳහාම වූ වෙනත් ප්‍රකාශිත විභාගයක් සමඟ වේලාවෙන් ගැටේ:",
  clashLine:"{title} — {date}, {start} – {end}",
  saveAnyway:"කෙසේ හෝ සුරකින්න", goBack:"ආපසු යන්න",
  blueprintTitle:"ප්‍රශ්න පත්‍ර සැලැස්ම සාදන්නා",
  blueprintSub:"මාතෘකාව, අපහසුතාව, වර්ගය හා ලකුණු අනුව නීති සකසන්න. ප්‍රශ්න ගනු ලබන්නේ ප්‍රශ්න බැංකුවෙන් පමණි — වැරදි මාතෘකා හෝ අපහසුතා කිසිවිටෙක ආදේශ නොකෙරේ.",
  blueprintName:"සැලැස්මේ / ප්‍රශ්න පත්‍රයේ නම", targetMarks:"ඉලක්කගත මුළු ලකුණු",
  blueprintRules:"සැලැස්මේ නීති", addRule:"නීතියක් එක් කරන්න", ruleLabel:"නීතිය {n}",
  anyTopic:"ඕනෑම මාතෘකාවක්", anyDifficulty:"ඕනෑම අපහසුතාවක්", anyType:"ඕනෑම වර්ගයක්",
  countLbl:"අවශ්‍ය ප්‍රශ්න", marksEach:"එකකට ලකුණු", ruleMarks:"නීතියේ ලකුණු",
  availableInBank:"බැංකුවේ {n} ක්", totalQuestions:"මුළු ප්‍රශ්න",
  plannedMarks:"සැලසුම් කළ ලකුණු", topicBalance:"මාතෘකා සමතුලිතතාව",
  difficultyBalance:"අපහසුතා සමතුලිතතාව", generatePaper:"ප්‍රශ්න පත්‍රය සාදන්න",
  regenerate:"නැවත සාදන්න", previewPaper:"සාදන ලද ප්‍රශ්න පත්‍ර පෙරදසුන",
  noPreview:"තවම ප්‍රශ්න පත්‍රයක් සාදා නැත. නීති සකසා ප්‍රශ්න පත්‍රය සාදන්න තට්ටු කරන්න.",
  replaceQuestion:"ආදේශ කරන්න", shortageTitle:"බැංකුවේ ප්‍රමාණවත් ප්‍රශ්න නැත",
  shortageLine:"{topic} · {difficulty} · {type}: අවශ්‍ය {need}, ඇත්තේ {have}",
  shortageNote:"ප්‍රශ්න බැංකුවට තවත් ප්‍රශ්න එක් කරන්න, නැතහොත් මෙම නීතිය අඩු කරන්න. කිසිවක් ආදේශ නොකෙරිණි.",
  exactTarget:"ඉලක්කගත එකතුවට ගැළපේ.", overTarget:"ඉලක්කයට වඩා ලකුණු {n} ක් වැඩිය.",
  underTarget:"ඉලක්කයට වඩා ලකුණු {n} ක් අඩුය.",
  saveAsExam:"නව විභාග කෙටුම්පතක් ලෙස සුරකින්න", addToExisting:"පවතින විභාගයට එක් කරන්න",
  chooseSection:"කොටස (අත්‍යවශ්‍ය නොවේ)", createDraftExam:"කෙටුම්පත් විභාගය සාදන්න",
  addQuestionsBtn:"ප්‍රශ්න එක් කරන්න",
  blueprintAdded:"ප්‍රශ්න {n} ක් පිටපත් ලෙස විභාගයට එක් කෙරිණි. බැංකුව නොවෙනස්ව පවතී.",
  blueprintSavedExam:"ප්‍රශ්න {n} ක් සමඟ කෙටුම්පත් විභාගය සාදන ලදී. බැංකුව නොවෙනස්ව පවතී.",
  blueprintNameReq:"පළමුව සැලැස්මට නමක් දෙන්න.",
  rulesReq:"0 ට වැඩි ප්‍රශ්න ගණනක් සහිත අවම වශයෙන් එක් නීතියක් එක් කරන්න.",
  noReplacement:"මෙය ආදේශ කිරීමට බැංකුවේ වෙනත් ගැළපෙන ප්‍රශ්නයක් නැත.",
  selectedFromRule:"නීතිය {n}", generateFirst:"පළමුව ප්‍රශ්න පත්‍රය සාදන්න.",
  shortageBlocks:"ප්‍රශ්න පත්‍රයේ අඩුපාඩු ඇත. හමු වූ ප්‍රශ්න තවමත් සුරැකිය හැක."
});


/* ============ v4 i18n: daily quiz + seasons/points/badges/streaks ============ */
Object.assign(L.en,{
  dailyQuiz:"Daily Quiz", seasons:"Seasons & points", rewards:"My points & badges",
  loginHeroTitle:"Exams, Daily Quiz and rewards in one place",
  loginHeroSub:"Sit timed exams, keep your daily streak, earn points and badges, and follow your rank.",
  loginPoint1:"Timed online exams with instant objective marking",
  loginPoint2:"A short Daily Quiz every day — build your streak",
  loginPoint3:"Season points, badges and leaderboard ranks",
  welcomeBack:"Welcome back", adminHeroSub:"Here is what needs your attention today.",
  studentHeroSub:"Keep your streak going and climb the season leaderboard.",
  topStudents:"Top students this season", noSeasonPoints:"No season points yet.",
  dailyQuizAdminSub:"Schedule one short objective quiz per day for each class / batch. Points and streaks update automatically.",
  dailyQuizStudentSub:"One attempt per day. Correct answers earn season points and grow your streak.",
  todaysQuiz:"Today's Daily Quiz", noQuizToday:"No Daily Quiz is scheduled for you today. Check again tomorrow!",
  quizDoneToday:"You completed today's Daily Quiz. Well done!",
  startQuiz:"Start Daily Quiz", resumeQuiz:"Resume Daily Quiz", viewQuizResult:"View today's result",
  startQuizTitle:"Start today's Daily Quiz?",
  quizOneAttemptRule:"One attempt per day. The timer starts when you begin and the quiz auto-submits when time ends. You see correct answers and explanations right after submitting.",
  pointsPerCorrectShort:"{n} points per correct answer",
  newDailyQuiz:"New Daily Quiz", editDailyQuiz:"Edit Daily Quiz", quizTitle:"Quiz title",
  quizDate:"Quiz date", targetClass:"Target class (blank = all)", targetBatch:"Target batch (blank = all)",
  quizTargetHint:"Leave class and batch blank for all students. One quiz per target group per day.",
  timeLimitMin:"Time limit (minutes)", pointsPerCorrect:"Points per correct answer",
  publishQuiz:"Publish quiz", unpublishQuiz:"Unpublish", duplicateNextDay:"Duplicate to next day",
  quizSaved:"Daily Quiz saved.", quizDeleted:"Daily Quiz deleted.",
  confirmDeleteQuiz:"Delete this Daily Quiz and its attempts?",
  quizDuplicateWarn:"Another Daily Quiz already exists for this date and target group. Students get one attempt per day, so only the first matching quiz is used. Save anyway?",
  questionsInQuiz:"Questions in this quiz", noQuizQuestions:"No questions yet. Add from the question bank, add manually, or auto-pick.",
  addFromBank:"Add from question bank", addManually:"Add question manually",
  quizObjectiveOnly:"Daily Quiz uses objective questions only (MCQ, multiple-correct, true/false, fill-blank, matching) so results are instant.",
  autoPick:"Auto-pick from bank", autoPickHint:"Pick objective bank questions by subject, topic and difficulty.",
  pickCount:"How many", autoPickBtn:"Auto-pick questions",
  autoPicked:"{n} question(s) added from the bank.",
  autoPickShortage:"Only {n} matching objective question(s) were available in the bank.",
  addedToQuiz:"Question added to the Daily Quiz (a copy).",
  noDailyQuizzes:"No Daily Quizzes scheduled yet. Create today's quiz to get started.",
  participationReport:"Participation report", reportDate:"Report date",
  attempted:"Attempted", notAttempted:"Not attempted", averageScore:"Average score",
  noQuizThatDay:"No Daily Quiz on this date.", quizParticipation:"{a} of {b} attempted",
  quizHistory:"My Daily Quiz history", historyCalendar:"Last 14 days",
  missed:"Missed", doneWord:"Done", noQuizHistory:"No Daily Quiz attempts yet.",
  quizLeaderboard:"Daily Quiz leaderboard", dailyBoard:"Today", weeklyBoard:"This week",
  noQuizBoard:"No Daily Quiz attempts in this period yet.",
  submitQuiz:"Submit quiz", submitQuizConfirm:"Submit your Daily Quiz? You cannot change answers after submitting.",
  quizSubmitted:"Daily Quiz submitted.", quizTimeUp:"Time is up — your Daily Quiz was submitted automatically.",
  quizResultTitle:"Daily Quiz result", correctCount:"{a} of {b} correct",
  pointsEarned:"Points earned", yourScore:"Your score", wellDone:"Well done!", keepGoing:"Good effort — keep going!",
  explanation:"Explanation", newBadgeEarned:"New badge earned!",
  seasonsSub:"Monthly seasons with points from exams and Daily Quiz, badges and streaks.",
  season:"Season", newSeason:"New season", editSeason:"Edit season", seasonName:"Season name",
  startDate:"Start date", endDate:"End date", seasonStatus:"Status",
  activeWord:"Active", archivedWord:"Archived", seasonSaved:"Season saved.",
  confirmDeleteSeason:"Delete this season? Its points entries will be removed.",
  pointsRules:"Points rules", examPointsPerPercent:"Exam points per 1% (published result)",
  defaultQuizPoints:"Default Daily Quiz points per correct answer",
  streakBonusPoints:"Streak bonus points (per day, from day 2)",
  participationPoints:"Participation points (per published exam / completed quiz)",
  ruleExamText:"Published exam result: {n} point(s) for each 1% scored.",
  ruleQuizText:"Daily Quiz: points per correct answer set on each quiz (default {n}).",
  ruleStreakText:"Streak bonus: +{n} points for each day your Daily Quiz streak continues, from day 2 onwards.",
  rulePartText:"Participation: +{n} points for each published exam result and each completed Daily Quiz.",
  recalcNote:"Points go to the season covering the exam / quiz date. Changing rules recalculates the whole season — points are never counted twice.",
  seasonPoints:"Season points", points:"points", totalPoints:"Total points",
  pointsLedger:"Points history", awardsCount:"{n} awards", noLedger:"No points yet. Sit an exam or complete the Daily Quiz to earn points.",
  sourceExam:"Exam result", sourceQuiz:"Daily Quiz", sourceStreak:"Streak bonus",
  sourceParticipation:"Participation", sourceBadge:"Badge",
  studentPointsLookup:"Student points, badges & streak",
  badges:"Badges", myBadges:"My badges", earnedWord:"Earned", lockedWord:"Locked",
  badgeEarnedOn:"Earned {d}", badgesEarnedCount:"{n} badge(s) earned",
  progressOf:"{a} / {b}",
  badgeFirstQuiz:"First Quiz", badgeFirstQuizDesc:"Complete your first Daily Quiz",
  badgeStreak3:"3-Day Streak", badgeStreak3Desc:"Complete the Daily Quiz 3 days in a row",
  badgeStreak7:"7-Day Streak", badgeStreak7Desc:"Complete the Daily Quiz 7 days in a row",
  badgePerfect:"Perfect Score", badgePerfectDesc:"Score 100% in a Daily Quiz or published exam",
  badgeTop10:"Top 10", badgeTop10Desc:"Reach the Top 10 of the active season leaderboard",
  badgePoints100:"100 Points", badgePoints100Desc:"Earn 100 points in one season",
  badgePoints500:"500 Points", badgePoints500Desc:"Earn 500 points in one season",
  badgeQuiz10:"Quiz Regular", badgeQuiz10Desc:"Complete 10 Daily Quizzes",
  streak:"Streak", currentStreak:"Current streak", longestStreak:"Longest streak",
  streakDays:"{n} day(s)", keepStreak:"Complete today's quiz to keep your streak!",
  streakRuleText:"Complete the Daily Quiz every day to grow your streak. Miss a day and the current streak resets — your longest streak is kept.",
  rewardsSub:"Your season points, badges, streak and points history.",
  seasonLeaderboard:"Season (points)", pastSeasons:"Past seasons are viewable in the season list.",
  myRank:"My rank", noSeasons:"No seasons yet. Create the first season to start awarding points.",
  viewRewards:"Points & badges", quizQuestionsCount:"{n} question(s)",
  todayWord:"Today", upcomingQuizzes:"Upcoming quizzes", pastQuizzes:"Past quizzes",
  allQuizzes:"All Daily Quizzes", targetLabel:"Target"
});
Object.assign(L.ta,{
  dailyQuiz:"தினசரி வினாடி வினா", seasons:"பருவங்கள் & புள்ளிகள்", rewards:"எனது புள்ளிகள் & சின்னங்கள்",
  loginHeroTitle:"பரீட்சைகள், தினசரி வினாடி வினா, வெகுமதிகள் — ஒரே இடத்தில்",
  loginHeroSub:"நேரக் கட்டுப்பாட்டுப் பரீட்சைகளில் அமரவும், தினசரித் தொடரைப் பேணவும், புள்ளிகளும் சின்னங்களும் பெறவும், உங்கள் தரவரிசையைப் பின்தொடரவும்.",
  loginPoint1:"உடனடிப் புறநிலை மதிப்பீட்டுடன் நேரப் பரீட்சைகள்",
  loginPoint2:"ஒவ்வொரு நாளும் குறுகிய தினசரி வினாடி வினா — உங்கள் தொடரை வளர்க்கவும்",
  loginPoint3:"பருவப் புள்ளிகள், சின்னங்கள், முன்னணித் தரவரிசை",
  welcomeBack:"மீண்டும் வரவேற்கிறோம்", adminHeroSub:"இன்று உங்கள் கவனம் தேவைப்படுவது இதோ.",
  studentHeroSub:"உங்கள் தொடரைத் தொடர்ந்து பருவ முன்னணிப் பட்டியலில் முன்னேறவும்.",
  topStudents:"இந்தப் பருவத்தின் முன்னணி மாணவர்கள்", noSeasonPoints:"இன்னும் பருவப் புள்ளிகள் இல்லை.",
  dailyQuizAdminSub:"ஒவ்வொரு வகுப்பு / குழுவுக்கும் ஒரு நாளைக்கு ஒரு குறுகிய புறநிலை வினாடி வினாவைத் திட்டமிடவும். புள்ளிகளும் தொடர்களும் தானாகப் புதுப்பிக்கப்படும்.",
  dailyQuizStudentSub:"ஒரு நாளைக்கு ஒரு முயற்சி. சரியான விடைகள் பருவப் புள்ளிகளைத் தந்து உங்கள் தொடரை வளர்க்கும்.",
  todaysQuiz:"இன்றைய தினசரி வினாடி வினா", noQuizToday:"இன்று உங்களுக்குத் தினசரி வினாடி வினா திட்டமிடப்படவில்லை. நாளை மீண்டும் பார்க்கவும்!",
  quizDoneToday:"இன்றைய தினசரி வினாடி வினாவை நிறைவு செய்துவிட்டீர்கள். நன்று!",
  startQuiz:"தினசரி வினாடி வினாவை ஆரம்பிக்க", resumeQuiz:"தினசரி வினாடி வினாவைத் தொடர்க", viewQuizResult:"இன்றைய முடிவைப் பார்க்க",
  startQuizTitle:"இன்றைய தினசரி வினாடி வினாவை ஆரம்பிக்கவா?",
  quizOneAttemptRule:"ஒரு நாளைக்கு ஒரு முயற்சி. நீங்கள் ஆரம்பிக்கும் போது நேரம் தொடங்கும்; நேரம் முடிந்ததும் வினாடி வினா தானாகச் சமர்ப்பிக்கப்படும். சமர்ப்பித்தவுடன் சரியான விடைகளையும் விளக்கங்களையும் பார்க்கலாம்.",
  pointsPerCorrectShort:"சரியான விடை ஒன்றுக்கு {n} புள்ளிகள்",
  newDailyQuiz:"புதிய தினசரி வினாடி வினா", editDailyQuiz:"தினசரி வினாடி வினாவை மாற்றுக", quizTitle:"வினாடி வினாத் தலைப்பு",
  quizDate:"வினாடி வினாத் திகதி", targetClass:"இலக்கு வகுப்பு (வெறுமை = அனைத்தும்)", targetBatch:"இலக்குக் குழு (வெறுமை = அனைத்தும்)",
  quizTargetHint:"அனைத்து மாணவர்களுக்கும் வகுப்பையும் குழுவையும் வெறுமையாக விடவும். ஒரு இலக்குக் குழுவுக்கு ஒரு நாளைக்கு ஒரு வினாடி வினா.",
  timeLimitMin:"நேர வரம்பு (நிமிடங்கள்)", pointsPerCorrect:"சரியான விடை ஒன்றுக்கான புள்ளிகள்",
  publishQuiz:"வினாடி வினாவை வெளியிடுக", unpublishQuiz:"வெளியீட்டை நீக்குக", duplicateNextDay:"அடுத்த நாளுக்குப் பிரதி செய்க",
  quizSaved:"தினசரி வினாடி வினா சேமிக்கப்பட்டது.", quizDeleted:"தினசரி வினாடி வினா நீக்கப்பட்டது.",
  confirmDeleteQuiz:"இந்தத் தினசரி வினாடி வினாவையும் அதன் முயற்சிகளையும் நீக்கவா?",
  quizDuplicateWarn:"இந்தத் திகதிக்கும் இலக்குக் குழுவுக்கும் ஏற்கனவே வேறொரு தினசரி வினாடி வினா உள்ளது. மாணவர்களுக்கு ஒரு நாளைக்கு ஒரு முயற்சி மட்டுமே; முதலில் பொருந்தும் வினாடி வினா மட்டுமே பயன்படும். எப்படியும் சேமிக்கவா?",
  questionsInQuiz:"இந்த வினாடி வினாவிலுள்ள வினாக்கள்", noQuizQuestions:"இன்னும் வினாக்கள் இல்லை. வினா வங்கியிலிருந்து சேர்க்கவும், கையால் சேர்க்கவும் அல்லது தானாகத் தெரிவு செய்யவும்.",
  addFromBank:"வினா வங்கியிலிருந்து சேர்க்க", addManually:"வினாவைக் கையால் சேர்க்க",
  quizObjectiveOnly:"தினசரி வினாடி வினாவில் புறநிலை வினாக்கள் மட்டுமே (MCQ, பல-சரி, சரி/பிழை, வெற்றிடம், பொருத்துதல்); எனவே முடிவுகள் உடனடியாகக் கிடைக்கும்.",
  autoPick:"வங்கியிலிருந்து தானாகத் தெரிவு", autoPickHint:"பாடம், தலைப்பு, கடினத்தன்மையால் புறநிலை வங்கி வினாக்களைத் தெரிவு செய்க.",
  pickCount:"எத்தனை", autoPickBtn:"வினாக்களைத் தானாகத் தெரிவு செய்க",
  autoPicked:"{n} வினா(க்கள்) வங்கியிலிருந்து சேர்க்கப்பட்டன.",
  autoPickShortage:"வங்கியில் பொருந்தும் {n} புறநிலை வினா(க்கள்) மட்டுமே கிடைத்தன.",
  addedToQuiz:"வினா தினசரி வினாடி வினாவில் சேர்க்கப்பட்டது (பிரதி).",
  noDailyQuizzes:"இன்னும் தினசரி வினாடி வினாக்கள் திட்டமிடப்படவில்லை. ஆரம்பிக்க இன்றைய வினாடி வினாவை உருவாக்கவும்.",
  participationReport:"பங்கேற்பு அறிக்கை", reportDate:"அறிக்கைத் திகதி",
  attempted:"முயற்சித்தவர்கள்", notAttempted:"முயற்சிக்காதவர்கள்", averageScore:"சராசரிப் புள்ளிகள்",
  noQuizThatDay:"இந்தத் திகதியில் தினசரி வினாடி வினா இல்லை.", quizParticipation:"{b} இல் {a} முயற்சித்தனர்",
  quizHistory:"எனது தினசரி வினாடி வினா வரலாறு", historyCalendar:"கடந்த 14 நாட்கள்",
  missed:"தவறவிட்டது", doneWord:"நிறைவு", noQuizHistory:"இன்னும் தினசரி வினாடி வினா முயற்சிகள் இல்லை.",
  quizLeaderboard:"தினசரி வினாடி வினா முன்னணிப் பட்டியல்", dailyBoard:"இன்று", weeklyBoard:"இந்த வாரம்",
  noQuizBoard:"இந்தக் காலத்தில் இன்னும் தினசரி வினாடி வினா முயற்சிகள் இல்லை.",
  submitQuiz:"வினாடி வினாவைச் சமர்ப்பிக்க", submitQuizConfirm:"உங்கள் தினசரி வினாடி வினாவைச் சமர்ப்பிக்கவா? சமர்ப்பித்த பின் விடைகளை மாற்ற முடியாது.",
  quizSubmitted:"தினசரி வினாடி வினா சமர்ப்பிக்கப்பட்டது.", quizTimeUp:"நேரம் முடிந்தது — உங்கள் தினசரி வினாடி வினா தானாகச் சமர்ப்பிக்கப்பட்டது.",
  quizResultTitle:"தினசரி வினாடி வினா முடிவு", correctCount:"{b} இல் {a} சரி",
  pointsEarned:"பெற்ற புள்ளிகள்", yourScore:"உங்கள் புள்ளிகள்", wellDone:"நன்று!", keepGoing:"நல்ல முயற்சி — தொடரவும்!",
  explanation:"விளக்கம்", newBadgeEarned:"புதிய சின்னம் பெறப்பட்டது!",
  seasonsSub:"பரீட்சைகள் மற்றும் தினசரி வினாடி வினாவிலிருந்து புள்ளிகள், சின்னங்கள், தொடர்களுடன் மாதாந்தப் பருவங்கள்.",
  season:"பருவம்", newSeason:"புதிய பருவம்", editSeason:"பருவத்தை மாற்றுக", seasonName:"பருவப் பெயர்",
  startDate:"ஆரம்பத் திகதி", endDate:"முடிவுத் திகதி", seasonStatus:"நிலை",
  activeWord:"செயலில்", archivedWord:"காப்பகப்படுத்தப்பட்டது", seasonSaved:"பருவம் சேமிக்கப்பட்டது.",
  confirmDeleteSeason:"இந்தப் பருவத்தை நீக்கவா? அதன் புள்ளிப் பதிவுகள் நீக்கப்படும்.",
  pointsRules:"புள்ளி விதிகள்", examPointsPerPercent:"1% இற்கான பரீட்சைப் புள்ளிகள் (வெளியிடப்பட்ட முடிவு)",
  defaultQuizPoints:"சரியான விடை ஒன்றுக்கான இயல்புநிலை தினசரி வினாடி வினாப் புள்ளிகள்",
  streakBonusPoints:"தொடர் மேலதிகப் புள்ளிகள் (நாளொன்றுக்கு, 2 ஆம் நாளிலிருந்து)",
  participationPoints:"பங்கேற்புப் புள்ளிகள் (வெளியிடப்பட்ட பரீட்சை / நிறைவு செய்த வினாடி வினா ஒன்றுக்கு)",
  ruleExamText:"வெளியிடப்பட்ட பரீட்சை முடிவு: பெற்ற ஒவ்வொரு 1% இற்கும் {n} புள்ளி(கள்).",
  ruleQuizText:"தினசரி வினாடி வினா: ஒவ்வொரு வினாடி வினாவிலும் அமைக்கப்பட்ட சரியான விடை ஒன்றுக்கான புள்ளிகள் (இயல்புநிலை {n}).",
  ruleStreakText:"தொடர் மேலதிகம்: 2 ஆம் நாளிலிருந்து, உங்கள் தினசரி வினாடி வினாத் தொடர் தொடரும் ஒவ்வொரு நாளுக்கும் +{n} புள்ளிகள்.",
  rulePartText:"பங்கேற்பு: வெளியிடப்பட்ட ஒவ்வொரு பரீட்சை முடிவுக்கும் நிறைவு செய்த ஒவ்வொரு தினசரி வினாடி வினாவுக்கும் +{n} புள்ளிகள்.",
  recalcNote:"புள்ளிகள் பரீட்சை / வினாடி வினாத் திகதியை உள்ளடக்கும் பருவத்திற்குச் செல்லும். விதிகளை மாற்றினால் முழுப் பருவமும் மீண்டும் கணிக்கப்படும் — புள்ளிகள் ஒருபோதும் இருமுறை கணிக்கப்படாது.",
  seasonPoints:"பருவப் புள்ளிகள்", points:"புள்ளிகள்", totalPoints:"மொத்தப் புள்ளிகள்",
  pointsLedger:"புள்ளி வரலாறு", awardsCount:"{n} புள்ளிப் பதிவுகள்", noLedger:"இன்னும் புள்ளிகள் இல்லை. புள்ளிகள் பெறப் பரீட்சையில் அமரவும் அல்லது தினசரி வினாடி வினாவை நிறைவு செய்யவும்.",
  sourceExam:"பரீட்சை முடிவு", sourceQuiz:"தினசரி வினாடி வினா", sourceStreak:"தொடர் மேலதிகம்",
  sourceParticipation:"பங்கேற்பு", sourceBadge:"சின்னம்",
  studentPointsLookup:"மாணவர் புள்ளிகள், சின்னங்கள் & தொடர்",
  badges:"சின்னங்கள்", myBadges:"எனது சின்னங்கள்", earnedWord:"பெறப்பட்டது", lockedWord:"பூட்டப்பட்டது",
  badgeEarnedOn:"{d} அன்று பெறப்பட்டது", badgesEarnedCount:"{n} சின்னம்(கள்) பெறப்பட்டன",
  progressOf:"{a} / {b}",
  badgeFirstQuiz:"முதல் வினாடி வினா", badgeFirstQuizDesc:"உங்கள் முதல் தினசரி வினாடி வினாவை நிறைவு செய்க",
  badgeStreak3:"3 நாள் தொடர்", badgeStreak3Desc:"3 நாட்கள் தொடர்ச்சியாகத் தினசரி வினாடி வினாவை நிறைவு செய்க",
  badgeStreak7:"7 நாள் தொடர்", badgeStreak7Desc:"7 நாட்கள் தொடர்ச்சியாகத் தினசரி வினாடி வினாவை நிறைவு செய்க",
  badgePerfect:"முழுப் புள்ளிகள்", badgePerfectDesc:"தினசரி வினாடி வினாவில் அல்லது வெளியிடப்பட்ட பரீட்சையில் 100% பெறுக",
  badgeTop10:"முதல் 10", badgeTop10Desc:"செயலில் உள்ள பருவ முன்னணிப் பட்டியலில் முதல் 10 இடங்களை அடைக",
  badgePoints100:"100 புள்ளிகள்", badgePoints100Desc:"ஒரு பருவத்தில் 100 புள்ளிகள் பெறுக",
  badgePoints500:"500 புள்ளிகள்", badgePoints500Desc:"ஒரு பருவத்தில் 500 புள்ளிகள் பெறுக",
  badgeQuiz10:"வினாடி வினா வழக்கம்", badgeQuiz10Desc:"10 தினசரி வினாடி வினாக்களை நிறைவு செய்க",
  streak:"தொடர்", currentStreak:"தற்போதைய தொடர்", longestStreak:"மிக நீண்ட தொடர்",
  streakDays:"{n} நாள்(கள்)", keepStreak:"உங்கள் தொடரைப் பேண இன்றைய வினாடி வினாவை நிறைவு செய்க!",
  streakRuleText:"உங்கள் தொடரை வளர்க்க ஒவ்வொரு நாளும் தினசரி வினாடி வினாவை நிறைவு செய்க. ஒரு நாள் தவறவிட்டால் தற்போதைய தொடர் மீட்டமைக்கப்படும் — மிக நீண்ட தொடர் பேணப்படும்.",
  rewardsSub:"உங்கள் பருவப் புள்ளிகள், சின்னங்கள், தொடர், புள்ளி வரலாறு.",
  seasonLeaderboard:"பருவம் (புள்ளிகள்)", pastSeasons:"கடந்த பருவங்களைப் பருவப் பட்டியலில் பார்க்கலாம்.",
  myRank:"எனது தரவரிசை", noSeasons:"இன்னும் பருவங்கள் இல்லை. புள்ளிகள் வழங்க ஆரம்பிக்க முதல் பருவத்தை உருவாக்கவும்.",
  viewRewards:"புள்ளிகள் & சின்னங்கள்", quizQuestionsCount:"{n} வினா(க்கள்)",
  todayWord:"இன்று", upcomingQuizzes:"வரவிருக்கும் வினாடி வினாக்கள்", pastQuizzes:"கடந்த வினாடி வினாக்கள்",
  allQuizzes:"அனைத்துத் தினசரி வினாடி வினாக்களும்", targetLabel:"இலக்கு"
});
Object.assign(L.si,{
  dailyQuiz:"දෛනික ප්‍රශ්නාවලිය", seasons:"වාර සහ ලකුණු", rewards:"මගේ ලකුණු සහ ලාංඡන",
  loginHeroTitle:"විභාග, දෛනික ප්‍රශ්නාවලිය සහ ත්‍යාග එකම තැනක",
  loginHeroSub:"කාලය සීමිත විභාගවලට පෙනී සිටින්න, දෛනික අඛණ්ඩතාව රකින්න, ලකුණු සහ ලාංඡන දිනාගන්න, ඔබේ ස්ථානය නිරීක්ෂණය කරන්න.",
  loginPoint1:"ක්ෂණික වෛෂයික ලකුණු කිරීම සහිත කාලය සීමිත විභාග",
  loginPoint2:"සෑම දිනකම කෙටි දෛනික ප්‍රශ්නාවලියක් — ඔබේ අඛණ්ඩතාව ගොඩනගන්න",
  loginPoint3:"වාර ලකුණු, ලාංඡන සහ ප්‍රමුඛ පුවරු ස්ථාන",
  welcomeBack:"නැවත සාදරයෙන් පිළිගනිමු", adminHeroSub:"අද ඔබේ අවධානය අවශ්‍ය දේ මෙන්න.",
  studentHeroSub:"ඔබේ අඛණ්ඩතාව පවත්වාගෙන වාර ප්‍රමුඛ පුවරුවේ ඉහළට යන්න.",
  topStudents:"මෙම වාරයේ ප්‍රමුඛ ශිෂ්‍යයින්", noSeasonPoints:"තවම වාර ලකුණු නැත.",
  dailyQuizAdminSub:"සෑම පන්තියකටම / කණ්ඩායමකටම දිනකට එක් කෙටි වෛෂයික ප්‍රශ්නාවලියක් සැලසුම් කරන්න. ලකුණු සහ අඛණ්ඩතාව ස්වයංක්‍රීයව යාවත්කාලීන වේ.",
  dailyQuizStudentSub:"දිනකට එක් උත්සාහයක්. නිවැරදි පිළිතුරු වාර ලකුණු ලබාදී ඔබේ අඛණ්ඩතාව වැඩි කරයි.",
  todaysQuiz:"අද දෛනික ප්‍රශ්නාවලිය", noQuizToday:"අද ඔබට දෛනික ප්‍රශ්නාවලියක් සැලසුම් කර නැත. හෙට නැවත බලන්න!",
  quizDoneToday:"ඔබ අද දෛනික ප්‍රශ්නාවලිය සම්පූර්ණ කළා. හොඳයි!",
  startQuiz:"දෛනික ප්‍රශ්නාවලිය ආරම්භ කරන්න", resumeQuiz:"දෛනික ප්‍රශ්නාවලිය දිගටම කරන්න", viewQuizResult:"අද ප්‍රතිඵලය බලන්න",
  startQuizTitle:"අද දෛනික ප්‍රශ්නාවලිය ආරම්භ කරන්නද?",
  quizOneAttemptRule:"දිනකට එක් උත්සාහයක්. ඔබ ආරම්භ කරන විට කාලය ආරම්භ වන අතර කාලය අවසන් වූ විට ප්‍රශ්නාවලිය ස්වයංක්‍රීයව ඉදිරිපත් වේ. ඉදිරිපත් කළ වහාම නිවැරදි පිළිතුරු සහ පැහැදිලි කිරීම් දැකිය හැක.",
  pointsPerCorrectShort:"නිවැරදි පිළිතුරකට ලකුණු {n} ක්",
  newDailyQuiz:"නව දෛනික ප්‍රශ්නාවලිය", editDailyQuiz:"දෛනික ප්‍රශ්නාවලිය සංස්කරණය කරන්න", quizTitle:"ප්‍රශ්නාවලි මාතෘකාව",
  quizDate:"ප්‍රශ්නාවලි දිනය", targetClass:"ඉලක්ක පන්තිය (හිස් = සියල්ල)", targetBatch:"ඉලක්ක කණ්ඩායම (හිස් = සියල්ල)",
  quizTargetHint:"සියලු ශිෂ්‍යයින් සඳහා පන්තිය සහ කණ්ඩායම හිස්ව තබන්න. ඉලක්ක කණ්ඩායමකට දිනකට එක් ප්‍රශ්නාවලියක්.",
  timeLimitMin:"කාල සීමාව (මිනිත්තු)", pointsPerCorrect:"නිවැරදි පිළිතුරකට ලකුණු",
  publishQuiz:"ප්‍රශ්නාවලිය ප්‍රකාශ කරන්න", unpublishQuiz:"ප්‍රකාශය ඉවත් කරන්න", duplicateNextDay:"ඊළඟ දිනයට පිටපත් කරන්න",
  quizSaved:"දෛනික ප්‍රශ්නාවලිය සුරකින ලදී.", quizDeleted:"දෛනික ප්‍රශ්නාවලිය මකන ලදී.",
  confirmDeleteQuiz:"මෙම දෛනික ප්‍රශ්නාවලිය සහ එහි උත්සාහයන් මකන්නද?",
  quizDuplicateWarn:"මෙම දිනය සහ ඉලක්ක කණ්ඩායම සඳහා තවත් දෛනික ප්‍රශ්නාවලියක් දැනටමත් ඇත. ශිෂ්‍යයින්ට දිනකට එක් උත්සාහයක් පමණක් ලැබෙන බැවින් පළමුව ගැළපෙන ප්‍රශ්නාවලිය පමණක් භාවිත වේ. කෙසේ හෝ සුරකින්නද?",
  questionsInQuiz:"මෙම ප්‍රශ්නාවලියේ ප්‍රශ්න", noQuizQuestions:"තවම ප්‍රශ්න නැත. ප්‍රශ්න බැංකුවෙන් එක් කරන්න, අතින් එක් කරන්න, නැතහොත් ස්වයංක්‍රීයව තෝරන්න.",
  addFromBank:"ප්‍රශ්න බැංකුවෙන් එක් කරන්න", addManually:"ප්‍රශ්නය අතින් එක් කරන්න",
  quizObjectiveOnly:"දෛනික ප්‍රශ්නාවලියේ වෛෂයික ප්‍රශ්න පමණක් භාවිත වේ (MCQ, බහු-නිවැරදි, සත්‍ය/අසත්‍ය, හිස් තැන පිරවීම, ගැළපීම) එබැවින් ප්‍රතිඵල ක්ෂණිකය.",
  autoPick:"බැංකුවෙන් ස්වයංක්‍රීයව තෝරන්න", autoPickHint:"විෂය, මාතෘකාව සහ අපහසුතාව අනුව වෛෂයික බැංකු ප්‍රශ්න තෝරන්න.",
  pickCount:"කීයක්ද", autoPickBtn:"ප්‍රශ්න ස්වයංක්‍රීයව තෝරන්න",
  autoPicked:"බැංකුවෙන් ප්‍රශ්න {n} ක් එක් කෙරිණි.",
  autoPickShortage:"බැංකුවේ ගැළපෙන වෛෂයික ප්‍රශ්න {n} ක් පමණක් තිබුණි.",
  addedToQuiz:"ප්‍රශ්නය දෛනික ප්‍රශ්නාවලියට එක් කෙරිණි (පිටපතක්).",
  noDailyQuizzes:"තවම දෛනික ප්‍රශ්නාවලි සැලසුම් කර නැත. ආරම්භ කිරීමට අද ප්‍රශ්නාවලිය සාදන්න.",
  participationReport:"සහභාගීත්ව වාර්තාව", reportDate:"වාර්තා දිනය",
  attempted:"උත්සාහ කළ", notAttempted:"උත්සාහ නොකළ", averageScore:"සාමාන්‍ය ලකුණු",
  noQuizThatDay:"මෙම දිනයේ දෛනික ප්‍රශ්නාවලියක් නැත.", quizParticipation:"{b} න් {a} ක් උත්සාහ කළහ",
  quizHistory:"මගේ දෛනික ප්‍රශ්නාවලි ඉතිහාසය", historyCalendar:"අවසන් දින 14",
  missed:"මඟ හැරුණි", doneWord:"සම්පූර්ණයි", noQuizHistory:"තවම දෛනික ප්‍රශ්නාවලි උත්සාහයන් නැත.",
  quizLeaderboard:"දෛනික ප්‍රශ්නාවලි ප්‍රමුඛ පුවරුව", dailyBoard:"අද", weeklyBoard:"මෙම සතිය",
  noQuizBoard:"මෙම කාලය තුළ තවම දෛනික ප්‍රශ්නාවලි උත්සාහයන් නැත.",
  submitQuiz:"ප්‍රශ්නාවලිය ඉදිරිපත් කරන්න", submitQuizConfirm:"ඔබේ දෛනික ප්‍රශ්නාවලිය ඉදිරිපත් කරන්නද? ඉදිරිපත් කළ පසු පිළිතුරු වෙනස් කළ නොහැක.",
  quizSubmitted:"දෛනික ප්‍රශ්නාවලිය ඉදිරිපත් කෙරිණි.", quizTimeUp:"කාලය අවසන් — ඔබේ දෛනික ප්‍රශ්නාවලිය ස්වයංක්‍රීයව ඉදිරිපත් කෙරිණි.",
  quizResultTitle:"දෛනික ප්‍රශ්නාවලි ප්‍රතිඵලය", correctCount:"{b} න් {a} ක් නිවැරදියි",
  pointsEarned:"ලැබුණු ලකුණු", yourScore:"ඔබේ ලකුණු", wellDone:"හොඳයි!", keepGoing:"හොඳ උත්සාහයක් — දිගටම යන්න!",
  explanation:"පැහැදිලි කිරීම", newBadgeEarned:"නව ලාංඡනයක් දිනාගත්තා!",
  seasonsSub:"විභාග සහ දෛනික ප්‍රශ්නාවලියෙන් ලකුණු, ලාංඡන සහ අඛණ්ඩතාව සහිත මාසික වාර.",
  season:"වාරය", newSeason:"නව වාරය", editSeason:"වාරය සංස්කරණය කරන්න", seasonName:"වාරයේ නම",
  startDate:"ආරම්භක දිනය", endDate:"අවසන් දිනය", seasonStatus:"තත්ත්වය",
  activeWord:"සක්‍රීය", archivedWord:"සංරක්ෂිත", seasonSaved:"වාරය සුරකින ලදී.",
  confirmDeleteSeason:"මෙම වාරය මකන්නද? එහි ලකුණු සටහන් ඉවත් කෙරේ.",
  pointsRules:"ලකුණු නීති", examPointsPerPercent:"1% කට විභාග ලකුණු (ප්‍රකාශිත ප්‍රතිඵලය)",
  defaultQuizPoints:"නිවැරදි පිළිතුරකට පෙරනිමි දෛනික ප්‍රශ්නාවලි ලකුණු",
  streakBonusPoints:"අඛණ්ඩතා අමතර ලකුණු (දිනකට, 2 වන දිනයේ සිට)",
  participationPoints:"සහභාගීත්ව ලකුණු (ප්‍රකාශිත විභාගයකට / සම්පූර්ණ කළ ප්‍රශ්නාවලියකට)",
  ruleExamText:"ප්‍රකාශිත විභාග ප්‍රතිඵලය: ලැබූ සෑම 1% කටම ලකුණු {n} ක්.",
  ruleQuizText:"දෛනික ප්‍රශ්නාවලිය: සෑම ප්‍රශ්නාවලියකම සකසා ඇති නිවැරදි පිළිතුරකට ලකුණු (පෙරනිමිය {n}).",
  ruleStreakText:"අඛණ්ඩතා අමතරය: 2 වන දිනයේ සිට, ඔබේ දෛනික ප්‍රශ්නාවලි අඛණ්ඩතාව දිගටම පවතින සෑම දිනකටම ලකුණු +{n} ක්.",
  rulePartText:"සහභාගීත්වය: සෑම ප්‍රකාශිත විභාග ප්‍රතිඵලයකටම සහ සම්පූර්ණ කළ සෑම දෛනික ප්‍රශ්නාවලියකටම ලකුණු +{n} ක්.",
  recalcNote:"ලකුණු යන්නේ විභාග / ප්‍රශ්නාවලි දිනය අයත් වන වාරයටයි. නීති වෙනස් කිරීමෙන් මුළු වාරයම නැවත ගණනය කෙරේ — ලකුණු කිසිවිටෙක දෙවරක් ගණන් නොකෙරේ.",
  seasonPoints:"වාර ලකුණු", points:"ලකුණු", totalPoints:"මුළු ලකුණු",
  pointsLedger:"ලකුණු ඉතිහාසය", awardsCount:"{n} ලකුණු සටහන්", noLedger:"තවම ලකුණු නැත. ලකුණු ලැබීමට විභාගයකට පෙනී සිටින්න නැතහොත් දෛනික ප්‍රශ්නාවලිය සම්පූර්ණ කරන්න.",
  sourceExam:"විභාග ප්‍රතිඵලය", sourceQuiz:"දෛනික ප්‍රශ්නාවලිය", sourceStreak:"අඛණ්ඩතා අමතරය",
  sourceParticipation:"සහභාගීත්වය", sourceBadge:"ලාංඡනය",
  studentPointsLookup:"ශිෂ්‍ය ලකුණු, ලාංඡන සහ අඛණ්ඩතාව",
  badges:"ලාංඡන", myBadges:"මගේ ලාංඡන", earnedWord:"දිනාගත්", lockedWord:"අගුළු දමා ඇත",
  badgeEarnedOn:"{d} දින දිනාගත්තා", badgesEarnedCount:"ලාංඡන {n} ක් දිනාගෙන ඇත",
  progressOf:"{a} / {b}",
  badgeFirstQuiz:"පළමු ප්‍රශ්නාවලිය", badgeFirstQuizDesc:"ඔබේ පළමු දෛනික ප්‍රශ්නාවලිය සම්පූර්ණ කරන්න",
  badgeStreak3:"දින 3 අඛණ්ඩතාව", badgeStreak3Desc:"දින 3 ක් අඛණ්ඩව දෛනික ප්‍රශ්නාවලිය සම්පූර්ණ කරන්න",
  badgeStreak7:"දින 7 අඛණ්ඩතාව", badgeStreak7Desc:"දින 7 ක් අඛණ්ඩව දෛනික ප්‍රශ්නාවලිය සම්පූර්ණ කරන්න",
  badgePerfect:"සම්පූර්ණ ලකුණු", badgePerfectDesc:"දෛනික ප්‍රශ්නාවලියක හෝ ප්‍රකාශිත විභාගයක 100% ක් ලබාගන්න",
  badgeTop10:"මුල් 10", badgeTop10Desc:"සක්‍රීය වාර ප්‍රමුඛ පුවරුවේ මුල් 10 ට පැමිණෙන්න",
  badgePoints100:"ලකුණු 100", badgePoints100Desc:"එක් වාරයක ලකුණු 100 ක් ලබාගන්න",
  badgePoints500:"ලකුණු 500", badgePoints500Desc:"එක් වාරයක ලකුණු 500 ක් ලබාගන්න",
  badgeQuiz10:"ප්‍රශ්නාවලි නිතිපතා", badgeQuiz10Desc:"දෛනික ප්‍රශ්නාවලි 10 ක් සම්පූර්ණ කරන්න",
  streak:"අඛණ්ඩතාව", currentStreak:"වත්මන් අඛණ්ඩතාව", longestStreak:"දිගම අඛණ්ඩතාව",
  streakDays:"දින {n} ක්", keepStreak:"ඔබේ අඛණ්ඩතාව රැකීමට අද ප්‍රශ්නාවලිය සම්පූර්ණ කරන්න!",
  streakRuleText:"ඔබේ අඛණ්ඩතාව වැඩි කිරීමට සෑම දිනකම දෛනික ප්‍රශ්නාවලිය සම්පූර්ණ කරන්න. දිනයක් මඟ හැරුණොත් වත්මන් අඛණ්ඩතාව නැවත ආරම්භ වේ — දිගම අඛණ්ඩතාව රැකේ.",
  rewardsSub:"ඔබේ වාර ලකුණු, ලාංඡන, අඛණ්ඩතාව සහ ලකුණු ඉතිහාසය.",
  seasonLeaderboard:"වාරය (ලකුණු)", pastSeasons:"පසුගිය වාර වාර ලැයිස්තුවෙන් බැලිය හැක.",
  myRank:"මගේ ස්ථානය", noSeasons:"තවම වාර නැත. ලකුණු දීම ආරම්භ කිරීමට පළමු වාරය සාදන්න.",
  viewRewards:"ලකුණු සහ ලාංඡන", quizQuestionsCount:"ප්‍රශ්න {n} ක්",
  todayWord:"අද", upcomingQuizzes:"ඉදිරි ප්‍රශ්නාවලි", pastQuizzes:"පසුගිය ප්‍රශ්නාවලි",
  allQuizzes:"සියලු දෛනික ප්‍රශ්නාවලි", targetLabel:"ඉලක්කය"
});


/* ============ release strings: setup, backup and first steps ============ */
Object.assign(L.en,{
  releaseNote:"ICT Pulse {version} · Data is stored on this device, or in your Google Sheet when Google Sheets is connected.",
  aboutText:"ICT Pulse is your online exam platform for exams, Daily Quiz, marking, results, leaderboard seasons, badges and streaks. When Google Sheets is connected, students, exams, answers and results are shared through your Google Sheet and uploads are kept in Google Drive. When it is not connected, data stays on this device only. Export a backup regularly and keep it private.",
  paymentNote:"Approve a payment proof only after checking the payment through your bank or payment channel.",
  storageFull:"Browser storage is full — the last change may not have saved. Export a backup, then remove large uploaded files or clear old records.",
  setupTitle:"Set up ICT Pulse",
  setupSub:"Create the Admin account. You will use this PIN to open the Admin area.",
  platformName:"Institute / platform name", adminName:"Admin name",
  setAdminPin:"Set Admin PIN", confirmPin:"Confirm Admin PIN",
  completeSetup:"Complete setup",
  setupPinRule:"Use 4–6 digits. Keep this PIN private; it is not shown on the login screen.",
  pinMustBeDigits:"Admin PIN must be 4–6 digits.",
  pinMismatch:"The PIN and confirmation do not match.",
  setupComplete:"Setup complete. Welcome to ICT Pulse.",
  setupRequired:"Admin setup is not complete yet. Open the Admin page first to set the Admin PIN.",
  openAdminPage:"Open Admin page", openStudentPage:"Open student page",
  adminAccess:"Admin access", studentAccess:"Student access",
  firstStepsTitle:"Get started",
  firstStepsSub:"Add students, create an exam, then schedule a Daily Quiz and season.",
  firstStepStudents:"Add or import students",
  firstStepExam:"Create and publish an exam",
  firstStepQuiz:"Schedule a Daily Quiz and a season",
  versionLabel:"Version", dataBackup:"Data & backup",
  backupText:"Export a private backup before changing browser or device. The backup contains student records, PINs, answers and uploaded files, so store it securely. Importing a backup replaces the data in this browser.",
  exportBackup:"Export backup", importBackup:"Import backup",
  backupExported:"Backup exported.",
  backupImported:"Backup imported. Log in again to continue.",
  backupInvalid:"That file is not a valid ICT Pulse backup.",
  clearAllData:"Clear all data",
  clearAllConfirm:"Clear all ICT Pulse data in this browser, including students, exams, answers and the Admin PIN? Export a backup first if you need these records.",
  clearAllDone:"All data cleared. Set up ICT Pulse again to continue.",
  platformSaved:"Institute details saved.",
  saveInstitute:"Save institute details",
  studentPinInvalid:"Student PIN must be 4–8 digits.",
});
Object.assign(L.ta,{
  releaseNote:"ICT Pulse {version} · தரவுகள் இந்தச் சாதனத்தில் அல்லது Google Sheets இணைக்கப்பட்டிருக்கும்போது உங்கள் Google Sheet இல் சேமிக்கப்படும்.",
  aboutText:"ICT Pulse என்பது பரீட்சைகள், தினசரி வினாடி வினா, மதிப்பீடு, முடிவுகள், முன்னணிப் பட்டியல் பருவங்கள், சின்னங்கள் மற்றும் தொடர்களுக்கான உங்கள் இணையப் பரீட்சைத் தளம். Google Sheets இணைக்கப்பட்டிருக்கும்போது மாணவர்கள், பரீட்சைகள், விடைகள் மற்றும் முடிவுகள் உங்கள் Google Sheet வழியாகப் பகிரப்படும்; பதிவேற்றங்கள் Google Drive இல் வைக்கப்படும். இணைக்கப்படாதபோது தரவுகள் இந்தச் சாதனத்தில் மட்டும் இருக்கும். தவறாமல் காப்புப் பிரதியை ஏற்றுமதி செய்து இரகசியமாக வைத்திருக்கவும்.",
  paymentNote:"உங்கள் வங்கி அல்லது கட்டண வழியில் கட்டணத்தைச் சரிபார்த்த பின்னரே சான்றை ஒப்புக்கொள்ளவும்.",
  storageFull:"உலாவிச் சேமிப்பு நிரம்பியுள்ளது — கடைசி மாற்றம் சேமிக்கப்படாமல் இருக்கலாம். காப்புப் பிரதியை ஏற்றுமதி செய்து, பெரிய பதிவேற்றக் கோப்புகளை அல்லது பழைய பதிவுகளை நீக்கவும்.",
  setupTitle:"ICT Pulse ஐ அமைக்கவும்",
  setupSub:"நிர்வாகிக் கணக்கை உருவாக்கவும். நிர்வாகப் பகுதியைத் திறக்க இந்த PIN ஐப் பயன்படுத்துவீர்கள்.",
  platformName:"நிறுவனம் / தளத்தின் பெயர்", adminName:"நிர்வாகியின் பெயர்",
  setAdminPin:"நிர்வாகி PIN ஐ அமைக்கவும்", confirmPin:"நிர்வாகி PIN ஐ உறுதிப்படுத்தவும்",
  completeSetup:"அமைப்பை முடிக்கவும்",
  setupPinRule:"4–6 இலக்கங்களைப் பயன்படுத்தவும். இந்த PIN ஐ இரகசியமாக வைத்திருக்கவும்; உள்நுழைவுத் திரையில் அது காட்டப்படாது.",
  pinMustBeDigits:"நிர்வாகி PIN 4–6 இலக்கங்களாக இருக்க வேண்டும்.",
  pinMismatch:"PIN உம் உறுதிப்படுத்தலும் பொருந்தவில்லை.",
  setupComplete:"அமைப்பு முடிந்தது. ICT Pulse இற்கு வரவேற்கிறோம்.",
  setupRequired:"நிர்வாக அமைப்பு இன்னும் முடியவில்லை. நிர்வாகி PIN ஐ அமைக்க முதலில் நிர்வாகப் பக்கத்தைத் திறக்கவும்.",
  openAdminPage:"நிர்வாகப் பக்கத்தைத் திறக்கவும்", openStudentPage:"மாணவர் பக்கத்தைத் திறக்கவும்",
  adminAccess:"நிர்வாக அணுகல்", studentAccess:"மாணவர் அணுகல்",
  firstStepsTitle:"ஆரம்பிக்கவும்",
  firstStepsSub:"மாணவர்களைச் சேர்க்கவும், பரீட்சையை உருவாக்கவும், பின்னர் தினசரி வினாடி வினாவையும் பருவத்தையும் திட்டமிடவும்.",
  firstStepStudents:"மாணவர்களைச் சேர்க்கவும் அல்லது இறக்குமதி செய்யவும்",
  firstStepExam:"பரீட்சையை உருவாக்கி வெளியிடவும்",
  firstStepQuiz:"தினசரி வினாடி வினாவையும் பருவத்தையும் திட்டமிடவும்",
  versionLabel:"பதிப்பு", dataBackup:"தரவு & காப்புப் பிரதி",
  backupText:"உலாவியை அல்லது சாதனத்தை மாற்றுவதற்கு முன் இரகசியக் காப்புப் பிரதியை ஏற்றுமதி செய்யவும். காப்புப் பிரதியில் மாணவர் பதிவுகள், PIN கள், விடைகள் மற்றும் பதிவேற்றப்பட்ட கோப்புகள் இருப்பதால் அதைப் பாதுகாப்பாக வைத்திருக்கவும். காப்புப் பிரதியை இறக்குமதி செய்வது இந்த உலாவியிலுள்ள தரவுகளை மாற்றும்.",
  exportBackup:"காப்புப் பிரதியை ஏற்றுமதி செய்யவும்", importBackup:"காப்புப் பிரதியை இறக்குமதி செய்யவும்",
  backupExported:"காப்புப் பிரதி ஏற்றுமதி செய்யப்பட்டது.",
  backupImported:"காப்புப் பிரதி இறக்குமதி செய்யப்பட்டது. தொடர மீண்டும் உள்நுழையவும்.",
  backupInvalid:"அந்தக் கோப்பு செல்லுபடியாகும் ICT Pulse காப்புப் பிரதி அல்ல.",
  clearAllData:"எல்லாத் தரவுகளையும் அழிக்கவும்",
  clearAllConfirm:"மாணவர்கள், பரீட்சைகள், விடைகள் மற்றும் நிர்வாகி PIN உட்பட இந்த உலாவியிலுள்ள எல்லா ICT Pulse தரவுகளையும் அழிக்கவா? இந்தப் பதிவுகள் தேவையெனில் முதலில் காப்புப் பிரதியை ஏற்றுமதி செய்யவும்.",
  clearAllDone:"எல்லாத் தரவுகளும் அழிக்கப்பட்டன. தொடர ICT Pulse ஐ மீண்டும் அமைக்கவும்.",
  platformSaved:"நிறுவன விபரங்கள் சேமிக்கப்பட்டன.",
  saveInstitute:"நிறுவன விபரங்களைச் சேமிக்கவும்",
  studentPinInvalid:"மாணவர் PIN 4–8 இலக்கங்களாக இருக்க வேண்டும்.",
});
Object.assign(L.si,{
  releaseNote:"ICT Pulse {version} · දත්ත මෙම උපාංගයේ හෝ Google Sheets සම්බන්ධ වූ විට ඔබේ Google Sheet එකේ ගබඩා වේ.",
  aboutText:"ICT Pulse යනු විභාග, දෛනික ප්‍රශ්නාවලිය, ලකුණු කිරීම, ප්‍රතිඵල, ප්‍රමුඛ පුවරු වාර, ලාංඡන සහ අඛණ්ඩතාව සඳහා ඔබේ මාර්ගගත විභාග වේදිකාවයි. Google Sheets සම්බන්ධ වූ විට ශිෂ්‍යයින්, විභාග, පිළිතුරු සහ ප්‍රතිඵල ඔබේ Google Sheet එක හරහා බෙදාගැනේ; උඩුගත කිරීම් Google Drive හි තබාගැනේ. සම්බන්ධ නොවූ විට දත්ත මෙම උපාංගයේ පමණක් පවතී. නිතිපතා උපස්ථයක් අපනයනය කර රහසිගතව තබාගන්න.",
  paymentNote:"ඔබේ බැංකුව හෝ ගෙවීම් මාර්ගය හරහා ගෙවීම පරීක්ෂා කළ පසු පමණක් සාක්ෂිය අනුමත කරන්න.",
  storageFull:"බ්‍රවුසර ගබඩාව පිරී ඇත — අවසන් වෙනස සුරැකී නොතිබිය හැක. උපස්ථයක් අපනයනය කර විශාල උඩුගත ගොනු හෝ පැරණි වාර්තා ඉවත් කරන්න.",
  setupTitle:"ICT Pulse සකසන්න",
  setupSub:"පරිපාලක ගිණුම සාදන්න. පරිපාලක ප්‍රදේශය විවෘත කිරීමට මෙම PIN අංකය භාවිතා කරයි.",
  platformName:"ආයතනයේ / වේදිකාවේ නම", adminName:"පරිපාලක නම",
  setAdminPin:"පරිපාලක PIN අංකය සකසන්න", confirmPin:"පරිපාලක PIN අංකය තහවුරු කරන්න",
  completeSetup:"සැකසීම සම්පූර්ණ කරන්න",
  setupPinRule:"ඉලක්කම් 4–6 ක් භාවිතා කරන්න. මෙම PIN අංකය රහසිගතව තබාගන්න; එය පිවිසුම් තිරයේ නොපෙන්වයි.",
  pinMustBeDigits:"පරිපාලක PIN අංකය ඉලක්කම් 4–6 ක් විය යුතුය.",
  pinMismatch:"PIN අංකය සහ තහවුරු කිරීම නොගැළපේ.",
  setupComplete:"සැකසීම සම්පූර්ණයි. ICT Pulse වෙත සාදරයෙන් පිළිගනිමු.",
  setupRequired:"පරිපාලක සැකසීම තවම සම්පූර්ණ නැත. පරිපාලක PIN අංකය සැකසීමට පළමුව පරිපාලක පිටුව විවෘත කරන්න.",
  openAdminPage:"පරිපාලක පිටුව විවෘත කරන්න", openStudentPage:"ශිෂ්‍ය පිටුව විවෘත කරන්න",
  adminAccess:"පරිපාලක ප්‍රවේශය", studentAccess:"ශිෂ්‍ය ප්‍රවේශය",
  firstStepsTitle:"ආරම්භ කරන්න",
  firstStepsSub:"ශිෂ්‍යයින් එක් කරන්න, විභාගයක් සාදන්න, පසුව දෛනික ප්‍රශ්නාවලියක් සහ වාරයක් සැලසුම් කරන්න.",
  firstStepStudents:"ශිෂ්‍යයින් එක් කරන්න හෝ ආනයනය කරන්න",
  firstStepExam:"විභාගයක් සාදා ප්‍රකාශයට පත් කරන්න",
  firstStepQuiz:"දෛනික ප්‍රශ්නාවලිය සහ වාරය සැලසුම් කරන්න",
  versionLabel:"අනුවාදය", dataBackup:"දත්ත සහ උපස්ථය",
  backupText:"බ්‍රවුසරය හෝ උපාංගය මාරු කිරීමට පෙර රහසිගත උපස්ථයක් අපනයනය කරන්න. උපස්ථයේ ශිෂ්‍ය වාර්තා, PIN අංක, පිළිතුරු සහ උඩුගත කළ ගොනු ඇති බැවින් එය ආරක්ෂිතව තබාගන්න. උපස්ථයක් ආනයනය කිරීම මෙම බ්‍රවුසරයේ දත්ත වෙනස් කරයි.",
  exportBackup:"උපස්ථය අපනයනය කරන්න", importBackup:"උපස්ථය ආනයනය කරන්න",
  backupExported:"උපස්ථය අපනයනය විය.",
  backupImported:"උපස්ථය ආනයනය විය. ඉදිරියට යාමට නැවත පිවිසෙන්න.",
  backupInvalid:"එම ගොනුව වලංගු ICT Pulse උපස්ථයක් නොවේ.",
  clearAllData:"සියලු දත්ත මකන්න",
  clearAllConfirm:"ශිෂ්‍යයින්, විභාග, පිළිතුරු සහ පරිපාලක PIN අංකය ඇතුළුව මෙම බ්‍රවුසරයේ ඇති සියලු ICT Pulse දත්ත මකන්නද? මෙම වාර්තා අවශ්‍ය නම් පළමුව උපස්ථයක් අපනයනය කරන්න.",
  clearAllDone:"සියලු දත්ත මකා ඇත. ඉදිරියට යාමට ICT Pulse නැවත සකසන්න.",
  platformSaved:"ආයතන විස්තර සුරැකිණි.",
  saveInstitute:"ආයතන විස්තර සුරකින්න",
  studentPinInvalid:"ශිෂ්‍ය PIN අංකය ඉලක්කම් 4–8 ක් විය යුතුය.",
});


/* ============ Google Sheets strings ============ */
Object.assign(L.en,{
  gsTitle:"Google Sheets", gsSub:"Use your own Google Sheet as the central database, so Admin and students on different phones see the same data. No server to manage.",
  gsThisDevice:"This device only", gsConnected:"Google Sheets connected", gsOnline:"Online",
  gsSyncing:"Syncing…", gsSyncFailed:"Sync failed", gsOffline:"Offline", gsWorking:"Please wait…",
  gsUrlLabel:"Google Apps Script Web App URL",
  gsUrlHint:"Paste the Web App URL from Apps Script Deploy. It starts with https://script.google.com/macros/s/ and ends with /exec.",
  gsTest:"Test Connection", gsConnect:"Connect", gsSyncNow:"Sync Now", gsDisconnect:"Disconnect",
  gsLastSync:"Last sync", gsNever:"Never", gsStatus:"Status", gsPending:"Waiting to sync",
  gsAdminPinCentral:"Admin PIN for Google Sheets",
  gsEnterPinToConnect:"Admin already exists in Google Sheets. Enter the Admin PIN, then choose Upload or Download below.",
  gsNoAdminYet:"No Admin in Google Sheets yet. Connect will create the central Admin using this device Admin PIN and upload this device data after you confirm.",
  gsAdminExists:"Admin found in Google Sheets.",
  gsUploadMine:"Upload this device data to Google Sheets",
  gsDownloadCentral:"Download Google Sheets data to this device",
  gsMigrationTitle:"Choose which data to keep",
  gsLocalCounts:"This device", gsCentralCounts:"Google Sheets",
  gsCountsLine:"{students} students · {exams} exams · {submissions} submissions",
  gsCopyStudentNote:"Copy student-site note", gsCopied:"Copied.",
  gsStudentNote:"For students: put the same Web App URL in data.json in the googleSheetsWebAppUrl field, upload/redeploy the website, then give students the student page link. Do not give students the Google Sheet link.",
  gsGuideTitle:"Beginner setup steps",
  gsGuideSteps:"Create a Google Sheet named ICT Pulse Database.|In the Sheet, open Extensions > Apps Script.|Delete old code, paste all of Code.gs, and Save.|Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.|Authorize, Deploy, and copy the Web App URL.|Paste the URL here, Test Connection, then Connect.|Put the same URL in data.json googleSheetsWebAppUrl before publishing the student site.",
  gsWrongUrl:"This does not look like an Apps Script Web App URL. Copy the URL ending in /exec from Deploy.",
  gsTestOk:"Connection OK. Google Sheets is ready.",
  gsTestFail:"Could not connect. Check: Code.gs is deployed as Web app, Execute as Me, access is Anyone, and the URL ends with /exec.",
  gsConnectedMsg:"Google Sheets connected.",
  gsDisconnectedMsg:"Disconnected. This device will use local data only.",
  gsSyncOk:"Sync complete.", gsSyncFailMsg:"Sync failed. Your changes are kept on this device and will retry.",
  gsConflict:"Newer data is in Google Sheets. Choose Download Google Sheets data, or Upload this device data to replace it.",
  gsDisconnectConfirm:"Disconnect Google Sheets on this device? Central data stays in Google Sheets. You will log out and this device will use local data only.",
  gsClearConnected:"Disconnect Google Sheets first. Clear all data here would not clear your Google Sheet.",
  gsSetupCentralNote:"Google Sheets is connected. This Admin PIN will be created once in Google Sheets.",
  gsLoginCentralNote:"Google Sheets connected. Log in with the central Admin/student PIN.",
  gsDataJsonNote:"Student site: put this same URL in data.json googleSheetsWebAppUrl, then redeploy. Students must not receive the Google Sheet link.",
  gsRevision:"Revision", gsOpenSettings:"Open Settings"
});
Object.assign(L.ta,{
  gsTitle:"Google Sheets", gsSub:"உங்கள் Google Sheet ஐ மையத் தரவுத்தளமாகப் பயன்படுத்தவும். வெவ்வேறு தொலைபேசிகளில் Admin மற்றும் மாணவர்கள் ஒரே தரவுகளைக் காண்பார்கள். சேவையகத்தை நிர்வகிக்கத் தேவையில்லை.",
  gsThisDevice:"இந்தச் சாதனம் மட்டும்", gsConnected:"Google Sheets இணைக்கப்பட்டது", gsOnline:"இணையத்தில்",
  gsSyncing:"ஒத்திசைக்கிறது…", gsSyncFailed:"ஒத்திசைவு தோல்வி", gsOffline:"இணையம் இல்லை", gsWorking:"தயவுசெய்து காத்திருக்கவும்…",
  gsUrlLabel:"Google Apps Script Web App URL",
  gsUrlHint:"Apps Script Deploy இலிருந்து Web App URL ஐ ஒட்டவும். அது https://script.google.com/macros/s/ என ஆரம்பித்து /exec என முடியும்.",
  gsTest:"இணைப்பைச் சோதிக்கவும்", gsConnect:"இணைக்கவும்", gsSyncNow:"இப்போது ஒத்திசைக்கவும்", gsDisconnect:"துண்டிக்கவும்",
  gsLastSync:"கடைசி ஒத்திசைவு", gsNever:"இல்லை", gsStatus:"நிலை", gsPending:"ஒத்திசைவுக்காகக் காத்திருக்கிறது",
  gsAdminPinCentral:"Google Sheets க்கான Admin PIN",
  gsEnterPinToConnect:"Google Sheets இல் Admin ஏற்கனவே உள்ளார். Admin PIN ஐ உள்ளிட்டு, கீழே Upload அல்லது Download ஐத் தேர்ந்தெடுக்கவும்.",
  gsNoAdminYet:"Google Sheets இல் இன்னும் Admin இல்லை. நீங்கள் உறுதிப்படுத்திய பின், இந்தச் சாதன Admin PIN ஐப் பயன்படுத்தி மைய Admin உருவாக்கப்பட்டு இந்தச் சாதனத் தரவுகள் பதிவேற்றப்படும்.",
  gsAdminExists:"Google Sheets இல் Admin கண்டறியப்பட்டார்.",
  gsUploadMine:"இந்தச் சாதனத் தரவுகளை Google Sheets க்குப் பதிவேற்றவும்",
  gsDownloadCentral:"Google Sheets தரவுகளை இந்தச் சாதனத்திற்குப் பதிவிறக்கவும்",
  gsMigrationTitle:"எந்தத் தரவுகளை வைத்திருக்க வேண்டும் எனத் தேர்ந்தெடுக்கவும்",
  gsLocalCounts:"இந்தச் சாதனம்", gsCentralCounts:"Google Sheets",
  gsCountsLine:"{students} மாணவர்கள் · {exams} பரீட்சைகள் · {submissions} சமர்ப்பிப்புகள்",
  gsCopyStudentNote:"மாணவர் தளக் குறிப்பை நகலெடுக்கவும்", gsCopied:"நகலெடுக்கப்பட்டது.",
  gsStudentNote:"மாணவர்களுக்கு: அதே Web App URL ஐ data.json இல் googleSheetsWebAppUrl புலத்தில் இடவும், இணையதளத்தை மீண்டும் வெளியிடவும், பின் மாணவர் பக்க இணைப்பை மாணவர்களுக்குக் கொடுக்கவும். Google Sheet இணைப்பை மாணவர்களுக்குக் கொடுக்க வேண்டாம்.",
  gsGuideTitle:"ஆரம்பநிலை அமைப்புப் படிகள்",
  gsGuideSteps:"ICT Pulse Database என்ற Google Sheet ஐ உருவாக்கவும்.|Sheet இல் Extensions > Apps Script ஐத் திறக்கவும்.|பழைய code ஐ அழித்து, Code.gs முழுவதையும் ஒட்டி Save செய்யவும்.|Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.|Authorize செய்து Deploy செய்து Web App URL ஐ நகலெடுக்கவும்.|URL ஐ இங்கே ஒட்டி Test Connection, பின் Connect செய்யவும்.|மாணவர் தளத்தை வெளியிடுவதற்கு முன் அதே URL ஐ data.json googleSheetsWebAppUrl இல் இடவும்.",
  gsWrongUrl:"இது Apps Script Web App URL போலத் தெரியவில்லை. Deploy இலிருந்து /exec என முடியும் URL ஐ நகலெடுக்கவும்.",
  gsTestOk:"இணைப்பு சரி. Google Sheets தயார்.",
  gsTestFail:"இணைக்க முடியவில்லை. சரிபார்க்கவும்: Code.gs Web app ஆக Deploy செய்யப்பட்டது, Execute as Me, access Anyone, URL /exec என முடிகிறது.",
  gsConnectedMsg:"Google Sheets இணைக்கப்பட்டது.",
  gsDisconnectedMsg:"துண்டிக்கப்பட்டது. இந்தச் சாதனம் உள்ளூர் தரவுகளை மட்டும் பயன்படுத்தும்.",
  gsSyncOk:"ஒத்திசைவு முடிந்தது.", gsSyncFailMsg:"ஒத்திசைவு தோல்வி. உங்கள் மாற்றங்கள் இந்தச் சாதனத்தில் வைக்கப்பட்டு மீண்டும் முயற்சிக்கப்படும்.",
  gsConflict:"புதிய தரவுகள் Google Sheets இல் உள்ளன. Google Sheets தரவுகளைப் பதிவிறக்கவும் அல்லது இந்தச் சாதனத் தரவுகளைப் பதிவேற்றி மாற்றவும்.",
  gsDisconnectConfirm:"இந்தச் சாதனத்தில் Google Sheets ஐத் துண்டிக்கவா? மையத் தரவுகள் Google Sheets இல் இருக்கும். நீங்கள் வெளியேறுவீர்கள், இந்தச் சாதனம் உள்ளூர் தரவுகளை மட்டும் பயன்படுத்தும்.",
  gsClearConnected:"முதலில் Google Sheets ஐத் துண்டிக்கவும். இங்கே எல்லாத் தரவுகளையும் அழிப்பது உங்கள் Google Sheet ஐ அழிக்காது.",
  gsSetupCentralNote:"Google Sheets இணைக்கப்பட்டது. இந்த Admin PIN Google Sheets இல் ஒருமுறை உருவாக்கப்படும்.",
  gsLoginCentralNote:"Google Sheets இணைக்கப்பட்டது. மைய Admin/மாணவர் PIN ஐப் பயன்படுத்தி உள்நுழையவும்.",
  gsDataJsonNote:"மாணவர் தளம்: அதே URL ஐ data.json googleSheetsWebAppUrl இல் இட்டு மீண்டும் வெளியிடவும். மாணவர்கள் Google Sheet இணைப்பைப் பெறக்கூடாது.",
  gsRevision:"திருத்தம்", gsOpenSettings:"அமைப்புகளைத் திறக்கவும்"
});
Object.assign(L.si,{
  gsTitle:"Google Sheets", gsSub:"ඔබේ Google Sheet එක මධ්‍යම දත්ත සමුදාය ලෙස භාවිතා කරන්න. වෙනස් දුරකථනවල Admin සහ ශිෂ්‍යයින්ට එකම දත්ත පෙනේ. සේවාදායකයක් කළමනාකරණය කිරීමට අවශ්‍ය නැත.",
  gsThisDevice:"මෙම උපාංගය පමණි", gsConnected:"Google Sheets සම්බන්ධයි", gsOnline:"මාර්ගගතයි",
  gsSyncing:"සමමුහුර්ත වෙමින්…", gsSyncFailed:"සමමුහුර්තය අසාර්ථකයි", gsOffline:"අන්තර්ජාලය නැත", gsWorking:"කරුණාකර රැඳී සිටින්න…",
  gsUrlLabel:"Google Apps Script Web App URL",
  gsUrlHint:"Apps Script Deploy වෙතින් Web App URL එක අලවන්න. එය https://script.google.com/macros/s/ ලෙස ආරම්භ වී /exec ලෙස අවසන් වේ.",
  gsTest:"සම්බන්ධතාව පරීක්ෂා කරන්න", gsConnect:"සම්බන්ධ කරන්න", gsSyncNow:"දැන් සමමුහුර්ත කරන්න", gsDisconnect:"විසන්ධි කරන්න",
  gsLastSync:"අවසන් සමමුහුර්තය", gsNever:"කිසිවිටෙක නැත", gsStatus:"තත්ත්වය", gsPending:"සමමුහුර්තය බලාපොරොත්තුවෙන්",
  gsAdminPinCentral:"Google Sheets සඳහා Admin PIN",
  gsEnterPinToConnect:"Google Sheets හි Admin දැනටමත් සිටී. Admin PIN එක ඇතුළත් කර පහත Upload හෝ Download තෝරන්න.",
  gsNoAdminYet:"Google Sheets හි තවම Admin කෙනෙක් නැත. ඔබ තහවුරු කළ පසු මෙම උපාංගයේ Admin PIN එකෙන් මධ්‍යම Admin සාදා මෙම උපාංගයේ දත්ත උඩුගත කෙරේ.",
  gsAdminExists:"Google Sheets හි Admin හමු විය.",
  gsUploadMine:"මෙම උපාංගයේ දත්ත Google Sheets වෙත උඩුගත කරන්න",
  gsDownloadCentral:"Google Sheets දත්ත මෙම උපාංගයට බාගන්න",
  gsMigrationTitle:"තබාගත යුතු දත්ත තෝරන්න",
  gsLocalCounts:"මෙම උපාංගය", gsCentralCounts:"Google Sheets",
  gsCountsLine:"ශිෂ්‍යයින් {students} · විභාග {exams} · ඉදිරිපත් කිරීම් {submissions}",
  gsCopyStudentNote:"ශිෂ්‍ය වෙබ් අඩවි සටහන පිටපත් කරන්න", gsCopied:"පිටපත් විය.",
  gsStudentNote:"ශිෂ්‍යයින් සඳහා: එම Web App URL එක data.json හි googleSheetsWebAppUrl ක්ෂේත්‍රයට දමා වෙබ් අඩවිය නැවත ප්‍රකාශ කර ශිෂ්‍ය පිටු සබැඳිය ශිෂ්‍යයින්ට දෙන්න. Google Sheet සබැඳිය ශිෂ්‍යයින්ට නොදෙන්න.",
  gsGuideTitle:"ආරම්භක සැකසුම් පියවර",
  gsGuideSteps:"ICT Pulse Database නමින් Google Sheet එකක් සාදන්න.|Sheet එකේ Extensions > Apps Script විවෘත කරන්න.|පැරණි code මකා Code.gs සම්පූර්ණයෙන්ම අලවා Save කරන්න.|Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.|Authorize කර Deploy කර Web App URL එක පිටපත් කරන්න.|URL එක මෙහි අලවා Test Connection, පසුව Connect කරන්න.|ශිෂ්‍ය වෙබ් අඩවිය ප්‍රකාශ කිරීමට පෙර එම URL එක data.json googleSheetsWebAppUrl හි දමන්න.",
  gsWrongUrl:"මෙය Apps Script Web App URL එකක් ලෙස නොපෙනේ. Deploy වෙතින් /exec ලෙස අවසන් වන URL එක පිටපත් කරන්න.",
  gsTestOk:"සම්බන්ධතාව හරි. Google Sheets සූදානම්.",
  gsTestFail:"සම්බන්ධ විය නොහැක. පරීක්ෂා කරන්න: Code.gs Web app ලෙස Deploy කර ඇත, Execute as Me, access Anyone, URL එක /exec ලෙස අවසන් වේ.",
  gsConnectedMsg:"Google Sheets සම්බන්ධ විය.",
  gsDisconnectedMsg:"විසන්ධි විය. මෙම උපාංගය දේශීය දත්ත පමණක් භාවිතා කරයි.",
  gsSyncOk:"සමමුහුර්තය සම්පූර්ණයි.", gsSyncFailMsg:"සමමුහුර්තය අසාර්ථකයි. ඔබේ වෙනස්කම් මෙම උපාංගයේ තබා නැවත උත්සාහ කෙරේ.",
  gsConflict:"නව දත්ත Google Sheets හි ඇත. Google Sheets දත්ත බාගන්න, නැතහොත් මෙම උපාංගයේ දත්ත උඩුගත කර ප්‍රතිස්ථාපනය කරන්න.",
  gsDisconnectConfirm:"මෙම උපාංගයේ Google Sheets විසන්ධි කරන්නද? මධ්‍යම දත්ත Google Sheets හි පවතී. ඔබ ඉවත් වන අතර මෙම උපාංගය දේශීය දත්ත පමණක් භාවිතා කරයි.",
  gsClearConnected:"පළමුව Google Sheets විසන්ධි කරන්න. මෙහි සියලු දත්ත මැකීමෙන් ඔබේ Google Sheet එක නොමැකේ.",
  gsSetupCentralNote:"Google Sheets සම්බන්ධයි. මෙම Admin PIN එක Google Sheets හි එක් වරක් සාදනු ලැබේ.",
  gsLoginCentralNote:"Google Sheets සම්බන්ධයි. මධ්‍යම Admin/ශිෂ්‍ය PIN එකෙන් පිවිසෙන්න.",
  gsDataJsonNote:"ශිෂ්‍ය වෙබ් අඩවිය: එම URL එක data.json googleSheetsWebAppUrl හි දමා නැවත ප්‍රකාශ කරන්න. ශිෂ්‍යයින්ට Google Sheet සබැඳිය නොලැබිය යුතුය.",
  gsRevision:"සංශෝධනය", gsOpenSettings:"සැකසුම් විවෘත කරන්න"
});

/* ============ loading strings ============ */
Object.assign(L.en,{
  loading:"Loading…", pleaseWait:"Please wait", signingIn:"Signing in…",
  submitting:"Submitting…", saving:"Saving…", publishing:"Publishing…",
  uploading:"Uploading…", connecting:"Connecting…",
  testingConnection:"Testing connection…", syncingNow:"Syncing…",
  working:"Working…", retry:"Retry", continueBtn:"Continue",
  checking:"Checking connection…", loadingData:"Loading your data…",
  staleData:"Showing saved data. It will refresh when the connection returns.",
  loadFailed:"Could not load. Check your connection and try again."
});
Object.assign(L.ta,{
  loading:"ஏற்றுகிறது…", pleaseWait:"தயவுசெய்து காத்திருக்கவும்", signingIn:"உள்நுழைகிறது…",
  submitting:"சமர்ப்பிக்கிறது…", saving:"சேமிக்கிறது…", publishing:"வெளியிடுகிறது…",
  uploading:"பதிவேற்றுகிறது…", connecting:"இணைக்கிறது…",
  testingConnection:"இணைப்பைச் சோதிக்கிறது…", syncingNow:"ஒத்திசைக்கிறது…",
  working:"செயல்படுகிறது…", retry:"மீண்டும் முயற்சிக்கவும்", continueBtn:"தொடரவும்",
  checking:"இணைப்பைச் சரிபார்க்கிறது…", loadingData:"உங்கள் தரவு ஏற்றப்படுகிறது…",
  staleData:"சேமிக்கப்பட்ட தரவு காட்டப்படுகிறது. இணைப்பு வந்ததும் புதுப்பிக்கப்படும்.",
  loadFailed:"ஏற்ற முடியவில்லை. உங்கள் இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்."
});
Object.assign(L.si,{
  loading:"පූරණය වෙමින්…", pleaseWait:"කරුණාකර රැඳී සිටින්න", signingIn:"ඇතුළු වෙමින්…",
  submitting:"ඉදිරිපත් කරමින්…", saving:"සුරකිමින්…", publishing:"ප්‍රකාශ කරමින්…",
  uploading:"උඩුගත කරමින්…", connecting:"සම්බන්ධ වෙමින්…",
  testingConnection:"සම්බන්ධතාව පරීක්ෂා කරමින්…", syncingNow:"සමමුහුර්ත වෙමින්…",
  working:"ක්‍රියාත්මක වෙමින්…", retry:"නැවත උත්සාහ කරන්න", continueBtn:"ඉදිරියට යන්න",
  checking:"සම්බන්ධතාව පරීක්ෂා කරමින්…", loadingData:"ඔබේ දත්ත පූරණය වෙමින්…",
  staleData:"සුරකින ලද දත්ත පෙන්වයි. සම්බන්ධතාව ලැබුණු විට යාවත්කාලීන වේ.",
  loadFailed:"පූරණය කළ නොහැක. ඔබේ සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න."
});


/* ============ grade / batch / district (canonical stored values) ============
   Stored values never change with language: grade "10"-"13", batch
   "2027"-"2029", district = canonical English name. Labels translate. */
var GRADES=["10","11","12","13"];
var BATCHES=["2027","2028","2029"];
var MEDIUMS=["tamil","sinhala","english"];
var DISTRICTS=[
  ["Ampara","அம்பாறை","අම්පාර"],
  ["Anuradhapura","அனுராதபுரம்","අනුරාධපුරය"],
  ["Badulla","பதுளை","බදුල්ල"],
  ["Batticaloa","மட்டக்களப்பு","මඩකලපුව"],
  ["Colombo","கொழும்பு","කොළඹ"],
  ["Galle","காலி","ගාල්ල"],
  ["Gampaha","கம்பஹா","ගම්පහ"],
  ["Hambantota","அம்பாந்தோட்டை","හම්බන්තොට"],
  ["Jaffna","யாழ்ப்பாணம்","යාපනය"],
  ["Kalutara","களுத்துறை","කළුතර"],
  ["Kandy","கண்டி","මහනුවර"],
  ["Kegalle","கேகாலை","කෑගල්ල"],
  ["Kilinochchi","கிளிநொச்சி","කිලිනොච්චිය"],
  ["Kurunegala","குருணாகல்","කුරුණෑගල"],
  ["Mannar","மன்னார்","මන්නාරම"],
  ["Matale","மாத்தளை","මාතලේ"],
  ["Matara","மாத்தறை","මාතර"],
  ["Monaragala","மொனராகலை","මොණරාගල"],
  ["Mullaitivu","முல்லைத்தீவு","මුලතිව්"],
  ["Nuwara Eliya","நுவரெலியா","නුවරඑළිය"],
  ["Polonnaruwa","பொலன்னறுவை","පොළොන්නරුව"],
  ["Puttalam","புத்தளம்","පුත්තලම"],
  ["Ratnapura","இரத்தினபுரி","රත්නපුරය"],
  ["Trincomalee","திருகோணமலை","ත්‍රිකුණාමලය"],
  ["Vavuniya","வவுனியா","වවුනියාව"]
];
function normGrade(v){
  var m=String(v==null?"":v).trim()
    .match(/^(?:grade|class|தரம்|ශ්‍රේණිය|පන්තිය)?\s*[-:]?\s*(1[0-3])$/i);
  return m?m[1]:"";
}
function looseGrade(v){
  var m=String(v==null?"":v).match(/(?:^|\D)(1[0-3])(?:\D|$)/);
  return m?m[1]:"";
}
function normBatch(v){
  var m=String(v==null?"":v).trim()
    .match(/^(?:batch|குழு|කණ්ඩායම)?\s*[-:]?\s*(202[789])$/i);
  return m?m[1]:"";
}
function looseBatch(v){
  var m=String(v==null?"":v).match(/(202[789])/);
  return m?m[1]:"";
}
function normDistrict(v){
  var s=String(v==null?"":v).trim()
    .replace(/\s+(district|மாவட்டம்|දිස්ත්‍රික්කය)$/i,"");
  if(!s) return "";
  var low=s.toLowerCase();
  var alias={"nuwara-eliya":"Nuwara Eliya","nuwaraeliya":"Nuwara Eliya",
    "trinco":"Trincomalee","mullaitivu":"Mullaitivu",
    "kilinochchi":"Kilinochchi"};
  if(alias[low]) return alias[low];
  for(var i=0;i<DISTRICTS.length;i++){
    var d=DISTRICTS[i];
    if(d[0].toLowerCase()===low||d[1]===s||d[2]===s) return d[0];
  }
  return "";
}
function districtLabel(v){
  var canon=normDistrict(v);
  if(!canon) return String(v==null?"":v);
  var lang=(typeof DB!=="undefined"&&DB&&DB.lang)||"en";
  var idx=lang==="ta"?1:lang==="si"?2:0;
  for(var i=0;i<DISTRICTS.length;i++)
    if(DISTRICTS[i][0]===canon) return DISTRICTS[i][idx];
  return canon;
}
function normMedium(v){
  var s=String(v==null?"":v).trim()
    .replace(/\s+(medium|மூலம்|මාධ්‍යය)$/i,"");
  var low=s.toLowerCase();
  if(low==="tamil"||s==="தமிழ்"||s==="දෙමළ") return "tamil";
  if(low==="sinhala"||s==="சிங்களம்"||s==="සිංහල") return "sinhala";
  if(low==="english"||s==="ஆங்கிலம்"||s==="ඉංග්‍රීසි") return "english";
  return "";
}
function mediumLabel(v){
  var m=normMedium(v);
  if(m==="tamil") return t("mediumTamil");
  if(m==="sinhala") return t("mediumSinhala");
  if(m==="english") return t("mediumEnglish");
  return String(v==null?"":v);
}
/* Target mediums: [] = All mediums (existing exams/quizzes default). */
function cleanTargetMediums(list){
  var out=[];
  (Array.isArray(list)?list:[]).forEach(function(m){
    var n=normMedium(m);
    if(n&&out.indexOf(n)<0) out.push(n);
  });
  return out.length>=3?[]:out;
}
function mediumTargetedTo(targetMediums,stu){
  var list=cleanTargetMediums(targetMediums);
  if(!list.length) return true;
  var m=normMedium(stu&&stu.medium);
  return !!m&&list.indexOf(m)>-1;
}
function targetMediumChips(list){
  var clean=cleanTargetMediums(list);
  if(!clean.length)
    return '<span class="chip type">'+esc(t("allMediums"))+'</span>';
  return clean.map(function(m){
    return '<span class="chip type">'+esc(mediumLabel(m))+'</span>';
  }).join(" ");
}
function targetMediumPicker(current){
  var clean=cleanTargetMediums(current);
  function box(name,value,label,checked){
    return '<label class="checkrow"><input type="checkbox" name="'+name+
      '" value="'+esc(value)+'" data-change="targetMediumToggle"'+
      ' aria-label="'+esc(label)+'"'+(checked?" checked":"")+
      '><span class="strong">'+esc(label)+'</span></label>';
  }
  return '<p class="strong" style="margin-top:8px">'+
    esc(t("targetMedium"))+'</p><div class="mediumpick">'+
    box("targetMediumAll","all",t("allMediums"),!clean.length)+
    MEDIUMS.map(function(m){
      return box("targetMedium",m,mediumLabel(m),clean.indexOf(m)>-1);
    }).join("")+'</div><p class="hint">'+esc(t("targetMediumHint"))+'</p>';
}
function readTargetMediums(f){
  var all=f.querySelector('input[name="targetMediumAll"]');
  if(all&&all.checked) return [];
  var vals=[].map.call(
    f.querySelectorAll('input[name="targetMedium"]:checked'),
    function(x){return x.value;});
  return cleanTargetMediums(vals);
}
function profileComplete(stu){
  return !!stu&&validGradeBatchDistrictMedium(
    stu.cls,stu.batch,stu.district,stu.medium);
}
function studentLandingView(stu){
  return profileComplete(stu)?"studentHome":"completeProfileForm";
}
function profileBannerHtml(stu){
  if(!stu||profileComplete(stu)) return "";
  return '<div class="warnbox" role="status" '+
    'style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;'+
    'justify-content:space-between;margin-bottom:14px">'+
    '<span class="strong">'+esc(t("profileBanner"))+'</span>'+
    '<button type="button" class="btn small primary" data-action="nav" '+
    'data-view="completeProfileForm">'+esc(t("completeNow"))+
    '</button></div>';
}
function gradeDisplay(v){ return normGrade(v)||String(v==null?"":v); }
function batchDisplay(v){ return normBatch(v)||String(v==null?"":v); }
function validGradeBatchDistrictMedium(cls,batch,district,medium){
  return GRADES.indexOf(String(cls||""))>-1&&
    BATCHES.indexOf(String(batch||""))>-1&&
    DISTRICTS.some(function(d){return d[0]===district;})&&
    MEDIUMS.indexOf(String(medium||""))>-1;
}
/* Map old free-text values to canonical ones where they clearly match.
   Anything else is kept untouched (legacy) — never deleted or reset. */
function canonicalizePerson(p){
  if(!p) return p;
  var g=normGrade(p.cls); if(g) p.cls=g;
  var b=normBatch(p.batch); if(b) p.batch=b;
  var d=normDistrict(p.district); if(d) p.district=d;
  var m=normMedium(p.medium); if(m) p.medium=m;
  return p;
}
function gbdOptions(values,current,placeholder,labelFn){
  var cur=String(current==null?"":current);
  var legacy=cur&&values.indexOf(cur)<0;
  var html='<option value=""'+(!cur||legacy?" selected":"")+'>'+
    esc(legacy?t("legacyValue",{v:cur}):placeholder)+'</option>';
  html+=values.map(function(v){
    return '<option value="'+esc(v)+'"'+(cur===v?" selected":"")+'>'+
      esc(labelFn?labelFn(v):v)+'</option>';
  }).join("");
  return html;
}
function gradeField(current){
  return '<label class="field"><span>'+esc(t("gradeLabel"))+' *</span>'+
    '<select name="cls" required aria-label="'+esc(t("gradeLabel"))+'">'+
    gbdOptions(GRADES,current,t("selectGrade"),
      function(g){return t("gradeLabel")+" "+g;})+'</select></label>';
}
function batchField(current){
  return '<label class="field"><span>'+esc(t("batch"))+' *</span>'+
    '<select name="batch" required aria-label="'+esc(t("batch"))+'">'+
    gbdOptions(BATCHES,current,t("selectBatch"),null)+'</select></label>';
}
function districtField(current){
  return '<label class="field"><span>'+esc(t("district"))+' *</span>'+
    '<select name="district" required aria-label="'+esc(t("district"))+'">'+
    gbdOptions(DISTRICTS.map(function(d){return d[0];}),current,
      t("selectDistrict"),function(v){return districtLabel(v);})+
    '</select></label>';
}
function mediumField(current){
  return '<label class="field"><span>'+esc(t("medium"))+' *</span>'+
    '<select name="medium" required aria-label="'+esc(t("medium"))+'">'+
    gbdOptions(MEDIUMS,current,t("selectMedium"),
      function(v){return mediumLabel(v);})+'</select></label>';
}
function gbdFilter(change,label,values,allLabel,cur,labelFn){
  return '<label class="field"><span>'+esc(label)+'</span>'+
    '<select data-change="'+change+'" aria-label="'+esc(label)+'">'+
    '<option value=""'+(!cur?" selected":"")+'>'+esc(allLabel)+'</option>'+
    values.map(function(v){
      return '<option value="'+esc(v)+'"'+(cur===v?" selected":"")+'>'+
        esc(labelFn?labelFn(v):v)+'</option>';
    }).join("")+'</select></label>';
}
/* Exam/quiz/announcement targeting: exact match, or same grade/batch
   written differently ("Grade 12" target vs stored "12"). */
function gradeMatches(target,stored){
  if(String(target||"").toLowerCase()===String(stored||"").toLowerCase())
    return true;
  var a=looseGrade(target), b=looseGrade(stored);
  return !!a&&a===b;
}
function batchMatches(target,stored){
  if(String(target||"").toLowerCase()===String(stored||"").toLowerCase())
    return true;
  var a=looseBatch(target), b=looseBatch(stored);
  return !!a&&a===b;
}

/* ============ storage (localStorage + in-memory fallback) ============ */
var memStore = {};
var store = {
  get:function(k){ try{ var v=localStorage.getItem(k); return v==null?(memStore[k]||null):v; }catch(e){ return memStore[k]||null; } },
  set:function(k,v){ memStore[k]=v; try{ localStorage.setItem(k,v); return true; }catch(e){ return false; } },
  del:function(k){ delete memStore[k]; try{ localStorage.removeItem(k); }catch(e){} }
};
var APP_VERSION = "1.3.0";
var ENTRY = (typeof window!=="undefined"&&window.ICT_PULSE_ENTRY)||
  (/admin\.html$/i.test(location.pathname)?"admin":"combined");
var DEFAULT_CONFIG = {
  app:{name:"ICT Pulse",version:"1.3.0",tagline:"Online Exam Platform"},
  googleSheetsWebAppUrl:"",
  settings:{defaultLanguage:"en",leaderboardOverallVisible:true},
  pointsRules:{examPointsPerPercent:1,quizPointsPerCorrect:10,
    streakBonus:5,participation:5},
  badges:[
    {id:"firstQuiz",icon:"bolt",target:1,nameKey:"badgeFirstQuiz",descriptionKey:"badgeFirstQuizDesc"},
    {id:"streak3",icon:"flame",target:3,nameKey:"badgeStreak3",descriptionKey:"badgeStreak3Desc"},
    {id:"streak7",icon:"flame",target:7,nameKey:"badgeStreak7",descriptionKey:"badgeStreak7Desc"},
    {id:"perfect",icon:"target",target:1,nameKey:"badgePerfect",descriptionKey:"badgePerfectDesc"},
    {id:"top10",icon:"trophy",target:1,nameKey:"badgeTop10",descriptionKey:"badgeTop10Desc"},
    {id:"points100",icon:"medal",target:100,nameKey:"badgePoints100",descriptionKey:"badgePoints100Desc"},
    {id:"points500",icon:"medal",target:500,nameKey:"badgePoints500",descriptionKey:"badgePoints500Desc"},
    {id:"quiz10",icon:"calendar",target:10,nameKey:"badgeQuiz10",descriptionKey:"badgeQuiz10Desc"}
  ],
  collections:{students:[],exams:[],submissions:[],bank:[],registrations:[],
    announcements:[],commentBank:[],payments:[],seasons:[],dailyQuizzes:[],
    quizAttempts:[],pointsLedger:[],badgeAwards:[]}
};
var CONFIG = cloneJson(DEFAULT_CONFIG);
var DB_KEY = "ict_pulse_release_v1";
var LEGACY_DB_KEY = "online_exam_system_v1";
var LEGACY_FLAG = "sam"+"ple";
function cloneJson(value){ return JSON.parse(JSON.stringify(value)); }
function freshData(lang){
  var c=CONFIG.collections||{};
  function list(name){ return Array.isArray(c[name])?cloneJson(c[name]):[]; }
  return {dataVersion:2,lang:lang||CONFIG.settings.defaultLanguage||"en",
    platformName:CONFIG.app.name||"ICT Pulse",adminName:"",adminPin:null,
    students:list("students"),exams:list("exams"),submissions:list("submissions"),
    bank:list("bank"),registrations:list("registrations"),
    announcements:list("announcements"),commentBank:list("commentBank"),
    payments:list("payments"),seasons:list("seasons"),
    dailyQuizzes:list("dailyQuizzes"),quizAttempts:list("quizAttempts"),
    pointsLedger:list("pointsLedger"),badgeAwards:list("badgeAwards"),
    settings:{leaderboardOverallVisible:
      CONFIG.settings.leaderboardOverallVisible!==false}};
}
function stripLegacyFlag(value){
  if(!value||typeof value!=="object") return;
  if(Array.isArray(value)){ value.forEach(stripLegacyFlag); return; }
  delete value[LEGACY_FLAG];
  Object.keys(value).forEach(function(k){ stripLegacyFlag(value[k]); });
}
function hasLegacyFlag(value){
  if(!value||typeof value!=="object") return false;
  if(Array.isArray(value)) return value.some(hasLegacyFlag);
  if(value[LEGACY_FLAG]) return true;
  return Object.keys(value).some(function(k){ return hasLegacyFlag(value[k]); });
}
function cleanLegacyData(old){
  if(!old||typeof old!=="object") return null;
  function list(name){ return Array.isArray(old[name])?old[name]:[]; }
  function kept(record){ return !!record&&!record[LEGACY_FLAG]; }
  var students=list("students").filter(kept);
  var studentIds={}; students.forEach(function(x){ studentIds[x.id]=true; });
  var exams=list("exams").filter(kept);
  var examIds={}; exams.forEach(function(x){ examIds[x.id]=true; });
  var quizzes=list("dailyQuizzes").filter(kept);
  var quizIds={}; quizzes.forEach(function(x){ quizIds[x.id]=true; });
  var data=freshData(old.lang);
  data.platformName=old.platformName||CONFIG.app.name||"ICT Pulse";
  data.adminName=""; data.adminPin=null;
  data.students=students; data.exams=exams;
  data.submissions=list("submissions").filter(function(x){
    return kept(x)&&studentIds[x.studentId]&&examIds[x.examId]; });
  data.bank=list("bank").filter(kept);
  data.registrations=list("registrations").filter(kept);
  data.announcements=list("announcements").filter(kept);
  data.commentBank=[];
  data.payments=list("payments").filter(function(x){
    return kept(x)&&studentIds[x.studentId]&&examIds[x.examId]; });
  data.seasons=list("seasons").filter(kept);
  data.dailyQuizzes=quizzes;
  data.quizAttempts=list("quizAttempts").filter(function(x){
    return kept(x)&&studentIds[x.studentId]&&quizIds[x.quizId]; });
  data.pointsLedger=[]; data.badgeAwards=[];
  data.settings=Object.assign({},data.settings,old.settings||{});
  stripLegacyFlag(data);
  return data;
}
function platformName(){
  return (DB&&DB.platformName)||CONFIG.app.name||"ICT Pulse";
}
function appVersion(){ return APP_VERSION; }

function uid(){ return "id"+Date.now().toString(36)+Math.random().toString(36).slice(2,8); }
function isoDay(offset){ var d=new Date(); d.setDate(d.getDate()+(offset||0));
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
var DB=null;
function defaultQuestion(q){
  if(!q.options) q.options=[];
  if(q.correct==null) q.correct=-1;
  if(!q.correctMulti) q.correctMulti=[];
  if(!q.accepted) q.accepted=[];
  if(!q.pairs) q.pairs=[];
  if(!q.rubric) q.rubric=[];
  if(q.negative==null) q.negative=0;
  if(!q.topic) q.topic="";
  if(!q.difficulty) q.difficulty="medium";
  if(!q.subject) q.subject="";
  if(!q.sectionId) q.sectionId="";
  if(!q.model) q.model="";
  if(!q.guide) q.guide="";
  return q;
}
function normalizeDB(){
  if(!Array.isArray(DB.students)) DB.students=[];
  if(!Array.isArray(DB.exams)) DB.exams=[];
  if(!Array.isArray(DB.submissions)) DB.submissions=[];
  if(!DB.platformName) DB.platformName=CONFIG.app.name||"ICT Pulse";
  if(DB.adminName==null) DB.adminName="";
  if(!DB.adminPin) DB.adminPin=null;
  DB.dataVersion=2;
  stripLegacyFlag(DB);
  if(!DB.bank) DB.bank=[];
  if(!DB.registrations) DB.registrations=[];
  if(!DB.announcements) DB.announcements=[];
  if(!DB.commentBank) DB.commentBank=[];
  if(!DB.payments) DB.payments=[];
  if(!DB.settings) DB.settings={leaderboardOverallVisible:true};
  if(DB.settings.leaderboardOverallVisible==null) DB.settings.leaderboardOverallVisible=true;
  v4Normalize();
  DB.students.forEach(function(st){
    if(!st.batch) st.batch=""; if(!st.school) st.school="";
    if(!st.district) st.district=""; if(!st.city) st.city=""; if(!st.phone) st.phone="";
    if(!st.medium) st.medium="";
    canonicalizePerson(st);
  });
  DB.registrations.forEach(function(r){
    if(!r.batch) r.batch=""; if(!r.school) r.school="";
    if(!r.district) r.district=""; if(!r.city) r.city="";
    if(!r.medium) r.medium="";
    canonicalizePerson(r);
  });
  DB.exams.forEach(function(e){
    if(!e.sections) e.sections=[];
    if(e.accessCode==null) e.accessCode="";
    if(!e.targetClasses) e.targetClasses=[];
    if(!e.targetBatches) e.targetBatches=[];
    if(!e.targetStudentIds) e.targetStudentIds=[];
    e.targetMediums=cleanTargetMediums(e.targetMediums);
    if(e.shuffleQuestions==null) e.shuffleQuestions=false;
    if(e.shuffleOptions==null) e.shuffleOptions=false;
    if(!e.antiCheat) e.antiCheat={fullscreen:false,blockCopy:false,watermark:false,autoSubmitWarnings:0};
    if(e.fee==null) e.fee=0;
    if(!e.paymentInstructions) e.paymentInstructions="";
    if(e.paperEnabled==null) e.paperEnabled=false;
    if(e.modelReleased==null) e.modelReleased=false;
    if(e.leaderboardVisible==null) e.leaderboardVisible=true;
    if(e.showAnnotations==null) e.showAnnotations=true;
    e.questions.forEach(defaultQuestion);
  });
  (DB.dailyQuizzes||[]).forEach(function(q){
    q.targetMediums=cleanTargetMediums(q.targetMediums);
  });
  DB.bank.forEach(defaultQuestion);
  DB.submissions.forEach(function(sub){
    if(!sub.answers) sub.answers={};
    if(!sub.marks) sub.marks={};
    if(!sub.flags) sub.flags=[];
    if(!sub.annotations) sub.annotations={};
    if(!sub.rubricTicks) sub.rubricTicks={};
    if(sub.extraMinutes==null) sub.extraMinutes=0;
    if(!sub.order) sub.order=null;
    if(!sub.optionOrder) sub.optionOrder={};
    Object.keys(sub.answers).forEach(function(qid){
      var a=sub.answers[qid];
      if(a&&a.file&&!a.files) a.files=[a.file];
      if(a&&a.files&&a.files.length&&!a.file) a.file=a.files[0];
    });
  });
}
function loadDB(){
  var raw=store.get(DB_KEY);
  if(raw){ try{ DB=JSON.parse(raw); }catch(e){ DB=null; } }
  if(!DB||!Array.isArray(DB.exams)||!Array.isArray(DB.students)){
    var legacyRaw=store.get(LEGACY_DB_KEY), legacy=null;
    if(legacyRaw){ try{ legacy=JSON.parse(legacyRaw); }catch(e){ legacy=null; } }
    DB=cleanLegacyData(legacy)||freshData(CONFIG.settings.defaultLanguage);
  }
  if(!DB.lang) DB.lang=CONFIG.settings.defaultLanguage||"en";
  normalizeDB();
}
var CONFIG_CACHE_KEY="ict_pulse_config_v1";
var configLoaded=false, configPromise=null;
function applyConfig(cfg){
  if(!cfg||typeof cfg!=="object") return;
  CONFIG.app=Object.assign({},DEFAULT_CONFIG.app,cfg.app||{});
  CONFIG.settings=Object.assign({},DEFAULT_CONFIG.settings,cfg.settings||{});
  if(cfg.pointsRules)
    CONFIG.pointsRules=Object.assign({},DEFAULT_CONFIG.pointsRules,cfg.pointsRules);
  if(Array.isArray(cfg.badges)&&cfg.badges.length) CONFIG.badges=cfg.badges;
  if(cfg.collections&&typeof cfg.collections==="object")
    CONFIG.collections=Object.assign(cloneJson(DEFAULT_CONFIG.collections),cfg.collections);
  CONFIG.googleSheetsWebAppUrl=String(cfg.googleSheetsWebAppUrl||
    (cfg.settings&&cfg.settings.googleSheetsWebAppUrl)||"").trim();
}
function loadCachedConfig(){
  try{
    var raw=store.get(CONFIG_CACHE_KEY);
    if(raw) applyConfig(JSON.parse(raw));
  }catch(e){}
}
function loadConfig(done){
  done=done||function(){};
  if(ENTRY==="combined"||!/^https?:$/.test(location.protocol)||
     typeof fetch!=="function"){
    configLoaded=true; done(); return Promise.resolve();
  }
  if(configPromise){ configPromise.then(done); return configPromise; }
  var timer=null;
  var timeout=new Promise(function(resolve){
    timer=setTimeout(resolve,4000); });
  var request=fetch("data.json",{cache:"no-cache"})
    .then(function(r){ return r.ok?r.json():null; })
    .then(function(cfg){
      if(cfg&&typeof cfg==="object"){
        applyConfig(cfg);
        try{ store.set(CONFIG_CACHE_KEY,JSON.stringify(cfg)); }catch(e){}
      }
    })
    .catch(function(){});
  configPromise=Promise.race([request,timeout]).then(function(){
    clearTimeout(timer); configLoaded=true; done();
  });
  return configPromise;
}
var storageWarned=false;
var saveTimer=null, saveDirty=false;
function persistDB(){
  /* Student cache never stores fetched questions (which may include
     revealed correct/model answers); they reload on start/open. */
  var isStudent=(typeof GS!=="undefined"&&
      (GS.role==="student"||GS.cacheRole==="student"))||
    (typeof ui!=="undefined"&&ui.session&&ui.session.role==="student");
  if(!isStudent) return store.set(DB_KEY,JSON.stringify(DB));
  var copy=cloneJson(DB);
  (copy.exams||[]).forEach(function(e){
    if(e.questions&&e.questions.length) e.questionCount=e.questions.length;
    e.questions=[];
  });
  (copy.dailyQuizzes||[]).forEach(function(q){
    if(q.questions&&q.questions.length)
      q.questionCount=q.questions.length;
    q.questions=[];
  });
  return store.set(DB_KEY,JSON.stringify(copy));
}
function flushSaveDB(){
  if(saveTimer){ clearTimeout(saveTimer); saveTimer=null; }
  if(!saveDirty||!DB) return true;
  saveDirty=false;
  var ok=persistDB();
  if(!ok&&!storageWarned){ storageWarned=true; toast(t("storageFull")); }
  return ok;
}
function saveDB(silent){
  /* Autosave (silent) is debounced: typing an answer must not stringify
     the whole database on every keystroke. Critical saves flush now and
     return the real result, so storage-full checks stay truthful. */
  saveDirty=true;
  if(saveTimer) clearTimeout(saveTimer);
  var ok=true;
  if(silent) saveTimer=setTimeout(flushSaveDB,400);
  else ok=flushSaveDB();
  if(typeof gsOnLocalSave==="function") gsOnLocalSave();
  return ok;
}
window.addEventListener("pagehide",function(){ flushSaveDB(); });
document.addEventListener("visibilitychange",function(){
  if(document.hidden) flushSaveDB();
});
/* ============ helpers ============ */
function t(key,vars){
  var s=(L[DB.lang]&&L[DB.lang][key])||L.en[key]||key;
  if(vars) Object.keys(vars).forEach(function(k){ s=s.replace("{"+k+"}",vars[k]); });
  return s;
}
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
/* Only validated base64 image/PDF data URLs may be rendered. Anything else
   (including quote-bearing or javascript: values from synced records) is
   dropped, and the result is attribute-escaped. */
function safeDataUrl(url,kind){
  var s=String(url||"");
  var image=/^data:image\/(?:png|jpeg|jpg|gif|webp);base64,[A-Za-z0-9+/=\s]+$/;
  var pdf=/^data:application\/pdf;base64,[A-Za-z0-9+/=\s]+$/;
  if(kind==="image") return image.test(s)?esc(s):"";
  return (image.test(s)||pdf.test(s))?esc(s):"";
}
function fmtDate(iso){ if(!iso) return "—"; var p=iso.split("-"); if(p.length!==3) return iso;
  var d=new Date(+p[0],+p[1]-1,+p[2]);
  return d.toLocaleDateString(DB.lang==="ta"?"ta-LK":DB.lang==="si"?"si-LK":"en-GB",
    {day:"numeric",month:"short",year:"numeric"}); }
function fmtTime(hm){ if(!hm) return "—"; var p=hm.split(":"); var h=+p[0],m=p[1];
  var ap=h>=12?"PM":"AM"; var h12=h%12; if(h12===0)h12=12; return h12+":"+m+" "+ap; }
function fmtDateTime(ts){ if(!ts) return "—";
  return new Date(ts).toLocaleString(DB.lang==="ta"?"ta-LK":DB.lang==="si"?"si-LK":"en-GB",
    {day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}); }
function fmtSize(n){ if(n==null) return ""; if(n<1024) return n+" B";
  if(n<1024*1024) return (n/1024).toFixed(0)+" KB"; return (n/1024/1024).toFixed(1)+" MB"; }
function examById(id){ return DB.exams.find(function(e){return e.id===id;}); }
function studentById(id){ return DB.students.find(function(s){return s.id===id;}); }
function subById(id){ return DB.submissions.find(function(s){return s.id===id;}); }
function sectionById(exam,id){
  return (exam.sections||[]).find(function(x){return x.id===id;})||null;
}
function countableMax(exam){
  var total=0, grouped={};
  exam.questions.forEach(function(q){
    var sec=q.sectionId?sectionById(exam,q.sectionId):null;
    if(sec){ if(!grouped[sec.id]) grouped[sec.id]={sec:sec,marks:[]};
      grouped[sec.id].marks.push(+q.marks||0); }
    else total+=+q.marks||0;
  });
  Object.keys(grouped).forEach(function(k){
    var g=grouped[k], ms=g.marks.slice().sort(function(a,b){return b-a;});
    var take=(g.sec.optional>0&&g.sec.optional<ms.length)?g.sec.optional:ms.length;
    for(var i=0;i<take;i++) total+=ms[i];
  });
  return Math.round(total*100)/100;
}
function qCount(exam){
  if(!exam) return 0;
  return (exam.questions&&exam.questions.length)||exam.questionCount||0;
}
function totalMarks(exam){
  if(exam&&!(exam.questions&&exam.questions.length)&&
     exam.totalMarksCache!=null) return exam.totalMarksCache;
  return countableMax(exam);
}
function examWindow(exam){
  var s=new Date(exam.date+"T"+(exam.start||"00:00")+":00").getTime();
  var e=new Date(exam.date+"T"+(exam.end||"23:59")+":00").getTime();
  return {start:s,end:e};
}
function examPhase(exam){ /* draft | upcoming | live | closed */
  if(exam.status==="draft") return "draft";
  if(exam.status==="closed") return "closed";
  var w=examWindow(exam), now=Date.now();
  if(now<w.start) return "upcoming";
  if(now>w.end) return "closed";
  return "live";
}
function phaseChip(exam){
  var p=examPhase(exam);
  var label=p==="live"?t("live"):p==="upcoming"?t("upcoming"):p==="draft"?t("draft"):t("closed");
  return '<span class="chip '+p+'">'+esc(label)+'</span>';
}
function typeChip(q){
  var map={mcq:"mcqShort",multi:"multiShort",truefalse:"truefalseShort",
    fillblank:"fillblankShort",matching:"matchingShort",
    structured:"structuredShort",upload:"uploadShort"};
  return '<span class="chip type">'+esc(t(map[q.type]||"mcqShort"))+'</span>';
}
function isObjective(q){
  return ["mcq","multi","truefalse","fillblank","matching"].indexOf(q.type)>-1;
}
function round2(n){ return Math.round(n*100)/100; }
/* Objective auto-marking. Blank = 0. Wrong = -negative.
   Multi: marks*max(0,(correctPicks-wrongPicks)/totalCorrect);
   no correct pick but wrong picks = wrong answer (-negative).
   Matching: marks*correctPairs/totalPairs; attempted with 0 correct = -negative. */
function objectiveScore(q,a){
  if(!isObjective(q)) return null;
  a=a||{};
  var neg=+q.negative||0, marks=+q.marks||0;
  if(q.type==="mcq"||q.type==="truefalse"){
    if(a.mcq==null) return 0;
    return a.mcq===q.correct?marks:-neg;
  }
  if(q.type==="multi"){
    var picks=a.multi||[];
    if(!picks.length) return 0;
    var correct=q.correctMulti||[];
    var cp=picks.filter(function(p){return correct.indexOf(p)>-1;}).length;
    var wp=picks.length-cp;
    if(cp===0) return -neg;
    if(!correct.length) return 0;
    return round2(marks*Math.max(0,(cp-wp)/correct.length));
  }
  if(q.type==="fillblank"){
    var txt=(a.text||"").trim().toLowerCase();
    if(!txt) return 0;
    var ok=(q.accepted||[]).some(function(x){
      return String(x).trim().toLowerCase()===txt; });
    return ok?marks:-neg;
  }
  if(q.type==="matching"){
    var match=a.match||{};
    var pairs=q.pairs||[];
    var attempted=0, correctPairs=0;
    pairs.forEach(function(p,i){
      var v=match[i];
      if(v!=null&&v!==""){ attempted++;
        if(String(v)===String(p.right)) correctPairs++; }
    });
    if(!attempted) return 0;
    if(correctPairs===0) return -neg;
    return round2(marks*correctPairs/pairs.length);
  }
  return 0;
}
function mcqScore(exam,sub){
  if(sub.objectiveGot!=null&&sub.objectiveMax!=null&&
     (!(exam.questions&&exam.questions.length)||
      (typeof gsSanitizedMode==="function"&&gsSanitizedMode())))
    return {got:sub.objectiveGot,max:sub.objectiveMax};
  var got=0,max=0;
  exam.questions.forEach(function(q){ if(!isObjective(q))return; max+=+q.marks||0;
    got+=objectiveScore(q,sub.answers[q.id])||0; });
  return {got:round2(got),max:max};
}
function applyAutoMarks(exam,sub){
  if(!sub.marks) sub.marks={};
  exam.questions.forEach(function(q){
    if(isObjective(q)) sub.marks[q.id]=objectiveScore(q,sub.answers[q.id]);
  });
}
function questionMark(sub,q){
  var v=sub.marks?sub.marks[q.id]:null;
  return (v==null||v==="")?null:+v;
}
/* Which questions count toward the total (optional sections: best k). */
function countedQuestionIds(exam,sub){
  var counted={}, grouped={};
  exam.questions.forEach(function(q){
    var sec=q.sectionId?sectionById(exam,q.sectionId):null;
    if(sec){ if(!grouped[sec.id]) grouped[sec.id]={sec:sec,qs:[]};
      grouped[sec.id].qs.push(q); }
    else counted[q.id]=true;
  });
  Object.keys(grouped).forEach(function(k){
    var g=grouped[k];
    if(g.sec.optional>0&&g.sec.optional<g.qs.length){
      var sorted=g.qs.slice().sort(function(a,b){
        return (questionMark(sub,b)||0)-(questionMark(sub,a)||0); });
      sorted.slice(0,g.sec.optional).forEach(function(q){counted[q.id]=true;});
    }else g.qs.forEach(function(q){counted[q.id]=true;});
  });
  return counted;
}
function subTotal(exam,sub){
  if(exam&&!(exam.questions&&exam.questions.length)&&
     sub&&sub.summaryTotal!=null) return sub.summaryTotal;
  var counted=countedQuestionIds(exam,sub), total=0;
  exam.questions.forEach(function(q){
    if(!counted[q.id]) return;
    var m=questionMark(sub,q);
    total+=m==null?0:m;
  });
  return round2(Math.max(0,total));
}
function gradeOf(pct){ return pct>=75?"A":pct>=65?"B":pct>=50?"C":pct>=35?"S":"W"; }
function latestSubs(examId){ /* latest submitted/published per student */
  var map={};
  DB.submissions.filter(function(s){return s.examId===examId&&s.status!=="inprogress";})
    .sort(function(a,b){return (a.submittedAt||0)-(b.submittedAt||0);})
    .forEach(function(s){ map[s.studentId]=s; });
  return Object.keys(map).map(function(k){return map[k];});
}
function rankOf(exam,sub){
  /* competition ranking: ties share a rank (1,2,2,4) */
  var pub=latestSubs(exam.id).filter(function(x){return x.status==="published";});
  if(!pub.some(function(x){return x.id===sub.id;})) return null;
  var mine=subTotal(exam,sub);
  return 1+pub.filter(function(x){return subTotal(exam,x)>mine;}).length;
}
function isAnswered(q,a){
  if(!a) return false;
  if(q.type==="mcq"||q.type==="truefalse") return a.mcq!=null;
  if(q.type==="multi") return !!(a.multi&&a.multi.length);
  if(q.type==="matching") return !!(a.match&&Object.keys(a.match).some(function(k){
    return a.match[k]!=null&&a.match[k]!==""; }));
  if(q.type==="structured"||q.type==="fillblank") return !!(a.text&&a.text.trim());
  return !!((a.files&&a.files.length&&(a.files[0].dataUrl||a.files[0].driveFileId))||(a.file&&(a.file.dataUrl||a.file.driveFileId)));
}
function toast(msg){
  var r=document.getElementById("toastRoot");
  r.innerHTML='<div class="toast" role="status">'+esc(msg)+'</div>';
  clearTimeout(toast._h); toast._h=setTimeout(function(){ r.innerHTML=""; },3400);
}
/* ============ loading feedback: overlay, button spinner, sync pill ============ */
var busyCount=0, busyStack=[], busySafety=null;
var pillCount=0, pillKey="syncingNow";
var bootRetryFn=null, bootContinueFn=null;
function busyRootEl(id){
  var r=document.getElementById(id);
  if(!r){ r=document.createElement("div"); r.id=id; document.body.appendChild(r); }
  return r;
}
function renderBusy(){
  busyCount=busyStack.length;
  if(!busyCount){ clearTimeout(busySafety); busyRootEl("busyRoot").innerHTML=""; return; }
  busyRootEl("busyRoot").innerHTML=
    '<div class="busy-overlay" role="status" aria-live="polite" aria-busy="true">'+
    '<div class="busy-card"><span class="busy-spinner" aria-hidden="true"></span>'+
    '<p class="busy-text">'+esc(t(busyStack[busyStack.length-1]))+'</p>'+
    '<p class="busy-sub">'+esc(t("pleaseWait"))+'</p></div></div>';
}
function showBusy(key){
  busyStack.push(key||"working");
  renderBusy();
  /* Safety: an overlay must never trap the user (network calls time out
     at 30s, so 40s only fires if something unexpected went wrong). */
  clearTimeout(busySafety);
  busySafety=setTimeout(function(){ hideBusy(true); },40000);
}
function hideBusy(force){
  if(force) busyStack=[]; else busyStack.pop();
  renderBusy();
}
function showPill(key){
  pillCount++; if(key) pillKey=key; updatePill();
}
function hidePill(){
  pillCount=Math.max(0,pillCount-1); updatePill();
}
function updatePill(){
  var r=busyRootEl("pillRoot");
  /* Never distract during an exam/quiz; the final submit shows an overlay. */
  var inExam=typeof ui!=="undefined"&&ui.session&&
    (ui.view==="takeExam"||ui.view==="quizTake");
  if(!pillCount||(inExam&&pillKey!=="uploading")){ r.innerHTML=""; return; }
  r.innerHTML='<div class="sync-pill" role="status" aria-live="polite">'+
    '<span class="btn-spinner" aria-hidden="true"></span><span>'+
    esc(t(pillKey))+'</span></div>';
}
function setBtnBusy(btn,key){
  if(!btn||btn.dataset&&btn.dataset.busy) return function(){};
  var original=btn.innerHTML, wasDisabled=!!btn.disabled;
  if(btn.dataset) btn.dataset.busy="1";
  btn.disabled=true; btn.setAttribute("aria-busy","true");
  btn.classList.add("is-busy");
  btn.innerHTML='<span class="btn-spinner" aria-hidden="true"></span><span>'+
    esc(t(key||"working"))+'</span>';
  var done=false;
  return function(){
    if(done) return; done=true;
    if(btn.dataset) delete btn.dataset.busy;
    btn.disabled=wasDisabled; btn.removeAttribute("aria-busy");
    btn.classList.remove("is-busy");
    btn.innerHTML=original;
  };
}
function bootHtml(errorMsg){
  return '<div class="boot" role="status" aria-label="ICT Pulse"><div class="boot-in">'+
    brandWordmark("")+
    '<span class="boot-spinner" aria-hidden="true"></span>'+
    '<p class="boot-title">'+esc(t("loading"))+'</p>'+
    '<p class="boot-sub">'+esc(t("pleaseWait"))+'</p>'+
    '<div class="boot-bar" aria-hidden="true"><span></span></div>'+
    (errorMsg?'<p class="boot-err" role="alert">'+esc(errorMsg)+'</p>'+
      '<div class="boot-actions">'+
      '<button type="button" class="btn primary" data-action="bootRetry">'+
        esc(t("retry"))+'</button>'+
      '<button type="button" class="btn" data-action="bootContinue">'+
        esc(t("continueBtn"))+'</button></div>':"")+
    '</div></div>';
}
function downloadBlob(blob,name){
  var url=URL.createObjectURL(blob);
  var a=document.createElement("a"); a.href=url; a.download=name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){ URL.revokeObjectURL(url); },4000);
}
function csvCell(v){ v=String(v==null?"":v); return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v; }
function langSwitch(onLight,compact){
  var langs=[["en",compact?"EN":"English"],["ta","தமிழ்"],["si","සිංහල"]];
  return '<div class="langswitch" role="group" aria-label="'+esc(t("language"))+'">'+
    langs.map(function(x){
      return '<button type="button" class="langbtn'+(onLight?" onlight":"")+(DB.lang===x[0]?" active":"")+
        '" data-action="setLang" data-lang="'+x[0]+'">'+x[1]+'</button>';
    }).join("")+'</div>';
}


/* ============ v2 helpers: shuffle / access / payment ============ */
function shuffleArr(arr){
  var a=arr.slice();
  for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1));
    var tmp=a[i]; a[i]=a[j]; a[j]=tmp; }
  return a;
}
function groupedQuestions(exam,sub){
  /* [{section|null, questions:[...]}] in display order */
  var qs;
  if(sub&&sub.order&&sub.order.length){
    var byId={}; exam.questions.forEach(function(q){byId[q.id]=q;});
    qs=sub.order.map(function(id){return byId[id];}).filter(Boolean);
    exam.questions.forEach(function(q){ if(qs.indexOf(q)<0) qs.push(q); });
  }else qs=exam.questions.slice();
  var groups=[], seen={};
  (exam.sections||[]).forEach(function(sec){
    var list=qs.filter(function(q){return q.sectionId===sec.id;});
    if(list.length){ groups.push({section:sec,questions:list}); seen[sec.id]=true; }
  });
  var rest=qs.filter(function(q){return !q.sectionId||!seen[q.sectionId];});
  if(rest.length||!groups.length) groups.push({section:null,questions:rest});
  return groups;
}
function orderedQuestions(exam,sub){
  var out=[];
  groupedQuestions(exam,sub).forEach(function(g){
    g.questions.forEach(function(q){out.push(q);}); });
  return out;
}
function makeAttemptOrder(exam){
  var groups=[], seen={};
  (exam.sections||[]).forEach(function(sec){
    var list=exam.questions.filter(function(q){return q.sectionId===sec.id;});
    if(list.length){ groups.push(list); seen[sec.id]=true; }
  });
  var rest=exam.questions.filter(function(q){return !q.sectionId||!seen[q.sectionId];});
  if(rest.length||!groups.length) groups.push(rest);
  var order=[];
  groups.forEach(function(list){
    var l=exam.shuffleQuestions?shuffleArr(list):list;
    l.forEach(function(q){order.push(q.id);});
  });
  var optionOrder={};
  exam.questions.forEach(function(q){
    if((q.type==="mcq"||q.type==="multi"||q.type==="truefalse")&&q.options.length){
      var idx=q.options.map(function(_,i){return i;});
      optionOrder[q.id]=exam.shuffleOptions?shuffleArr(idx):idx;
    }
  });
  return {order:order,optionOrder:optionOrder};
}
function optionOrderFor(sub,q){
  if(sub&&sub.optionOrder&&sub.optionOrder[q.id]&&
     sub.optionOrder[q.id].length===q.options.length) return sub.optionOrder[q.id];
  return q.options.map(function(_,i){return i;});
}
function examTargetedTo(exam,stu){
  if(!stu) return false;
  if(!mediumTargetedTo(exam.targetMediums,stu)) return false;
  var has=(exam.targetClasses&&exam.targetClasses.length)||
          (exam.targetBatches&&exam.targetBatches.length)||
          (exam.targetStudentIds&&exam.targetStudentIds.length);
  if(!has) return true;
  if(exam.targetStudentIds.indexOf(stu.id)>-1) return true;
  if(stu.cls&&exam.targetClasses.some(function(c){
    return gradeMatches(c,stu.cls); })) return true;
  if(stu.batch&&exam.targetBatches.some(function(b){
    return batchMatches(b,stu.batch); })) return true;
  return false;
}
function latestPayment(examId,studentId){
  var list=DB.payments.filter(function(p){
    return p.examId===examId&&p.studentId===studentId; })
    .sort(function(a,b){return (a.submittedAt||0)-(b.submittedAt||0);});
  return list.length?list[list.length-1]:null;
}
function paymentStatusFor(exam,studentId){
  if(!exam.fee||+exam.fee<=0) return "free";
  var p=latestPayment(exam.id,studentId);
  return p?p.status:"none";
}
function paymentChip(exam,studentId){
  var st=paymentStatusFor(exam,studentId);
  if(st==="free") return '<span class="chip free">'+esc(t("freeExam"))+'</span>';
  if(st==="approved") return '<span class="chip approved">'+esc(t("proofApproved"))+'</span>';
  if(st==="pending") return '<span class="chip pending">'+esc(t("proofPending"))+'</span>';
  if(st==="rejected") return '<span class="chip rejected">'+esc(t("proofRejected"))+'</span>';
  return '<span class="chip paid">LKR '+esc(String(exam.fee))+'</span>';
}
function uniqueValues(list){
  var seen={},out=[];
  list.forEach(function(v){ v=String(v||"").trim();
    if(v&&!seen[v.toLowerCase()]){ seen[v.toLowerCase()]=true; out.push(v); } });
  return out.sort();
}
function fmtCountdown(ms){
  if(ms<0)ms=0;
  var sec=Math.floor(ms/1000), d=Math.floor(sec/86400),
      h=Math.floor(sec%86400/3600), m=Math.floor(sec%3600/60), ss=sec%60;
  function p(n){return String(n).padStart(2,"0");}
  return (d>0?d+"d ":"")+p(h)+":"+p(m)+":"+p(ss);
}
function announcementVisibleTo(a,stu){
  if(a.targetType==="all") return true;
  if(!stu) return false;
  if(a.targetType==="batch") return batchMatches(a.targetValue,stu.batch);
  if(a.targetType==="class") return gradeMatches(a.targetValue,stu.cls);
  if(a.targetType==="exam"){ var e=examById(a.examId);
    return !!e&&examTargetedTo(e,stu); }
  return false;
}

/* ============ leaderboard / progress / analysis ============ */
function assignRanks(rows,keyFn){
  rows.forEach(function(r){
    r.rank=1+rows.filter(function(x){return keyFn(x)>keyFn(r);}).length;
  });
  return rows;
}
function leaderboardData(scope,examId,filters){
  filters=filters||{};
  function passFilter(stu){
    if(filters.cls&&String(stu.cls||"")!==filters.cls) return false;
    if(filters.batch&&String(stu.batch||"")!==filters.batch) return false;
    return true;
  }
  var rows=[];
  if(scope==="exam"){
    var ex=examById(examId); if(!ex) return rows;
    var tot=totalMarks(ex);
    latestSubs(ex.id).filter(function(x){return x.status==="published";})
      .forEach(function(sub){
        var stu=studentById(sub.studentId); if(!stu||!passFilter(stu)) return;
        var total=subTotal(ex,sub);
        var pct=tot?round2(total/tot*100):0;
        rows.push({student:stu,marks:total,max:tot,pct:pct,
          grade:gradeOf(pct),exams:1});
      });
    rows.sort(function(a,b){return b.pct-a.pct||b.marks-a.marks;});
    return assignRanks(rows,function(r){return r.pct;});
  }
  var byStudent={};
  DB.exams.forEach(function(e){
    if(filters.subject&&String(e.subject||"")!==filters.subject) return;
    var tot=totalMarks(e); if(!tot) return;
    latestSubs(e.id).filter(function(x){return x.status==="published";})
      .forEach(function(sub){
        var stu=studentById(sub.studentId); if(!stu||!passFilter(stu)) return;
        if(!byStudent[stu.id]) byStudent[stu.id]={student:stu,marks:0,max:0,
          pctSum:0,exams:0};
        var total=subTotal(e,sub);
        byStudent[stu.id].marks=round2(byStudent[stu.id].marks+total);
        byStudent[stu.id].max=round2(byStudent[stu.id].max+tot);
        byStudent[stu.id].pctSum+=total/tot*100;
        byStudent[stu.id].exams++;
      });
  });
  rows=Object.keys(byStudent).map(function(k){
    var r=byStudent[k];
    r.pct=r.exams?round2(r.pctSum/r.exams):0;
    r.grade=gradeOf(r.pct);
    return r;
  });
  rows.sort(function(a,b){return b.pct-a.pct||b.marks-a.marks;});
  return assignRanks(rows,function(r){return Math.round(r.pct*10)/10;});
}
function studentProgressData(studentId){
  var entries=[];
  DB.exams.forEach(function(e){
    var subs=latestSubs(e.id).filter(function(x){
      return x.studentId===studentId&&x.status==="published"; });
    if(!subs.length) return;
    var sub=subs[0], tot=totalMarks(e), total=subTotal(e,sub);
    entries.push({exam:e,sub:sub,total:total,max:tot,
      pct:tot?round2(total/tot*100):0,rank:rankOf(e,sub),
      when:sub.submittedAt||examWindow(e).start});
  });
  entries.sort(function(a,b){return a.when-b.when;});
  var topics={};
  entries.forEach(function(en){
    en.exam.questions.forEach(function(q){
      if(!q.topic) return;
      var m=questionMark(en.sub,q); if(m==null) return;
      if(!topics[q.topic]) topics[q.topic]={topic:q.topic,got:0,max:0};
      topics[q.topic].got+=Math.max(0,m);
      topics[q.topic].max+=+q.marks||0;
    });
  });
  var weak=Object.keys(topics).map(function(k){
      var x=topics[k]; x.pct=x.max?round2(x.got/x.max*100):0; return x; })
    .filter(function(x){return x.pct<50;})
    .sort(function(a,b){return a.pct-b.pct;});
  var avg=entries.length?round2(entries.reduce(function(a,e){return a+e.pct;},0)/entries.length):null;
  var best=entries.length?Math.max.apply(null,entries.map(function(e){return e.pct;})):null;
  return {entries:entries,avg:avg,best:best,weak:weak};
}
function analysisData(exam){
  var subs=latestSubs(exam.id);
  var topics={};
  var perQ=exam.questions.map(function(q,i){
    var marks=[],full=0,optDist={};
    subs.forEach(function(sub){
      var m=questionMark(sub,q);
      if(m!=null){ marks.push(m); if(m>=(+q.marks||0)) full++; }
      var a=sub.answers[q.id]||{};
      if(q.type==="mcq"||q.type==="truefalse"){
        if(a.mcq!=null) optDist[a.mcq]=(optDist[a.mcq]||0)+1;
      }else if(q.type==="multi"){
        (a.multi||[]).forEach(function(p){ optDist[p]=(optDist[p]||0)+1; });
      }
      if(q.topic&&m!=null){
        if(!topics[q.topic]) topics[q.topic]={topic:q.topic,got:0,max:0};
        topics[q.topic].got+=Math.max(0,m);
        topics[q.topic].max+=+q.marks||0;
      }
    });
    var avg=marks.length?round2(marks.reduce(function(a,b){return a+b;},0)/marks.length):null;
    return {q:q,index:i,attempts:marks.length,avg:avg,
      pctFull:marks.length?Math.round(full/marks.length*100):null,
      ratio:(avg!=null&&q.marks)?avg/q.marks:null,optDist:optDist};
  });
  var withRatio=perQ.filter(function(x){return x.ratio!=null;});
  var hardest=withRatio.length?withRatio.slice().sort(function(a,b){return a.ratio-b.ratio;})[0]:null;
  var easiest=withRatio.length?withRatio.slice().sort(function(a,b){return b.ratio-a.ratio;})[0]:null;
  var topicRows=Object.keys(topics).map(function(k){
    var x=topics[k]; x.pct=x.max?round2(x.got/x.max*100):0; return x;
  }).sort(function(a,b){return a.pct-b.pct;});
  return {subs:subs,perQ:perQ,hardest:hardest,easiest:easiest,topics:topicRows};
}

/* ============ image compress / file helpers ============ */
function readAsDataUrl(file,cb){
  var r=new FileReader();
  r.onload=function(){ cb(String(r.result||"")); };
  r.onerror=function(){ cb(""); };
  r.readAsDataURL(file);
}
/* Shrink large photos (max 1400px, JPEG) before storing on this device. */
function compressImageFile(file,cb){
  if(!file||file.type.indexOf("image/")!==0){
    readAsDataUrl(file,function(url){
      cb({name:file.name,size:file.size,type:file.type,dataUrl:url});
    });
    return;
  }
  var url=URL.createObjectURL(file);
  var img=new Image();
  img.onload=function(){
    try{
      var max=1400, w=img.naturalWidth, h=img.naturalHeight;
      var scale=Math.min(1,max/Math.max(w,h));
      var c=document.createElement("canvas");
      c.width=Math.max(1,Math.round(w*scale));
      c.height=Math.max(1,Math.round(h*scale));
      c.getContext("2d").drawImage(img,0,0,c.width,c.height);
      var dataUrl=c.toDataURL("image/jpeg",0.82);
      URL.revokeObjectURL(url);
      cb({name:file.name.replace(/\.[^.]+$/,"")+".jpg",
        size:Math.round(dataUrl.length*0.75),type:"image/jpeg",dataUrl:dataUrl});
    }catch(e){
      URL.revokeObjectURL(url);
      readAsDataUrl(file,function(u){
        cb({name:file.name,size:file.size,type:file.type,dataUrl:u}); });
    }
  };
  img.onerror=function(){
    URL.revokeObjectURL(url);
    readAsDataUrl(file,function(u){
      cb({name:file.name,size:file.size,type:file.type,dataUrl:u}); });
  };
  img.src=url;
}

/* ============ CSV / Excel (.xlsx) import — no library needed ============ */
function parseCsv(text){
  var rows=[],row=[],cell="",inQ=false,i,c;
  text=String(text||"").replace(/^\ufeff/,"");
  for(i=0;i<text.length;i++){
    c=text[i];
    if(inQ){
      if(c==='"'){ if(text[i+1]==='"'){cell+='"';i++;} else inQ=false; }
      else cell+=c;
    }else if(c==='"') inQ=true;
    else if(c===","){ row.push(cell); cell=""; }
    else if(c==="\n"||c==="\r"){
      if(c==="\r"&&text[i+1]==="\n") i++;
      row.push(cell); cell=""; rows.push(row); row=[];
    }else cell+=c;
  }
  if(cell!==""||row.length){ row.push(cell); rows.push(row); }
  return rows.filter(function(r){return r.some(function(x){return String(x).trim()!=="";});});
}
function xmlDecode(x){
  return String(x||"").replace(/&lt;/g,"<").replace(/&gt;/g,">")
    .replace(/&quot;/g,'"').replace(/&apos;/g,"'")
    .replace(/&#(\d+);/g,function(m,n){return String.fromCharCode(+n);})
    .replace(/&amp;/g,"&");
}
function xmlTexts(xml,tag){
  var out=[],re=new RegExp("<"+tag+"(?:\\s[^>]*)?>([\\s\\S]*?)</"+tag+">","g"),m;
  while((m=re.exec(xml))!==null) out.push(xmlDecode(m[1]));
  return out;
}
function colToIndex(ref){
  var letters=String(ref).replace(/[^A-Z]/gi,"").toUpperCase(),n=0;
  for(var i=0;i<letters.length;i++) n=n*26+(letters.charCodeAt(i)-64);
  return n-1;
}
function parseXlsxBuffer(buf){
  var bytes=new Uint8Array(buf), view=new DataView(buf);
  /* find End Of Central Directory */
  var eocd=-1;
  for(var i=bytes.length-22;i>=0&&i>bytes.length-66000;i--){
    if(view.getUint32(i,true)===0x06054b50){ eocd=i; break; }
  }
  if(eocd<0) return Promise.reject(new Error("not xlsx"));
  var count=view.getUint16(eocd+10,true);
  var cdOff=view.getUint32(eocd+16,true);
  var entries={},pos=cdOff;
  var dec=new TextDecoder();
  for(var n=0;n<count;n++){
    if(view.getUint32(pos,true)!==0x02014b50) break;
    var method=view.getUint16(pos+10,true);
    var compSize=view.getUint32(pos+20,true);
    var nameLen=view.getUint16(pos+28,true);
    var extraLen=view.getUint16(pos+30,true);
    var commentLen=view.getUint16(pos+32,true);
    var localOff=view.getUint32(pos+42,true);
    var name=dec.decode(bytes.subarray(pos+46,pos+46+nameLen));
    entries[name]={method:method,compSize:compSize,localOff:localOff};
    pos+=46+nameLen+extraLen+commentLen;
  }
  function extract(name){
    var e=entries[name];
    if(!e) return Promise.resolve(null);
    var p=e.localOff;
    if(view.getUint32(p,true)!==0x04034b50) return Promise.resolve(null);
    var nl=view.getUint16(p+26,true), xl=view.getUint16(p+28,true);
    var start=p+30+nl+xl;
    var comp=bytes.subarray(start,start+e.compSize);
    if(e.method===0) return Promise.resolve(dec.decode(comp));
    if(e.method===8&&typeof DecompressionStream!=="undefined"){
      var stream=new Blob([comp]).stream()
        .pipeThrough(new DecompressionStream("deflate-raw"));
      return new Response(stream).text();
    }
    return Promise.reject(new Error("unsupported compression"));
  }
  return Promise.all([
    extract("xl/workbook.xml"),
    extract("xl/_rels/workbook.xml.rels"),
    extract("xl/sharedStrings.xml")
  ]).then(function(parts){
    var wb=parts[0]||"", rels=parts[1]||"", sharedXml=parts[2]||"";
    var shared=[];
    if(sharedXml){
      var siRe=/<si>([\s\S]*?)<\/si>/g,m;
      while((m=siRe.exec(sharedXml))!==null)
        shared.push(xmlTexts(m[1],"t").join(""));
    }
    var sheetPath="xl/worksheets/sheet1.xml";
    var sheetMatch=wb.match(/<sheet[^>]*r:id="([^"]+)"/);
    if(sheetMatch&&rels){
      var relRe=/<Relationship[^>]*>/g,rm;
      while((rm=relRe.exec(rels))!==null){
        var idM=rm[0].match(/Id="([^"]+)"/), tgM=rm[0].match(/Target="([^"]+)"/);
        if(idM&&tgM&&idM[1]===sheetMatch[1]){
          var target=tgM[1].replace(/^\//,"");
          sheetPath=target.indexOf("xl/")===0?target:"xl/"+target;
        }
      }
    }
    if(!entries[sheetPath]){
      var alt=Object.keys(entries).filter(function(k){
        return /^xl\/worksheets\/sheet\d+\.xml$/.test(k); })[0];
      if(alt) sheetPath=alt;
    }
    return extract(sheetPath).then(function(sheetXml){
      if(!sheetXml) throw new Error("no sheet");
      var rows=[];
      var rowRe=/<row(?:\s[^>]*)?>([\s\S]*?)<\/row>/g,rm2;
      while((rm2=rowRe.exec(sheetXml))!==null){
        var cells=[],cellRe=/<c\s([^>]*)>([\s\S]*?)<\/c>|<c\s([^>]*)\/>/g,cm;
        while((cm=cellRe.exec(rm2[1]))!==null){
          var attrs=cm[1]||cm[3]||"", inner=cm[2]||"";
          var refM=attrs.match(/r="([A-Z]+\d+)"/i);
          var typeM=attrs.match(/t="([^"]+)"/);
          var idx=refM?colToIndex(refM[1]):cells.length;
          var val="";
          if(typeM&&typeM[1]==="inlineStr") val=xmlTexts(inner,"t").join("");
          else{
            var vM=inner.match(/<v>([\s\S]*?)<\/v>/);
            if(vM){
              val=xmlDecode(vM[1]);
              if(typeM&&typeM[1]==="s") val=shared[+val]!=null?shared[+val]:"";
            }
          }
          while(cells.length<idx) cells.push("");
          cells[idx]=val;
        }
        if(cells.some(function(x){return String(x).trim()!=="";})) rows.push(cells);
      }
      return rows;
    });
  });
}
var CRC_TABLE=null;
function crc32(bytes){
  if(!CRC_TABLE){
    CRC_TABLE=[];
    for(var n=0;n<256;n++){ var c=n;
      for(var k=0;k<8;k++) c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);
      CRC_TABLE[n]=c>>>0; }
  }
  var crc=0xFFFFFFFF;
  for(var i=0;i<bytes.length;i++)
    crc=CRC_TABLE[(crc^bytes[i])&0xFF]^(crc>>>8);
  return (crc^0xFFFFFFFF)>>>0;
}
function makeXlsxBlob(rows){
  function escXml(x){ return String(x==null?"":x)
    .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
    .replace(/"/g,"&quot;"); }
  function colName(i){ var s=""; i++;
    while(i>0){ var m=(i-1)%26; s=String.fromCharCode(65+m)+s; i=Math.floor((i-1)/26); }
    return s; }
  var sheet='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+
    rows.map(function(r,ri){
      return '<row r="'+(ri+1)+'">'+r.map(function(c,ci){
        return '<c r="'+colName(ci)+(ri+1)+'" t="inlineStr"><is><t>'+
          escXml(c)+'</t></is></c>';
      }).join("")+'</row>';
    }).join("")+'</sheetData></worksheet>';
  var files=[
    ["[Content_Types].xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'+
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
      '<Default Extension="xml" ContentType="application/xml"/>'+
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'],
    ["_rels/.rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ["xl/workbook.xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
      '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '+
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'+
      '<sheets><sheet name="Questions" sheetId="1" r:id="rId1"/></sheets></workbook>'],
    ["xl/_rels/workbook.xml.rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>'],
    ["xl/worksheets/sheet1.xml",sheet]
  ];
  var enc=new TextEncoder(), chunks=[], central=[], offset=0;
  function u16(n){ return [n&255,(n>>8)&255]; }
  function u32(n){ return [n&255,(n>>8)&255,(n>>16)&255,(n>>24)&255]; }
  files.forEach(function(f){
    var nameBytes=enc.encode(f[0]), data=enc.encode(f[1]);
    var crc=crc32(data);
    var local=new Uint8Array([].concat(
      u32(0x04034b50),u16(20),u16(0x0800),u16(0),u16(0),u16(0),
      u32(crc),u32(data.length),u32(data.length),
      u16(nameBytes.length),u16(0)));
    chunks.push(local,nameBytes,data);
    central.push({name:nameBytes,crc:crc,size:data.length,offset:offset});
    offset+=local.length+nameBytes.length+data.length;
  });
  var cdStart=offset;
  central.forEach(function(c){
    var head=new Uint8Array([].concat(
      u32(0x02014b50),u16(20),u16(20),u16(0x0800),u16(0),u16(0),u16(0),
      u32(c.crc),u32(c.size),u32(c.size),u16(c.name.length),
      u16(0),u16(0),u16(0),u16(0),u32(0),u32(c.offset)));
    chunks.push(head,c.name);
    offset+=head.length+c.name.length;
  });
  var eocd=new Uint8Array([].concat(
    u32(0x06054b50),u16(0),u16(0),u16(central.length),u16(central.length),
    u32(offset-cdStart),u32(cdStart),u16(0)));
  chunks.push(eocd);
  return new Blob(chunks,{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}
var IMPORT_HEADER=["type","question","marks","option1","option2","option3","option4",
  "option5","option6","correct","guide","topic","difficulty","section","negative",
  "model","accepted","pairs"];
var IMPORT_TEMPLATE_ROWS=[IMPORT_HEADER];
function rowsToImport(rows,exam){
  if(!rows||!rows.length) return [];
  var header=rows[0].map(function(h){return String(h||"").trim().toLowerCase();});
  var hasHeader=header.indexOf("question")>-1||header.indexOf("type")>-1;
  var col={};
  IMPORT_HEADER.forEach(function(h){
    var i=header.indexOf(h);
    col[h]=hasHeader?i:IMPORT_HEADER.indexOf(h);
  });
  function cell(row,name){
    var i=col[name];
    return i>-1&&row[i]!=null?String(row[i]).trim():"";
  }
  var out=[];
  rows.slice(hasHeader?1:0).forEach(function(row,ri){
    var rowNum=ri+(hasHeader?2:1);
    var errors=[];
    var type=cell(row,"type").toLowerCase().replace(/[\s_-]/g,"");
    var typeMap={mcq:"mcq",multi:"multi",multiplecorrect:"multi",
      truefalse:"truefalse",tf:"truefalse",fillblank:"fillblank",
      fillintheblank:"fillblank",matching:"matching",match:"matching",
      structured:"structured",essay:"structured",upload:"upload"};
    type=typeMap[type]||"";
    if(!type) errors.push("unknown type '"+cell(row,"type")+"'");
    var text=cell(row,"question");
    if(!text) errors.push("question is empty");
    var marks=parseFloat(cell(row,"marks"));
    if(!(marks>0)) errors.push("marks must be greater than 0");
    var negative=cell(row,"negative")===""?0:parseFloat(cell(row,"negative"));
    if(isNaN(negative)||negative<0){ errors.push("negative must be 0 or more"); negative=0; }
    var difficulty=cell(row,"difficulty").toLowerCase()||"medium";
    if(["easy","medium","hard"].indexOf(difficulty)<0){
      errors.push("difficulty must be easy, medium or hard"); difficulty="medium"; }
    var options=[];
    for(var oi=1;oi<=6;oi++){
      var ov=cell(row,"option"+oi);
      if(ov) options.push(ov);
    }
    var correctRaw=cell(row,"correct");
    function parseCorrectOne(v){
      v=String(v).trim();
      if(/^[A-Fa-f]$/.test(v)) return v.toUpperCase().charCodeAt(0)-65;
      if(/^\d+$/.test(v)) return +v-1;
      var idx=options.findIndex(function(o){
        return o.toLowerCase()===v.toLowerCase(); });
      return idx;
    }
    var q={id:uid(),type:type||"structured",text:text,marks:marks>0?marks:1,
      options:[],correct:-1,correctMulti:[],accepted:[],pairs:[],
      guide:cell(row,"guide"),model:cell(row,"model"),
      topic:cell(row,"topic"),difficulty:difficulty,negative:negative,
      subject:exam?exam.subject||"":"",sectionId:"",rubric:[]};
    if(type==="mcq"){
      if(options.length<2) errors.push("mcq needs at least 2 options");
      q.options=options;
      q.correct=parseCorrectOne(correctRaw);
      if(q.correct<0||q.correct>=options.length)
        errors.push("correct must be a letter/number matching an option");
    }else if(type==="multi"){
      if(options.length<2) errors.push("multi needs at least 2 options");
      q.options=options;
      q.correctMulti=correctRaw.split(/[,;]/).map(parseCorrectOne)
        .filter(function(x){return x>=0&&x<options.length;});
      q.correctMulti=uniqueValues(q.correctMulti.map(String)).map(Number);
      if(!q.correctMulti.length)
        errors.push("correct must list letters like A,C");
    }else if(type==="truefalse"){
      q.options=[t("trueWord"),t("falseWord")];
      var cv=correctRaw.toLowerCase();
      if(["true","t","a","1","yes"].indexOf(cv)>-1) q.correct=0;
      else if(["false","f","b","2","no"].indexOf(cv)>-1) q.correct=1;
      else errors.push("correct must be true or false");
    }else if(type==="fillblank"){
      q.accepted=cell(row,"accepted").split(/[;|]/)
        .map(function(x){return x.trim();}).filter(Boolean);
      if(!q.accepted.length) errors.push("accepted answers are required");
    }else if(type==="matching"){
      q.pairs=cell(row,"pairs").split(";").map(function(part){
        var bits=part.split("=");
        return bits.length>=2?{left:bits[0].trim(),
          right:bits.slice(1).join("=").trim()}:null;
      }).filter(function(p){return p&&p.left&&p.right;});
      if(q.pairs.length<2) errors.push("pairs need at least 2 items like Left=Right; Left2=Right2");
    }
    var sectionName=cell(row,"section");
    if(sectionName&&exam){
      var sec=(exam.sections||[]).find(function(x){
        return x.title.toLowerCase()===sectionName.toLowerCase(); });
      if(sec) q.sectionId=sec.id;
      else errors.push("section '"+sectionName+"' not found in this exam");
    }
    out.push({rowNum:rowNum,question:errors.length?null:q,
      errors:errors,summary:(type||"?")+" — "+text.slice(0,80)});
  });
  return out;
}
function whatsappReminderText(exam){
  return t("examWord")+": "+exam.title+"\n"+
    t("date")+": "+fmtDate(exam.date)+" · "+fmtTime(exam.start)+" – "+fmtTime(exam.end)+"\n"+
    t("durationMin")+": "+exam.duration+"\n"+
    t("questionCount",{n:exam.questions.length})+" · "+t("totalMarks")+": "+totalMarks(exam);
}

/* ============ UI state ============ */
var ui={view:"login",loginTab:"admin",loginError:"",session:null,regMessage:"",
  examId:null,questionId:null,studentId:null,subId:null,resultExamId:null,
  search:"",markFilter:"all",resultsExamId:null,qIndex:0,formError:"",
  qContext:"exam",bankId:null,bankSearch:"",bankSubject:"",bankTopic:"",
  bankDifficulty:"",bankType:"",monitorExamId:null,analysisExamId:null,
  progressStudentId:null,noticeId:null,payExamId:null,importRows:null,
  lbScope:"exam",lbExamId:null,lbClass:"",lbBatch:"",lbSubject:"",
  pendingQImage:undefined,pendingPaper:undefined,annot:{},annotOpen:{},waExamId:null,printKind:"results"};
Object.assign(ui,{moreOpen:false,sidebarCollapsed:false,clashOk:false,
  stuGrade:"",stuBatch:"",stuDistrict:"",stuMedium:"",examMedium:"",
  ttView:"list",ttAnchor:null,ttBatch:"",ttClass:"",ttSubject:"",ttStatus:"",
  bp:null,bpPreview:[],bpShortages:[],bpAddExamId:null});
var timerInt=null;
var monitorInt=null;
function stopMonitor(){ if(monitorInt){ clearInterval(monitorInt); monitorInt=null; } }
function go(view,extra){ ui.view=view; ui.formError="";
  if(extra) Object.keys(extra).forEach(function(k){ui[k]=extra[k];});
  render(); window.scrollTo(0,0); }
function stopTimer(){ if(timerInt){ clearInterval(timerInt); timerInt=null; } }

function dataBannerHtml(){
  if(typeof GS==="undefined"||!ui.session) return "";
  if(ui.view==="takeExam"||ui.view==="quizTake") return "";
  if(GS.dataPending)
    return '<div class="data-banner" role="status">'+
      '<span class="btn-spinner" aria-hidden="true"></span><span>'+
      esc(t("loadingData"))+'</span></div>';
  if(GS.stale)
    return '<div class="data-banner stale" role="status"><span>'+
      esc(t("staleData"))+'</span>'+
      '<button type="button" class="btn small" data-action="gsRetryData">'+
      esc(t("retry"))+'</button></div>';
  return "";
}
function viewLoadingHtml(){
  return '<main class="wrap"><div class="view-loading" role="status">'+
    '<span class="busy-spinner" aria-hidden="true"></span>'+
    '<p class="strong">'+esc(t("loadingData"))+'</p>'+
    '<p class="muted">'+esc(t("pleaseWait"))+'</p></div></main>';
}
function render(){
  ui.loginBusy=false;
  stopTimer(); stopMonitor();
  var app=document.getElementById("app");
  document.documentElement.lang=DB.lang;
  if(!ui.session){ app.innerHTML=viewLogin(); updatePill(); return; }
  var body="";
  if(ui.session.role==="admin"){
    if(ui.view==="dashboard") body=viewAdminDashboard();
    else if(ui.view==="timetable") body=viewTimetable();
    else if(ui.view==="blueprint") body=viewBlueprint();
    else if(ui.view==="dailyQuiz") body=viewDailyQuizAdmin();
    else if(ui.view==="dailyQuizForm") body=viewDailyQuizForm();
    else if(ui.view==="quizBankPicker") body=viewQuizBankPicker();
    else if(ui.view==="seasons") body=viewSeasons();
    else if(ui.view==="students") body=viewStudents();
    else if(ui.view==="registrations") body=viewRegistrations();
    else if(ui.view==="payments") body=viewPayments();
    else if(ui.view==="studentForm") body=viewStudentForm();
    else if(ui.view==="exams") body=viewExams();
    else if(ui.view==="examForm") body=viewExamForm();
    else if(ui.view==="questions") body=viewQuestions();
    else if(ui.view==="questionForm") body=viewQuestionForm();
    else if(ui.view==="marking") body=viewMarking();
    else if(ui.view==="markingDetail") body=viewMarkingDetail();
    else if(ui.view==="results") body=viewResults();
    else if(ui.view==="printReport") body=viewPrintReport();
    else if(ui.view==="bank") body=viewBank();
    else if(ui.view==="bankPicker") body=viewBankPicker();
    else if(ui.view==="importPreview") body=viewImportPreview();
    else if(ui.view==="monitor") body=viewMonitor();
    else if(ui.view==="leaderboard") body=viewLeaderboard();
    else if(ui.view==="notices") body=viewNotices();
    else if(ui.view==="noticeForm") body=viewNoticeForm();
    else if(ui.view==="analysis") body=viewAnalysis();
    else if(ui.view==="progress") body=viewProgress();
    else if(ui.view==="settings") body=viewSettings();
    else body=viewAdminDashboard();
  }else{
    if(ui.view==="studentHome") body=viewStudentHome();
    else if(ui.view==="myExams") body=viewMyExams();
    else if(ui.view==="timetable") body=viewTimetable();
    else if(ui.view==="studentNotices") body=viewStudentNotices();
    else if(ui.view==="studentModel") body=viewStudentModel();
    else if(ui.view==="instructions") body=viewInstructions();
    else if(ui.view==="takeExam") body=viewTakeExam();
    else if(ui.view==="myResult") body=viewMyResult();
    else if(ui.view==="leaderboard") body=viewLeaderboard();
    else if(ui.view==="progress") body=viewProgress();
    else if(ui.view==="payExam") body=viewPayExam();
    else if(ui.view==="dailyQuiz") body=viewDailyQuizStudent();
    else if(ui.view==="quizTake") body=viewQuizTake();
    else if(ui.view==="quizResult") body=viewQuizResult();
    else if(ui.view==="rewards") body=viewRewards();
    else if(ui.view==="completeProfileForm") body=viewCompleteProfile();
    else if(ui.view==="settings") body=viewSettings();
    else body=viewStudentHome();
  }
  /* Lazy loading: admin screens fetch only their collections when
     opened (dashboard summary is already shown); student leaderboard
     data fetches when a leaderboard/progress/quiz-board screen opens.
     Until then the screen shows a loading state, never empty lists. */
  if(typeof GS!=="undefined"&&typeof gsMissingCollections==="function"&&
     gsMissingCollections(ui.view).length){
    gsEnsureCollections(ui.view);
    body=dataBannerHtml()+viewLoadingHtml();
  }else body=dataBannerHtml()+body;
  app.innerHTML=shellHtml(body);
  updatePill();
  if(typeof gsHydrateVisible==="function") gsHydrateVisible();
  if(ui.view==="takeExam"&&ui.session.role==="student") startExamTimer();
  if(ui.view==="quizTake"&&ui.session.role==="student") startQuizTimer();
  if(ui.view==="monitor"&&ui.session.role==="admin") startMonitorRefresh();
  if((ui.view==="myExams"||ui.view==="studentHome")&&ui.session.role==="student") startCountdown();
  if(ui.view==="timetable") startTimetableCountdown();
}

function brandWordmark(cls){
  return '<span class="wordmark '+(cls||"")+'" role="img" aria-label="ICT Pulse">'+
    '<span class="wm-ict">ict</span><span class="wm-pulse">pulse</span>'+
    '<svg class="wm-line" width="58" height="20" viewBox="0 0 64 24" aria-hidden="true">'+
    '<path d="M2 12h16l5-8 7 16 5-8h27" fill="none" stroke="#2563eb" stroke-width="3.4" '+
    'stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
}
function topBar(){
  var admin=ui.session.role==="admin";
  var stu=admin?null:studentById(ui.session.studentId);
  var who=admin?(DB.adminName||t("admin")):(stu?stu.name:t("student"));
  return '<header class="topbar no-print"><div class="topbar-in">'+
    '<button type="button" class="collapsebtn" data-action="toggleSidebar" aria-label="'+
      esc(t(ui.sidebarCollapsed?"expandMenu":"collapseMenu"))+'">'+icon("menu")+'</button>'+
    '<div class="brand">'+brandWordmark("wordmark-top")+'</div>'+
    '<div class="top-actions">'+langSwitch(true,true)+
    '<div class="avatar" aria-hidden="true">'+esc(admin?"A":initials(who))+'</div>'+
    '<span class="who">'+esc(who)+'</span>'+
    '<button type="button" class="logoutbtn" data-action="logout" aria-label="'+esc(t("logout"))+'">'+
      icon("logout")+'<span class="logout-lbl">'+esc(t("logout"))+'</span></button></div>'+
    '</div></header>';
}
function pageHead(title,sub){
  return '<h1>'+esc(title)+'</h1>'+(sub?'<p class="page-sub">'+esc(sub)+'</p>':'<div style="height:10px"></div>');
}
function errBox(){ return ui.formError?'<div class="err" role="alert">'+esc(ui.formError)+'</div>':""; }

/* ============ login ============ */
function viewLogin(){
  var needsSetup=!DB.adminPin;
  if(typeof GS!=="undefined"&&GS.adminExists===true) needsSetup=false;
  else if(typeof GS!=="undefined"&&GS.adminExists===false&&
          typeof gsIsConnected==="function"&&gsIsConnected())
    needsSetup=true;
  else if(typeof GS!=="undefined"&&GS.adminExists==null&&ui.gsChecking)
    needsSetup=false; /* unknown yet: login + checking, flip if needed */
  var tab=ui.loginTab;
  if(ENTRY==="admin") tab="admin";
  if(ENTRY==="student"&&tab==="admin") tab="student";
  var draft=ui.setupDraft||{platformName:platformName(),adminName:"",pin:"",confirmPin:""};
  var form="", heading=t("welcome"), sub=platformName()+" · "+t("loginSub");
  if(needsSetup&&ENTRY!=="student"){
    heading=t("setupTitle"); sub=t("setupSub");
    form='<form data-form="setupForm">'+
      '<label class="field"><span>'+esc(t("platformName"))+' *</span>'+
      '<input type="text" name="platformName" required value="'+esc(draft.platformName)+
      '" data-input="setupField" data-field="platformName" aria-label="'+esc(t("platformName"))+'"></label>'+
      '<label class="field"><span>'+esc(t("adminName"))+' *</span>'+
      '<input type="text" name="adminName" required value="'+esc(draft.adminName)+
      '" data-input="setupField" data-field="adminName" autocomplete="name" aria-label="'+esc(t("adminName"))+'"></label>'+
      '<div class="formgrid">'+
      '<label class="field"><span>'+esc(t("setAdminPin"))+' *</span>'+
      '<input type="password" name="pin" required value="'+esc(draft.pin)+
      '" data-input="setupField" data-field="pin" inputmode="numeric" autocomplete="new-password" aria-label="'+esc(t("setAdminPin"))+'"></label>'+
      '<label class="field"><span>'+esc(t("confirmPin"))+' *</span>'+
      '<input type="password" name="confirmPin" required value="'+esc(draft.confirmPin)+
      '" data-input="setupField" data-field="confirmPin" inputmode="numeric" autocomplete="new-password" aria-label="'+esc(t("confirmPin"))+'"></label>'+
      '</div><p class="hint" style="margin:-4px 0 14px">'+esc(t("setupPinRule"))+'</p>'+
      '<button class="btn primary wfull login-submit" type="submit">'+esc(t("completeSetup"))+'</button></form>';
  }else if(tab==="register"){
    heading=t("registerTitle"); sub=platformName()+" · "+t("registerSub");
    form='<form data-form="registerForm">'+
      (ui.regMessage?'<div class="okbox" role="status">'+esc(ui.regMessage)+'</div>':"")+
      '<label class="field"><span>'+esc(t("fullName"))+' *</span>'+
      '<input type="text" name="name" required aria-label="'+esc(t("fullName"))+'"></label>'+
      '<div class="formgrid">'+
      gradeField("")+
      batchField("")+
      '<label class="field"><span>'+esc(t("school"))+'</span>'+
      '<input type="text" name="school" aria-label="'+esc(t("school"))+'"></label>'+
      districtField("")+
      mediumField("")+
      '<label class="field"><span>'+esc(t("city"))+'</span>'+
      '<input type="text" name="city" aria-label="'+esc(t("city"))+'"></label>'+
      '<label class="field"><span>'+esc(t("phone"))+' *</span>'+
      '<input type="tel" name="phone" required aria-label="'+esc(t("phone"))+'"></label>'+
      '</div>'+
      '<button class="btn primary wfull" type="submit">'+esc(t("submitRegistration"))+'</button></form>';
  }else if(tab==="admin"){
    if(ENTRY==="admin"){ heading=t("adminLogin"); sub=platformName()+" · "+t("adminAccess"); }
    form='<form data-form="adminLogin">'+
      '<label class="field"><span>'+esc(t("pin"))+'</span>'+
      '<input type="password" name="pin" inputmode="numeric" autocomplete="current-password" required value="'+
      esc(ui.adminLoginPin||"")+'" aria-label="'+esc(t("pin"))+'"></label>'+
      '<button class="btn primary wfull login-submit" type="submit">'+esc(t("login"))+'</button></form>';
  }else{
    if(ENTRY==="student"){ heading=t("studentLogin"); sub=platformName()+" · "+t("studentAccess"); }
    form='<form data-form="studentLogin">'+
      '<label class="field"><span>'+esc(t("indexNumber"))+'</span>'+
      '<input type="text" name="index" autocomplete="username" required value="'+
      esc(ui.loginIndex||"")+'" aria-label="'+esc(t("indexNumber"))+'"></label>'+
      '<label class="field"><span>'+esc(t("pin"))+'</span>'+
      '<input type="password" name="pin" inputmode="numeric" autocomplete="current-password" required value="'+
      esc(ui.studentLoginPin||"")+'" aria-label="'+esc(t("pin"))+'"></label>'+
      '<button class="btn primary wfull login-submit" type="submit">'+esc(t("login"))+'</button></form>';
  }
  var tabs="";
  if(!(needsSetup&&ENTRY!=="student")){
    if(ENTRY==="student"){
      tabs='<div class="tabs" role="tablist">'+
        '<button type="button" class="tabbtn'+(tab==="student"?" active":"")+'" data-action="loginTab" data-tab="student">'+esc(t("student"))+'</button>'+
        '<button type="button" class="tabbtn'+(tab==="register"?" active":"")+'" data-action="loginTab" data-tab="register">'+esc(t("register"))+'</button></div>';
    }else if(ENTRY==="combined"){
      tabs='<div class="tabs tabs3" role="tablist">'+
        '<button type="button" class="tabbtn'+(tab==="admin"?" active":"")+'" data-action="loginTab" data-tab="admin">'+esc(t("admin"))+'</button>'+
        '<button type="button" class="tabbtn'+(tab==="student"?" active":"")+'" data-action="loginTab" data-tab="student">'+esc(t("student"))+'</button>'+
        '<button type="button" class="tabbtn'+(tab==="register"?" active":"")+'" data-action="loginTab" data-tab="register">'+esc(t("register"))+'</button></div>';
    }
  }
  var cross="";
  if(ENTRY==="admin")
    cross='<p class="login-cross"><a href="index.html">'+esc(t("openStudentPage"))+'</a></p>';
  else if(ENTRY==="student")
    cross='<p class="login-cross"><a href="admin.html">'+esc(t("openAdminPage"))+'</a></p>';
  return '<div class="login-shell"><div class="login-wrap">'+
    '<div class="login-hero">'+brandWordmark("wordmark-light")+
    '<h1>'+esc(t("loginHeroTitle"))+'</h1><p>'+esc(t("loginHeroSub"))+'</p>'+
    '<ul class="login-points">'+
      '<li>'+icon("exam")+'<span>'+esc(t("loginPoint1"))+'</span></li>'+
      '<li>'+icon("flame")+'<span>'+esc(t("loginPoint2"))+'</span></li>'+
      '<li>'+icon("trophy")+'<span>'+esc(t("loginPoint3"))+'</span></li>'+
    '</ul></div>'+
    '<div class="login-card">'+
    '<div class="login-top">'+langSwitch(true)+'</div>'+
    '<h1 style="font-size:1.45rem">'+esc(heading)+'</h1>'+
    '<p class="muted">'+esc(sub)+'</p>'+tabs+
    (needsSetup&&ENTRY==="student"?'<div class="warnbox">'+esc(t("setupRequired"))+'</div>':"")+
    (ui.loginError?'<div class="err" role="alert">'+esc(ui.loginError)+'</div>':"")+
    (ui.gsChecking?'<p class="login-checking" role="status">'+
      '<span class="btn-spinner" aria-hidden="true"></span><span>'+
      esc(t("checking"))+'</span></p>':"")+
    form+cross+
    '</div></div></div>';
}

/* ============ admin dashboard ============ */
function viewAdminDashboard(){
  var sum=(typeof GS!=="undefined"&&GS.partial&&GS.summary)?GS.summary:null;
  var live=DB.exams.filter(function(e){return examPhase(e)==="live";});
  var upcoming=DB.exams.filter(function(e){return examPhase(e)==="upcoming";})
    .sort(function(a,b){return examWindow(a).start-examWindow(b).start;});
  var awaiting=DB.submissions.filter(function(s){return s.status==="submitted";});
  var pendingRegs=DB.registrations.filter(function(r){return r.status==="pending";}).length;
  var pendingPays=DB.payments.filter(function(p){return p.status==="pending";}).length;
  var season=activeSeason();
  var topRows=season?seasonRows(season.id,{}).slice(0,3):[];
  var todayQuizzes=(DB.dailyQuizzes||[]).filter(function(q){
    return q.date===isoDay(0); });
  function heroStat(num,lbl){ return '<div class="hero-stat"><div class="num">'+num+
    '</div><div class="lbl">'+esc(lbl)+'</div></div>'; }
  function quick(view,label,icn){
    return '<button type="button" class="quickbtn" data-action="nav" data-view="'+view+'">'+
      icon(icn)+'<span>'+esc(t(label))+'</span></button>';
  }
  var rows=sum?(sum.recentAwaiting||[]).map(function(r){
      return '<div class="listrow"><div class="avatar" aria-hidden="true">'+
        esc(initials(r.studentName))+'</div>'+
        '<div class="grow"><span class="strong">'+esc(r.studentName)+
        '</span><div class="meta"><span>'+esc(r.examTitle)+'</span><span>'+
        esc(fmtDateTime(r.submittedAt))+'</span></div></div>'+
        '<button type="button" class="btn small primary" '+
        'data-action="openMarking" data-id="'+r.id+'">'+
        esc(t("markNow"))+'</button></div>';
    }).join("")
    :awaiting.slice().sort(function(a,b){return b.submittedAt-a.submittedAt;}).slice(0,5)
    .map(function(s){ var stu=studentById(s.studentId),ex=examById(s.examId);
      if(!stu||!ex) return "";
      return '<div class="listrow"><div class="avatar" aria-hidden="true">'+
        esc(initials(stu.name))+'</div>'+
        '<div class="grow"><span class="strong">'+esc(stu.name)+'</span> '+
        ""+
        '<div class="meta"><span>'+esc(ex.title)+'</span><span>'+
        esc(fmtDateTime(s.submittedAt))+'</span></div></div>'+
        '<button type="button" class="btn small primary" data-action="openMarking" data-id="'+
        s.id+'">'+esc(t("markNow"))+'</button></div>';
    }).join("");
  var quizCard=sum?((sum.todayQuizzes||[]).length?
      (sum.todayQuizzes||[]).map(function(quiz){
        return '<div class="listrow"><div class="iconchip">'+icon("bolt")+
          '</div><div class="grow"><span class="strong">'+esc(quiz.title)+
          '</span> <span class="chip '+
          (quiz.status==="published"?"published":"draft")+'">'+
          esc(quiz.status==="published"?t("published"):t("draft"))+
          '</span><div class="meta"><span>'+
          esc(t("quizQuestionsCount",{n:quiz.questionCount||0}))+
          '</span></div></div>'+
          '<button type="button" class="btn small" data-action="nav" '+
          'data-view="dailyQuiz">'+esc(t("viewAll"))+'</button></div>';
      }).join("")
      :'<div class="empty">'+esc(t("noQuizToday"))+'</div>')
    :todayQuizzes.length?todayQuizzes.map(function(quiz){
      var stats=quizAttemptStats(quiz);
      return '<div class="listrow"><div class="iconchip">'+icon("bolt")+'</div>'+
        '<div class="grow"><span class="strong">'+esc(quiz.title)+'</span> '+
        ""+
        '<span class="chip '+(quiz.status==="published"?"published":"draft")+'">'+
          esc(quiz.status==="published"?t("published"):t("draft"))+'</span>'+
        '<div class="meta"><span>'+esc(quizTargetLabel(quiz))+'</span>'+
        '<span>'+esc(t("quizParticipation",{a:stats.attempts.length,
          b:stats.targeted.length}))+'</span>'+
        (stats.avg!=null?'<span>'+esc(t("averageScore"))+': '+stats.avg+'%</span>':"")+
        '</div></div>'+
        '<button type="button" class="btn small" data-action="editDailyQuiz" data-id="'+
          quiz.id+'">'+esc(t("edit"))+'</button></div>';
    }).join("")
    : '<div class="empty">'+esc(t("noQuizToday"))+'</div>';
  var nextExam=sum?sum.nextExam:upcoming[0];
  if(sum&&(sum.topStudents||[]).length){
    topRows=sum.topStudents.map(function(r){
      return {student:{name:r.name,index:r.index,cls:r.cls,batch:r.batch},
        points:r.points,rank:r.rank};
    });
  }
  var firstSteps=(!sum&&(!DB.students.length||!DB.exams.length||
    !(DB.dailyQuizzes||[]).length||!(DB.seasons||[]).length))?
    '<section class="card first-steps"><h2>'+esc(t("firstStepsTitle"))+'</h2>'+
    '<p class="muted">'+esc(t("firstStepsSub"))+'</p><ol>'+
    '<li>'+esc(t("firstStepStudents"))+'</li>'+
    '<li>'+esc(t("firstStepExam"))+'</li>'+
    '<li>'+esc(t("firstStepQuiz"))+'</li></ol>'+
    '<div class="rowactions">'+
    '<button type="button" class="btn primary" data-action="nav" data-view="students">'+esc(t("students"))+'</button>'+
    '<button type="button" class="btn" data-action="nav" data-view="exams">'+esc(t("exams"))+'</button>'+
    '<button type="button" class="btn" data-action="nav" data-view="dailyQuiz">'+esc(t("dailyQuiz"))+'</button>'+
    '<button type="button" class="btn" data-action="nav" data-view="seasons">'+esc(t("seasons"))+'</button>'+
    '</div></section>':"";
  return '<main class="wrap">'+
    '<div class="hero"><h1>'+esc(t("welcomeBack"))+'</h1>'+
      '<p class="hero-sub">'+esc(t("adminHeroSub"))+'</p>'+
      '<div class="hero-stats">'+
        heroStat(sum?sum.students:DB.students.length,t("totalStudents"))+
        heroStat(sum?sum.live:live.length,t("liveNow"))+
        heroStat(sum?sum.awaiting:awaiting.length,t("awaitingMarking"))+
        heroStat(sum?sum.upcoming:upcoming.length,t("upcoming"))+
      '</div>'+
      (((sum?sum.pendingRegistrations:pendingRegs)||
        (sum?sum.pendingPayments:pendingPays))?'<div class="hero-chips">'+
        ((sum?sum.pendingRegistrations:pendingRegs)?'<button type="button" class="hero-chip" data-action="nav" data-view="registrations">'+
          icon("usercheck")+esc(t("pendingRegistrations"))+': '+(sum?sum.pendingRegistrations:pendingRegs)+'</button>':"")+
        ((sum?sum.pendingPayments:pendingPays)?'<button type="button" class="hero-chip" data-action="nav" data-view="payments">'+
          icon("wallet")+esc(t("pendingPayments"))+': '+(sum?sum.pendingPayments:pendingPays)+'</button>':"")+
      '</div>':"")+
    '</div>'+
    firstSteps+
    '<div class="quickgrid">'+
      quick("dailyQuiz","dailyQuiz","bolt")+
      quick("exams","exams","exam")+
      quick("marking","marking","marking")+
      quick("leaderboard","leaderboard","trophy")+
      quick("seasons","seasons","medal")+
      quick("timetable","timetable","calendar")+
      quick("bank","questionBank","bank")+
      quick("blueprint","blueprint","blueprint")+
    '</div>'+
    '<div class="dash-grid">'+
      '<section class="card"><div class="card-head"><h2>'+esc(t("recentAwaiting"))+'</h2>'+
        '<button type="button" class="btn small" data-action="nav" data-view="marking">'+
          esc(t("viewAll"))+'</button></div>'+
        (rows||'<div class="empty">'+esc(t("noAwaiting"))+'</div>')+
        (nextExam?'<h3 style="margin-top:18px">'+esc(t("nextExam"))+'</h3>'+
          '<div class="listrow"><div class="iconchip">'+icon("calendar")+'</div>'+
          '<div class="grow"><span class="strong">'+esc(nextExam.title)+'</span>'+
          '<div class="meta"><span>'+esc(fmtDate(nextExam.date))+' · '+
            esc(fmtTime(nextExam.start))+' – '+esc(fmtTime(nextExam.end))+'</span>'+
          '<span>'+esc(t("startsInShort",{time:fmtCountdown(
            examWindow(nextExam).start-Date.now())}))+'</span></div></div>'+
          '<button type="button" class="btn small" data-action="nav" data-view="timetable">'+
            esc(t("viewTimetable"))+'</button></div>':"")+
      '</section>'+
      '<div>'+
      '<section class="card"><div class="card-head"><h2>'+esc(t("todaysQuiz"))+'</h2>'+
        '<button type="button" class="btn small" data-action="nav" data-view="dailyQuiz">'+
          esc(t("viewAll"))+'</button></div>'+quizCard+'</section>'+
      '<section class="card"><div class="card-head"><h2>'+esc(t("topStudents"))+'</h2>'+
        '<button type="button" class="btn small" data-action="nav" data-view="leaderboard">'+
          esc(t("leaderboard"))+'</button></div>'+
        ((sum?sum.seasonName:season?season.name:"")?
          '<p class="muted small">'+
          esc(sum?sum.seasonName:season.name)+'</p>':"")+
        (topRows.length?rankRowsHtml(topRows,
          function(r){return r.points+" "+t("points");},
          function(r){return t("rank")+" "+r.rank;})
          :'<div class="empty">'+esc(t("noSeasonPoints"))+'</div>')+
      '</section></div>'+
    '</div></main>';
}

/* ============ students ============ */
function studentRows(){
  var q=(ui.search||"").trim().toLowerCase();
  var list=DB.students.filter(function(s){
    if(ui.stuGrade&&(normGrade(s.cls)||looseGrade(s.cls))!==ui.stuGrade)
      return false;
    if(ui.stuBatch&&(normBatch(s.batch)||looseBatch(s.batch))!==ui.stuBatch)
      return false;
    if(ui.stuDistrict&&normDistrict(s.district)!==ui.stuDistrict)
      return false;
    if(ui.stuMedium&&normMedium(s.medium)!==ui.stuMedium)
      return false;
    return !q||s.name.toLowerCase().indexOf(q)>-1||s.index.toLowerCase().indexOf(q)>-1||
      (s.cls||"").toLowerCase().indexOf(q)>-1||(s.batch||"").toLowerCase().indexOf(q)>-1||
      (s.district||"").toLowerCase().indexOf(q)>-1||
      districtLabel(s.district).toLowerCase().indexOf(q)>-1||
      (s.medium||"").toLowerCase().indexOf(q)>-1||
      mediumLabel(s.medium).toLowerCase().indexOf(q)>-1||
      (s.school||"").toLowerCase().indexOf(q)>-1||
      (s.city||"").toLowerCase().indexOf(q)>-1||
      (s.phone||"").indexOf(q)>-1; });
  if(!DB.students.length) return '<div class="empty"><div class="big">'+esc(t("noStudents"))+'</div></div>';
  if(!list.length) return '<div class="empty">'+esc(t("noStudentsFound"))+'</div>';
  return list.map(function(s){
    return '<div class="rowitem"><div class="rowmain"><span class="strong">'+esc(s.name)+'</span> '+
      ""+
      '<div class="meta"><span>'+esc(t("indexNumber"))+': '+esc(s.index)+'</span>'+
      '<span>'+esc(t("gradeLabel"))+': '+esc(gradeDisplay(s.cls)||"—")+'</span>'+
      (s.batch?'<span>'+esc(t("batch"))+': '+esc(batchDisplay(s.batch))+'</span>':"")+
      (s.district?'<span>'+esc(t("district"))+': '+esc(districtLabel(s.district))+'</span>':"")+
      (s.medium?'<span>'+esc(t("medium"))+': '+esc(mediumLabel(s.medium))+'</span>':"")+
      (s.phone?'<span>'+esc(t("phone"))+': '+esc(s.phone)+'</span>':"")+
      (s.school?'<span>'+esc(s.school)+'</span>':"")+'</div></div>'+
      '<div class="rowactions">'+
      '<button type="button" class="btn small" data-action="studentProgress" data-id="'+s.id+'">'+esc(t("progressLbl"))+'</button>'+
      '<button type="button" class="btn small" data-action="studentRewardsAdmin" data-id="'+s.id+'">'+esc(t("viewRewards"))+'</button>'+
      '<button type="button" class="btn small" data-action="editStudent" data-id="'+s.id+'">'+esc(t("edit"))+'</button>'+
      '<button type="button" class="btn small" data-action="resetPin" data-id="'+s.id+'">'+esc(t("resetPin"))+'</button>'+
      '<button type="button" class="btn small danger" data-action="deleteStudent" data-id="'+s.id+'">'+esc(t("delete"))+'</button>'+
      '</div></div>';
  }).join("");
}
function registrationRows(){
  var list=DB.registrations.filter(function(r){return r.status==="pending";})
    .sort(function(a,b){return (a.createdAt||0)-(b.createdAt||0);});
  if(!list.length) return '<div class="empty">'+esc(t("noRegistrations"))+'</div>';
  return list.map(function(r){
    return '<div class="rowitem"><div class="rowmain"><span class="strong">'+esc(r.name)+'</span> '+
      ""+
      ' <span class="chip pending">'+esc(t("pendingRegistrations"))+'</span>'+
      '<div class="meta"><span>'+esc(t("gradeLabel"))+': '+esc(gradeDisplay(r.cls)||"—")+'</span>'+
      (r.batch?'<span>'+esc(t("batch"))+': '+esc(batchDisplay(r.batch))+'</span>':"")+
      (r.school?'<span>'+esc(t("school"))+': '+esc(r.school)+'</span>':"")+
      (r.district?'<span>'+esc(t("district"))+': '+esc(districtLabel(r.district))+
        (r.city?" / "+esc(r.city):"")+'</span>':"")+
      (r.medium?'<span>'+esc(t("medium"))+': '+esc(mediumLabel(r.medium))+'</span>':"")+
      '<span>'+esc(t("phone"))+': '+esc(r.phone||"—")+'</span></div></div>'+
      '<div class="rowactions">'+
      '<button type="button" class="btn small" data-action="editReg" data-id="'+r.id+'">'+esc(t("edit"))+'</button>'+
      '<button type="button" class="btn small primary" data-action="approveReg" data-id="'+r.id+'">'+esc(t("approve"))+'</button>'+
      '<button type="button" class="btn small danger" data-action="rejectReg" data-id="'+r.id+'">'+esc(t("reject"))+'</button>'+
      '</div></div>';
  }).join("");
}
function regEditModal(r,mode){
  openModal('<h2>'+esc(t("edit"))+' — '+esc(r.name)+'</h2>'+
    '<p class="muted small">'+esc(t("phone"))+': '+esc(r.phone||"—")+
    (r.school?' · '+esc(t("school"))+': '+esc(r.school):"")+
    (r.city?' · '+esc(t("city"))+': '+esc(r.city):"")+'</p>'+
    '<form data-form="regEditForm" data-id="'+r.id+'" data-mode="'+mode+'">'+
    '<div class="formgrid">'+gradeField(r.cls||"")+batchField(r.batch||"")+
    districtField(r.district||"")+mediumField(r.medium||"")+'</div>'+
    '<div class="actions"><button type="button" class="btn" '+
    'data-action="closeModal">'+esc(t("cancel"))+'</button>'+
    '<button type="submit" class="btn primary">'+
    esc(mode==="approve"?t("approve"):t("save"))+'</button></div></form>');
}
function approveRegistration(r){
  canonicalizePerson(r);
  var maxIndex=1000;
  DB.students.forEach(function(st){
    var n=parseInt(st.index,10);
    if(!isNaN(n)&&n>maxIndex) maxIndex=n;
  });
  var index=String(maxIndex+1);
  while(DB.students.some(function(st){return st.index===index;}))
    index=String(+index+1);
  var pin=String(Math.floor(1000+Math.random()*9000));
  DB.students.push({id:uid(),index:index,name:r.name,cls:r.cls||"",
    batch:r.batch||"",school:r.school||"",district:r.district||"",
    medium:r.medium||"",
    city:r.city||"",phone:r.phone||"",pin:pin});
  r.status="approved"; r.assignedIndex=index;
  saveDB(); render();
  openModal('<h2>'+esc(t("approve"))+'</h2><p class="strong">'+
    esc(t("regApprovedInfo",{index:index,pin:pin}))+'</p>'+
    '<div class="actions"><button type="button" class="btn primary" '+
    'data-action="closeModal">'+esc(t("close"))+'</button></div>');
}
function viewStudents(){
  return '<main class="wrap">'+pageHead(t("students"))+
  '<section class="card"><h2>'+esc(t("pendingRegistrations"))+'</h2>'+
    registrationRows()+'</section>'+
  '<div class="toolbar"><div class="group" style="flex:1 1 260px;max-width:420px">'+
    '<input type="search" data-input="studentSearch" placeholder="'+esc(t("searchStudents"))+
    '" value="'+esc(ui.search)+'" aria-label="'+esc(t("searchStudents"))+'"></div>'+
    '<div class="group">'+
    '<button type="button" class="btn" data-action="studentTemplate">'+esc(t("downloadTemplate"))+'</button>'+
    '<label class="btn" style="cursor:pointer">'+esc(t("importCsv"))+
      '<input type="file" accept=".csv,text/csv" data-change="importStudents" class="hidden"></label>'+
    '<button type="button" class="btn primary" data-action="newStudent">'+esc(t("addStudent"))+'</button>'+
    '</div></div>'+
  '<div class="filtergrid">'+
    gbdFilter("stuGrade",t("gradeLabel"),GRADES,t("allGrades"),ui.stuGrade,
      function(g){return t("gradeLabel")+" "+g;})+
    gbdFilter("stuBatch",t("batch"),BATCHES,t("allBatches"),ui.stuBatch,null)+
    gbdFilter("stuDistrict",t("district"),
      DISTRICTS.map(function(d){return d[0];}),t("allDistricts"),
      ui.stuDistrict,function(v){return districtLabel(v);})+
    gbdFilter("stuMedium",t("medium"),MEDIUMS,t("allMediums"),ui.stuMedium,
      function(v){return mediumLabel(v);})+
  '</div>'+
  '<section class="card" id="studentList">'+studentRows()+'</section></main>';
}
function viewStudentForm(){
  var s=ui.studentId?studentById(ui.studentId):null;
  return '<main class="wrap">'+pageHead(s?t("editStudent"):t("addStudent"))+
  '<section class="card" style="max-width:640px">'+errBox()+
  '<form data-form="studentForm"><div class="formgrid">'+
    '<label class="field"><span>'+esc(t("indexNumber"))+' *</span>'+
      '<input type="text" name="index" required aria-label="'+esc(t("indexNumber"))+'" value="'+esc(s?s.index:"")+'"></label>'+
    gradeField(s?s.cls:"")+
    '<label class="field full"><span>'+esc(t("fullName"))+' *</span>'+
      '<input type="text" name="name" required aria-label="'+esc(t("fullName"))+'" value="'+esc(s?s.name:"")+'"></label>'+
    batchField(s?(s.batch||""):"")+
    '<label class="field"><span>'+esc(t("phone"))+'</span>'+
      '<input type="tel" name="phone" aria-label="'+esc(t("phone"))+'" value="'+esc(s?s.phone||"":"")+'"></label>'+
    '<label class="field"><span>'+esc(t("school"))+'</span>'+
      '<input type="text" name="school" aria-label="'+esc(t("school"))+'" value="'+esc(s?s.school||"":"")+'"></label>'+
    districtField(s?(s.district||""):"")+
    mediumField(s?(s.medium||""):"")+
    '<label class="field"><span>'+esc(t("city"))+'</span>'+
      '<input type="text" name="city" aria-label="'+esc(t("city"))+'" value="'+esc(s?s.city||"":"")+'"></label>'+
    (s?"":'<label class="field full"><span>'+esc(t("pin"))+' *</span>'+
      '<input type="text" name="pin" inputmode="numeric" required aria-label="'+esc(t("pin"))+'">'+
      '<span class="hint">'+esc(t("pinHint"))+'</span></label>')+
  '</div><div class="rowactions" style="margin-top:6px">'+
    '<button type="submit" class="btn primary">'+esc(t("save"))+'</button>'+
    '<button type="button" class="btn" data-action="nav" data-view="students">'+esc(t("cancel"))+'</button>'+
  '</div></form></section></main>';
}

/* ============ exams ============ */
function examMetaLine(e){
  return '<div class="meta"><span>'+esc(e.subject||"")+'</span><span>'+esc(e.cls||"")+'</span>'+
    '<span>'+esc(fmtDate(e.date))+' · '+esc(fmtTime(e.start))+' – '+esc(fmtTime(e.end))+'</span>'+
    '<span>'+e.duration+' '+esc(t("minutes"))+'</span>'+
    '<span>'+esc(t("questionCount",{n:qCount(e)}))+'</span>'+
    '<span>'+esc(t("totalMarks"))+': '+totalMarks(e)+'</span></div>';
}
function viewExams(){
  var rows=DB.exams.filter(function(e){
    return !ui.examMedium||
      mediumTargetedTo(e.targetMediums,{medium:ui.examMedium});
  }).map(function(e){
    var subs=DB.submissions.filter(function(s){return s.examId===e.id;});
    var aw=subs.filter(function(s){return s.status==="submitted";}).length;
    var pub=subs.filter(function(s){return s.status==="published";}).length;
    var targeted=(e.targetClasses.length||e.targetBatches.length||e.targetStudentIds.length);
    return '<div class="rowitem"><div class="rowmain"><span class="strong">'+esc(e.title)+'</span> '+
      phaseChip(e)+' '+""+' '+
      (e.fee>0?'<span class="chip paid">LKR '+esc(String(e.fee))+'</span>'
              :'<span class="chip free">'+esc(t("freeExam"))+'</span>')+
      ' '+targetMediumChips(e.targetMediums)+
      examMetaLine(e)+
      '<div class="meta"><span>'+esc(t("awaitingCount",{n:aw}))+'</span><span>'+esc(t("publishedCount",{n:pub}))+'</span>'+
      (e.sections.length?'<span>'+esc(t("sections"))+': '+e.sections.length+'</span>':"")+
      (e.accessCode?'<span>'+esc(t("accessCode"))+': ••••</span>':"")+
      (targeted?'<span>'+esc(t("targetClasses"))+': '+
        esc([].concat(e.targetClasses,e.targetBatches).join(", ")||String(e.targetStudentIds.length))+'</span>':"")+
      '</div></div>'+
      '<div class="rowactions">'+
      '<button type="button" class="btn small primary" data-action="openQuestions" data-id="'+e.id+'">'+esc(t("manageQuestions"))+'</button>'+
      '<button type="button" class="btn small" data-action="openMonitor" data-id="'+e.id+'">'+esc(t("monitor"))+'</button>'+
      '<button type="button" class="btn small" data-action="openAnalysis" data-id="'+e.id+'">'+esc(t("analysis"))+'</button>'+
      '<button type="button" class="btn small" data-action="toggleModel" data-id="'+e.id+'">'+
        esc(e.modelReleased?t("modelAnswersHide"):t("modelAnswersRelease"))+'</button>'+
      '<button type="button" class="btn small" data-action="editExam" data-id="'+e.id+'">'+esc(t("edit"))+'</button>'+
      '<button type="button" class="btn small" data-action="duplicateExam" data-id="'+e.id+'">'+esc(t("duplicate"))+'</button>'+
      '<button type="button" class="btn small danger" data-action="deleteExam" data-id="'+e.id+'">'+esc(t("delete"))+'</button>'+
      '</div></div>';
  }).join("");
  return '<main class="wrap">'+pageHead(t("exams"))+
  '<div class="toolbar"><div class="group" style="flex:1 1 220px;max-width:340px">'+
    gbdFilter("examMedium",t("targetMedium"),MEDIUMS,t("allMediums"),
      ui.examMedium,function(v){return mediumLabel(v);})+'</div>'+
  '<button type="button" class="btn primary" data-action="newExam">'+esc(t("newExam"))+'</button></div>'+
  '<section class="card">'+(rows||'<div class="empty"><div class="big">'+esc(t("noExams"))+'</div></div>')+'</section></main>';
}
function sectionRow(sec){
  sec=sec||{id:"",title:"",instructions:"",optional:0};
  return '<div class="section-row card" style="box-shadow:none;margin-bottom:10px;padding:13px">'+
    '<input type="hidden" name="sectionId" value="'+esc(sec.id||"")+'">'+
    '<div class="formgrid">'+
    '<label class="field"><span>'+esc(t("sectionTitle"))+'</span>'+
      '<input type="text" name="sectionTitle" value="'+esc(sec.title||"")+
      '" aria-label="'+esc(t("sectionTitle"))+'"></label>'+
    '<label class="field"><span>'+esc(t("optionalCount"))+'</span>'+
      '<input type="number" name="sectionOptional" min="0" max="50" value="'+
      (sec.optional||0)+'" aria-label="'+esc(t("optionalCount"))+'">'+
      '<span class="hint">'+esc(t("optionalHint"))+'</span></label>'+
    '<label class="field full"><span>'+esc(t("sectionInstructions"))+'</span>'+
      '<input type="text" name="sectionInstructions" value="'+esc(sec.instructions||"")+
      '" aria-label="'+esc(t("sectionInstructions"))+'"></label>'+
    '</div>'+
    '<button type="button" class="btn small danger" data-action="removeSection">'+
      esc(t("remove"))+'</button></div>';
}
function checkRow(name,label,checked,hint){
  return '<label class="checkrow"><input type="checkbox" name="'+name+'"'+
    ' aria-label="'+esc(label)+'"'+
    (checked?" checked":"")+'><span><span class="strong">'+esc(label)+'</span>'+
    (hint?'<span class="hint" style="display:block">'+esc(hint)+'</span>':"")+
    '</span></label>';
}
function viewExamForm(){
  var e=ui.examId?examById(ui.examId):null;
  function v(k,d){ return e?esc(e[k]):(d||""); }
  function sel(name,opts,cur,label){
    return '<select name="'+name+'" aria-label="'+esc(label)+'">'+opts.map(function(o){
      return '<option value="'+o[0]+'"'+(cur===o[0]?" selected":"")+'>'+esc(o[1])+'</option>';
    }).join("")+'</select>';
  }
  var ac=e?e.antiCheat:{fullscreen:false,blockCopy:false,watermark:false,autoSubmitWarnings:0};
  var targetBoxes=DB.students.map(function(st){
    var checked=e&&e.targetStudentIds.indexOf(st.id)>-1;
    return '<label class="checkrow" style="padding:4px"><input type="checkbox" '+
      'name="targetStudent" value="'+st.id+'" aria-label="'+
      esc(st.name+" ("+st.index+")")+'"'+(checked?" checked":"")+'>'+
      '<span>'+esc(st.name)+' <span class="muted small">('+esc(st.index)+
      (st.cls?" · "+esc(st.cls):"")+(st.batch?" · "+esc(st.batch):"")+')</span></span></label>';
  }).join("");
  return '<main class="wrap">'+pageHead(e?t("editExam"):t("newExam"))+
  '<section class="card" style="max-width:860px">'+errBox()+
  '<form data-form="examForm"><div class="formgrid">'+
    '<label class="field full"><span>'+esc(t("examTitle"))+' *</span>'+
      '<input type="text" name="title" required aria-label="'+esc(t("examTitle"))+'" value="'+v("title")+'"></label>'+
    '<label class="field"><span>'+esc(t("subject"))+'</span>'+
      '<input type="text" name="subject" aria-label="'+esc(t("subject"))+'" value="'+v("subject")+'"></label>'+
    '<label class="field"><span>'+esc(t("classGrade"))+'</span>'+
      '<input type="text" name="cls" value="'+v("cls")+'"></label>'+
    '<label class="field"><span>'+esc(t("date"))+' *</span>'+
      '<input type="date" name="date" required aria-label="'+esc(t("date"))+'" value="'+(e?esc(e.date):isoDay(0))+'"></label>'+
    '<label class="field"><span>'+esc(t("durationMin"))+' *</span>'+
      '<input type="number" name="duration" aria-label="'+esc(t("durationMin"))+'" min="1" max="600" required value="'+(e?e.duration:60)+'">'+
      '<span class="hint">'+esc(t("durationHint"))+'</span></label>'+
    '<label class="field"><span>'+esc(t("startTime"))+' *</span>'+
      '<input type="time" name="start" required aria-label="'+esc(t("startTime"))+'" value="'+(e?esc(e.start):"09:00")+'"></label>'+
    '<label class="field"><span>'+esc(t("endTime"))+' *</span>'+
      '<input type="time" name="end" required aria-label="'+esc(t("endTime"))+'" value="'+(e?esc(e.end):"11:00")+'">'+
      '<span class="hint">'+esc(t("windowHint"))+'</span></label>'+
    '<label class="field"><span>'+esc(t("passMark"))+'</span>'+
      '<input type="number" name="pass" aria-label="'+esc(t("passMark"))+'" min="0" max="100" value="'+(e?e.pass:40)+'"></label>'+
    '<label class="field"><span>'+esc(t("attemptsAllowed"))+'</span>'+
      '<input type="number" name="attempts" aria-label="'+esc(t("attemptsAllowed"))+'" min="1" max="10" value="'+(e?e.attempts:1)+'"></label>'+
    '<label class="field"><span>'+esc(t("status"))+'</span>'+
      sel("status",[["draft",t("draft")],["published",t("published")],["closed",t("closed")]],e?e.status:"draft",t("status"))+'</label>'+
    '<label class="field"><span>'+esc(t("resultRelease"))+'</span>'+
      sel("release",[["teacher",t("releaseTeacher")],["immediate",t("releaseImmediate")]],e?e.release:"teacher",t("resultRelease"))+'</label>'+
    '<label class="field full"><span>'+esc(t("instructions"))+'</span>'+
      '<textarea name="instructions" aria-label="'+esc(t("instructions"))+'">'+v("instructions")+'</textarea></label>'+
  '</div>'+

  '<h2 style="margin-top:18px">'+esc(t("sections"))+'</h2>'+
  '<div id="sectionList">'+((e&&e.sections.length)?e.sections.map(sectionRow).join(""):"")+'</div>'+
  '<button type="button" class="btn small" data-action="addSection">'+esc(t("addSection"))+'</button>'+

  '<h2 style="margin-top:22px">'+esc(t("accessCode"))+'</h2>'+
  '<div class="formgrid">'+
    '<label class="field"><span>'+esc(t("accessCode"))+'</span>'+
      '<input type="text" name="accessCode" aria-label="'+esc(t("accessCode"))+'" value="'+(e?esc(e.accessCode||""):"")+'">'+
      '<span class="hint">'+esc(t("accessCodeHint"))+'</span></label>'+
    '<label class="field"><span>'+esc(t("targetClasses"))+'</span>'+
      '<input type="text" name="targetClasses" aria-label="'+esc(t("targetClasses"))+'" value="'+
      (e?esc(e.targetClasses.join(", ")):"")+'"></label>'+
    '<label class="field"><span>'+esc(t("targetBatches"))+'</span>'+
      '<input type="text" name="targetBatches" aria-label="'+esc(t("targetBatches"))+'" value="'+
      (e?esc(e.targetBatches.join(", ")):"")+'"></label>'+
  '</div>'+
  '<p class="hint">'+esc(t("targetHint"))+'</p>'+
  targetMediumPicker(e?e.targetMediums:[])+
  '<p class="strong" style="margin-top:8px">'+esc(t("targetStudents"))+'</p>'+
  '<div style="max-height:190px;overflow:auto;border:1px solid var(--line);border-radius:11px;padding:8px 12px;margin-bottom:14px">'+
    (targetBoxes||'<span class="muted">'+esc(t("noStudents"))+'</span>')+'</div>'+

  '<h2 style="margin-top:10px">'+esc(t("shuffleQuestions"))+'</h2>'+
  checkRow("shuffleQuestions",t("shuffleQuestions"),e&&e.shuffleQuestions)+
  checkRow("shuffleOptions",t("shuffleOptions"),e&&e.shuffleOptions)+

  '<h2 style="margin-top:18px">'+esc(t("antiCheat"))+'</h2>'+
  '<div class="warnbox">'+esc(t("deterrentNote"))+'</div>'+
  checkRow("acFullscreen",t("fullscreenOpt"),ac.fullscreen)+
  checkRow("acBlockCopy",t("blockCopyOpt"),ac.blockCopy)+
  checkRow("acWatermark",t("watermarkOpt"),ac.watermark)+
  '<label class="field" style="max-width:340px"><span>'+esc(t("autoSubmitAfter"))+'</span>'+
    '<input type="number" name="acAutoSubmit" min="0" max="20" value="'+(ac.autoSubmitWarnings||0)+
    '" aria-label="'+esc(t("autoSubmitAfter"))+'"></label>'+

  '<h2 style="margin-top:18px">'+esc(t("payments"))+'</h2>'+
  '<div class="formgrid">'+
    '<label class="field"><span>'+esc(t("fee"))+'</span>'+
      '<input type="number" name="fee" min="0" step="1" value="'+(e?e.fee||0:0)+
      '" aria-label="'+esc(t("fee"))+'"></label>'+
    '<label class="field full"><span>'+esc(t("paymentInstructions"))+'</span>'+
      '<textarea name="paymentInstructions" style="min-height:76px" aria-label="'+
      esc(t("paymentInstructions"))+'">'+(e?esc(e.paymentInstructions||""):"")+'</textarea>'+
      '<span class="hint">'+esc(t("paymentNote"))+'</span></label>'+
  '</div>'+

  '<h2 style="margin-top:10px">'+esc(t("paperPdf"))+'</h2>'+
  '<p class="filemeta" id="paperLabel">'+
    (e&&e.paperPdf?esc(e.paperPdf.name)+' · '+esc(fmtSize(e.paperPdf.size)):"—")+'</p>'+
  '<div class="rowactions" style="margin:8px 0">'+
    '<label class="btn" style="cursor:pointer">'+esc(t("paperPdf"))+
    '<input type="file" accept=".pdf,application/pdf" data-change="paperPdf" class="hidden"></label>'+
    '<button type="button" id="removePaperBtn" class="btn danger'+
    (e&&e.paperPdf?"":" hidden")+'" data-action="removePaper">'+
    esc(t("remove"))+'</button></div>'+
  '<div id="paperError"></div>'+
  checkRow("paperEnabled",t("paperEnable"),e&&e.paperEnabled)+
  checkRow("modelReleased",t("modelAnswersRelease"),e&&e.modelReleased,t("modelHint"))+
  checkRow("leaderboardVisible",t("leaderboard")+" — "+t("showToStudents"),
    !e||e.leaderboardVisible)+
  checkRow("showAnnotations",t("showAnnotations"),!e||e.showAnnotations)+

  '<div class="rowactions" style="margin-top:16px">'+
    '<button type="submit" class="btn primary">'+esc(t("save"))+'</button>'+
    '<button type="button" class="btn" data-action="nav" data-view="exams">'+esc(t("cancel"))+'</button>'+
  '</div></form></section></main>';
}

/* ============ question builder ============ */
function questionMetaChips(q){
  return (q.topic?'<span class="chip">'+esc(t("topic"))+': '+esc(q.topic)+'</span> ':"")+
    (q.difficulty?'<span class="chip">'+esc(t(q.difficulty))+'</span> ':"")+
    (q.negative>0?'<span class="chip paid">−'+q.negative+'</span> ':"")+
    (q.image&&safeDataUrl(q.image.dataUrl,"image")?'<span class="chip type">'+esc(t("questionImage"))+'</span> ':"");
}
function questionDetailLine(q){
  if(q.type==="mcq"||q.type==="truefalse")
    return '<div class="meta"><span>'+q.options.map(function(o,j){
      return String.fromCharCode(65+j)+". "+esc(o)+(j===q.correct?" ✓":"");}).join(" · ")+'</span></div>';
  if(q.type==="multi")
    return '<div class="meta"><span>'+q.options.map(function(o,j){
      return String.fromCharCode(65+j)+". "+esc(o)+
        ((q.correctMulti||[]).indexOf(j)>-1?" ✓":"");}).join(" · ")+'</span></div>';
  if(q.type==="fillblank")
    return '<div class="meta"><span>'+esc(t("acceptedAnswers"))+': '+
      esc((q.accepted||[]).join(" / "))+'</span></div>';
  if(q.type==="matching")
    return '<div class="meta"><span>'+(q.pairs||[]).map(function(p){
      return esc(p.left)+" → "+esc(p.right);}).join(" · ")+'</span></div>';
  return q.guide?'<div class="meta"><span>'+esc(t("guideLabel"))+': '+esc(q.guide)+'</span></div>':"";
}
function viewQuestions(){
  var e=examById(ui.examId); if(!e) return '<main class="wrap">'+pageHead(t("exams"))+'</main>';
  function qRow(q,i){
    return '<div class="rowitem"><div class="rowmain">'+
      '<span class="strong">'+(i+1)+'. '+esc(q.text)+'</span> '+typeChip(q)+
      ' <span class="chip">'+q.marks+' '+esc(t("marks"))+'</span> '+questionMetaChips(q)+
      (q.image&&safeDataUrl(q.image.dataUrl,"image")?'<img class="thumb" src="'+safeDataUrl(q.image.dataUrl,"image")+'" alt="'+esc(t("questionImage"))+'">':"")+
      questionDetailLine(q)+
      (q.model?'<div class="meta"><span>'+esc(t("modelAnswer"))+': '+esc(q.model)+'</span></div>':"")+
      '</div>'+
      '<div class="rowactions">'+
      '<button type="button" class="btn small" data-action="moveQuestion" data-dir="-1" data-id="'+q.id+'" aria-label="'+esc(t("moveUp"))+'">↑</button>'+
      '<button type="button" class="btn small" data-action="moveQuestion" data-dir="1" data-id="'+q.id+'" aria-label="'+esc(t("moveDown"))+'">↓</button>'+
      '<button type="button" class="btn small" data-action="saveToBank" data-id="'+q.id+'">'+esc(t("saveToBank"))+'</button>'+
      '<button type="button" class="btn small" data-action="editQuestion" data-id="'+q.id+'">'+esc(t("edit"))+'</button>'+
      '<button type="button" class="btn small danger" data-action="deleteQuestion" data-id="'+q.id+'">'+esc(t("delete"))+'</button>'+
      '</div></div>';
  }
  var groups=groupedQuestions(e,null);
  var body=groups.map(function(g){
    var subtotal=g.questions.reduce(function(a,q){return a+(+q.marks||0);},0);
    var head=g.section?
      '<div class="section-head"><span class="st">'+esc(g.section.title)+'</span> '+
      '<span class="chip">'+esc(t("sectionSubtotal"))+': '+subtotal+'</span>'+
      (g.section.optional>0&&g.section.optional<g.questions.length?
        ' <span class="chip flagged">'+esc(t("answerAny",{k:g.section.optional,n:g.questions.length}))+'</span>':"")+
      (g.section.instructions?'<div class="muted small">'+esc(g.section.instructions)+'</div>':"")+
      '</div>':"";
    return head+g.questions.map(function(q){
      return qRow(q,e.questions.indexOf(q)); }).join("");
  }).join("");
  var bankSubjects=uniqueValues(DB.bank.map(function(q){return q.subject;}));
  var bankTopics=uniqueValues(DB.bank.map(function(q){return q.topic;}));
  function filterSelect(name,label,values,allLabel){
    return '<label class="field"><span>'+esc(label)+'</span><select name="'+name+
      '" aria-label="'+esc(label)+'"><option value="">'+esc(allLabel)+'</option>'+
      values.map(function(v){return '<option value="'+esc(v)+'">'+esc(v)+'</option>';}).join("")+
      '</select></label>';
  }
  return '<main class="wrap">'+
  '<button type="button" class="btn small" data-action="nav" data-view="exams" style="margin-bottom:12px">← '+esc(t("back"))+'</button>'+
  pageHead(t("questionBuilder"),e.title)+
  '<div class="toolbar"><div class="group"><span class="chip type">'+esc(t("totalMarks"))+': '+totalMarks(e)+'</span>'+
    '<span class="chip">'+esc(t("questionCount",{n:e.questions.length}))+'</span>'+phaseChip(e)+'</div>'+
    '<div class="group">'+
    '<button type="button" class="btn" data-action="openBankPicker">'+esc(t("fromBank"))+'</button>'+
    '<button type="button" class="btn primary" data-action="newQuestion">'+esc(t("addQuestion"))+'</button>'+
    '</div></div>'+
  '<section class="card"><h2>'+esc(t("excelImport"))+'</h2>'+
    '<p class="hint">'+esc(t("excelHint"))+'</p>'+
    '<div class="rowactions" style="margin-top:10px">'+
    '<button type="button" class="btn" data-action="excelTemplate">'+esc(t("excelTemplate"))+'</button>'+
    '<button type="button" class="btn" data-action="csvTemplateQ">'+esc(t("csvTemplateQ"))+'</button>'+
    '<label class="btn primary" style="cursor:pointer">'+esc(t("excelImport"))+
      '<input type="file" accept=".xlsx,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv" data-change="importExcel" class="hidden"></label>'+
    '<button type="button" class="btn" data-action="questionTemplate">'+esc(t("jsonTemplate"))+'</button>'+
    '<label class="btn" style="cursor:pointer">'+esc(t("importJson"))+
      '<input type="file" accept=".json,application/json" data-change="importQuestions" class="hidden"></label>'+
    '</div><div id="importError"></div></section>'+
  '<section class="card"><h2>'+esc(t("randomDraw"))+'</h2>'+
    '<form data-form="randomDrawForm"><div class="filtergrid">'+
    filterSelect("subject",t("subject"),bankSubjects,t("allSubjects"))+
    filterSelect("topic",t("topic"),bankTopics,t("allTopics"))+
    '<label class="field"><span>'+esc(t("difficulty"))+'</span>'+
      '<select name="difficulty" aria-label="'+esc(t("difficulty"))+'">'+
      '<option value="">'+esc(t("allDifficulties"))+'</option>'+
      ["easy","medium","hard"].map(function(d){
        return '<option value="'+d+'">'+esc(t(d))+'</option>';}).join("")+
      '</select></label>'+
    '<label class="field"><span>'+esc(t("drawCount"))+'</span>'+
      '<input type="number" name="count" min="1" max="100" value="5" aria-label="'+esc(t("drawCount"))+'"></label>'+
    '</div><button type="submit" class="btn primary">'+esc(t("drawQuestions"))+'</button>'+
    ' <span class="muted small">'+esc(t("questionBank"))+': '+DB.bank.length+'</span>'+
    '</form></section>'+
  '<section class="card">'+(e.questions.length?body:
    '<div class="empty"><div class="big">'+esc(t("noQuestions"))+'</div></div>')+'</section></main>';
}
function optionRow(i,val,correct,mode){
  mode=mode||"radio";
  var checked=mode==="check"
    ? (Array.isArray(correct)&&correct.indexOf(i)>-1)
    : correct===i;
  var name=mode==="check"?"correctMulti":"correct";
  return '<div class="optrow" style="display:flex;gap:9px;align-items:center;margin-bottom:9px">'+
    '<label style="display:flex;align-items:center;gap:6px;min-height:44px;padding:0 4px;cursor:pointer">'+
    '<input type="'+(mode==="check"?"checkbox":"radio")+'" name="'+name+'" value="'+i+'" '+
    (checked?"checked":"")+
    ' style="width:20px;height:20px;accent-color:var(--accent)" aria-label="'+esc(t("correctAnswer"))+' '+(i+1)+'">'+
    '<span class="strong">'+String.fromCharCode(65+i)+'</span></label>'+
    '<input type="text" name="'+(mode==="check"?"optionMulti":"option")+'" value="'+esc(val||"")+
    '" placeholder="'+esc(t("optionN",{n:i+1}))+'" aria-label="'+
    esc(t("optionN",{n:i+1}))+'" style="flex:1">'+
    '<button type="button" class="btn small danger" data-action="removeOption">'+esc(t("removeOption"))+'</button></div>';
}
function pairRow(p){
  p=p||{left:"",right:""};
  return '<div class="pairrow" style="display:flex;gap:9px;align-items:center;margin-bottom:9px;flex-wrap:wrap">'+
    '<input type="text" name="pairLeft" value="'+esc(p.left)+'" placeholder="'+esc(t("pairLeft"))+
    '" aria-label="'+esc(t("pairLeft"))+'" style="flex:1 1 150px">'+
    '<span aria-hidden="true">→</span>'+
    '<input type="text" name="pairRight" value="'+esc(p.right)+'" placeholder="'+esc(t("pairRight"))+
    '" aria-label="'+esc(t("pairRight"))+'" style="flex:1 1 150px">'+
    '<button type="button" class="btn small danger" data-action="removePair">'+esc(t("remove"))+'</button></div>';
}
function rubricRow(r){
  r=r||{label:"",points:""};
  return '<div class="rubricrow" style="display:flex;gap:9px;align-items:center;margin-bottom:9px;flex-wrap:wrap">'+
    '<input type="text" name="rubricLabel" value="'+esc(r.label)+'" placeholder="'+esc(t("rubricLabel"))+
    '" aria-label="'+esc(t("rubricLabel"))+'" style="flex:1 1 200px;min-width:0;max-width:100%">'+
    '<input type="number" name="rubricPoints" min="0" step="0.5" value="'+esc(String(r.points))+
    '" placeholder="'+esc(t("rubricPoints"))+'" aria-label="'+esc(t("rubricPoints"))+'" style="width:110px">'+
    '<button type="button" class="btn small danger" data-action="removeRubric">'+esc(t("remove"))+'</button></div>';
}
function viewQuestionForm(){
  var inBank=ui.qContext==="bank";
  var inQuiz=ui.qContext==="quiz";
  var quiz=inQuiz?quizById(ui.quizId):null;
  var e=(inBank||inQuiz)?null:examById(ui.examId);
  var q=ui.questionId
    ? (inBank?DB.bank.find(function(x){return x.id===ui.questionId;})
       :inQuiz?(quiz?quiz.questions.find(function(x){return x.id===ui.questionId;}):null)
             :e.questions.find(function(x){return x.id===ui.questionId;}))
    : null;
  var type=q?q.type:"mcq";
  var opts=q&&q.options.length?q.options:["","","",""];
  var multiOpts=q&&q.type==="multi"&&q.options.length?q.options:["","","",""];
  var pairs=q&&q.pairs&&q.pairs.length?q.pairs:[{left:"",right:""},{left:"",right:""}];
  var rubric=q&&q.rubric?q.rubric:[];
  var backAction=inBank?'data-action="nav" data-view="bank"'
    :inQuiz?'data-action="editDailyQuiz" data-id="'+(quiz?quiz.id:"")+'"'
                       :'data-action="openQuestions" data-id="'+e.id+'"';
  var typeOpts=[["mcq",t("mcq")],["multi",t("multi")],["truefalse",t("truefalse")],
    ["fillblank",t("fillblank")],["matching",t("matching")],
    ["structured",t("structured")],["upload",t("upload")]];
  if(inQuiz) typeOpts=typeOpts.filter(function(o){
    return ["mcq","multi","truefalse","fillblank","matching"].indexOf(o[0])>-1; });
  function vis(types){ return types.indexOf(type)>-1?"":"hidden"; }
  return '<main class="wrap">'+
  '<button type="button" class="btn small" '+backAction+' style="margin-bottom:12px">← '+esc(t("back"))+'</button>'+
  pageHead(q?(inBank?t("editBankQuestion"):t("editQuestion"))
            :(inBank?t("addBankQuestion"):t("addQuestion")),
           inBank?t("questionBank"):inQuiz?(quiz?quiz.title:t("dailyQuiz")):e.title)+
  '<section class="card" style="max-width:860px">'+errBox()+
  '<form data-form="questionForm" id="questionForm">'+
    '<div class="formgrid">'+
    '<label class="field"><span>'+esc(t("questionType"))+'</span>'+
    '<select name="type" data-change="questionType" aria-label="'+esc(t("questionType"))+'">'+
      typeOpts.map(function(o){
        return '<option value="'+o[0]+'"'+(type===o[0]?" selected":"")+'>'+esc(o[1])+'</option>';
      }).join("")+'</select></label>'+
    '<label class="field"><span>'+esc(t("difficulty"))+'</span>'+
    '<select name="difficulty" aria-label="'+esc(t("difficulty"))+'">'+
      ["easy","medium","hard"].map(function(d){
        return '<option value="'+d+'"'+((q?q.difficulty:"medium")===d?" selected":"")+'>'+esc(t(d))+'</option>';
      }).join("")+'</select></label>'+
    '<label class="field"><span>'+esc(t("subject"))+'</span>'+
      '<input type="text" name="subject" aria-label="'+esc(t("subject"))+'" value="'+
      esc(q?q.subject||"":(e?e.subject||"":quiz?quiz.subject||"":""))+'"></label>'+
    '<label class="field"><span>'+esc(t("topic"))+'</span>'+
      '<input type="text" name="topic" aria-label="'+esc(t("topic"))+'" value="'+esc(q?q.topic||"":"")+'"></label>'+
    (e&&e.sections.length?
    '<label class="field"><span>'+esc(t("sections"))+'</span>'+
    '<select name="sectionId" aria-label="'+esc(t("sections"))+'">'+
      '<option value="">'+esc(t("noSection"))+'</option>'+
      e.sections.map(function(sec){
        return '<option value="'+sec.id+'"'+(q&&q.sectionId===sec.id?" selected":"")+'>'+
          esc(sec.title)+'</option>';}).join("")+'</select></label>':"")+
    '</div>'+
    '<label class="field"><span>'+esc(t("questionText"))+' *</span>'+
      '<textarea name="text" required aria-label="'+esc(t("questionText"))+'" style="min-height:84px">'+esc(q?q.text:"")+'</textarea></label>'+

    '<p class="strong">'+esc(t("questionImage"))+'</p>'+
    '<div id="qImagePreview">'+(q&&q.image&&safeDataUrl(q.image.dataUrl,"image")?
      '<img class="thumb" src="'+safeDataUrl(q.image.dataUrl,"image")+'" alt="'+esc(t("questionImage"))+'">':"")+'</div>'+
    '<div class="rowactions" style="margin:8px 0 14px">'+
      '<label class="btn" style="cursor:pointer">'+esc(q&&q.image?t("replaceImage"):t("addImage"))+
      '<input type="file" accept="image/*" data-change="questionImage" class="hidden"></label>'+
      '<button type="button" id="removeQImageBtn" class="btn danger'+
      (q&&q.image&&safeDataUrl(q.image.dataUrl,"image")?"":" hidden")+'" data-action="removeQImage">'+
      esc(t("removeImage"))+'</button>'+
    '</div><div id="qImageError"></div>'+

    '<div id="mcqFields" class="'+vis(["mcq"])+'">'+
      '<p class="strong" style="margin-bottom:4px">'+esc(t("options"))+'</p>'+
      '<p class="hint" style="margin-bottom:10px">'+esc(t("correctAnswer"))+' ✓</p>'+
      '<div id="optionList">'+opts.map(function(o,i){return optionRow(i,o,q?q.correct:-1,"radio");}).join("")+'</div>'+
      '<button type="button" class="btn small" data-action="addOption" data-target="optionList">'+esc(t("addOption"))+'</button>'+
    '</div>'+
    '<div id="multiFields" class="'+vis(["multi"])+'">'+
      '<p class="strong" style="margin-bottom:4px">'+esc(t("options"))+'</p>'+
      '<p class="hint" style="margin-bottom:10px">'+esc(t("correctOptions"))+' ✓</p>'+
      '<p class="hint" style="margin-bottom:10px">'+esc(t("multiRule"))+'</p>'+
      '<div id="optionListMulti">'+multiOpts.map(function(o,i){
        return optionRow(i,o,q?q.correctMulti||[]:[],"check");}).join("")+'</div>'+
      '<button type="button" class="btn small" data-action="addOption" data-target="optionListMulti">'+esc(t("addOption"))+'</button>'+
    '</div>'+
    '<div id="tfFields" class="'+vis(["truefalse"])+'">'+
      '<p class="strong">'+esc(t("correctAnswer"))+'</p>'+
      '<label class="opt'+(q&&q.correct===0?" selected":"")+'"><input type="radio" name="correctTf" value="0" aria-label="'+
        esc(t("trueWord"))+'" '+(q&&q.correct===0?"checked":"")+'><span>'+esc(t("trueWord"))+'</span></label>'+
      '<label class="opt'+(q&&q.correct===1?" selected":"")+'"><input type="radio" name="correctTf" value="1" aria-label="'+
        esc(t("falseWord"))+'" '+(q&&q.correct===1?"checked":"")+'><span>'+esc(t("falseWord"))+'</span></label>'+
    '</div>'+
    '<div id="fillFields" class="'+vis(["fillblank"])+'">'+
      '<label class="field"><span>'+esc(t("acceptedAnswers"))+'</span>'+
      '<textarea name="accepted" style="min-height:76px" aria-label="'+esc(t("acceptedAnswers"))+'">'+
        esc(q?(q.accepted||[]).join("\n"):"")+'</textarea>'+
      '<span class="hint">'+esc(t("acceptedHint"))+'</span></label></div>'+
    '<div id="matchFields" class="'+vis(["matching"])+'">'+
      '<p class="strong" style="margin-bottom:8px">'+esc(t("pairs"))+'</p>'+
      '<div id="pairList">'+pairs.map(pairRow).join("")+'</div>'+
      '<button type="button" class="btn small" data-action="addPair">'+esc(t("addPair"))+'</button>'+
    '</div>'+
    '<div id="guideFields" class="'+vis(["structured","upload"])+'" style="margin-top:12px">'+
      '<label class="field"><span>'+esc(t("markingGuide"))+'</span>'+
      '<textarea name="guide" aria-label="'+esc(t("markingGuide"))+'" style="min-height:76px">'+esc(q?q.guide||"":"")+'</textarea>'+
      '<span class="hint">'+esc(t("markingGuideHint"))+'</span></label>'+
      '<p class="strong">'+esc(t("rubric"))+'</p>'+
      '<div id="rubricList">'+rubric.map(rubricRow).join("")+'</div>'+
      '<button type="button" class="btn small" data-action="addRubric">'+esc(t("addRubric"))+'</button>'+
    '</div>'+
    '<label class="field" style="margin-top:14px"><span>'+esc(t("modelAnswer"))+'</span>'+
      '<textarea name="model" style="min-height:76px" aria-label="'+esc(t("modelAnswer"))+'">'+
      esc(q?q.model||"":"")+'</textarea>'+
      '<span class="hint">'+esc(t("modelHint"))+'</span></label>'+
    '<div class="formgrid">'+
    '<label class="field"><span>'+esc(t("maxMarks"))+' *</span>'+
      '<input type="number" name="marks" aria-label="'+esc(t("maxMarks"))+'" min="0.5" step="0.5" required value="'+(q?q.marks:5)+'"></label>'+
    '<label class="field" id="negativeField"><span>'+esc(t("negativeMarks"))+'</span>'+
      '<input type="number" name="negative" aria-label="'+esc(t("negativeMarks"))+'" min="0" step="0.25" value="'+(q?q.negative||0:0)+'">'+
      '<span class="hint">'+esc(t("negativeHint"))+'</span></label>'+
    '</div>'+
    '<div class="rowactions"><button type="submit" class="btn primary">'+esc(t("save"))+'</button>'+
    '<button type="button" class="btn" '+backAction+'>'+esc(t("cancel"))+'</button></div>'+
  '</form></section></main>';
}

/* ============ question bank ============ */
function bankFiltered(){
  var q=(ui.bankSearch||"").trim().toLowerCase();
  return DB.bank.filter(function(x){
    if(ui.bankSubject&&x.subject!==ui.bankSubject) return false;
    if(ui.bankTopic&&x.topic!==ui.bankTopic) return false;
    if(ui.bankDifficulty&&x.difficulty!==ui.bankDifficulty) return false;
    if(ui.bankType&&x.type!==ui.bankType) return false;
    if(q&&x.text.toLowerCase().indexOf(q)<0&&
       (x.topic||"").toLowerCase().indexOf(q)<0&&
       (x.subject||"").toLowerCase().indexOf(q)<0) return false;
    return true;
  });
}
function bankRow(x,mode){
  return '<div class="rowitem"><div class="rowmain">'+
    '<span class="strong">'+esc(x.text)+'</span> '+typeChip(x)+
    ' <span class="chip">'+x.marks+' '+esc(t("marks"))+'</span> '+questionMetaChips(x)+
    ""+
    '<div class="meta"><span>'+esc(x.subject||"")+'</span></div>'+
    (x.image&&safeDataUrl(x.image.dataUrl,"image")?'<img class="thumb" src="'+safeDataUrl(x.image.dataUrl,"image")+'" alt="'+esc(t("questionImage"))+'">':"")+
    questionDetailLine(x)+'</div>'+
    '<div class="rowactions">'+
    (mode==="quizPicker"
      ? '<button type="button" class="btn small primary" data-action="addBankToQuiz" data-id="'+x.id+'">'+esc(t("addToExam"))+'</button>'
      : mode==="picker"
      ? '<button type="button" class="btn small primary" data-action="addBankToCurrentExam" data-id="'+x.id+'">'+esc(t("addToExam"))+'</button>'
      : '<button type="button" class="btn small primary" data-action="addBankToExam" data-id="'+x.id+'">'+esc(t("addToExam"))+'</button>'+
        '<button type="button" class="btn small" data-action="editBankQuestion" data-id="'+x.id+'">'+esc(t("edit"))+'</button>'+
        '<button type="button" class="btn small danger" data-action="deleteBankQuestion" data-id="'+x.id+'">'+esc(t("delete"))+'</button>')+
    '</div></div>';
}
function bankFilterBar(){
  var subjects=uniqueValues(DB.bank.map(function(q){return q.subject;}));
  var topics=uniqueValues(DB.bank.map(function(q){return q.topic;}));
  function sel(change,label,values,allLabel,cur,labels){
    return '<label class="field"><span>'+esc(label)+'</span>'+
      '<select data-change="'+change+'" aria-label="'+esc(label)+'">'+
      '<option value="">'+esc(allLabel)+'</option>'+
      values.map(function(v,i){
        return '<option value="'+esc(v)+'"'+(cur===v?" selected":"")+'>'+
          esc(labels?labels[i]:v)+'</option>';}).join("")+'</select></label>';
  }
  return '<div class="filtergrid">'+
    '<label class="field"><span>'+esc(t("searchBank"))+'</span>'+
      '<input type="search" data-input="bankSearch" value="'+esc(ui.bankSearch)+
      '" placeholder="'+esc(t("searchBank"))+'" aria-label="'+esc(t("searchBank"))+'"></label>'+
    sel("bankSubject",t("subject"),subjects,t("allSubjects"),ui.bankSubject)+
    sel("bankTopic",t("topic"),topics,t("allTopics"),ui.bankTopic)+
    sel("bankDifficulty",t("difficulty"),["easy","medium","hard"],
        t("allDifficulties"),ui.bankDifficulty,[t("easy"),t("medium"),t("hard")])+
    sel("bankType",t("questionType"),
        ["mcq","multi","truefalse","fillblank","matching","structured","upload"],
        t("allTypes"),ui.bankType,
        [t("mcqShort"),t("multiShort"),t("truefalseShort"),t("fillblankShort"),
         t("matchingShort"),t("structuredShort"),t("uploadShort")])+
  '</div>';
}
function bankListHtml(mode){
  var list=bankFiltered();
  if(!list.length) return '<div class="empty"><div class="big">'+esc(t("noBank"))+'</div></div>';
  return list.map(function(x){return bankRow(x,mode);}).join("");
}
function viewBank(){
  return '<main class="wrap">'+pageHead(t("questionBank"),t("bankSub"))+
  '<div class="toolbar"><span class="chip type">'+DB.bank.length+'</span>'+
    '<button type="button" class="btn primary" data-action="newBankQuestion">'+
    esc(t("addBankQuestion"))+'</button></div>'+
  bankFilterBar()+
  '<section class="card" id="bankList">'+bankListHtml("bank")+'</section></main>';
}
function viewBankPicker(){
  var e=examById(ui.examId);
  return '<main class="wrap">'+
  '<button type="button" class="btn small" data-action="openQuestions" data-id="'+
    (e?e.id:"")+'" style="margin-bottom:12px">← '+esc(t("back"))+'</button>'+
  pageHead(t("fromBank"),e?e.title:"")+
  bankFilterBar()+
  '<section class="card" id="bankList">'+bankListHtml("picker")+'</section></main>';
}
function viewImportPreview(){
  var e=examById(ui.examId);
  var rows=ui.importRows||[];
  var valid=rows.filter(function(r){return r.question;}).length;
  var invalid=rows.length-valid;
  var body=rows.map(function(r){
    return '<div class="rowitem"><div class="rowmain">'+
      '<span class="strong">'+esc(t("rowLabel"))+' '+r.rowNum+'</span> '+
      (r.question?'<span class="chip pass">'+esc(t("correct"))+'</span> '+typeChip(r.question)
                 :'<span class="chip fail">'+esc(t("incorrect"))+'</span>')+
      '<div class="meta"><span>'+esc(r.summary)+'</span></div>'+
      (r.errors.length?'<div class="import-err">'+esc(r.errors.join("; "))+'</div>':"")+
      '</div></div>';
  }).join("");
  return '<main class="wrap">'+
  '<button type="button" class="btn small" data-action="openQuestions" data-id="'+
    (e?e.id:"")+'" style="margin-bottom:12px">← '+esc(t("back"))+'</button>'+
  pageHead(t("importPreview"),e?e.title:"")+
  '<div class="okbox">'+esc(t("rowsValid",{n:valid}))+'</div>'+
  (invalid?'<div class="err">'+esc(t("rowsInvalid",{n:invalid}))+'</div>':"")+
  '<div class="rowactions" style="margin-bottom:14px">'+
    '<button type="button" class="btn primary" data-action="confirmImport" '+
      (valid?"":"disabled")+'>'+esc(t("importConfirm"))+' ('+valid+')</button>'+
    '<button type="button" class="btn" data-action="openQuestions" data-id="'+
      (e?e.id:"")+'">'+esc(t("cancel"))+'</button></div>'+
  '<section class="card">'+(body||'<div class="empty">'+esc(t("noQuestions"))+'</div>')+
  '</section></main>';
}

/* ============ marking ============ */
function subStatusChip(s){
  if(s.status==="published") return '<span class="chip published">'+esc(t("statusPublished"))+'</span>';
  if(s.status==="submitted") return '<span class="chip awaiting">'+esc(t("awaitingChip"))+'</span>';
  return '<span class="chip draft">'+esc(t("statusInProgress"))+'</span>';
}
function viewMarking(){
  var list=DB.submissions.filter(function(s){return s.status!=="inprogress";})
    .filter(function(s){return ui.markFilter==="all"||s.examId===ui.markFilter;})
    .sort(function(a,b){
      if(a.status!==b.status) return a.status==="submitted"?-1:1;
      return (b.submittedAt||0)-(a.submittedAt||0); });
  var rows=list.map(function(s){
    var stu=studentById(s.studentId),ex=examById(s.examId);
    if(!stu||!ex) return "";
    var mc=mcqScore(ex,s);
    return '<div class="rowitem"><div class="rowmain"><span class="strong">'+esc(stu.name)+'</span> '+
      subStatusChip(s)+' '+""+
      '<div class="meta"><span>'+esc(ex.title)+'</span>'+
      '<span>'+esc(t("indexNumber"))+': '+esc(stu.index)+'</span>'+
      '<span>'+esc(t("submittedAt"))+': '+esc(fmtDateTime(s.submittedAt))+'</span>'+
      (mc.max?'<span>'+esc(t("objectiveAuto"))+': '+mc.got+'/'+mc.max+'</span>':"")+
      (s.tabWarnings?'<span>'+esc(t("tabWarnings",{n:s.tabWarnings}))+'</span>':"")+
      '</div></div>'+
      '<div class="rowactions"><button type="button" class="btn small '+(s.status==="submitted"?"primary":"")+
      '" data-action="openMarking" data-id="'+s.id+'">'+esc(s.status==="submitted"?t("markNow"):t("review"))+'</button></div></div>';
  }).join("");
  return '<main class="wrap">'+pageHead(t("marking"))+
  '<div class="toolbar"><label class="field" style="margin:0;min-width:min(420px,100%)"><span>'+esc(t("selectExam"))+'</span>'+
    '<select data-change="markFilter" aria-label="'+esc(t("selectExam"))+'"><option value="all"'+(ui.markFilter==="all"?" selected":"")+'>'+esc(t("allExams"))+'</option>'+
    DB.exams.map(function(e){return '<option value="'+e.id+'"'+(ui.markFilter===e.id?" selected":"")+'>'+esc(e.title)+'</option>';}).join("")+
    '</select></label></div>'+
  '<section class="card">'+(rows||'<div class="empty"><div class="big">'+esc(t("noSubmissions"))+'</div></div>')+'</section>'+
  commentBankCard()+'</main>';
}
function commentBankCard(){
  var rows=DB.commentBank.map(function(c){
    return '<div class="rowitem"><div class="rowmain">'+esc(c.text)+'</div>'+
      '<div class="rowactions">'+
      '<button type="button" class="btn small" data-action="editComment" data-id="'+c.id+'">'+esc(t("edit"))+'</button>'+
      '<button type="button" class="btn small danger" data-action="deleteComment" data-id="'+c.id+'">'+esc(t("delete"))+'</button>'+
      '</div></div>';
  }).join("");
  return '<section class="card"><h2>'+esc(t("commentBank"))+'</h2>'+
    (rows||'<div class="empty">'+esc(t("noAnnouncements"))+'</div>')+
    '<form data-form="commentForm" style="margin-top:12px"><div class="rowactions">'+
    '<input type="text" name="text" required placeholder="'+esc(t("commentText"))+
    '" aria-label="'+esc(t("commentText"))+'" style="flex:1 1 240px;min-width:0;max-width:100%">'+
    '<button type="submit" class="btn primary">'+esc(t("addComment"))+'</button>'+
    '</div></form></section>';
}
function answerFiles(a){
  if(!a) return [];
  if(a.files&&a.files.length) return a.files;
  if(a.file) return [a.file];
  return [];
}
function filesView(a,annotations,showAnnot){
  var files=answerFiles(a);
  if(!files.length) return '<div class="answer-view muted">'+esc(t("noAnswer"))+'</div>';
  var totalSize=files.reduce(function(x,f){return x+(f.size||0);},0);
  return '<div class="answer-view">'+
    '<p class="strong">'+esc(t("pagesCount",{n:files.length,size:fmtSize(totalSize)}))+'</p>'+
    files.map(function(file,i){
      var isImg=(file.type||"").indexOf("image/")===0;
      var annot=annotations&&(annotations[i]||annotations[String(i)]);
      return '<div style="margin-top:12px"><p class="strong">'+
        esc(t("pageLabel",{n:i+1}))+'</p>'+
        (isImg?'<span class="annot-wrap"><img src="'+safeDataUrl(file.dataUrl,"image")+'" alt="'+
          esc(t("uploadedFile"))+'">'+
          (showAnnot&&safeDataUrl(annot,"image")?'<img src="'+safeDataUrl(annot,"image")+'" alt="'+esc(t("annotatedAnswer"))+
            '" style="position:absolute;inset:0;width:100%;height:100%">':"")+
          '</span>':"")+
        '<p class="filemeta" style="margin-top:8px">'+esc(file.name)+' · '+esc(fmtSize(file.size))+'</p>'+
        '<div class="rowactions" style="margin-top:6px">'+
        '<a class="btn small" href="'+safeDataUrl(file.dataUrl,"file")+'" target="_blank" rel="noopener">'+esc(t("openFile"))+'</a>'+
        '<a class="btn small" href="'+safeDataUrl(file.dataUrl,"file")+'" download="'+esc(file.name)+'">'+esc(t("downloadFile"))+'</a>'+
        '</div></div>';
    }).join("")+'</div>';
}
function fileView(file){
  if(!file||(!file.dataUrl&&!file.driveFileId)) return '<div class="answer-view muted">'+esc(t("noAnswer"))+'</div>';
  var isImg=(file.type||"").indexOf("image/")===0;
  return '<div class="answer-view">'+
    (isImg?'<img src="'+safeDataUrl(file.dataUrl,"image")+'" alt="'+esc(t("uploadedFile"))+'">':"")+
    '<p class="filemeta" style="margin-top:10px">'+esc(file.name)+' · '+esc(fmtSize(file.size))+'</p>'+
    '<div class="rowactions" style="margin-top:8px">'+
    '<a class="btn small" href="'+safeDataUrl(file.dataUrl,"file")+'" target="_blank" rel="noopener">'+esc(t("openFile"))+'</a>'+
    '<a class="btn small" href="'+safeDataUrl(file.dataUrl,"file")+'" download="'+esc(file.name)+'">'+esc(t("downloadFile"))+'</a>'+
    '</div></div>';
}
function objectiveAnswerText(q,a){
  a=a||{};
  if(q.type==="mcq"||q.type==="truefalse")
    return a.mcq==null?t("noAnswer"):
      String.fromCharCode(65+a.mcq)+". "+(q.options[a.mcq]||"");
  if(q.type==="multi")
    return (a.multi&&a.multi.length)?a.multi.map(function(p){
      return String.fromCharCode(65+p)+". "+(q.options[p]||""); }).join(", ")
      :t("noAnswer");
  if(q.type==="fillblank") return (a.text&&a.text.trim())?a.text:t("noAnswer");
  if(q.type==="matching"){
    var parts=(q.pairs||[]).map(function(p,i){
      var v=a.match?a.match[i]:"";
      return p.left+" → "+(v||"—"); });
    return parts.join(" · ");
  }
  return t("noAnswer");
}
function objectiveCorrectText(q){
  if(q.type==="mcq"||q.type==="truefalse")
    return String.fromCharCode(65+q.correct)+". "+(q.options[q.correct]||"");
  if(q.type==="multi")
    return (q.correctMulti||[]).map(function(p){
      return String.fromCharCode(65+p)+". "+(q.options[p]||""); }).join(", ");
  if(q.type==="fillblank") return (q.accepted||[]).join(" / ");
  if(q.type==="matching")
    return (q.pairs||[]).map(function(p){return p.left+" → "+p.right;}).join(" · ");
  return "";
}
function viewMarkingDetail(){
  var s=subById(ui.subId); if(!s) return viewMarking();
  var ex=examById(s.examId), stu=studentById(s.studentId);
  var counted=countedQuestionIds(ex,s);
  var blocks=ex.questions.map(function(q,i){
    var a=s.answers[q.id]||{};
    var sec=q.sectionId?sectionById(ex,q.sectionId):null;
    var head='<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px">'+
      '<span class="strong">'+(i+1)+'. '+esc(q.text)+'</span>'+typeChip(q)+
      '<span class="chip">'+esc(t("maxMarks"))+': '+q.marks+'</span>'+
      (sec?'<span class="chip">'+esc(sec.title)+'</span>':"")+
      '<span class="chip '+(counted[q.id]?"pass":"flagged")+'">'+
        esc(counted[q.id]?t("countedNote"):t("notCountedNote"))+'</span></div>'+
      (q.image&&safeDataUrl(q.image.dataUrl,"image")?'<img class="qimg" src="'+safeDataUrl(q.image.dataUrl,"image")+
        '" alt="'+esc(t("questionImage"))+'">':"");
    var body="";
    if(isObjective(q)){
      var score=objectiveScore(q,a);
      var full=score>=(+q.marks||0);
      body='<div class="answer-view">'+
        '<p>'+esc(t("yourAnswer"))+': <span class="strong">'+
          esc(objectiveAnswerText(q,a))+'</span> '+
          '<span class="chip '+(full?"pass":score>0?"flagged":"fail")+'">'+
          esc(full?t("correct"):score>0?t("answered"):t("incorrect"))+'</span></p>'+
        '<p class="muted">'+esc(t("correctOption"))+': '+esc(objectiveCorrectText(q))+'</p>'+
        (q.negative>0?'<p class="muted small">'+esc(t("negativeNote",{n:q.negative}))+'</p>':"")+
        (q.type==="multi"?'<p class="muted small">'+esc(t("multiRule"))+'</p>':"")+
        '<p class="muted small">'+esc(t("mcqAuto"))+': <span class="strong">'+
          score+' / '+q.marks+'</span></p></div>';
    }else if(q.type==="structured"){
      body=(a.text&&a.text.trim()
        ? '<div class="answer-view">'+esc(a.text)+'</div>'
        : '<div class="answer-view muted">'+esc(t("noAnswer"))+'</div>')+
        guideAndRubric(q,s)+markInput(q,s);
    }else{
      body=filesView(a,s.annotations?s.annotations[q.id]:null,true)+
        annotationEditor(q,s,a)+
        guideAndRubric(q,s)+markInput(q,s);
    }
    if(q.model) body+='<p class="hint" style="margin-top:8px"><span class="strong">'+
      esc(t("modelAnswer"))+':</span> '+esc(q.model)+'</p>';
    return '<section class="card">'+head+body+'</section>';
  }).join("");
  function guideAndRubric(q,s){
    var html=q.guide?'<p class="hint" style="margin-top:8px"><span class="strong">'+
      esc(t("guideLabel"))+':</span> '+esc(q.guide)+'</p>':"";
    if(q.rubric&&q.rubric.length){
      var ticks=(s.rubricTicks&&s.rubricTicks[q.id])||[];
      html+='<div style="margin-top:10px"><p class="strong">'+esc(t("rubric"))+'</p>'+
        q.rubric.map(function(r,ri){
          return '<label class="checkrow"><input type="checkbox" name="rubric_'+q.id+
            '" value="'+ri+'" data-change="rubricTick" data-qid="'+q.id+
            '" data-points="'+r.points+'" aria-label="'+
            esc(r.label+" — "+r.points+" "+t("marks"))+'" '+
            (ticks.indexOf(ri)>-1?"checked":"")+'>'+
            '<span>'+esc(r.label)+' <span class="chip">'+r.points+' '+
            esc(t("marks"))+'</span></span></label>';
        }).join("")+'</div>';
    }
    return html;
  }
  function annotationEditor(q,s,a){
    var files=answerFiles(a);
    var imgPages=files.map(function(f,i){return {f:f,i:i};})
      .filter(function(x){return (x.f.type||"").indexOf("image/")===0;});
    if(!imgPages.length) return "";
    return '<div style="margin-top:12px"><p class="strong">'+esc(t("annotate"))+'</p>'+
      '<p class="hint">'+esc(t("drawHint"))+'</p>'+
      imgPages.map(function(x){
        var key=q.id+":"+x.i;
        var open=!!ui.annotOpen[key];
        return '<div style="margin-top:10px"><p class="strong small">'+
          esc(t("pageLabel",{n:x.i+1}))+'</p>'+
          (open?
            '<span class="annot-wrap"><img src="'+safeDataUrl(x.f.dataUrl,"image")+'" alt="'+
              esc(t("uploadedFile"))+'">'+
              '<canvas class="annot-canvas" width="1000" height="1300" data-qid="'+
              q.id+'" data-page="'+x.i+'" aria-label="'+esc(t("annotate"))+'"></canvas></span>'+
            '<div class="rowactions" style="margin-top:8px">'+
              '<button type="button" class="btn small" data-action="annotUndo" data-key="'+key+'">'+esc(t("undo"))+'</button>'+
              '<button type="button" class="btn small" data-action="annotClear" data-key="'+key+'">'+esc(t("clearAnnotation"))+'</button>'+
              '<button type="button" class="btn small primary" data-action="annotSave" data-qid="'+q.id+'" data-page="'+x.i+'">'+esc(t("saveAnnotation"))+'</button>'+
            '</div>'
          :
            '<button type="button" class="btn small" data-action="annotOpen" data-key="'+key+'">'+
              esc(t("annotate"))+' — '+esc(t("pageLabel",{n:x.i+1}))+'</button>')+
          '</div>';
      }).join("")+'</div>';
  }
  function markInput(q,s){
    var v=s.marks&&s.marks[q.id]!=null?s.marks[q.id]:"";
    return '<div class="markrow"><label>'+esc(t("marksAwarded"))+'<br>'+
      '<input type="number" name="mark_'+q.id+'" min="0" max="'+q.marks+'" step="0.5" value="'+v+'" data-input="markCap" data-max="'+q.marks+'" aria-label="'+esc(t("marksAwarded"))+'"></label>'+
      '<span class="muted strong">'+esc(t("outOf",{n:q.marks}))+'</span>'+
      '<span class="hint">'+esc(t("capNote"))+'</span></div>';
  }
  var commentOpts=DB.commentBank.map(function(c){
    return '<option value="'+esc(c.text)+'">'+esc(c.text)+'</option>'; }).join("");
  return '<main class="wrap">'+
  '<button type="button" class="btn small" data-action="nav" data-view="marking" style="margin-bottom:12px">← '+esc(t("back"))+'</button>'+
  pageHead(t("markingFor",{name:stu?stu.name:""}),ex.title)+
  '<p style="margin-bottom:14px">'+subStatusChip(s)+
    ' <span class="muted small">'+esc(t("indexNumber"))+': '+esc(stu?stu.index:"")+' · '+
    esc(t("submittedAt"))+': '+esc(fmtDateTime(s.submittedAt))+
    (s.tabWarnings?' · '+esc(t("tabWarnings",{n:s.tabWarnings})):"")+'</span></p>'+
  errBox()+
  '<form data-form="markingForm">'+blocks+
  '<section class="card"><label class="field" style="margin:0"><span>'+esc(t("feedback"))+'</span>'+
    '<textarea name="feedback" id="feedbackBox" aria-label="'+esc(t("feedback"))+'">'+esc(s.feedback||"")+'</textarea></label>'+
    (commentOpts?
    '<div class="rowactions" style="margin-top:10px">'+
      '<select id="commentPick" aria-label="'+esc(t("commentBank"))+'" style="flex:1 1 240px;min-width:0;max-width:100%;width:auto">'+
      commentOpts+'</select>'+
      '<button type="button" class="btn" data-action="insertComment">'+esc(t("insertComment"))+'</button>'+
    '</div>':"")+
    '<p class="strong" style="margin-top:12px">'+esc(t("totalScore"))+': '+subTotal(ex,s)+' / '+totalMarks(ex)+'</p>'+
    '<div class="rowactions" style="margin-top:10px">'+
    '<button type="submit" class="btn" data-intent="draft">'+esc(t("saveDraftMarking"))+'</button>'+
    '<button type="submit" class="btn primary" data-intent="publish">'+esc(t("publishResult"))+'</button>'+
    '</div></section></form></main>';
}

/* ============ results / rank / print ============ */
function resultRows(exam){
  var subs=latestSubs(exam.id);
  var pub=subs.filter(function(s){return s.status==="published";})
    .sort(function(a,b){return subTotal(exam,b)-subTotal(exam,a);});
  var rest=subs.filter(function(s){return s.status!=="published";})
    .sort(function(a,b){return (b.submittedAt||0)-(a.submittedAt||0);});
  return pub.map(function(s){
      var mine=subTotal(exam,s);
      var rank=1+pub.filter(function(x){return subTotal(exam,x)>mine;}).length;
      return {sub:s,rank:rank};
    }).concat(rest.map(function(s){return {sub:s,rank:null};}));
}
function viewResults(){
  if(!ui.resultsExamId&&DB.exams.length) ui.resultsExamId=DB.exams[0].id;
  var ex=examById(ui.resultsExamId);
  var head='<main class="wrap">'+pageHead(t("results"))+
    '<div class="toolbar"><label class="field" style="margin:0;min-width:min(420px,100%)"><span>'+esc(t("selectExam"))+'</span>'+
    '<select data-change="resultsExam" aria-label="'+esc(t("selectExam"))+'">'+DB.exams.map(function(e){
      return '<option value="'+e.id+'"'+(ui.resultsExamId===e.id?" selected":"")+'>'+esc(e.title)+'</option>';
    }).join("")+'</select></label>'+
    (ex?'<div class="group">'+
      '<button type="button" class="btn" data-action="openAnalysis" data-id="'+ex.id+'">'+esc(t("analysis"))+'</button>'+
      '<button type="button" class="btn" data-action="openLeaderboardExam" data-id="'+ex.id+'">'+esc(t("leaderboard"))+'</button>'+
      '<button type="button" class="btn" data-action="toggleModel" data-id="'+ex.id+'">'+esc(ex.modelReleased?t("modelAnswersHide"):t("modelAnswersRelease"))+'</button>'+
      '<button type="button" class="btn" data-action="exportCsv">'+esc(t("exportCsv"))+'</button>'+
      '<button type="button" class="btn primary" data-action="printReport">'+esc(t("printReport"))+'</button></div>':"")+
    '</div>';
  if(!ex) return head+'<section class="card"><div class="empty">'+esc(t("noExams"))+'</div></section></main>';
  var rows=resultRows(ex), tot=totalMarks(ex);
  var pub=rows.filter(function(r){return r.rank!=null;});
  var highest=pub.length?subTotal(ex,pub[0].sub):null;
  var avg=pub.length?pub.reduce(function(a,r){return a+subTotal(ex,r.sub);},0)/pub.length:null;
  var body=rows.map(function(r){
    var stu=studentById(r.sub.studentId); if(!stu) return "";
    var isPub=r.sub.status==="published";
    var total=subTotal(ex,r.sub), pct=tot?Math.round(total/tot*100):0;
    return '<div class="rowitem"><div class="rowmain">'+
      (r.rank?'<span class="chip type">'+esc(t("rank"))+' '+r.rank+'</span> ':"")+
      '<span class="strong">'+esc(stu.name)+'</span> '+subStatusChip(r.sub)+
      '<div class="meta"><span>'+esc(t("indexNumber"))+': '+esc(stu.index)+'</span>'+
      (stu.cls?'<span>'+esc(t("gradeLabel"))+' '+esc(gradeDisplay(stu.cls))+'</span>':"")+
      (stu.batch?'<span>'+esc(t("batch"))+' '+esc(batchDisplay(stu.batch))+'</span>':"")+
      (stu.district?'<span>'+esc(districtLabel(stu.district))+'</span>':"")+
      (stu.medium?'<span>'+esc(mediumLabel(stu.medium))+'</span>':"")+
      (isPub?'<span>'+esc(t("totalScore"))+': '+total+'/'+tot+'</span><span>'+pct+'%</span>'+
        '<span>'+esc(t("grade"))+' '+gradeOf(pct)+'</span>'+
        '<span class="chip '+(pct>=ex.pass?"pass":"fail")+'">'+esc(pct>=ex.pass?t("pass"):t("fail"))+'</span>'
        :'<span>'+esc(t("mcqScore"))+': '+mcqScore(ex,r.sub).got+'/'+mcqScore(ex,r.sub).max+'</span>')+
      '</div></div>'+
      '<div class="rowactions"><button type="button" class="btn small" data-action="openMarking" data-id="'+r.sub.id+'">'+esc(t("review"))+'</button></div></div>';
  }).join("");
  return head+
    '<div class="grid stats" style="margin-bottom:16px">'+
      '<div class="stat"><div class="bar"></div><div class="num">'+(highest==null?"—":highest)+'</div><div class="lbl">'+esc(t("classHighest"))+' / '+tot+'</div></div>'+
      '<div class="stat blue"><div class="bar"></div><div class="num">'+(avg==null?"—":avg.toFixed(1))+'</div><div class="lbl">'+esc(t("classAverage"))+' / '+tot+'</div></div>'+
      '<div class="stat green"><div class="bar"></div><div class="num">'+pub.length+'</div><div class="lbl">'+esc(t("publishedResults"))+'</div></div>'+
    '</div>'+
    '<section class="card"><h2>'+esc(t("rankList"))+' — '+esc(ex.title)+'</h2>'+
    (body||'<div class="empty">'+esc(t("noSubmissions"))+'</div>')+'</section></main>';
}
function reportTableHtml(ex){
  var rows=resultRows(ex), tot=totalMarks(ex);
  var pub=rows.filter(function(r){return r.rank!=null;});
  var highest=pub.length?subTotal(ex,pub[0].sub):null;
  var avg=pub.length?pub.reduce(function(a,r){return a+subTotal(ex,r.sub);},0)/pub.length:null;
  return '<h2 style="margin-bottom:2px">'+esc(t("reportFor"))+'</h2>'+
  '<p class="strong">'+esc(ex.title)+'</p>'+
  '<p class="muted small">'+esc(ex.subject||"")+' · '+esc(ex.cls||"")+' · '+esc(fmtDate(ex.date))+
    ' · '+esc(t("totalMarks"))+': '+tot+' · '+esc(t("passMarkShort"))+': '+ex.pass+'%</p>'+
  '<p class="muted small">'+esc(t("generatedOn",{d:fmtDate(isoDay(0))}))+
    (highest!=null?' · '+esc(t("classHighest"))+': '+highest+' · '+esc(t("classAverage"))+': '+avg.toFixed(1):"")+'</p>'+
  '<table class="report"><thead><tr><th>'+esc(t("rank"))+'</th><th>'+esc(t("student"))+'</th>'+
  '<th>'+esc(t("indexNumber"))+'</th><th>'+esc(t("totalScore"))+'</th><th>%</th>'+
  '<th>'+esc(t("grade"))+'</th><th>'+esc(t("resultStatus"))+'</th></tr></thead><tbody>'+
  rows.map(function(r){
    var stu=studentById(r.sub.studentId); if(!stu) return "";
    var isPub=r.sub.status==="published";
    var total=subTotal(ex,r.sub), pct=tot?Math.round(total/tot*100):0;
    return '<tr><td>'+(r.rank||"—")+'</td><td>'+esc(stu.name)+'</td><td>'+esc(stu.index)+'</td>'+
      '<td>'+(isPub?total+" / "+tot:"—")+'</td><td>'+(isPub?pct+"%":"—")+'</td>'+
      '<td>'+(isPub?gradeOf(pct):"—")+'</td>'+
      '<td>'+esc(isPub?t("statusPublished"):t("awaitingChip"))+'</td></tr>';
  }).join("")+'</tbody></table>';
}
function viewPrintReport(){
  var isLb=ui.printKind==="leaderboard";
  var ex=examById(ui.resultsExamId);
  if(!isLb&&!ex) return viewResults();
  return '<main class="wrap">'+
  '<div class="toolbar no-print"><button type="button" class="btn small" data-action="nav" data-view="'+
    (isLb?"leaderboard":"results")+'">← '+esc(t("back"))+'</button>'+
  '<div class="group"><button type="button" class="btn primary" data-action="downloadPdf">'+esc(t("downloadPdf"))+'</button>'+
  '<button type="button" class="btn" data-action="openPrintPage">'+esc(t("openPrintPage"))+'</button></div></div>'+
  '<section class="card" id="reportCard">'+
    (isLb?leaderboardReportHtml():reportTableHtml(ex))+'</section></main>';
}

/* ============ live monitor + payments ============ */
function monitorRowsHtml(exam){
  var students=DB.students.filter(function(st){return examTargetedTo(exam,st);});
  if(!students.length) return '<div class="empty">'+esc(t("noStudents"))+'</div>';
  return students.map(function(st){
    var subs=DB.submissions.filter(function(x){
      return x.examId===exam.id&&x.studentId===st.id; })
      .sort(function(a,b){return (a.startedAt||0)-(b.startedAt||0);});
    var inprog=subs.find(function(x){return x.status==="inprogress";});
    var done=subs.filter(function(x){return x.status!=="inprogress";});
    var latest=inprog||(done.length?done[done.length-1]:null);
    var statusChip, answered="—", timeInfo="—", warnings=0;
    if(!latest) statusChip='<span class="chip draft">'+esc(t("notStarted"))+'</span>';
    else if(inprog){
      statusChip='<span class="chip live">'+esc(t("inProgressLbl"))+'</span>';
      var n=exam.questions.filter(function(q){
        return isAnswered(q,inprog.answers[q.id]); }).length;
      answered=n+" / "+exam.questions.length;
      var remain=inprog.startedAt+(exam.duration+(inprog.extraMinutes||0))*60000-Date.now();
      timeInfo=t("timeLeft")+": "+fmtClock(remain);
      warnings=inprog.tabWarnings||0;
    }else{
      statusChip=subStatusChip(latest);
      var n2=exam.questions.filter(function(q){
        return isAnswered(q,latest.answers[q.id]); }).length;
      answered=n2+" / "+exam.questions.length;
      if(latest.submittedAt&&latest.startedAt)
        timeInfo=t("timeUsed")+": "+fmtClock(latest.submittedAt-latest.startedAt);
      warnings=latest.tabWarnings||0;
    }
    return '<div class="rowitem"><div class="rowmain"><span class="strong">'+
      esc(st.name)+'</span> '+statusChip+' '+paymentChip(exam,st.id)+
      '<div class="meta"><span>'+esc(t("indexNumber"))+': '+esc(st.index)+'</span>'+
      '<span>'+esc(st.cls||"")+(st.batch?" · "+esc(st.batch):"")+'</span>'+
      '<span>'+esc(t("answeredCount"))+': '+esc(answered)+'</span>'+
      '<span>'+esc(timeInfo)+'</span>'+
      '<span>'+esc(t("warningsLbl"))+': '+warnings+'</span></div></div>'+
      '<div class="rowactions">'+
      (inprog?'<button type="button" class="btn small" data-action="extendTime" data-id="'+inprog.id+'">'+esc(t("extendTime"))+'</button>':"")+
      (latest&&!inprog?'<button type="button" class="btn small" data-action="reopenAttempt" data-id="'+latest.id+'">'+esc(t("reopenAttempt"))+'</button>':"")+
      (latest?'<button type="button" class="btn small danger" data-action="resetAttempt" data-id="'+latest.id+'">'+esc(t("resetAttempt"))+'</button>':"")+
      '</div></div>';
  }).join("");
}
function paymentsQueueHtml(){
  var list=DB.payments.slice()
    .sort(function(a,b){return (b.submittedAt||0)-(a.submittedAt||0);});
  var pending=list.filter(function(p){return p.status==="pending";});
  var show=pending.concat(list.filter(function(p){return p.status!=="pending";}).slice(0,5));
  if(!show.length) return '<div class="empty">'+esc(t("noPayments"))+'</div>';
  return show.map(function(p){
    var stu=studentById(p.studentId), ex=examById(p.examId);
    if(!stu||!ex) return "";
    var isImg=p.proof&&(p.proof.type||"").indexOf("image/")===0;
    return '<div class="rowitem"><div class="rowmain"><span class="strong">'+
      esc(stu.name)+'</span> '+paymentChip(ex,stu.id)+
      '<div class="meta"><span>'+esc(ex.title)+'</span>'+
      '<span>LKR '+esc(String(ex.fee))+'</span>'+
      '<span>'+esc(fmtDateTime(p.submittedAt))+'</span></div>'+
      (p.proof?(isImg?'<img class="thumb" src="'+safeDataUrl(p.proof.dataUrl,"image")+'" alt="'+
          esc(t("uploadProof"))+'">':"")+
        '<div class="rowactions" style="margin-top:8px">'+
        '<a class="btn small" href="'+safeDataUrl(p.proof.dataUrl,"file")+'" target="_blank" rel="noopener">'+
        esc(t("openFile"))+': '+esc(p.proof.name)+'</a></div>':"")+
      '</div>'+
      (p.status==="pending"?
      '<div class="rowactions">'+
      '<button type="button" class="btn small primary" data-action="approvePayment" data-id="'+p.id+'">'+esc(t("approve"))+'</button>'+
      '<button type="button" class="btn small danger" data-action="rejectPayment" data-id="'+p.id+'">'+esc(t("reject"))+'</button>'+
      '</div>':"")+'</div>';
  }).join("");
}
function viewMonitor(){
  if(!ui.monitorExamId&&DB.exams.length) ui.monitorExamId=DB.exams[0].id;
  var ex=examById(ui.monitorExamId);
  return '<main class="wrap">'+pageHead(t("liveMonitor"),t("monitorHint"))+
  '<div class="toolbar"><label class="field" style="margin:0;min-width:min(420px,100%)"><span>'+
    esc(t("selectExam"))+'</span>'+
    '<select data-change="monitorExam" aria-label="'+esc(t("selectExam"))+'">'+
    DB.exams.map(function(e){
      return '<option value="'+e.id+'"'+(ui.monitorExamId===e.id?" selected":"")+'>'+
        esc(e.title)+'</option>'; }).join("")+'</select></label>'+
    (ex?phaseChip(ex):"")+'</div>'+
  '<section class="card"><h2>'+esc(ex?ex.title:"")+'</h2>'+
    '<div id="monitorBody">'+(ex?monitorRowsHtml(ex):
      '<div class="empty">'+esc(t("noExams"))+'</div>')+'</div></section>'+
  '<section class="card"><h2>'+esc(t("pendingPayments"))+'</h2>'+
    '<p class="hint">'+esc(t("paymentNote"))+'</p>'+paymentsQueueHtml()+'</section>'+
  '</main>';
}
function startMonitorRefresh(){
  monitorInt=setInterval(function(){
    var body=document.getElementById("monitorBody");
    if(!body||ui.view!=="monitor"){ stopMonitor(); return; }
    var ex=examById(ui.monitorExamId);
    if(ex) body.innerHTML=monitorRowsHtml(ex); /* list only — filters/typing untouched */
  },4000);
}

/* ============ leaderboard ============ */
function leaderboardTableHtml(rows,scope){
  if(!rows.length) return '<div class="empty"><div class="big">'+
    esc(t("noLeaderboard"))+'</div></div>';
  return podiumHtml(rows,function(r){
      return r.pct+"% · "+r.marks+" / "+r.max+
        (scope==="overall"?" · "+r.exams+" "+t("exams"):""); })+
    rankRowsHtml(rows,
      function(r){return r.pct+"%";},
      function(r){return r.marks+" / "+r.max+" · "+t("grade")+" "+r.grade+
        (scope==="overall"?" · "+r.exams+" "+t("exams"):"");});
}
function viewLeaderboard(){
  var admin=ui.session.role==="admin";
  if(!ui.lbExamId&&DB.exams.length) ui.lbExamId=DB.exams[0].id;
  if(!ui.lbSeasonId){ var act=activeSeason(); if(act) ui.lbSeasonId=act.id; }
  var ex=examById(ui.lbExamId);
  var season=seasonById(ui.lbSeasonId);
  var classes=uniqueValues(DB.students.map(function(s){return s.cls;}));
  var batches=uniqueValues(DB.students.map(function(s){return s.batch;}));
  var subjects=uniqueValues(DB.exams.map(function(e){return e.subject;}));
  function sel(change,label,values,allLabel,cur){
    return '<label class="field"><span>'+esc(label)+'</span>'+
      '<select data-change="'+change+'" aria-label="'+esc(label)+'">'+
      (allLabel?'<option value="">'+esc(allLabel)+'</option>':"")+
      values.map(function(v){
        var val=Array.isArray(v)?v[0]:v, lab=Array.isArray(v)?v[1]:v;
        return '<option value="'+esc(val)+'"'+(cur===val?" selected":"")+'>'+
          esc(lab)+'</option>'; }).join("")+'</select></label>';
  }
  var hidden=false;
  if(!admin){
    if(ui.lbScope==="exam"&&ex&&!ex.leaderboardVisible) hidden=true;
    if(ui.lbScope==="overall"&&!DB.settings.leaderboardOverallVisible) hidden=true;
  }
  var rows=[];
  if(!hidden){
    rows=ui.lbScope==="season"
      ? (season?seasonRows(season.id,{cls:ui.lbClass,batch:ui.lbBatch}):[])
      : leaderboardData(ui.lbScope,ui.lbExamId,
          {cls:ui.lbClass,batch:ui.lbBatch,subject:ui.lbSubject});
  }
  var awaiting=0;
  if(ui.lbScope==="exam"&&ex)
    awaiting=latestSubs(ex.id).filter(function(x){return x.status==="submitted";}).length;
  var myRow=ui.session.role==="student"
    ? rows.find(function(r){return r.student.id===ui.session.studentId;}) : null;
  var seasonOptions=(DB.seasons||[]).slice()
    .sort(function(a,b){return a.start>b.start?-1:1;})
    .map(function(s){return [s.id,s.name+" ("+
      (s.status==="active"?t("activeWord"):t("archivedWord"))+")"];});
  return '<main class="wrap">'+pageHead(t("leaderboardTitle"),
      ui.lbScope==="season"?t("pastSeasons"):t("tieRule"))+
  '<div class="filtergrid">'+
    sel("lbScope",t("scope"),[["exam",t("perExam")],["overall",t("overall")],
      ["season",t("seasonLeaderboard")]],"",ui.lbScope)+
    (ui.lbScope==="exam"
      ? sel("lbExam",t("selectExam"),
          DB.exams.map(function(e){return [e.id,e.title];}),"",ui.lbExamId)
      : ui.lbScope==="season"
        ? sel("lbSeason",t("season"),seasonOptions,"",ui.lbSeasonId)
        : sel("lbSubject",t("subject"),subjects,t("allSubjects"),ui.lbSubject))+
    sel("lbClass",t("gradeLabel"),classes.map(function(v){
      return [v,GRADES.indexOf(v)>-1?t("gradeLabel")+" "+v:v]; }),
      t("allGrades"),ui.lbClass)+
    sel("lbBatch",t("batch"),batches,t("allBatches"),ui.lbBatch)+
  '</div>'+
  (admin&&ui.lbScope!=="season"?
  '<section class="card"><div class="rowactions">'+
    '<label class="checkrow" style="flex:1 1 260px"><input type="checkbox" '+
      'data-change="lbOverallVisible" aria-label="'+esc(t("overallVisible"))+'" '+
      (DB.settings.leaderboardOverallVisible?"checked":"")+'>'+
      '<span class="strong">'+esc(t("overallVisible"))+'</span></label>'+
    (ex?'<button type="button" class="btn" data-action="toggleLbExam" data-id="'+ex.id+'">'+
      esc(ex.title)+': '+esc(ex.leaderboardVisible?t("showToStudents"):t("hideFromStudents"))+
      '</button>':"")+
  '</div></section>':"")+
  '<div class="toolbar"><span>'+
    (myRow?'<span class="chip type">'+esc(t("yourPosition",
      {r:myRow.rank,n:rows.length}))+'</span>':"")+
    (awaiting?' <span class="chip awaiting">'+
      esc(t("awaitingExcluded",{n:awaiting}))+'</span>':"")+
    '</span>'+(admin?'<div class="group">'+
    '<button type="button" class="btn" data-action="exportLeaderboardCsv">'+esc(t("exportCsv"))+'</button>'+
    '<button type="button" class="btn primary" data-action="printLeaderboard">'+esc(t("printReport"))+'</button>'+
    '</div>':"")+'</div>'+
  '<section class="card">'+
    (hidden?'<div class="empty"><div class="big">'+esc(t("leaderboardHidden"))+'</div></div>'
      : ui.lbScope==="season"
        ? (rows.length?seasonTableHtml(rows)
            :'<div class="empty"><div class="big">'+esc(t("noSeasonPoints"))+'</div></div>')
        : leaderboardTableHtml(rows,ui.lbScope))+
  '</section>'+
  (ui.lbScope==="season"&&season?
    '<section class="card">'+rulesBoxHtml(season)+'</section>':"")+
  '</main>';
}
function leaderboardReportHtml(){
  var ex=examById(ui.lbExamId);
  var season=seasonById(ui.lbSeasonId);
  var isSeason=ui.lbScope==="season";
  var rows=isSeason
    ? (season?seasonRows(season.id,{cls:ui.lbClass,batch:ui.lbBatch}):[])
    : leaderboardData(ui.lbScope,ui.lbExamId,
        {cls:ui.lbClass,batch:ui.lbBatch,subject:ui.lbSubject});
  return '<h2 style="margin-bottom:2px">'+esc(t("leaderboardTitle"))+'</h2>'+
    '<p class="strong">'+esc(isSeason&&season?season.name
      :ui.lbScope==="exam"&&ex?ex.title:t("overall"))+'</p>'+
    '<p class="muted small">'+esc(t("generatedOn",{d:fmtDate(isoDay(0))}))+
    ' · '+esc(t("tieRule"))+'</p>'+
    (isSeason?seasonTableHtml(rows):leaderboardTableHtml(rows,ui.lbScope));
}

/* ============ announcements ============ */
function viewNotices(){
  var rows=DB.announcements.slice()
    .sort(function(a,b){return (b.createdAt||0)-(a.createdAt||0);})
    .map(function(a){
      var target=a.targetType==="all"?t("targetAll")
        :a.targetType==="exam"?((examById(a.examId)||{}).title||t("targetExam"))
        :a.targetValue;
      return '<div class="rowitem"><div class="rowmain"><span class="strong">'+
        esc(a.title)+'</span> '+
        ""+
        ' <span class="chip type">'+esc(target||"")+'</span>'+
        '<div class="meta"><span>'+esc(fmtDateTime(a.createdAt))+'</span></div>'+
        '<p>'+esc(a.body)+'</p></div>'+
        '<div class="rowactions">'+
        '<button type="button" class="btn small" data-action="editNotice" data-id="'+a.id+'">'+esc(t("edit"))+'</button>'+
        '<button type="button" class="btn small danger" data-action="deleteNotice" data-id="'+a.id+'">'+esc(t("delete"))+'</button>'+
        '</div></div>';
    }).join("");
  if(!ui.waExamId&&DB.exams.length) ui.waExamId=DB.exams[0].id;
  var waExam=examById(ui.waExamId);
  return '<main class="wrap">'+pageHead(t("announcements"))+
  '<div class="toolbar"><span></span><button type="button" class="btn primary" '+
    'data-action="newNotice">'+esc(t("newAnnouncement"))+'</button></div>'+
  '<section class="card">'+(rows||'<div class="empty">'+esc(t("noAnnouncements"))+'</div>')+'</section>'+
  '<section class="card"><h2>'+esc(t("whatsappTemplate"))+'</h2>'+
    '<p class="hint">'+esc(t("whatsappNote"))+'</p>'+
    '<label class="field" style="max-width:460px"><span>'+esc(t("selectExam"))+'</span>'+
    '<select data-change="waExam" aria-label="'+esc(t("selectExam"))+'">'+
    DB.exams.map(function(e){
      return '<option value="'+e.id+'"'+(ui.waExamId===e.id?" selected":"")+'>'+
        esc(e.title)+'</option>'; }).join("")+'</select></label>'+
    '<textarea id="waText" readonly aria-label="'+esc(t("whatsappTemplate"))+'" style="min-height:110px">'+
      esc(waExam?whatsappReminderText(waExam):"")+'</textarea>'+
    '<div class="rowactions" style="margin-top:10px">'+
    '<button type="button" class="btn primary" data-action="copyWhatsapp">'+esc(t("copyText"))+'</button>'+
    '<a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text='+
      encodeURIComponent(waExam?whatsappReminderText(waExam):"")+'">'+
      esc(t("openWhatsapp"))+'</a>'+
    '</div></section></main>';
}
function viewNoticeForm(){
  var a=ui.noticeId?DB.announcements.find(function(x){return x.id===ui.noticeId;}):null;
  return '<main class="wrap">'+pageHead(a?t("edit"):t("newAnnouncement"))+
  '<section class="card" style="max-width:760px">'+errBox()+
  '<form data-form="noticeForm">'+
    '<label class="field"><span>'+esc(t("announcementTitle"))+' *</span>'+
      '<input type="text" name="title" required value="'+esc(a?a.title:"")+
      '" aria-label="'+esc(t("announcementTitle"))+'"></label>'+
    '<label class="field"><span>'+esc(t("announcementBody"))+' *</span>'+
      '<textarea name="body" required aria-label="'+esc(t("announcementBody"))+'">'+
      esc(a?a.body:"")+'</textarea></label>'+
    '<div class="formgrid">'+
    '<label class="field"><span>'+esc(t("scope"))+'</span>'+
      '<select name="targetType" aria-label="'+esc(t("scope"))+'">'+
      [["all",t("targetAll")],["batch",t("targetBatch")],
       ["class",t("targetClass")],["exam",t("targetExam")]].map(function(o){
        return '<option value="'+o[0]+'"'+(a&&a.targetType===o[0]?" selected":"")+'>'+
          esc(o[1])+'</option>'; }).join("")+'</select></label>'+
    '<label class="field"><span>'+esc(t("targetValue"))+'</span>'+
      '<input type="text" name="targetValue" value="'+esc(a?a.targetValue||"":"")+
      '" aria-label="'+esc(t("targetValue"))+'"></label>'+
    '<label class="field"><span>'+esc(t("selectExam"))+'</span>'+
      '<select name="examId" aria-label="'+esc(t("selectExam"))+'">'+
      DB.exams.map(function(e){
        return '<option value="'+e.id+'"'+(a&&a.examId===e.id?" selected":"")+'>'+
          esc(e.title)+'</option>'; }).join("")+'</select></label>'+
    '</div>'+
    '<div class="rowactions"><button type="submit" class="btn primary">'+esc(t("save"))+'</button>'+
    '<button type="button" class="btn" data-action="nav" data-view="notices">'+esc(t("cancel"))+'</button></div>'+
  '</form></section></main>';
}

/* ============ analysis ============ */
function barRow(label,pct,valueText,cls){
  var w=Math.max(0,Math.min(100,pct||0));
  return '<div class="bar-row"><span>'+esc(label)+'</span>'+
    '<span class="bar-track"><span class="bar-fill '+(cls||"")+
    '" style="display:block;width:'+w+'%"></span></span>'+
    '<span class="strong">'+esc(valueText)+'</span></div>';
}
function viewAnalysis(){
  if(!ui.analysisExamId&&DB.exams.length) ui.analysisExamId=DB.exams[0].id;
  var ex=examById(ui.analysisExamId);
  var head='<main class="wrap">'+pageHead(t("questionAnalysis"))+
    '<div class="toolbar"><label class="field" style="margin:0;min-width:min(420px,100%)"><span>'+
    esc(t("selectExam"))+'</span>'+
    '<select data-change="analysisExam" aria-label="'+esc(t("selectExam"))+'">'+
    DB.exams.map(function(e){
      return '<option value="'+e.id+'"'+(ui.analysisExamId===e.id?" selected":"")+'>'+
        esc(e.title)+'</option>'; }).join("")+'</select></label></div>';
  if(!ex) return head+'<section class="card"><div class="empty">'+esc(t("noExams"))+'</div></section></main>';
  var data=analysisData(ex);
  if(!data.subs.length)
    return head+'<section class="card"><div class="empty"><div class="big">'+
      esc(t("noAnalysis"))+'</div></div></section></main>';
  var qRows=data.perQ.map(function(x){
    var pct=x.ratio==null?0:Math.round(x.ratio*100);
    var dist="";
    if(x.q.options&&x.q.options.length&&Object.keys(x.optDist).length){
      var totalOpt=Object.keys(x.optDist).reduce(function(a,k){return a+x.optDist[k];},0);
      dist='<p class="strong small" style="margin-top:8px">'+esc(t("optionDistribution"))+'</p>'+
        x.q.options.map(function(o,oi){
          var n=x.optDist[oi]||0;
          var p=totalOpt?Math.round(n/totalOpt*100):0;
          return barRow(String.fromCharCode(65+oi)+". "+o,p,p+"% ("+n+")","blue");
        }).join("");
    }
    return '<div style="padding:12px 0;border-bottom:1px solid var(--line)">'+
      '<span class="strong">'+(x.index+1)+'. '+esc(x.q.text)+'</span> '+typeChip(x.q)+
      (x.q.topic?' <span class="chip">'+esc(x.q.topic)+'</span>':"")+
      '<div class="meta"><span>'+esc(t("attemptsLbl"))+': '+x.attempts+'</span>'+
      '<span>'+esc(t("avgScore"))+': '+(x.avg==null?"—":x.avg)+' / '+x.q.marks+'</span>'+
      '<span>'+esc(t("pctCorrect"))+': '+(x.pctFull==null?"—":x.pctFull+"%")+'</span></div>'+
      barRow(t("avgScore"),pct,pct+"%",pct<40?"red":pct<65?"amber":"")+
      dist+'</div>';
  }).join("");
  return head+
  '<div class="grid stats" style="margin-bottom:16px">'+
    '<div class="stat"><div class="bar"></div><div class="num">'+data.subs.length+
      '</div><div class="lbl">'+esc(t("attemptsLbl"))+'</div></div>'+
    '<div class="stat amber"><div class="bar"></div><div class="num" style="font-size:1.15rem">'+
      (data.hardest?"Q"+(data.hardest.index+1):"—")+
      '</div><div class="lbl">'+esc(t("hardest"))+
      (data.hardest?" · "+Math.round(data.hardest.ratio*100)+"%":"")+'</div></div>'+
    '<div class="stat green"><div class="bar"></div><div class="num" style="font-size:1.15rem">'+
      (data.easiest?"Q"+(data.easiest.index+1):"—")+
      '</div><div class="lbl">'+esc(t("easiest"))+
      (data.easiest?" · "+Math.round(data.easiest.ratio*100)+"%":"")+'</div></div>'+
  '</div>'+
  '<section class="card"><h2>'+esc(ex.title)+'</h2>'+qRows+'</section>'+
  (data.topics.length?
  '<section class="card"><h2>'+esc(t("topicPerformance"))+'</h2>'+
    data.topics.map(function(x){
      return barRow(x.topic,x.pct,x.pct+"%",x.pct<50?"red":x.pct<65?"amber":"");
    }).join("")+'</section>':"")+
  '</main>';
}

/* ============ student progress ============ */
function viewProgress(){
  var admin=ui.session.role==="admin";
  var studentId=admin?(ui.progressStudentId||(DB.students[0]&&DB.students[0].id))
                     :ui.session.studentId;
  var stu=studentById(studentId);
  var data=studentId?studentProgressData(studentId):{entries:[],weak:[]};
  var head='<main class="wrap">'+pageHead(
      admin?t("progressLbl")+" — "+(stu?stu.name:""):t("myProgress"),
      stu?(t("indexNumber")+": "+stu.index+
           (stu.cls?" · "+t("gradeLabel")+" "+gradeDisplay(stu.cls):"")+
           (stu.batch?" · "+t("batch")+" "+batchDisplay(stu.batch):"")+
           (stu.district?" · "+districtLabel(stu.district):"")+
           (stu.medium?" · "+mediumLabel(stu.medium):"")):"")+
    (admin?'<div class="toolbar"><label class="field" style="margin:0;min-width:min(420px,100%)"><span>'+
      esc(t("student"))+'</span>'+
      '<select data-change="progressStudent" aria-label="'+esc(t("student"))+'">'+
      DB.students.map(function(s){
        return '<option value="'+s.id+'"'+(studentId===s.id?" selected":"")+'>'+
          esc(s.name)+' ('+esc(s.index)+')</option>'; }).join("")+
      '</select></label></div>':"");
  if(!data.entries.length)
    return head+(studentId?rewardsSummaryHtml(studentId):"")+
      '<section class="card"><div class="empty"><div class="big">'+
      esc(t("noProgress"))+'</div></div></section>'+
      (studentId?'<section class="card"><h2>'+esc(t("badges"))+'</h2>'+
        badgeGridHtml(studentId)+'</section>':"")+'</main>';
  /* SVG bar chart of % per exam */
  var W=Math.max(320,data.entries.length*92), H=230, base=H-42;
  var bars=data.entries.map(function(en,i){
    var bw=54, x=26+i*92, bh=Math.max(3,en.pct/100*(base-34)), y=base-bh;
    var label=en.exam.title.length>16?en.exam.title.slice(0,15)+"…":en.exam.title;
    return '<rect x="'+x+'" y="'+y+'" width="'+bw+'" height="'+bh+
      '" rx="7" fill="#2563eb"></rect>'+
      '<text x="'+(x+bw/2)+'" y="'+(y-7)+'" text-anchor="middle" '+
      'font-size="14" font-weight="700" fill="#17222e">'+en.pct+'%</text>'+
      '<text x="'+(x+bw/2)+'" y="'+(base+18)+'" text-anchor="middle" '+
      'font-size="11" fill="#64748b">'+esc(label)+'</text>';
  }).join("");
  var chart='<div style="overflow:hidden"><svg viewBox="0 0 '+W+' '+H+
    '" width="100%" role="img" aria-label="'+esc(t("myProgress"))+'">'+
    '<line x1="14" y1="'+base+'" x2="'+(W-10)+'" y2="'+base+
    '" stroke="#dde4ec" stroke-width="2"/>'+bars+'</svg></div>';
  var rows=data.entries.map(function(en){
    return '<div class="rowitem"><div class="rowmain"><span class="strong">'+
      esc(en.exam.title)+'</span>'+
      '<div class="meta"><span>'+esc(fmtDate(en.exam.date))+'</span>'+
      '<span>'+esc(t("totalScore"))+': '+en.total+'/'+en.max+'</span>'+
      '<span>'+en.pct+'% · '+gradeOf(en.pct)+'</span></div></div>'+
      (en.rank?'<span class="chip type">'+esc(t("rank"))+' '+en.rank+'</span>':"")+
      '</div>';
  }).join("");
  return head+rewardsSummaryHtml(studentId)+
  '<div class="grid stats" style="margin-bottom:16px">'+
    '<div class="stat"><div class="bar"></div><div class="num">'+data.entries.length+
      '</div><div class="lbl">'+esc(t("examsAttempted"))+'</div></div>'+
    '<div class="stat blue"><div class="bar"></div><div class="num">'+
      (data.avg==null?"—":data.avg+"%")+'</div><div class="lbl">'+
      esc(t("averageLbl"))+'</div></div>'+
    '<div class="stat green"><div class="bar"></div><div class="num">'+
      (data.best==null?"—":data.best+"%")+'</div><div class="lbl">'+
      esc(t("bestLbl"))+'</div></div>'+
  '</div>'+
  '<section class="card"><h2>'+esc(t("percentage"))+'</h2>'+chart+'</section>'+
  '<section class="card"><h2>'+esc(t("rankTrend"))+'</h2>'+rows+'</section>'+
  '<section class="card"><h2>'+esc(t("badges"))+'</h2>'+badgeGridHtml(studentId)+'</section>'+
  '<section class="card"><h2>'+esc(t("weakTopics"))+'</h2>'+
    (data.weak.length?data.weak.map(function(x){
      return barRow(x.topic,x.pct,x.pct+"%","red"); }).join("")
      :'<div class="empty">'+esc(t("noWeakTopics"))+'</div>')+
  '</section></main>';
}

/* ============ paid exam (student) ============ */
function viewPayExam(){
  var e=examById(ui.payExamId); if(!e) return viewMyExams();
  var stuId=ui.session.studentId;
  var status=paymentStatusFor(e,stuId);
  var pay=latestPayment(e.id,stuId);
  return '<main class="wrap">'+
  '<button type="button" class="btn small" data-action="nav" data-view="myExams" style="margin-bottom:12px">← '+esc(t("back"))+'</button>'+
  pageHead(t("payExam"),e.title)+
  '<section class="card" style="max-width:760px">'+
    '<p style="margin-bottom:10px">'+paymentChip(e,stuId)+
    ' <span class="strong">LKR '+esc(String(e.fee))+'</span></p>'+
    '<div class="warnbox">'+esc(t("lockedPaid"))+'</div>'+
    '<h3>'+esc(t("paymentInstructions"))+'</h3>'+
    '<div class="answer-view" style="margin-bottom:14px">'+
      esc(e.paymentInstructions||"—")+'</div>'+
    (pay&&pay.proof?
      '<p class="strong">'+esc(t("uploadProof"))+'</p>'+
      ((pay.proof.type||"").indexOf("image/")===0?
        '<img class="thumb" src="'+safeDataUrl(pay.proof.dataUrl,"image")+'" alt="'+esc(t("uploadProof"))+'">':"")+
      '<p class="filemeta">'+esc(pay.proof.name)+' · '+esc(fmtSize(pay.proof.size))+
      ' · '+esc(fmtDateTime(pay.submittedAt))+'</p>':"")+
    (status!=="approved"?
    '<div class="rowactions" style="margin-top:14px">'+
      '<label class="btn primary" style="cursor:pointer">'+esc(t("uploadProof"))+
      '<input type="file" accept="image/*,.pdf,application/pdf" data-change="uploadProof" class="hidden"></label>'+
    '</div><div id="proofError"></div>'+
    '<p class="hint" style="margin-top:10px">'+esc(t("compressNote"))+'</p>'
    :'<div class="okbox" style="margin-top:14px">'+esc(t("proofApproved"))+'</div>')+
    '<p class="hint" style="margin-top:12px">'+esc(t("paymentNote"))+'</p>'+
  '</section></main>';
}

/* ============ settings / about ============ */
function viewSettings(){
  var admin=ui.session.role==="admin";
  return '<main class="wrap">'+pageHead(t("settingsTitle"))+
  gsSettingsCardHtml(admin)+
  '<section class="card" style="max-width:760px"><h2>'+esc(platformName())+'</h2>'+
    '<div class="release-meta"><span class="chip type">ICT Pulse</span>'+
    '<span class="chip">'+esc(t("versionLabel"))+' '+esc(appVersion())+'</span></div>'+
    '<p>'+esc(t("aboutText"))+'</p>'+
    '<p class="hint">'+esc(t("releaseNote",{version:appVersion()}))+'</p>'+
    '<label class="field" style="max-width:280px;margin-top:14px"><span>'+esc(t("language"))+'</span>'+
    '<select data-change="langSelect" aria-label="'+esc(t("language"))+'">'+
      [["en","English"],["ta","தமிழ்"],["si","සිංහල"]].map(function(o){
        return '<option value="'+o[0]+'"'+(DB.lang===o[0]?" selected":"")+'>'+o[1]+'</option>';
      }).join("")+'</select></label></section>'+
  (admin?
  '<section class="card" style="max-width:760px"><h2>'+esc(t("platformName"))+'</h2>'+errBox()+
    '<form data-form="platformForm"><div class="formgrid">'+
    '<label class="field"><span>'+esc(t("platformName"))+' *</span>'+
    '<input type="text" name="platformName" required value="'+esc(platformName())+
    '" aria-label="'+esc(t("platformName"))+'"></label>'+
    '<label class="field"><span>'+esc(t("adminName"))+' *</span>'+
    '<input type="text" name="adminName" required value="'+esc(DB.adminName||"")+
    '" aria-label="'+esc(t("adminName"))+'"></label>'+
    '</div><button type="submit" class="btn primary">'+esc(t("saveInstitute"))+'</button></form></section>'+
  '<section class="card" style="max-width:760px"><h2>'+esc(t("changeAdminPin"))+'</h2>'+
    '<form data-form="changeAdminPin"><div class="formgrid">'+
    '<label class="field"><span>'+esc(t("currentPin"))+'</span><input type="password" name="current" aria-label="'+esc(t("currentPin"))+'" inputmode="numeric" autocomplete="current-password" required></label>'+
    '<label class="field"><span>'+esc(t("newAdminPin"))+'</span><input type="password" name="next" aria-label="'+esc(t("newAdminPin"))+'" inputmode="numeric" autocomplete="new-password" required></label>'+
    '</div><p class="hint">'+esc(t("setupPinRule"))+'</p>'+
    '<button type="submit" class="btn primary">'+esc(t("changePin"))+'</button></form></section>'+
  '<section class="card" style="max-width:760px"><h2>'+esc(t("dataBackup"))+'</h2>'+
    '<p>'+esc(t("backupText"))+'</p><div class="rowactions" style="margin-top:14px">'+
    '<button type="button" class="btn primary" data-action="exportBackup">'+esc(t("exportBackup"))+'</button>'+
    '<label class="btn" style="cursor:pointer">'+esc(t("importBackup"))+
    '<input type="file" accept=".json,application/json" data-change="importBackup" class="hidden"></label>'+
    '</div></section>'+
  '<section class="card" style="max-width:760px"><h2>'+esc(t("clearAllData"))+'</h2>'+
    '<button type="button" class="btn danger" data-action="clearData">'+esc(t("clearAllData"))+'</button></section>'
  :"")+
  '</main>';
}

/* ============ student ============ */
function mySubs(examId){
  return DB.submissions.filter(function(s){
    return s.examId===examId&&s.studentId===ui.session.studentId; })
    .sort(function(a,b){return (a.startedAt||0)-(b.startedAt||0);});
}
function studentExamCard(e){
  var phase=examPhase(e);
  var subs=mySubs(e.id);
  var inprog=subs.find(function(s){return s.status==="inprogress";});
  var done=subs.filter(function(s){return s.status!=="inprogress";});
  var latest=done.length?done[done.length-1]:null;
  var payStatus=paymentStatusFor(e,ui.session.studentId);
  var locked=e.fee>0&&payStatus!=="approved"&&!inprog&&!latest;
  var action="";
  if(inprog) action='<button type="button" class="btn primary" data-action="resumeExam" data-id="'+e.id+'">'+esc(t("resumeExam"))+'</button>';
  else if(locked) action='<button type="button" class="btn primary" data-action="openPayExam" data-id="'+e.id+'">'+esc(t("payExam"))+'</button>';
  else if(phase==="live"&&done.length<e.attempts)
    action='<button type="button" class="btn primary" data-action="openInstructions" data-id="'+e.id+'">'+esc(t("startExam"))+'</button>';
  else if(latest) action='<button type="button" class="btn" data-action="viewMyResult" data-id="'+latest.id+'">'+esc(t("viewResult"))+'</button>';
  var note="";
  if(latest&&!inprog){
    if(latest.status==="published"){
      var tot=totalMarks(e),total=subTotal(e,latest),pct=tot?Math.round(total/tot*100):0;
      note='<span class="chip published">'+esc(t("scoreLabel"))+': '+total+'/'+tot+' · '+pct+'% · '+gradeOf(pct)+'</span>';
    }else note='<span class="chip awaiting">'+esc(t("awaitingChip"))+'</span>';
  }else if(phase==="upcoming") note='<span class="chip upcoming">'+esc(t("notYetOpen"))+'</span>';
  else if(phase==="closed"&&!latest) note='<span class="chip closed">'+esc(t("examClosedMsg"))+'</span>';
  return '<div class="rowitem"><div class="rowmain"><span class="strong">'+esc(e.title)+'</span> '+
    phaseChip(e)+' '+""+' '+
    paymentChip(e,ui.session.studentId)+' '+
    targetMediumChips(e.targetMediums)+
    examMetaLine(e)+
    (locked?'<div class="meta"><span>'+esc(t("lockedPaid"))+'</span></div>':"")+
    (note?'<div style="margin-top:7px">'+note+'</div>':"")+'</div>'+
    '<div class="rowactions">'+action+'</div></div>';
}
function viewMyExams(){
  var stu=studentById(ui.session.studentId);
  var visible=DB.exams.filter(function(e){
    return e.status!=="draft"&&examTargetedTo(e,stu); });
  var live=[],upcoming=[],completed=[];
  visible.forEach(function(e){
    var subs=mySubs(e.id);
    var hasDone=subs.some(function(s){return s.status!=="inprogress";});
    var hasProg=subs.some(function(s){return s.status==="inprogress";});
    var phase=examPhase(e);
    if(hasProg||phase==="live"&&!(hasDone&&subs.filter(function(s){return s.status!=="inprogress";}).length>=e.attempts)) live.push(e);
    else if(phase==="upcoming"&&!hasDone) upcoming.push(e);
    else completed.push(e);
  });
  function section(title,list,empty){
    return '<section class="card"><h2>'+esc(title)+'</h2>'+
      (list.length?list.map(studentExamCard).join(""):'<div class="empty">'+esc(empty)+'</div>')+'</section>';
  }
  var notices=DB.announcements
    .filter(function(a){return announcementVisibleTo(a,stu);})
    .sort(function(a,b){return (b.createdAt||0)-(a.createdAt||0);})
    .map(function(a){
      return '<div class="notice-card"><span class="strong">'+esc(a.title)+'</span> '+
        ""+
        '<p>'+esc(a.body)+'</p>'+
        '<p class="muted small">'+esc(fmtDateTime(a.createdAt))+'</p></div>';
    }).join("");
  var nextExam=upcoming.slice().sort(function(a,b){
    return examWindow(a).start-examWindow(b).start; })[0];
  var countdown=nextExam?
    '<div class="countdown-card"><span class="strong" id="countdownText">'+
    esc(t("startsIn",{time:fmtCountdown(examWindow(nextExam).start-Date.now()),
      title:nextExam.title}))+'</span>'+
    '<div class="meta"><span>'+esc(fmtDate(nextExam.date))+' · '+
    esc(fmtTime(nextExam.start))+' – '+esc(fmtTime(nextExam.end))+'</span></div></div>'
    :"";
  return '<main class="wrap">'+pageHead(t("hello",{name:stu?stu.name:""}),
      stu?(t("indexNumber")+": "+stu.index+
           (stu.cls?" · "+t("gradeLabel")+" "+gradeDisplay(stu.cls):"")+
           (stu.batch?" · "+t("batch")+" "+batchDisplay(stu.batch):"")+
           (stu.district?" · "+districtLabel(stu.district):"")+
           (stu.medium?" · "+mediumLabel(stu.medium):"")):"")+
    profileBannerHtml(stu)+notices+countdown+
    section(t("availableNow"),live,t("noLive"))+
    section(t("upcoming"),upcoming,t("noUpcoming"))+
    section(t("completed"),completed,t("noCompleted"))+'</main>';
}
function startCountdown(){
  monitorInt=setInterval(function(){
    var el=document.getElementById("countdownText");
    var elHome=document.getElementById("countdownTextHome");
    if((!el&&!elHome)||(ui.view!=="myExams"&&ui.view!=="studentHome")){ stopMonitor(); return; }
    var stu=studentById(ui.session.studentId);
    var next=DB.exams.filter(function(e){
        return e.status!=="draft"&&examTargetedTo(e,stu)&&
               examPhase(e)==="upcoming"; })
      .sort(function(a,b){return examWindow(a).start-examWindow(b).start;})[0];
    if(next&&el) el.textContent=t("startsIn",
      {time:fmtCountdown(examWindow(next).start-Date.now()),title:next.title});
    if(next&&elHome) elHome.textContent=t("startsInShort",
      {time:fmtCountdown(examWindow(next).start-Date.now())});
  },1000);
}
function viewInstructions(){
  var e=examById(ui.examId); if(!e) return viewMyExams();
  var stuI=studentById(ui.session.studentId);
  if(!mediumTargetedTo(e.targetMediums,stuI)){
    return '<main class="wrap">'+pageHead(e.title)+
      '<section class="card" style="max-width:640px">'+
      '<div class="warnbox">'+esc(t("notForYourMedium"))+'</div>'+
      '<button type="button" class="btn primary" data-action="nav" '+
      'data-view="myExams">'+esc(t("back"))+'</button></section></main>';
  }
  var done=mySubs(e.id).filter(function(s){return s.status!=="inprogress";}).length;
  var payStatus=paymentStatusFor(e,ui.session.studentId);
  var locked=e.fee>0&&payStatus!=="approved";
  var sectionList=(e.sections||[]).map(function(sec){
    var qs=e.questions.filter(function(q){return q.sectionId===sec.id;});
    var secCount=qs.length||(e.sectionCounts&&e.sectionCounts[sec.id])||0;
    if(!secCount) return "";
    return '<div class="section-head"><span class="st">'+esc(sec.title)+'</span> '+
      '<span class="chip">'+esc(t("questionCount",{n:secCount}))+'</span>'+
      (sec.optional>0&&sec.optional<secCount?
        ' <span class="chip flagged">'+esc(t("answerAny",{k:sec.optional,n:secCount}))+'</span>':"")+
      (sec.instructions?'<div class="muted small">'+esc(sec.instructions)+'</div>':"")+
      '</div>';
  }).join("");
  return '<main class="wrap">'+
  '<button type="button" class="btn small" data-action="nav" data-view="myExams" style="margin-bottom:12px">← '+esc(t("back"))+'</button>'+
  pageHead(e.title,e.subject+" · "+e.cls)+
  '<section class="card" style="max-width:820px"><h2>'+esc(t("examInstructions"))+'</h2>'+
    '<div class="answer-view" style="margin-bottom:14px">'+esc(e.instructions||"—")+'</div>'+
    sectionList+
    '<div class="meta" style="margin-bottom:14px">'+
      '<span>'+esc(fmtDate(e.date))+' · '+esc(fmtTime(e.start))+' – '+esc(fmtTime(e.end))+'</span>'+
      '<span>'+e.duration+' '+esc(t("minutes"))+'</span>'+
      '<span>'+esc(t("questionCount",{n:qCount(e)}))+'</span>'+
      '<span>'+esc(t("totalMarks"))+': '+totalMarks(e)+'</span>'+
      '<span>'+esc(t("passMarkShort"))+': '+e.pass+'%</span>'+
      '<span>'+esc(t("attemptInfo",{a:done+1,b:e.attempts}))+'</span></div>'+
    (e.fee>0?'<p style="margin-bottom:12px">'+paymentChip(e,ui.session.studentId)+
      ' <span class="strong">LKR '+esc(String(e.fee))+'</span></p>':"")+
    (locked?'<div class="warnbox">'+esc(t("lockedPaid"))+'</div>'+
      '<div class="rowactions" style="margin-bottom:14px">'+
      '<button type="button" class="btn primary" data-action="openPayExam" data-id="'+e.id+'">'+
      esc(t("payExam"))+'</button></div>':"")+
    (e.paperEnabled&&e.paperPdf?
      '<div class="rowactions" style="margin-bottom:14px">'+
      '<a class="btn" href="'+safeDataUrl(e.paperPdf.dataUrl,"file")+'" target="_blank" rel="noopener">'+
      esc(t("viewPaper"))+'</a></div>':"")+
    (e.attempts===1?'<div class="warnbox">'+esc(t("oneAttemptNote"))+'</div>':"")+
    '<div class="warnbox">'+esc(t("tabWarningNote"))+' '+esc(t("deterrentNote"))+'</div>'+
    ((e.accessCode||e.accessCodeRequired)&&!locked?
      '<label class="field" style="max-width:340px"><span>'+esc(t("enterAccessCode"))+'</span>'+
      '<input type="text" id="accessCodeInput" autocomplete="off" aria-label="'+
      esc(t("enterAccessCode"))+'"></label>':"")+
    errBox()+
    '<div class="rowactions">'+
    (locked?"":'<button type="button" class="btn primary" data-action="confirmStart">'+esc(t("startNow"))+'</button>')+
    '<button type="button" class="btn" data-action="nav" data-view="myExams">'+esc(t("cancel"))+'</button></div>'+
  '</section></main>';
}
function currentAttempt(){
  return DB.submissions.find(function(s){
    return s.examId===ui.examId&&s.studentId===ui.session.studentId&&s.status==="inprogress"; });
}
function viewTakeExam(){
  var e=examById(ui.examId), sub=currentAttempt();
  if(!e||!sub) return viewMyExams();
  var ordered=orderedQuestions(e,sub);
  if(ui.qIndex>=ordered.length) ui.qIndex=ordered.length-1;
  if(ui.qIndex<0) ui.qIndex=0;
  var q=ordered[ui.qIndex];
  var a=sub.answers[q.id]||{};
  var answeredCount=ordered.filter(function(x){return isAnswered(x,sub.answers[x.id]);}).length;
  var groups=groupedQuestions(e,sub);
  var palette=groups.map(function(g){
    var btns=g.questions.map(function(x){
      var i=ordered.indexOf(x);
      var cls="palbtn"+(isAnswered(x,sub.answers[x.id])?" answered":"")+
        (i===ui.qIndex?" current":"")+(sub.flags.indexOf(x.id)>-1?" flagged":"");
      return '<button type="button" class="'+cls+'" data-action="gotoQuestion" data-i="'+i+'" '+
        'aria-label="'+esc(t("questionOf",{a:i+1,b:ordered.length}))+'">'+(i+1)+'</button>';
    }).join("");
    return '<div class="palette-group">'+
      (g.section?'<div class="pg-title">'+esc(g.section.title)+
        (g.section.optional>0&&g.section.optional<g.questions.length?
          ' · '+esc(t("answerAny",{k:g.section.optional,n:g.questions.length})):"")+
        '</div>':"")+
      '<div class="palette">'+btns+'</div></div>';
  }).join("");
  var sec=q.sectionId?sectionById(e,q.sectionId):null;
  var secQuestions=sec?e.questions.filter(function(x){return x.sectionId===sec.id;}):[];
  var secAnswered=secQuestions.filter(function(x){
    return isAnswered(x,sub.answers[x.id]); }).length;
  var optionalWarn=(sec&&sec.optional>0&&sec.optional<secQuestions.length&&
    secAnswered>sec.optional)
    ? '<div class="warnbox">'+esc(t("optionalWarn",{k:sec.optional}))+'</div>' : "";
  var answerHtml="";
  if(q.type==="mcq"||q.type==="truefalse"){
    var order=optionOrderFor(sub,q);
    answerHtml=order.map(function(orig,di){
      return '<label class="opt'+(a.mcq===orig?" selected":"")+'">'+
        '<input type="radio" name="mcqAnswer" value="'+orig+'" data-change="mcqAnswer" aria-label="'+
        esc(String.fromCharCode(65+di)+". "+q.options[orig])+'" '+(a.mcq===orig?"checked":"")+'>'+
        '<span class="letter">'+String.fromCharCode(65+di)+'.</span><span>'+esc(q.options[orig])+'</span></label>';
    }).join("");
  }else if(q.type==="multi"){
    var order2=optionOrderFor(sub,q);
    var picks=a.multi||[];
    answerHtml='<p class="hint" style="margin-bottom:10px">'+esc(t("selectAllCorrect"))+
      ' '+esc(t("multiRule"))+'</p>'+
      order2.map(function(orig,di){
        var sel=picks.indexOf(orig)>-1;
        return '<label class="opt'+(sel?" selected":"")+'">'+
          '<input type="checkbox" name="multiAnswer" value="'+orig+'" data-change="multiAnswer" aria-label="'+
          esc(String.fromCharCode(65+di)+". "+q.options[orig])+'" '+(sel?"checked":"")+'>'+
          '<span class="letter">'+String.fromCharCode(65+di)+'.</span><span>'+esc(q.options[orig])+'</span></label>';
      }).join("");
  }else if(q.type==="fillblank"){
    answerHtml='<input type="text" data-input="structuredAnswer" value="'+esc(a.text||"")+
      '" placeholder="'+esc(t("typeAnswerHere"))+'" aria-label="'+esc(t("answer"))+'">';
  }else if(q.type==="matching"){
    var rights=uniqueValues(q.matchChoices||(q.pairs||[]).map(function(p){return p.right;}));
    /* keep duplicates possible: use all rights in given order, de-duplicated for the dropdown */
    answerHtml=(q.pairs||[]).map(function(p,i){
      var cur=a.match?a.match[i]:"";
      return '<div class="formgrid" style="align-items:end"><label class="field"><span>'+
        esc(p.left)+'</span>'+
        '<select data-change="matchAnswer" data-i="'+i+'" aria-label="'+esc(p.left)+'">'+
        '<option value="">'+esc(t("matchSelect"))+'</option>'+
        rights.map(function(r){
          return '<option value="'+esc(r)+'"'+(cur===r?" selected":"")+'>'+esc(r)+'</option>';
        }).join("")+'</select></label></div>';
    }).join("");
  }else if(q.type==="structured"){
    answerHtml='<textarea data-input="structuredAnswer" placeholder="'+esc(t("typeAnswerHere"))+
      '" aria-label="'+esc(t("answer"))+'">'+esc(a.text||"")+'</textarea>';
  }else{
    var files=answerFiles(a);
    var totalSize=files.reduce(function(x,f){return x+(f.size||0);},0);
    answerHtml='<div class="uploadbox">'+
      '<p class="strong">'+esc(t("uploadAnswer"))+'</p>'+
      '<p class="hint">'+esc(t("uploadHint"))+' '+esc(t("compressNote"))+'</p>'+
      (files.length?'<p class="strong" style="margin-top:8px">'+
        esc(t("pagesCount",{n:files.length,size:fmtSize(totalSize)}))+'</p>':"")+
      (files.length?'<div class="pagegrid">'+files.map(function(f,i){
        var isImg=(f.type||"").indexOf("image/")===0;
        return '<div class="pagecard"><p class="strong small">'+
          esc(t("pageLabel",{n:i+1}))+'</p>'+
          (isImg?'<img src="'+safeDataUrl(f.dataUrl,"image")+'" alt="'+esc(t("pageLabel",{n:i+1}))+'">':"")+
          '<p class="filemeta small">'+esc(f.name)+' · '+esc(fmtSize(f.size))+'</p>'+
          '<div class="rowactions">'+
          '<button type="button" class="btn small" data-action="movePage" data-dir="-1" data-i="'+i+'" '+(i===0?"disabled":"")+' aria-label="'+esc(t("moveUp"))+'">↑</button>'+
          '<button type="button" class="btn small" data-action="movePage" data-dir="1" data-i="'+i+'" '+(i===files.length-1?"disabled":"")+' aria-label="'+esc(t("moveDown"))+'">↓</button>'+
          '<label class="btn small" style="cursor:pointer">'+esc(t("replaceFile"))+
            '<input type="file" accept="image/*,.pdf,application/pdf" data-change="replacePage" data-i="'+i+'" class="hidden"></label>'+
          '<button type="button" class="btn small danger" data-action="removePage" data-i="'+i+'">'+esc(t("remove"))+'</button>'+
          '</div></div>';
      }).join("")+'</div>':"")+
      '<div class="rowactions" style="justify-content:center;margin-top:14px">'+
        '<label class="btn primary" style="cursor:pointer">'+esc(t("addPages"))+
          '<input type="file" accept="image/*,.pdf,application/pdf" multiple data-change="uploadAnswer" class="hidden"></label>'+
        '<label class="btn" style="cursor:pointer">'+esc(t("cameraCapture"))+
          '<input type="file" accept="image/*" capture="environment" data-change="uploadAnswer" class="hidden"></label>'+
      '</div>'+
      '<div id="uploadError"></div></div>';
  }
  var flagged=sub.flags.indexOf(q.id)>-1;
  var stu=studentById(ui.session.studentId);
  var watermark=(e.antiCheat&&e.antiCheat.watermark&&stu)?
    '<div class="watermark" aria-hidden="true"><span id="watermarkText">'+
    esc(stu.name)+' · '+esc(stu.index)+' · '+
    esc(new Date().toLocaleTimeString())+'</span></div>':"";
  return watermark+'<main class="wrap" style="padding-top:0">'+
  '<div class="exam-head"><div><div class="exam-title">'+esc(e.title)+'</div>'+
    '<div class="small exam-sub">'+esc(t("questionOf",{a:ui.qIndex+1,b:ordered.length}))+
    ' · <span id="progressText">'+esc(t("progress",{a:answeredCount,b:ordered.length}))+'</span></div></div>'+
    (e.paperEnabled&&e.paperPdf?
      '<a class="btn small" href="'+safeDataUrl(e.paperPdf.dataUrl,"file")+'" target="_blank" rel="noopener">'+
      esc(t("viewPaper"))+'</a>':"")+
    '<div style="text-align:center"><div class="small exam-sub">'+esc(t("timeLeft"))+'</div>'+
    '<div class="timer" id="timerText">--:--</div></div></div>'+
  '<div class="progress-track" style="margin-bottom:16px"><div class="progress-fill" id="progressFill" style="width:'+
    (ordered.length?Math.round(answeredCount/ordered.length*100):0)+'%"></div></div>'+
  '<div class="exam-layout"><section class="card">'+
    (sec?'<div class="section-head"><span class="st">'+esc(sec.title)+'</span>'+
      (sec.instructions?'<div class="muted small">'+esc(sec.instructions)+'</div>':"")+
      (sec.optional>0&&sec.optional<secQuestions.length?
        '<div class="muted small">'+esc(t("answerAny",{k:sec.optional,n:secQuestions.length}))+
        ' '+esc(t("bestCountNote",{k:sec.optional,n:secQuestions.length}))+'</div>':"")+
      '</div>':"")+
    optionalWarn+
    '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px">'+
      '<span class="strong">'+esc(t("questionOf",{a:ui.qIndex+1,b:ordered.length}))+'</span>'+
      typeChip(q)+'<span class="chip">'+q.marks+' '+esc(t("marks"))+'</span>'+
      (q.negative>0?'<span class="chip paid">−'+q.negative+'</span>':"")+
      (flagged?'<span class="chip flagged">'+esc(t("flagged"))+'</span>':"")+'</div>'+
    '<p class="qtext" style="margin-bottom:8px">'+esc(q.text)+'</p>'+
    (q.image&&safeDataUrl(q.image.dataUrl,"image")?'<img class="qimg" src="'+safeDataUrl(q.image.dataUrl,"image")+
      '" alt="'+esc(t("questionImage"))+'">':"")+
    (q.negative>0?'<p class="hint" style="margin-bottom:12px">'+
      esc(t("negativeNote",{n:q.negative}))+'</p>':"")+
    answerHtml+
    '<p class="hint" style="margin-top:12px">'+esc(t("autosaved"))+'</p>'+
    '<p class="hint" id="tabWarnText">'+esc(t("tabWarnings",{n:sub.tabWarnings||0}))+'</p>'+
    '<div class="exam-nav">'+
      '<button type="button" class="btn" data-action="prevQuestion" '+(ui.qIndex===0?"disabled":"")+'>← '+esc(t("previous"))+'</button>'+
      '<button type="button" class="btn" data-action="flagQuestion">'+(flagged?"★ ":"☆ ")+esc(t("flagReview"))+'</button>'+
      (ui.qIndex<ordered.length-1
        ? '<button type="button" class="btn primary" data-action="nextQuestion">'+esc(t("next"))+' →</button>'
        : '<button type="button" class="btn primary" data-action="askSubmit">'+esc(t("submitExam"))+'</button>')+
    '</div>'+
    '<div style="margin-top:14px;text-align:right"><button type="button" class="btn danger" data-action="askSubmit">'+esc(t("submitExam"))+'</button></div>'+
  '</section>'+
  '<aside class="card palette-card"><h3>'+esc(t("questions"))+'</h3>'+
    '<div id="palette">'+palette+'</div>'+
    '<div class="legend">'+
      '<span><span class="dot" style="background:var(--accent)"></span>'+esc(t("answered"))+'</span>'+
      '<span><span class="dot" style="background:#fff"></span>'+esc(t("unanswered"))+'</span>'+
      '<span><span class="dot" style="background:var(--amber);border-radius:50%"></span>'+esc(t("flagged"))+'</span>'+
      '<span><span class="dot" style="background:#fff;box-shadow:0 0 0 2px var(--ink)"></span>'+esc(t("current"))+'</span>'+
    '</div></aside></div></main>';
}
function remainingMs(){
  var e=examById(ui.examId), sub=currentAttempt();
  if(!e||!sub) return 0;
  return sub.startedAt+(e.duration+(sub.extraMinutes||0))*60000-Date.now();
}
function fmtClock(ms){
  if(ms<0)ms=0; var s=Math.floor(ms/1000);
  var h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60;
  function p(n){return String(n).padStart(2,"0");}
  return (h>0?h+":"+p(m):p(m))+":"+p(sec);
}
function startExamTimer(){
  function tick(){
    var el=document.getElementById("timerText");
    if(!el){ stopTimer(); return; }
    var ms=remainingMs();
    el.textContent=fmtClock(ms);           /* update ONLY the timer text node */
    var wm=document.getElementById("watermarkText");
    if(wm&&ui.session){ var stu=studentById(ui.session.studentId);
      if(stu) wm.textContent=stu.name+" · "+stu.index+" · "+
        new Date().toLocaleTimeString(); }
    el.classList.toggle("low",ms<=60000);
    if(ms<=0){ stopTimer(); finalizeSubmit(true); }
  }
  tick();
  timerInt=setInterval(tick,1000);
}
function updatePaletteAndProgress(){
  var e=examById(ui.examId), sub=currentAttempt();
  if(!e||!sub) return;
  var ordered=orderedQuestions(e,sub);
  var pal=document.getElementById("palette");
  if(pal){
    var btns=pal.querySelectorAll(".palbtn");
    [].forEach.call(btns,function(btn){
      var i=+btn.getAttribute("data-i"), x=ordered[i];
      if(!x) return;
      btn.classList.toggle("answered",isAnswered(x,sub.answers[x.id]));
      btn.classList.toggle("flagged",sub.flags.indexOf(x.id)>-1);
      btn.classList.toggle("current",i===ui.qIndex);
    });
  }
  var n=ordered.filter(function(x){return isAnswered(x,sub.answers[x.id]);}).length;
  var pt=document.getElementById("progressText");
  if(pt) pt.textContent=t("progress",{a:n,b:ordered.length});
  var pf=document.getElementById("progressFill");
  if(pf) pf.style.width=(ordered.length?Math.round(n/ordered.length*100):0)+"%";
}
function finalizeSubmit(auto){
  var e=examById(ui.examId), sub=currentAttempt();
  if(!e||!sub||sub._submitting) return;
  sub._submitting=true;
  closeModal();
  showBusy("submitting");
  setTimeout(function(){
    try{
      sub.status="submitted"; sub.submittedAt=Date.now();
      applyAutoMarks(e,sub);
      var allObjective=e.questions.every(function(q){return isObjective(q);});
      if(allObjective&&e.release==="immediate"){ sub.status="published"; recalcPoints(); checkBadges(sub.studentId); }
      delete sub._submitting;
      saveDB();
      toast(auto==="warnings"?t("autoSubmittedWarnings")
            :auto?t("timeUp"):t("submittedOk"));
      go("myResult",{subId:sub.id});
    }finally{ hideBusy(); }
  },90);
}
function viewMyResult(){
  var s=subById(ui.subId); if(!s) return viewMyExams();
  var e=examById(s.examId);
  var mc=mcqScore(e,s), tot=totalMarks(e);
  var head='<main class="wrap">'+
    '<button type="button" class="btn small" data-action="nav" data-view="myExams" style="margin-bottom:12px">← '+esc(t("back"))+'</button>'+
    pageHead(t("yourResult"),e.title)+
    '<p style="margin-bottom:14px">'+subStatusChip(s)+
    ' <span class="muted small">'+esc(t("submittedAt"))+': '+esc(fmtDateTime(s.submittedAt))+'</span></p>';
  if(s.status!=="published"){
    return head+'<section class="card" style="max-width:760px">'+
      '<div class="okbox">'+esc(t("submittedOk"))+'</div>'+
      (mc.max?'<p class="strong">'+esc(t("objectiveAuto"))+': '+mc.got+' / '+mc.max+'</p>':"")+
      '<p>'+esc(t("awaitingMarkingMsg"))+'</p>'+
      '<p class="muted">'+esc(t("notPublishedYet"))+'</p></section></main>';
  }
  var total=subTotal(e,s), pct=tot?Math.round(total/tot*100):0, rank=rankOf(e,s);
  var counted=countedQuestionIds(e,s);
  var breakdown=e.questions.map(function(q,i){
    var a=s.answers[q.id]||{}, m=s.marks&&s.marks[q.id]!=null?s.marks[q.id]:0;
    var ansHtml="";
    if(isObjective(q)){
      ansHtml='<div class="meta"><span>'+esc(t("yourAnswer"))+': '+
        esc(objectiveAnswerText(q,a))+'</span>'+
        '<span>'+esc(t("correctOption"))+': '+esc(objectiveCorrectText(q))+'</span></div>';
    }else if(q.type==="structured"){
      ansHtml='<div class="meta"><span>'+esc(t("yourAnswer"))+': '+
        esc(a.text&&a.text.trim()?a.text:t("noAnswer"))+'</span></div>';
    }else{
      ansHtml=filesView(a,e.showAnnotations&&s.annotations?s.annotations[q.id]:null,
        !!e.showAnnotations);
    }
    return '<div class="rowitem"><div class="rowmain"><span class="strong">'+(i+1)+'. '+esc(q.text)+'</span> '+typeChip(q)+
      ' <span class="chip '+(counted[q.id]?"pass":"flagged")+'">'+
        esc(counted[q.id]?t("countedNote"):t("notCountedNote"))+'</span>'+
      (q.image&&safeDataUrl(q.image.dataUrl,"image")?'<img class="thumb" src="'+safeDataUrl(q.image.dataUrl,"image")+
        '" alt="'+esc(t("questionImage"))+'">':"")+
      ansHtml+
      (e.modelReleased&&q.model?
        '<div class="answer-view" style="margin-top:8px"><span class="strong">'+
        esc(t("modelAnswer"))+':</span> '+esc(q.model)+'</div>':"")+
      '</div><span class="chip type">'+m+' / '+q.marks+'</span></div>';
  }).join("");
  return head+
  '<section class="card" style="max-width:760px"><div style="display:flex;flex-wrap:wrap;gap:22px;align-items:center">'+
    '<div><div class="bigscore">'+total+'<span class="muted" style="font-size:1.2rem"> / '+tot+'</span></div>'+
    '<div class="muted strong">'+esc(t("scoreLabel"))+'</div></div>'+
    '<div><div class="bigscore">'+pct+'%</div><div class="muted strong">'+esc(t("percentage"))+'</div></div>'+
    '<div><div class="bigscore">'+gradeOf(pct)+'</div><div class="muted strong">'+esc(t("grade"))+'</div></div>'+
    (rank?'<div><div class="bigscore">'+rank+'</div><div class="muted strong">'+esc(t("rank"))+'</div></div>':"")+
    '<span class="chip '+(pct>=e.pass?"pass":"fail")+'" style="font-size:.95rem;padding:6px 14px">'+
      esc(pct>=e.pass?t("pass"):t("fail"))+'</span></div>'+
    '<div class="rowactions" style="margin-top:14px">'+
      '<button type="button" class="btn" data-action="openLeaderboardExam" data-id="'+e.id+'">'+
      esc(t("leaderboard"))+'</button>'+
      '<button type="button" class="btn" data-action="nav" data-view="progress">'+
      esc(t("myProgress"))+'</button></div>'+
    (s.feedback?'<h3 style="margin-top:18px">'+esc(t("teacherFeedback"))+'</h3>'+
      '<div class="answer-view">'+esc(s.feedback)+'</div>':"")+
  '</section>'+
  '<section class="card" style="max-width:760px"><h2>'+esc(t("breakdown"))+'</h2>'+breakdown+'</section></main>';
}

/* ============ modal ============ */
var modalAction=null;
function openModal(html,onConfirm){
  modalAction=onConfirm||null;
  document.getElementById("modalRoot").innerHTML=
    '<div class="modal-back" data-action="modalBack"><div class="modal" role="dialog" aria-modal="true">'+html+'</div></div>';
}
function closeModal(){ modalAction=null; document.getElementById("modalRoot").innerHTML=""; }
function confirmModal(message,confirmLabel,onConfirm,danger){
  openModal('<p class="strong" style="font-size:1.05rem">'+esc(message)+'</p>'+
    '<div class="actions"><button type="button" class="btn" data-action="closeModal">'+esc(t("cancel"))+'</button>'+
    '<button type="button" class="btn '+(danger?"danger":"primary")+'" data-action="modalConfirm">'+
    esc(confirmLabel)+'</button></div>',onConfirm);
}

/* ============ PDF (canvas-rendered pages, real PDF file) ============ */
function leaderboardLines(){
  if(ui.lbScope==="season"){
    var season=seasonById(ui.lbSeasonId);
    var srows=season?seasonRows(season.id,{cls:ui.lbClass,batch:ui.lbBatch}):[];
    var slines=[
      {text:t("leaderboardTitle"),size:34,bold:true},
      {text:season?season.name:t("seasonLeaderboard"),size:26,bold:true},
      {text:t("generatedOn",{d:fmtDate(isoDay(0))}),size:19,muted:true},
      {text:t("tieRule"),size:17,muted:true},
      {text:"",size:14},
      {text:t("rank")+"   "+t("student")+" ("+t("indexNumber")+")   "+
        t("seasonPoints"),size:20,bold:true,rule:true}
    ];
    srows.forEach(function(r){
      slines.push({size:21,text:r.rank+".  "+r.student.name+" ("+
        r.student.index+")   "+r.points+" "+t("points")});
    });
    return slines;
  }
  var rows=leaderboardData(ui.lbScope,ui.lbExamId,
    {cls:ui.lbClass,batch:ui.lbBatch,subject:ui.lbSubject});
  var ex=examById(ui.lbExamId);
  var lines=[
    {text:t("leaderboardTitle"),size:34,bold:true},
    {text:ui.lbScope==="exam"&&ex?ex.title:t("overall"),size:26,bold:true},
    {text:t("generatedOn",{d:fmtDate(isoDay(0))}),size:19,muted:true},
    {text:t("tieRule"),size:17,muted:true},
    {text:"",size:14},
    {text:t("rank")+"   "+t("student")+" ("+t("indexNumber")+")   "+
      t("totalScore")+"   %   "+t("grade"),size:20,bold:true,rule:true}
  ];
  rows.forEach(function(r){
    lines.push({size:21,text:r.rank+".  "+r.student.name+" ("+r.student.index+")   "+
      r.marks+"/"+r.max+"   "+r.pct+"%   "+r.grade+
      (ui.lbScope==="overall"?"   "+r.exams+" "+t("exams"):"")});
  });
  return lines;
}
function reportLines(ex){
  if(ui.printKind==="leaderboard") return leaderboardLines();
  var rows=resultRows(ex), tot=totalMarks(ex);
  var pub=rows.filter(function(r){return r.rank!=null;});
  var highest=pub.length?subTotal(ex,pub[0].sub):null;
  var avg=pub.length?pub.reduce(function(a,r){return a+subTotal(ex,r.sub);},0)/pub.length:null;
  var lines=[
    {text:t("reportFor"),size:34,bold:true},
    {text:ex.title,size:26,bold:true},
    {text:(ex.subject||"")+" · "+(ex.cls||"")+" · "+fmtDate(ex.date),size:21},
    {text:t("totalMarks")+": "+tot+"   "+t("passMarkShort")+": "+ex.pass+"%"+
      (highest!=null?"   "+t("classHighest")+": "+highest+"   "+t("classAverage")+": "+avg.toFixed(1):""),size:21},
    {text:t("generatedOn",{d:fmtDate(isoDay(0))}),size:19,muted:true},
    {text:"",size:14},
    {text:t("rank")+"   "+t("student")+" ("+t("indexNumber")+")   "+t("totalScore")+"   %   "+t("grade")+"   "+t("resultStatus"),
     size:20,bold:true,rule:true}
  ];
  rows.forEach(function(r){
    var stu=studentById(r.sub.studentId); if(!stu) return;
    var isPub=r.sub.status==="published";
    var total=subTotal(ex,r.sub), pct=tot?Math.round(total/tot*100):0;
    lines.push({size:21,text:
      (r.rank?r.rank+".":"—")+"  "+stu.name+" ("+stu.index+")   "+
      (isPub?total+"/"+tot+"   "+pct+"%   "+gradeOf(pct)+"   "+t("statusPublished")
            :"—   "+t("awaitingChip"))});
  });
  return lines;
}
function makePdfBlob(ex){
  var lines=reportLines(ex);
  var W=1240,H=1754,M=90,perPage=34,pages=[];
  for(var p=0;p<lines.length;p+=perPage){
    var c=document.createElement("canvas"); c.width=W; c.height=H;
    var x=c.getContext("2d");
    x.fillStyle="#ffffff"; x.fillRect(0,0,W,H);
    x.fillStyle="#0e6e63"; x.fillRect(0,0,W,16);
    var y=M+30;
    lines.slice(p,p+perPage).forEach(function(ln){
      x.fillStyle=ln.muted?"#64748b":"#17222e";
      x.font=(ln.bold?"700 ":"400 ")+ln.size+"px system-ui,-apple-system,'Segoe UI','Noto Sans Tamil','Noto Sans Sinhala',sans-serif";
      var text=ln.text;
      while(text.length>4&&x.measureText(text).width>W-M*2) text=text.slice(0,-2);
      x.fillText(text,M,y);
      y+=ln.size+22;
      if(ln.rule){ x.strokeStyle="#dde4ec"; x.beginPath(); x.moveTo(M,y-14); x.lineTo(W-M,y-14); x.stroke(); y+=8; }
    });
    pages.push(c.toDataURL("image/jpeg",0.9));
  }
  /* assemble a minimal multi-page PDF with JPEG page images */
  function b64bytes(dataUrl){
    var bin=atob(dataUrl.split(",")[1]), arr=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++) arr[i]=bin.charCodeAt(i);
    return arr;
  }
  var enc=new TextEncoder(), chunks=[], offsets={}, pos=0, objNo=0;
  function push(data){ var b=typeof data==="string"?enc.encode(data):data; chunks.push(b); pos+=b.length; }
  function obj(body){ objNo++; offsets[objNo]=pos; push(objNo+" 0 obj\n"); 
    if(typeof body==="function") body(); else push(body); push("\nendobj\n"); return objNo; }
  push("%PDF-1.4\n");
  var catalogNo=1,pagesNo=2;
  var pageObjs=[],imageObjs=[],contentObjs=[];
  var next=3;
  pages.forEach(function(){ pageObjs.push(next++); contentObjs.push(next++); imageObjs.push(next++); });
  objNo=0;
  obj("<< /Type /Catalog /Pages "+pagesNo+" 0 R >>");
  obj("<< /Type /Pages /Kids ["+pageObjs.map(function(n){return n+" 0 R";}).join(" ")+
      "] /Count "+pages.length+" >>");
  pages.forEach(function(dataUrl,i){
    var img=b64bytes(dataUrl);
    obj("<< /Type /Page /Parent "+pagesNo+" 0 R /MediaBox [0 0 595 842] "+
        "/Resources << /XObject << /Im"+i+" "+imageObjs[i]+" 0 R >> >> "+
        "/Contents "+contentObjs[i]+" 0 R >>");
    var content="q 595 0 0 842 0 0 cm /Im"+i+" Do Q";
    obj("<< /Length "+content.length+" >>\nstream\n"+content+"\nendstream");
    obj(function(){
      push("<< /Type /XObject /Subtype /Image /Width "+W+" /Height "+H+
        " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+img.length+" >>\nstream\n");
      push(img); push("\nendstream");
    });
  });
  var xrefPos=pos, total=objNo+1;
  var xref="xref\n0 "+total+"\n0000000000 65535 f \n";
  for(var i=1;i<total;i++) xref+=String(offsets[i]).padStart(10,"0")+" 00000 n \n";
  push(xref+"trailer\n<< /Size "+total+" /Root "+catalogNo+" 0 R >>\nstartxref\n"+xrefPos+"\n%%EOF");
  return new Blob(chunks,{type:"application/pdf"});
}

/* ============ exports / imports ============ */
function exportResultsCsv(ex){
  var rows=resultRows(ex), tot=totalMarks(ex);
  var head=[t("rank"),t("student"),t("indexNumber"),t("gradeLabel"),t("batch"),
    t("district"),t("medium"),t("totalScore"),t("totalMarks"),
    t("percentage"),t("grade"),t("pass")+"/"+t("fail"),t("resultStatus")];
  var lines=[head.map(csvCell).join(",")];
  rows.forEach(function(r){
    var stu=studentById(r.sub.studentId); if(!stu) return;
    var isPub=r.sub.status==="published";
    var total=subTotal(ex,r.sub), pct=tot?Math.round(total/tot*100):0;
    lines.push([r.rank||"",stu.name,stu.index,gradeDisplay(stu.cls),
      batchDisplay(stu.batch),districtLabel(stu.district),
      mediumLabel(stu.medium),isPub?total:"",tot,isPub?pct+"%":"",isPub?gradeOf(pct):"",
      isPub?(pct>=ex.pass?t("pass"):t("fail")):"",
      isPub?t("statusPublished"):t("awaitingChip")].map(csvCell).join(","));
  });
  downloadBlob(new Blob(["\ufeff"+lines.join("\r\n")],{type:"text/csv;charset=utf-8"}),
    "results-"+ex.title.replace(/[^\w\- ]+/g,"").trim().replace(/\s+/g,"-")+".csv");
  toast(t("csvReady"));
}
function readFileAsText(file,cb){
  var r=new FileReader(); r.onload=function(){ cb(String(r.result||"")); }; r.readAsText(file);
}


/* ============ annotation drawing ============ */
function redrawAnnotation(key){
  var parts=key.split(":");
  var canvas=document.querySelector(
    'canvas.annot-canvas[data-qid="'+parts[0]+'"][data-page="'+parts[1]+'"]');
  if(!canvas) return;
  var ctx=canvas.getContext("2d");
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle="#d92d20"; ctx.lineWidth=6;
  ctx.lineCap="round"; ctx.lineJoin="round";
  (ui.annot[key]||[]).forEach(function(stroke){
    if(stroke.length<2){
      if(stroke.length===1){
        ctx.beginPath();
        ctx.arc(stroke[0][0]*canvas.width,stroke[0][1]*canvas.height,4,0,7);
        ctx.fillStyle="#d92d20"; ctx.fill();
      }
      return;
    }
    ctx.beginPath();
    ctx.moveTo(stroke[0][0]*canvas.width,stroke[0][1]*canvas.height);
    for(var i=1;i<stroke.length;i++)
      ctx.lineTo(stroke[i][0]*canvas.width,stroke[i][1]*canvas.height);
    ctx.stroke();
  });
}
function restoreAnnotationCanvas(key){
  redrawAnnotation(key);
}
var annotDrawing=null;
function annotPoint(ev,canvas){
  var r=canvas.getBoundingClientRect();
  return [Math.min(1,Math.max(0,(ev.clientX-r.left)/r.width)),
          Math.min(1,Math.max(0,(ev.clientY-r.top)/r.height))];
}


/* ============ v3 shell: icons + grouped menu + bottom nav ============ */
var ICON_PATHS={
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  exam:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/>',
  marking:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trophy:'<path d="M8 21h8M12 17v4"/><path d="M7 4h10v6a5 5 0 0 1-10 0z"/><path d="M7 6H4a2 2 0 0 0 2 4h1M17 6h3a2 2 0 0 1-2 4h-1"/>',
  more:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  monitor:'<path d="M2 12h4l3-8 4 16 3-8h6"/>',
  bank:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  blueprint:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  bell:'<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M10 21a2 2 0 0 0 4 0"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><path d="M16 5a3.5 3.5 0 0 1 0 6.6M17.5 15.3c2 .6 3.4 2.1 4 4.7"/>',
  usercheck:'<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20c.8-3.4 3.4-5 6.5-5 1.5 0 2.9.4 4 1.2"/><path d="m15.5 18 2 2 4-4.5"/>',
  wallet:'<path d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v2"/><path d="M3 7v11a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14.5" r="1" fill="currentColor"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  progress:'<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19"/>',
  results:'<path d="M8 6h13M8 12h13M8 18h13"/><path d="m3.5 6 1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  close:'<path d="M18 6 6 18M6 6l12 12"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  medal:'<circle cx="12" cy="14" r="5"/><path d="m9.5 9.8-2.8-7.3M14.5 9.8l2.8-7.3M7 2.5h10"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>'
};
function icon(name){
  return '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" '+
    'stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+
    (ICON_PATHS[name]||ICON_PATHS.more)+'</svg></span>';
}
function navBadges(){
  return {
    marking:DB.submissions.filter(function(s){return s.status==="submitted";}).length,
    registrations:DB.registrations.filter(function(r){return r.status==="pending";}).length,
    payments:DB.payments.filter(function(p){return p.status==="pending";}).length
  };
}
function navGroups(){
  var b=navBadges();
  if(ui.session.role==="admin"){
    return [
      {heading:"grpOverview",items:[
        {view:"dashboard",label:"dashboard",icon:"home"},
        {view:"timetable",label:"timetable",icon:"calendar"},
        {view:"monitor",label:"monitor",icon:"monitor"}]},
      {heading:"grpExams",items:[
        {view:"exams",label:"exams",icon:"exam"},
        {view:"dailyQuiz",label:"dailyQuiz",icon:"bolt"},
        {view:"bank",label:"questionBank",icon:"bank"},
        {view:"blueprint",label:"blueprint",icon:"blueprint"},
        {view:"notices",label:"notices",icon:"bell"}]},
      {heading:"grpStudents",items:[
        {view:"students",label:"students",icon:"users"},
        {view:"registrations",label:"registrations",icon:"usercheck",badge:b.registrations},
        {view:"payments",label:"paymentsMenu",icon:"wallet",badge:b.payments}]},
      {heading:"grpResults",items:[
        {view:"marking",label:"marking",icon:"marking",badge:b.marking},
        {view:"results",label:"results",icon:"results"},
        {view:"leaderboard",label:"leaderboard",icon:"trophy"},
        {view:"seasons",label:"seasons",icon:"medal"},
        {view:"analysis",label:"analysis",icon:"chart"},
        {view:"progress",label:"progressLbl",icon:"progress"}]},
      {heading:"grpSystem",items:[
        {view:"settings",label:"settings",icon:"settings"}]}
    ];
  }
  return [
    {heading:"grpMyLearning",items:[
      {view:"studentHome",label:"home",icon:"home"},
      {view:"myExams",label:"myExams",icon:"exam"},
      {view:"dailyQuiz",label:"dailyQuiz",icon:"bolt"},
      {view:"timetable",label:"timetable",icon:"calendar"}]},
    {heading:"grpResults",items:[
      {view:"rewards",label:"rewards",icon:"medal"},
      {view:"progress",label:"myProgress",icon:"progress"},
      {view:"leaderboard",label:"leaderboard",icon:"trophy"},
      {view:"studentModel",label:"modelAnswers",icon:"book"}]},
    {heading:"grpOverview",items:[
      {view:"studentNotices",label:"notices",icon:"bell"},
      {view:"settings",label:"settings",icon:"settings"}]}
  ];
}
function activeNavView(){
  var map={studentForm:"students",examForm:"exams",questions:"exams",
    questionForm:(ui.qContext==="bank"?"bank":ui.qContext==="quiz"?"dailyQuiz":"exams"),
    bankPicker:"exams",quizBankPicker:"dailyQuiz",dailyQuizForm:"dailyQuiz",
    quizTake:"dailyQuiz",quizResult:"dailyQuiz",
    importPreview:"exams",noticeForm:"notices",markingDetail:"marking",
    printReport:(ui.printKind==="leaderboard"?"leaderboard":"results"),
    instructions:"myExams",takeExam:"myExams",myResult:"myExams",payExam:"myExams",
    completeProfileForm:"studentHome"};
  return map[ui.view]||ui.view;
}
function bottomItems(){
  var b=navBadges();
  if(ui.session.role==="admin"){
    return [
      {view:"dashboard",label:"home",icon:"home"},
      {view:"exams",label:"exams",icon:"exam"},
      {view:"marking",label:"marking",icon:"marking",badge:b.marking,centre:true},
      {view:"leaderboard",label:"leaderboard",icon:"trophy"},
      {more:true,label:"more",icon:"more"}];
  }
  return [
    {view:"studentHome",label:"home",icon:"home"},
    {view:"myExams",label:"exams",icon:"exam"},
    {view:"dailyQuiz",label:"dailyQuiz",icon:"bolt",centre:true},
    {view:"leaderboard",label:"leaderboard",icon:"trophy"},
    {more:true,label:"more",icon:"more"}];
}
function sidebarHtml(){
  var active=activeNavView();
  var groups=navGroups().map(function(g){
    return '<div class="side-group"><div class="side-heading">'+esc(t(g.heading))+'</div>'+
      g.items.map(function(it){
        return '<button type="button" class="side-item'+(active===it.view?" active":"")+
          '" data-action="nav" data-view="'+it.view+'" title="'+esc(t(it.label))+'">'+
          icon(it.icon)+'<span class="lbl">'+esc(t(it.label))+'</span>'+
          (it.badge?'<span class="navbadge">'+it.badge+'</span>':"")+'</button>';
      }).join("")+'</div>';
  }).join("");
  return '<aside class="sidebar no-print" aria-label="'+esc(t("menu"))+'">'+
    '<div class="side-brand">'+brandWordmark("wordmark-side")+'<div class="side-platform">'+esc(platformName())+'</div></div>'+groups+'</aside>';
}
function bottomNavHtml(){
  var active=activeNavView();
  var items=bottomItems();
  var mainViews=items.filter(function(i){return i.view;}).map(function(i){return i.view;});
  var moreActive=ui.moreOpen||mainViews.indexOf(active)<0;
  return '<nav class="bottomnav no-print" aria-label="'+esc(t("menu"))+'">'+
    items.map(function(it){
      if(it.more){
        return '<button type="button" class="bn-item'+(moreActive?" active":"")+
          '" data-action="openMore" aria-haspopup="dialog">'+icon(it.icon)+
          '<span class="bn-lbl">'+esc(t(it.label))+'</span></button>';
      }
      return '<button type="button" class="bn-item'+(it.centre?" centre":"")+(active===it.view?" active":"")+
        '" data-action="nav" data-view="'+it.view+'">'+icon(it.icon)+
        '<span class="bn-lbl">'+esc(t(it.label))+'</span>'+
        (it.badge?'<span class="bn-badge">'+it.badge+'</span>':"")+'</button>';
    }).join("")+'</nav>';
}
function moreSheetHtml(){
  if(!ui.moreOpen) return "";
  var active=activeNavView();
  var groups=navGroups().map(function(g){
    return '<div class="more-group"><div class="more-heading">'+esc(t(g.heading))+'</div>'+
      '<div class="more-grid">'+g.items.map(function(it){
        return '<button type="button" class="more-item'+(active===it.view?" active":"")+
          '" data-action="nav" data-view="'+it.view+'">'+icon(it.icon)+
          '<span class="lbl">'+esc(t(it.label))+'</span>'+
          (it.badge?'<span class="navbadge">'+it.badge+'</span>':"")+'</button>';
      }).join("")+'</div></div>';
  }).join("");
  return '<div class="more-back no-print" data-action="moreBack"><div class="more-sheet" role="dialog" aria-modal="true" aria-label="'+esc(t("menu"))+'">'+
    '<div class="more-grip"></div><div class="more-head"><h2>'+esc(t("menu"))+'</h2>'+
    '<button type="button" class="iconbtn" data-action="closeMore" aria-label="'+esc(t("close"))+'">'+icon("close")+'</button></div>'+
    groups+'</div></div>';
}
function shellHtml(body){
  if(ui.view==="takeExam"||ui.view==="quizTake") return body;
  return topBar()+
    '<div class="shell'+(ui.sidebarCollapsed?" collapsed":"")+'">'+
    sidebarHtml()+'<div class="shell-main">'+body+'</div></div>'+
    bottomNavHtml()+moreSheetHtml();
}



/* ============ v3: exam clash detection ============ */
function examStudentIds(e){
  return DB.students.filter(function(st){return examTargetedTo(e,st);})
    .map(function(st){return st.id;});
}
function audienceOverlap(a,b){
  var aIds=examStudentIds(a), bIds=examStudentIds(b);
  if(aIds.length&&bIds.length)
    return aIds.some(function(id){return bIds.indexOf(id)>-1;});
  var aLabels=[].concat(a.targetClasses||[],a.targetBatches||[],a.cls?[a.cls]:[])
    .map(function(x){return String(x).toLowerCase();});
  var bLabels=[].concat(b.targetClasses||[],b.targetBatches||[],b.cls?[b.cls]:[])
    .map(function(x){return String(x).toLowerCase();});
  if(!aLabels.length||!bLabels.length) return true;
  return aLabels.some(function(x){return bLabels.indexOf(x)>-1;});
}
function findClashes(candidate,excludeId){
  if(!candidate||candidate.status!=="published") return [];
  return DB.exams.filter(function(e){
    if(e.id===excludeId||e.status!=="published") return false;
    if(e.date!==candidate.date) return false;
    if(!(candidate.start<e.end&&e.start<candidate.end)) return false;
    return audienceOverlap(candidate,e);
  });
}
function clashIds(){
  var ids={};
  DB.exams.forEach(function(e){
    findClashes(e,e.id).forEach(function(o){ ids[e.id]=true; ids[o.id]=true; });
  });
  return ids;
}

/* ============ v3: timetable (25) ============ */
function ttParseDate(iso){
  var p=String(iso||isoDay(0)).split("-");
  return new Date(+p[0],(+p[1]||1)-1,+p[2]||1);
}
function ttIso(d){
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+
    String(d.getDate()).padStart(2,"0");
}
function ttAddDays(iso,n){ var d=ttParseDate(iso); d.setDate(d.getDate()+n); return ttIso(d); }
function ttWeekStart(iso){
  var d=ttParseDate(iso); var dow=(d.getDay()+6)%7; d.setDate(d.getDate()-dow);
  return ttIso(d);
}
function ttDayName(iso,style){
  return ttParseDate(iso).toLocaleDateString(
    DB.lang==="ta"?"ta-LK":DB.lang==="si"?"si-LK":"en-GB",
    {weekday:style||"long",day:"numeric",month:"short"});
}
function examClassLabels(e){
  return uniqueValues([].concat(e.cls?[e.cls]:[],e.targetClasses||[]));
}
function examBatchLabels(e){
  var fromStudents=(e.targetStudentIds||[]).map(function(id){
    var st=studentById(id); return st?st.batch:""; });
  return uniqueValues([].concat(e.targetBatches||[],fromStudents));
}
function ttFilteredExams(){
  var admin=ui.session.role==="admin";
  var stu=admin?null:studentById(ui.session.studentId);
  return DB.exams.filter(function(e){
    if(!admin&&(e.status==="draft"||!examTargetedTo(e,stu))) return false;
    if(ui.ttSubject&&String(e.subject||"")!==ui.ttSubject) return false;
    if(ui.ttStatus&&examPhase(e)!==ui.ttStatus) return false;
    if(ui.ttClass){
      var cls=examClassLabels(e);
      if(cls.length&&!cls.some(function(c){
        return gradeMatches(c,ui.ttClass); })) return false;
    }
    if(ui.ttBatch){
      var bat=examBatchLabels(e);
      if(bat.length&&!bat.some(function(b){
        return batchMatches(b,ui.ttBatch); })) return false;
    }
    return true;
  }).sort(function(a,b){
    return (a.date+a.start).localeCompare(b.date+b.start);
  });
}
function ttCard(e,clashes){
  var admin=ui.session.role==="admin";
  var phase=examPhase(e);
  var titleAction=admin?'data-action="editExam" data-id="'+e.id+'"'
                       :'data-action="ttOpenExam" data-id="'+e.id+'"';
  var actions="";
  if(admin){
    actions='<button type="button" class="btn small primary" data-action="openQuestions" data-id="'+e.id+'">'+esc(t("manageQuestions"))+'</button>'+
      '<button type="button" class="btn small" data-action="editExam" data-id="'+e.id+'">'+esc(t("edit"))+'</button>'+
      '<button type="button" class="btn small" data-action="openMonitor" data-id="'+e.id+'">'+esc(t("monitor"))+'</button>';
  }else{
    var subs=mySubs(e.id);
    var inprog=subs.find(function(s){return s.status==="inprogress";});
    var done=subs.filter(function(s){return s.status!=="inprogress";});
    var latest=done.length?done[done.length-1]:null;
    var locked=e.fee>0&&paymentStatusFor(e,ui.session.studentId)!=="approved"&&!inprog&&!latest;
    if(inprog) actions='<button type="button" class="btn small primary" data-action="resumeExam" data-id="'+e.id+'">'+esc(t("resumeExam"))+'</button>';
    else if(locked) actions='<button type="button" class="btn small primary" data-action="openPayExam" data-id="'+e.id+'">'+esc(t("payExam"))+'</button>';
    else if(phase==="live"&&done.length<e.attempts)
      actions='<button type="button" class="btn small primary" data-action="openInstructions" data-id="'+e.id+'">'+esc(t("startExam"))+'</button>';
    else if(latest) actions='<button type="button" class="btn small" data-action="viewMyResult" data-id="'+latest.id+'">'+esc(t("viewResult"))+'</button>';
    else actions='<button type="button" class="btn small" data-action="ttOpenExam" data-id="'+e.id+'">'+esc(t("viewDetails"))+'</button>';
  }
  var countdown="";
  if(phase==="upcoming"){
    var startTs=examWindow(e).start;
    countdown='<span class="chip upcoming" data-tt-countdown="'+startTs+'">'+
      esc(t("startsInShort",{time:fmtCountdown(startTs-Date.now())}))+'</span>';
  }
  var audience=[].concat(examClassLabels(e),examBatchLabels(e),
    cleanTargetMediums(e.targetMediums).map(function(m){
      return mediumLabel(m); })).join(" · ");
  return '<article class="tt-card'+(phase==="live"?" live-card":"")+
    (clashes&&clashes[e.id]?" clash-card":"")+'">'+
    '<button type="button" class="tt-title" '+titleAction+'>'+esc(e.title)+'</button>'+
    '<div style="margin-top:7px;display:flex;flex-wrap:wrap;gap:6px">'+phaseChip(e)+
    ""+
    (clashes&&clashes[e.id]?'<span class="chip flagged">'+esc(t("clashBadge"))+'</span>':"")+
    countdown+
    (!admin?paymentChip(e,ui.session.studentId):"")+'</div>'+
    '<div class="tt-meta"><span>'+esc(fmtDate(e.date))+'</span>'+
    '<span>'+esc(fmtTime(e.start))+' – '+esc(fmtTime(e.end))+'</span>'+
    '<span>'+e.duration+' '+esc(t("minutes"))+'</span>'+
    (e.subject?'<span>'+esc(e.subject)+'</span>':"")+
    (audience?'<span>'+esc(audience)+'</span>':"")+
    '<span>'+esc(t("questionCount",{n:e.questions.length}))+'</span></div>'+
    '<div class="tt-actions">'+actions+'</div></article>';
}
function ttFilterBar(){
  var subjects=uniqueValues(DB.exams.map(function(e){return e.subject;}));
  var classes=uniqueValues([].concat(
    DB.students.map(function(s){return s.cls;}),
    DB.exams.reduce(function(a,e){return a.concat(examClassLabels(e));},[])));
  var batches=uniqueValues([].concat(
    DB.students.map(function(s){return s.batch;}),
    DB.exams.reduce(function(a,e){return a.concat(examBatchLabels(e));},[])));
  function sel(change,label,values,allLabel,cur,labels){
    return '<label class="field"><span>'+esc(label)+'</span>'+
      '<select data-change="'+change+'" aria-label="'+esc(label)+'">'+
      '<option value="">'+esc(allLabel)+'</option>'+
      values.map(function(v,i){
        return '<option value="'+esc(v)+'"'+(cur===v?" selected":"")+'>'+
          esc(labels?labels[i]:v)+'</option>';}).join("")+'</select></label>';
  }
  var seg='<div class="seg" role="group" aria-label="'+esc(t("viewWord"))+'">'+
    [["list","listView"],["week","weekView"],["month","monthView"]].map(function(o){
      return '<button type="button" class="segbtn'+(ui.ttView===o[0]?" active":"")+
        '" data-action="ttSetView" data-view="'+o[0]+'">'+esc(t(o[1]))+'</button>';
    }).join("")+'</div>';
  return '<div class="toolbar"><div class="group" style="flex:1 1 300px">'+seg+'</div></div>'+
    '<div class="filtergrid">'+
    sel("ttBatch",t("batch"),batches,t("allBatches"),ui.ttBatch)+
    sel("ttClass",t("gradeLabel"),classes,t("allGrades"),ui.ttClass,
        classes.map(function(v){
          return GRADES.indexOf(v)>-1?t("gradeLabel")+" "+v:v; }))+
    sel("ttSubject",t("subject"),subjects,t("allSubjects"),ui.ttSubject)+
    sel("ttStatus",t("status"),["live","upcoming","draft","closed"],
        t("allStatuses"),ui.ttStatus,
        [t("live"),t("upcoming"),t("draft"),t("closed")])+
    '</div>';
}
function ttPeriodNav(label){
  return '<div class="tt-nav" style="margin-bottom:14px">'+
    '<button type="button" class="btn small" data-action="ttPrev" aria-label="'+esc(t("prevPeriod"))+'">← <span class="tt-nav-lbl">'+esc(t("prevPeriod"))+'</span></button>'+
    '<span class="tt-period">'+esc(label)+'</span>'+
    '<button type="button" class="btn small" data-action="ttToday">'+esc(t("today"))+'</button>'+
    '<button type="button" class="btn small" data-action="ttNext" aria-label="'+esc(t("nextPeriod"))+'"><span class="tt-nav-lbl">'+esc(t("nextPeriod"))+'</span> →</button></div>';
}
function viewTimetable(){
  if(!ui.ttAnchor) ui.ttAnchor=isoDay(0);
  var exams=ttFilteredExams();
  var clashes=ui.session.role==="admin"?clashIds():{};
  var head='<main class="wrap">'+pageHead(t("timetable"),t("timetableSub"))+ttFilterBar();
  var body="";
  if(ui.ttView==="week"){
    var start=ttWeekStart(ui.ttAnchor);
    var days=[0,1,2,3,4,5,6].map(function(i){return ttAddDays(start,i);});
    var label=fmtDate(days[0])+" – "+fmtDate(days[6]);
    body=ttPeriodNav(label)+'<div class="tt-week">'+days.map(function(day){
      var list=exams.filter(function(e){return e.date===day;});
      return '<section class="tt-weekday'+(day===isoDay(0)?" today":"")+'"><h3>'+
        esc(ttDayName(day,"short"))+(day===isoDay(0)?' · '+esc(t("today")):"")+'</h3>'+
        (list.length?list.map(function(e){return ttCard(e,clashes);}).join("")
                    :'<p class="muted small">—</p>')+'</section>';
    }).join("")+'</div>';
  }else if(ui.ttView==="month"){
    var anchor=ttParseDate(ui.ttAnchor);
    var first=new Date(anchor.getFullYear(),anchor.getMonth(),1);
    var gridStart=ttWeekStart(ttIso(first));
    var label2=anchor.toLocaleDateString(
      DB.lang==="ta"?"ta-LK":DB.lang==="si"?"si-LK":"en-GB",
      {month:"long",year:"numeric"});
    var dows=[0,1,2,3,4,5,6].map(function(i){
      return '<div class="tt-dow">'+esc(ttParseDate(ttAddDays(gridStart,i))
        .toLocaleDateString(DB.lang==="ta"?"ta-LK":DB.lang==="si"?"si-LK":"en-GB",
          {weekday:"short"}))+'</div>';
    }).join("");
    var cells="";
    for(var i=0;i<42;i++){
      var day=ttAddDays(gridStart,i);
      var d=ttParseDate(day);
      var list=exams.filter(function(e){return e.date===day;});
      cells+='<div class="tt-cell'+(d.getMonth()!==anchor.getMonth()?" out":"")+
        (day===isoDay(0)?" today":"")+'"><div class="tt-date">'+d.getDate()+'</div>'+
        list.map(function(e){
          var phase=examPhase(e);
          var act=ui.session.role==="admin"
            ?'data-action="editExam" data-id="'+e.id+'"'
            :'data-action="ttOpenExam" data-id="'+e.id+'"';
          return '<button type="button" class="tt-chip '+phase+'-chip" '+act+'>'+
            esc(fmtTime(e.start))+' '+esc(e.title)+'</button>';
        }).join("")+'</div>';
    }
    body=ttPeriodNav(label2)+'<div class="tt-month">'+dows+cells+'</div>'+
      (exams.length?"":'<section class="card" style="margin-top:14px"><div class="empty"><div class="big">'+
        esc(t("noTimetable"))+'</div></div></section>');
  }else{
    if(!exams.length){
      body='<section class="card"><div class="empty"><div class="big">'+
        esc(t("noTimetable"))+'</div></div></section>';
    }else{
      var groups={},order=[];
      exams.forEach(function(e){
        if(!groups[e.date]){ groups[e.date]=[]; order.push(e.date); }
        groups[e.date].push(e);
      });
      body=order.map(function(day){
        return '<div class="tt-day-head"><h2>'+esc(ttDayName(day))+'</h2>'+
          '<span class="muted small">'+esc(fmtDate(day))+
          (day===isoDay(0)?' · '+esc(t("today")):"")+'</span></div>'+
          groups[day].map(function(e){return ttCard(e,clashes);}).join("");
      }).join("");
    }
  }
  return head+body+'</main>';
}
function startTimetableCountdown(){
  monitorInt=setInterval(function(){
    if(ui.view!=="timetable"){ stopMonitor(); return; }
    [].forEach.call(
      document.querySelectorAll("[data-tt-countdown]"),function(el){
        var ts=+el.getAttribute("data-tt-countdown");
        el.textContent=t("startsInShort",{time:fmtCountdown(ts-Date.now())});
      });
  },1000);
}

/* ============ v3: extra menu destination views ============ */
function viewRegistrations(){
  return '<main class="wrap">'+pageHead(t("registrations"),t("pendingRegistrations"))+
    '<section class="card">'+registrationRows()+'</section></main>';
}
function viewPayments(){
  return '<main class="wrap">'+pageHead(t("paymentsMenu"),t("pendingPayments"))+
    '<section class="card"><p class="hint">'+esc(t("paymentNote"))+'</p>'+
    paymentsQueueHtml()+'</section></main>';
}
function viewStudentNotices(){
  var stu=studentById(ui.session.studentId);
  var rows=DB.announcements
    .filter(function(a){return announcementVisibleTo(a,stu);})
    .sort(function(a,b){return (b.createdAt||0)-(a.createdAt||0);})
    .map(function(a){
      return '<div class="notice-card"><span class="strong">'+esc(a.title)+'</span> '+
        ""+
        '<p>'+esc(a.body)+'</p><p class="muted small">'+
        esc(fmtDateTime(a.createdAt))+'</p></div>';
    }).join("");
  return '<main class="wrap">'+pageHead(t("announcements"))+
    (rows||'<section class="card"><div class="empty"><div class="big">'+
      esc(t("noAnnouncements"))+'</div></div></section>')+'</main>';
}
function viewStudentModel(){
  var stuId=ui.session.studentId;
  var blocks=DB.exams.filter(function(e){return e.modelReleased;})
    .map(function(e){
      var sub=latestSubs(e.id).find(function(s){
        return s.studentId===stuId&&s.status==="published"; });
      if(!sub) return "";
      var qs=e.questions.filter(function(q){return q.model;});
      if(!qs.length) return "";
      return '<section class="card"><h2>'+esc(t("modelForExam",{title:e.title}))+'</h2>'+
        qs.map(function(q,i){
          return '<div class="rowitem"><div class="rowmain"><span class="strong">'+
            (i+1)+'. '+esc(q.text)+'</span> '+typeChip(q)+
            '<div class="answer-view" style="margin-top:8px"><span class="strong">'+
            esc(t("modelAnswer"))+':</span> '+esc(q.model)+'</div></div></div>';
        }).join("")+'</section>';
    }).join("");
  return '<main class="wrap">'+pageHead(t("modelAnswers"))+
    (blocks||'<section class="card"><div class="empty"><div class="big">'+
      esc(t("noModelAnswers"))+'</div></div></section>')+'</main>';
}
function viewCompleteProfile(){
  var stu=studentById(ui.session.studentId);
  if(!stu) return viewStudentHome();
  canonicalizePerson(stu);
  return '<main class="wrap">'+
    pageHead(t("completeProfile"),t("completeProfileSub"))+
    '<section class="card" style="max-width:640px">'+errBox()+
    '<p class="strong" style="margin-bottom:12px">'+esc(stu.name)+
    ' · '+esc(t("indexNumber"))+': '+esc(stu.index)+'</p>'+
    '<form data-form="completeProfileForm"><div class="formgrid">'+
    gradeField(stu.cls||"")+batchField(stu.batch||"")+
    districtField(stu.district||"")+mediumField(stu.medium||"")+
    '</div><div class="rowactions" style="margin-top:6px">'+
    '<button type="submit" class="btn primary">'+esc(t("save"))+'</button>'+
    '<button type="button" class="btn" data-action="nav" '+
    'data-view="studentHome">'+esc(t("doLater"))+'</button>'+
    '</div></form></section></main>';
}
function viewStudentHome(){
  var stu=studentById(ui.session.studentId);
  var visible=DB.exams.filter(function(e){
    return e.status!=="draft"&&examTargetedTo(e,stu); });
  var live=visible.filter(function(e){
    var subs=mySubs(e.id);
    return subs.some(function(s){return s.status==="inprogress";})||
      examPhase(e)==="live";
  });
  var upcoming=visible.filter(function(e){return examPhase(e)==="upcoming";})
    .sort(function(a,b){return examWindow(a).start-examWindow(b).start;});
  var next=upcoming[0];
  var season=activeSeason();
  var pts=season?studentSeasonPoints(stu.id,season.id):0;
  var st=streakInfo(stu.id);
  var earned=badgeProgress(stu.id).filter(function(b){return b.earned;});
  var rank=null;
  if(season&&(typeof GS==="undefined"||GS.leaderboardLoaded||
      !gsIsConnected())){
    var mine=seasonRows(season.id,{}).find(function(r){
      return r.student.id===stu.id; });
    if(mine) rank=mine.rank;
  }else if(typeof GS!=="undefined"&&GS.summary&&GS.summary.rank!=null){
    rank=GS.summary.rank;
  }
  var notices=DB.announcements
    .filter(function(a){return announcementVisibleTo(a,stu);})
    .sort(function(a,b){return (b.createdAt||0)-(a.createdAt||0);}).slice(0,2)
    .map(function(a){
      return '<div class="notice-card"><span class="strong">'+esc(a.title)+'</span> '+
        ""+
        '<p>'+esc(a.body)+'</p></div>';
    }).join("");
  function quick(view,label,icn){
    return '<button type="button" class="quickbtn" data-action="nav" data-view="'+view+'">'+
      icon(icn)+'<span>'+esc(t(label))+'</span></button>';
  }
  return '<main class="wrap">'+profileBannerHtml(stu)+
    '<div class="hero"><h1>'+esc(t("hello",{name:stu?stu.name:""}))+'</h1>'+
      '<p class="hero-sub">'+esc(t("studentHeroSub"))+
      (stu?' · '+esc(t("indexNumber"))+': '+esc(stu.index)+
        (stu.cls?' · '+esc(t("gradeLabel"))+' '+esc(gradeDisplay(stu.cls)):"")+
        (stu.batch?' · '+esc(t("batch"))+' '+esc(batchDisplay(stu.batch)):"")+
        (stu.district?' · '+esc(districtLabel(stu.district)):"")+
        (stu.medium?' · '+esc(mediumLabel(stu.medium)):""):"")+'</p>'+
      '<div class="hero-chips">'+
        '<button type="button" class="hero-chip" data-action="nav" data-view="rewards">'+
          icon("medal")+pts+' '+esc(t("seasonPoints"))+'</button>'+
        '<button type="button" class="hero-chip" data-action="nav" data-view="dailyQuiz">'+
          icon("flame")+esc(t("streak"))+': '+esc(t("streakDays",{n:st.current}))+'</button>'+
        '<button type="button" class="hero-chip" data-action="nav" data-view="leaderboard">'+
          icon("trophy")+esc(t("myRank"))+': '+(rank||"—")+'</button>'+
        '<button type="button" class="hero-chip" data-action="nav" data-view="rewards">'+
          icon("target")+esc(t("badgesEarnedCount",{n:earned.length}))+'</button>'+
      '</div></div>'+
    todayQuizCardHtml(stu)+
    notices+
    (next?'<div class="countdown-card"><span class="strong">'+esc(t("nextExam"))+': '+
      esc(next.title)+'</span><div class="meta"><span id="countdownTextHome">'+
      esc(t("startsInShort",{time:fmtCountdown(examWindow(next).start-Date.now())}))+'</span><span>'+
      esc(fmtDate(next.date))+' · '+esc(fmtTime(next.start))+' – '+
      esc(fmtTime(next.end))+'</span></div>'+
      '<div class="tt-actions"><button type="button" class="btn small primary" '+
      'data-action="nav" data-view="timetable">'+esc(t("viewTimetable"))+'</button></div></div>':"")+
    '<h2>'+esc(t("quickActions"))+'</h2><div class="quickgrid">'+
      quick("myExams","myExams","exam")+
      quick("dailyQuiz","dailyQuiz","bolt")+
      quick("timetable","timetable","calendar")+
      quick("leaderboard","leaderboard","trophy")+
      quick("rewards","rewards","medal")+
      quick("progress","myProgress","progress")+
    '</div>'+
    '<div class="dash-grid">'+
    '<section class="card"><h2>'+esc(t("availableNow"))+'</h2>'+
      (live.length?live.map(studentExamCard).join("")
                  :'<div class="empty">'+esc(t("noLive"))+'</div>')+'</section>'+
    '<div><section class="card"><h2>'+esc(t("upcoming"))+'</h2>'+
      (upcoming.length?upcoming.slice(0,3).map(studentExamCard).join("")
                      :'<div class="empty">'+esc(t("noUpcoming"))+'</div>')+'</section>'+
    (earned.length?'<section class="card"><div class="card-head"><h2>'+esc(t("myBadges"))+
      '</h2><button type="button" class="btn small" data-action="nav" data-view="rewards">'+
      esc(t("viewAll"))+'</button></div><div class="badgegrid">'+
      earned.slice(0,4).map(function(b){
        return '<div class="badge-card earned"><div class="badge-ic">'+
          icon(b.def.icon)+'</div><div class="bname">'+esc(t(b.def.name))+'</div></div>';
      }).join("")+'</div></section>':"")+
    '</div></div></main>';
}



/* ============ v3: paper blueprint generator (26) ============ */
function bpDefault(){
  return {name:"",subject:"",target:0,rules:[
    {topic:"",difficulty:"",type:"",count:1,marks:1}
  ]};
}
function bpState(){
  if(!ui.bp) ui.bp=bpDefault();
  if(!ui.bpPreview) ui.bpPreview=[];
  if(!ui.bpShortages) ui.bpShortages=[];
  return ui.bp;
}
function bpMatches(q,rule,subject){
  if(subject&&String(q.subject||"").toLowerCase()!==String(subject).toLowerCase())
    return false;
  if(rule.topic&&String(q.topic||"").toLowerCase()!==String(rule.topic).toLowerCase())
    return false;
  if(rule.difficulty&&q.difficulty!==rule.difficulty) return false;
  if(rule.type&&q.type!==rule.type) return false;
  return true;
}
function bpPool(rule,excludeIds){
  var bp=bpState();
  return DB.bank.filter(function(q){
    return bpMatches(q,rule,bp.subject)&&
      (!excludeIds||excludeIds.indexOf(q.id)<0);
  });
}
function bpTotals(){
  var bp=bpState(), questions=0, marks=0;
  bp.rules.forEach(function(r){
    var c=Math.max(0,+r.count||0), m=Math.max(0,+r.marks||0);
    questions+=c; marks+=c*m;
  });
  return {questions:questions,marks:Math.round(marks*100)/100,
          target:+bp.target||0};
}
function bpBalance(field){
  var bp=bpState(), tot=bpTotals(), map={};
  bp.rules.forEach(function(r){
    var key=r[field]||(field==="topic"?t("anyTopic"):t("anyDifficulty"));
    if(field==="difficulty"&&r[field]) key=t(r[field]);
    map[key]=(map[key]||0)+Math.max(0,+r.count||0)*Math.max(0,+r.marks||0);
  });
  return Object.keys(map).sort().map(function(k){
    return {label:k,marks:map[k],
      pct:tot.marks?Math.round(map[k]/tot.marks*100):0};
  });
}
function bpTotalsHtml(){
  var tot=bpTotals();
  var diff=Math.round((tot.marks-tot.target)*100)/100;
  var note=diff===0?t("exactTarget")
    :diff>0?t("overTarget",{n:diff}):t("underTarget",{n:Math.abs(diff)});
  var cls=diff===0?"ok":"warn";
  return '<div class="bp-totals">'+
    '<div class="bp-total"><div class="num">'+tot.questions+'</div><div class="lbl">'+
      esc(t("totalQuestions"))+'</div></div>'+
    '<div class="bp-total '+cls+'"><div class="num">'+tot.marks+'</div><div class="lbl">'+
      esc(t("plannedMarks"))+' / '+tot.target+'</div></div>'+
    '<div class="bp-total '+cls+'"><div class="num" style="font-size:1rem;padding-top:7px">'+
      esc(note)+'</div><div class="lbl">'+esc(t("targetMarks"))+'</div></div>'+
    '</div>'+
    '<div class="grid two">'+
    '<section class="card" style="margin:0"><h3>'+esc(t("topicBalance"))+'</h3>'+
      (bpBalance("topic").map(function(x){
        return barRow(x.label,x.pct,x.pct+"% ("+x.marks+")","blue");
      }).join("")||'<p class="muted">—</p>')+'</section>'+
    '<section class="card" style="margin:0"><h3>'+esc(t("difficultyBalance"))+'</h3>'+
      (bpBalance("difficulty").map(function(x){
        return barRow(x.label,x.pct,x.pct+"% ("+x.marks+")","amber");
      }).join("")||'<p class="muted">—</p>')+'</section>'+
    '</div>';
}
function bpRuleHtml(rule,i){
  var topics=uniqueValues(DB.bank.map(function(q){return q.topic;}));
  var types=["mcq","multi","truefalse","fillblank","matching","structured","upload"];
  var typeLabels=[t("mcqShort"),t("multiShort"),t("truefalseShort"),
    t("fillblankShort"),t("matchingShort"),t("structuredShort"),t("uploadShort")];
  function opts(values,labels,cur,anyLabel){
    return '<option value="">'+esc(anyLabel)+'</option>'+values.map(function(v,j){
      return '<option value="'+esc(v)+'"'+(cur===v?" selected":"")+'>'+
        esc(labels[j])+'</option>';}).join("");
  }
  var avail=bpPool(rule,null).length;
  return '<div class="bp-rule"><div class="bp-rule-head">'+
    '<span class="strong">'+esc(t("ruleLabel",{n:i+1}))+'</span>'+
    '<span class="chip type" data-bp-avail="'+i+'">'+esc(t("availableInBank",{n:avail}))+'</span>'+
    '<button type="button" class="btn small danger" data-action="bpRemoveRule" data-i="'+i+'">'+
      esc(t("remove"))+'</button></div>'+
    '<div class="bp-grid">'+
    '<label class="field"><span>'+esc(t("topic"))+'</span>'+
      '<input type="text" list="bpTopics" value="'+esc(rule.topic||"")+'" '+
      'data-input="bpRuleField" data-i="'+i+'" data-field="topic" '+
      'placeholder="'+esc(t("anyTopic"))+'" aria-label="'+esc(t("topic"))+'"></label>'+
    '<label class="field"><span>'+esc(t("difficulty"))+'</span>'+
      '<select data-change="bpRuleSelect" data-i="'+i+'" data-field="difficulty" '+
      'aria-label="'+esc(t("difficulty"))+'">'+
      opts(["easy","medium","hard"],[t("easy"),t("medium"),t("hard")],
        rule.difficulty,t("anyDifficulty"))+'</select></label>'+
    '<label class="field"><span>'+esc(t("questionType"))+'</span>'+
      '<select data-change="bpRuleSelect" data-i="'+i+'" data-field="type" '+
      'aria-label="'+esc(t("questionType"))+'">'+
      opts(types,typeLabels,rule.type,t("anyType"))+'</select></label>'+
    '<label class="field"><span>'+esc(t("countLbl"))+'</span>'+
      '<input type="number" min="0" max="100" value="'+(+rule.count||0)+'" '+
      'data-input="bpRuleField" data-i="'+i+'" data-field="count" '+
      'aria-label="'+esc(t("countLbl"))+'"></label>'+
    '<label class="field"><span>'+esc(t("marksEach"))+'</span>'+
      '<input type="number" min="0" step="0.5" value="'+(+rule.marks||0)+'" '+
      'data-input="bpRuleField" data-i="'+i+'" data-field="marks" '+
      'aria-label="'+esc(t("marksEach"))+'"></label>'+
    '<label class="field"><span>'+esc(t("ruleMarks"))+'</span>'+
      '<input type="text" readonly value="'+
      (Math.max(0,+rule.count||0)*Math.max(0,+rule.marks||0))+'" data-bp-rulemarks="'+i+'" '+
      'aria-label="'+esc(t("ruleMarks"))+'"></label>'+
    '</div></div>';
}
function bpPreviewHtml(){
  var bp=bpState();
  var shortages=ui.bpShortages||[];
  var shortHtml=shortages.length?
    '<div class="warnbox"><span class="strong">'+esc(t("shortageTitle"))+'</span>'+
    shortages.map(function(s){
      var rule=bp.rules[s.ruleIndex]||{};
      return '<div>'+esc(t("shortageLine",{
        topic:rule.topic||t("anyTopic"),
        difficulty:rule.difficulty?t(rule.difficulty):t("anyDifficulty"),
        type:rule.type||t("anyType"),need:s.need,have:s.have}))+'</div>';
    }).join("")+'<div class="hint">'+esc(t("shortageNote"))+'</div></div>':"";
  if(!ui.bpPreview.length){
    return shortHtml+'<div class="empty"><div class="big">'+esc(t("noPreview"))+'</div></div>';
  }
  var rows=ui.bpPreview.map(function(item,i){
    var q=DB.bank.find(function(x){return x.id===item.bankId;});
    if(!q) return "";
    return '<div class="bp-q"><div class="bp-q-main">'+
      '<span class="strong">'+(i+1)+'. '+esc(q.text)+'</span> '+typeChip(q)+
      ' <span class="chip">'+item.marks+' '+esc(t("marks"))+'</span> '+
      questionMetaChips(q)+
      ""+
      '<div class="meta"><span>'+esc(q.subject||"")+'</span>'+
      '<span>'+esc(t("selectedFromRule",{n:item.ruleIndex+1}))+'</span></div>'+
      questionDetailLine(q)+'</div>'+
      '<div class="bp-q-actions">'+
      '<button type="button" class="btn small" data-action="bpReplace" data-i="'+i+'">'+
        esc(t("replaceQuestion"))+'</button>'+
      '<button type="button" class="btn small danger" data-action="bpRemoveQ" data-i="'+i+'">'+
        esc(t("remove"))+'</button></div></div>';
  }).join("");
  var totalMarksSel=ui.bpPreview.reduce(function(a,x){return a+(+x.marks||0);},0);
  return shortHtml+
    '<p class="strong">'+esc(t("totalQuestions"))+': '+ui.bpPreview.length+
    ' · '+esc(t("totalMarks"))+': '+totalMarksSel+'</p>'+rows+
    '<div class="rowactions" style="margin-top:16px">'+
    '<button type="button" class="btn primary" data-action="bpSaveAsExam">'+
      esc(t("saveAsExam"))+'</button>'+
    '<button type="button" class="btn" data-action="bpAddExisting">'+
      esc(t("addToExisting"))+'</button></div>';
}
function viewBlueprint(){
  var bp=bpState();
  var subjects=uniqueValues(DB.bank.map(function(q){return q.subject;}));
  var topics=uniqueValues(DB.bank.map(function(q){return q.topic;}));
  return '<main class="wrap">'+pageHead(t("blueprintTitle"),t("blueprintSub"))+
  errBox()+
  '<section class="card"><div class="formgrid">'+
    '<label class="field"><span>'+esc(t("blueprintName"))+' *</span>'+
      '<input type="text" value="'+esc(bp.name)+'" data-input="bpField" data-field="name" '+
      'aria-label="'+esc(t("blueprintName"))+'"></label>'+
    '<label class="field"><span>'+esc(t("subject"))+'</span>'+
      '<input type="text" list="bpSubjects" value="'+esc(bp.subject)+'" '+
      'data-input="bpField" data-field="subject" aria-label="'+esc(t("subject"))+'"></label>'+
    '<label class="field"><span>'+esc(t("targetMarks"))+'</span>'+
      '<input type="number" min="0" step="1" value="'+(+bp.target||0)+'" '+
      'data-input="bpField" data-field="target" aria-label="'+esc(t("targetMarks"))+'"></label>'+
  '</div>'+
  '<datalist id="bpSubjects">'+subjects.map(function(s){
    return '<option value="'+esc(s)+'"></option>';}).join("")+'</datalist>'+
  '<datalist id="bpTopics">'+topics.map(function(s){
    return '<option value="'+esc(s)+'"></option>';}).join("")+'</datalist>'+
  '<h2 style="margin-top:8px">'+esc(t("blueprintRules"))+'</h2>'+
  bp.rules.map(bpRuleHtml).join("")+
  '<button type="button" class="btn" data-action="bpAddRule">'+esc(t("addRule"))+'</button>'+
  '<div id="bpTotals">'+bpTotalsHtml()+'</div>'+
  '<div class="rowactions" style="margin-top:16px">'+
    '<button type="button" class="btn primary" data-action="bpGenerate">'+
      esc(ui.bpPreview.length?t("regenerate"):t("generatePaper"))+'</button>'+
    '<button type="button" class="btn" data-action="nav" data-view="bank">'+
      esc(t("questionBank"))+' ('+DB.bank.length+')</button>'+
  '</div></section>'+
  '<section class="card"><h2>'+esc(t("previewPaper"))+'</h2>'+
    bpPreviewHtml()+'</section></main>';
}
function bpGeneratePaper(){
  var bp=bpState();
  var selected=[], shortages=[];
  bp.rules.forEach(function(rule,i){
    var need=Math.max(0,+rule.count||0);
    if(!need) return;
    var pool=bpPool(rule,selected.map(function(x){return x.bankId;}));
    var have=pool.length;
    var drawn=shuffleArr(pool).slice(0,need);
    drawn.forEach(function(q){
      selected.push({bankId:q.id,ruleIndex:i,marks:Math.max(0,+rule.marks||0)});
    });
    if(have<need) shortages.push({ruleIndex:i,need:need,have:have});
  });
  ui.bpPreview=selected;
  ui.bpShortages=shortages;
}
function bpCopyQuestions(sectionId){
  return ui.bpPreview.map(function(item){
    var q=DB.bank.find(function(x){return x.id===item.bankId;});
    if(!q) return null;
    var copy=JSON.parse(JSON.stringify(q));
    copy.id=uid(); copy.marks=item.marks; copy.sectionId=sectionId||"";
    return defaultQuestion(copy);
  }).filter(Boolean);
}
function bpRefreshTotals(){
  var el=document.getElementById("bpTotals");
  if(el) el.innerHTML=bpTotalsHtml();
  var bp=bpState();
  bp.rules.forEach(function(rule,i){
    var avail=document.querySelector('[data-bp-avail="'+i+'"]');
    if(avail) avail.textContent=t("availableInBank",{n:bpPool(rule,null).length});
    var rm=document.querySelector('[data-bp-rulemarks="'+i+'"]');
    if(rm) rm.value=Math.max(0,+rule.count||0)*Math.max(0,+rule.marks||0);
  });
}


/* ============ actions ============ */
var actions={
  bootRetry:function(el){
    var restore=setBtnBusy(el,"loading");
    if(bootRetryFn) bootRetryFn(restore); else restore();
  },
  bootContinue:function(){ if(bootContinueFn) bootContinueFn(); },
  setLang:function(el){ DB.lang=el.getAttribute("data-lang"); saveDB(true); render(); },
  loginTab:function(el){
    var tab=el.getAttribute("data-tab");
    if(ENTRY==="admin") tab="admin";
    if(ENTRY==="student"&&tab==="admin") tab="student";
    ui.loginTab=tab; ui.loginError=""; render();
  },
  nav:function(el){
    ui.moreOpen=false;
    var view=el.getAttribute("data-view");
    if(view==="studentModel"&&ui.session&&ui.session.role==="student"&&
       typeof gsEnsureExamQuestions==="function"&&gsIsConnected()&&GS.token){
      var needed=DB.exams.filter(function(e){
        return e.modelReleased&&qCount(e)&&
          !(e.questions&&e.questions.length)&&
          latestSubs(e.id).some(function(x){
            return x.studentId===ui.session.studentId&&
              x.status==="published"; });
      });
      if(needed.length){
        showBusy("loading");
        Promise.all(needed.map(function(e){
          return gsEnsureExamQuestions(e.id).catch(function(){});
        })).then(function(){ hideBusy(); go(view); });
        return;
      }
    }
    go(view);
  },
  logout:function(){
    var role=ui.session?ui.session.role:"student";
    ui.session=null; ui.view="login"; ui.loginError=""; ui.moreOpen=false;
    ui.loginTab=ENTRY==="student"?"student":ENTRY==="admin"?"admin":
      (role==="admin"?"admin":"student");
    render();
  },
  closeModal:function(){ closeModal(); },
  modalBack:function(el,ev){ if(ev.target===el) closeModal(); },
  modalConfirm:function(){ var fn=modalAction; closeModal(); if(fn) fn(); },

  newStudent:function(){ go("studentForm",{studentId:null}); },
  editStudent:function(el){ go("studentForm",{studentId:el.getAttribute("data-id")}); },
  deleteStudent:function(el){
    var id=el.getAttribute("data-id");
    confirmModal(t("confirmDeleteStudent"),t("yesDelete"),function(){
      DB.students=DB.students.filter(function(s){return s.id!==id;});
      DB.submissions=DB.submissions.filter(function(s){return s.studentId!==id;});
      DB.quizAttempts=(DB.quizAttempts||[]).filter(function(a){return a.studentId!==id;});
      DB.badgeAwards=(DB.badgeAwards||[]).filter(function(b){return b.studentId!==id;});
      recalcPoints();
      saveDB(); toast(t("deleted")); render();
    },true);
  },
  resetPin:function(el){
    var id=el.getAttribute("data-id"), stu=studentById(id);
    openModal('<h2>'+esc(t("resetPin"))+' — '+esc(stu?stu.name:"")+'</h2>'+
      '<form data-form="resetPinForm" data-id="'+id+'">'+
      '<label class="field"><span>'+esc(t("newPin"))+'</span>'+
      '<input type="text" name="pin" inputmode="numeric" required></label>'+
      '<span class="hint">'+esc(t("pinHint"))+'</span>'+
      '<div class="actions"><button type="button" class="btn" data-action="closeModal">'+esc(t("cancel"))+'</button>'+
      '<button type="submit" class="btn primary">'+esc(t("save"))+'</button></div></form>');
  },
  studentTemplate:function(){
    downloadBlob(new Blob(
      ["index,name,grade,batch,district,medium,school,city,phone,pin\r\n"],
      {type:"text/csv;charset=utf-8"}),"students-template.csv");
    toast(t("templateReady"));
  },

  newExam:function(){ ui.pendingPaper=undefined; go("examForm",{examId:null}); },
  editExam:function(el){ ui.pendingPaper=undefined;
    go("examForm",{examId:el.getAttribute("data-id")}); },
  duplicateExam:function(el){
    var e=examById(el.getAttribute("data-id")); if(!e) return;
    var copy=JSON.parse(JSON.stringify(e));
    copy.id=uid(); copy.status="draft";
    copy.title=e.title+" "+t("copySuffix");
    var secMap={};
    (copy.sections||[]).forEach(function(sec){
      var nid=uid(); secMap[sec.id]=nid; sec.id=nid; });
    copy.questions.forEach(function(q){ q.id=uid();
      if(q.sectionId&&secMap[q.sectionId]) q.sectionId=secMap[q.sectionId]; });
    DB.exams.push(copy); saveDB(); toast(t("saved")); render();
  },
  deleteExam:function(el){
    var id=el.getAttribute("data-id");
    confirmModal(t("confirmDeleteExam"),t("yesDelete"),function(){
      DB.exams=DB.exams.filter(function(e){return e.id!==id;});
      DB.submissions=DB.submissions.filter(function(s){return s.examId!==id;});
      saveDB(); toast(t("deleted")); render();
    },true);
  },
  openQuestions:function(el){ go("questions",{examId:el.getAttribute("data-id")}); },
  newQuestion:function(){ ui.pendingQImage=undefined;
    go("questionForm",{questionId:null,qContext:"exam"}); },
  editQuestion:function(el){ ui.pendingQImage=undefined;
    go("questionForm",{questionId:el.getAttribute("data-id"),qContext:"exam"}); },
  deleteQuestion:function(el){
    var qid=el.getAttribute("data-id"), e=examById(ui.examId);
    confirmModal(t("confirmDeleteQuestion"),t("yesDelete"),function(){
      e.questions=e.questions.filter(function(q){return q.id!==qid;});
      saveDB(); toast(t("deleted")); render();
    },true);
  },
  moveQuestion:function(el){
    var e=examById(ui.examId), qid=el.getAttribute("data-id"), dir=+el.getAttribute("data-dir");
    var i=e.questions.findIndex(function(q){return q.id===qid;});
    var j=i+dir; if(i<0||j<0||j>=e.questions.length) return;
    var tmp=e.questions[i]; e.questions[i]=e.questions[j]; e.questions[j]=tmp;
    saveDB(true); render();
  },
  addOption:function(el){
    var list=document.getElementById(el.getAttribute("data-target")||"optionList");
    if(!list) return;
    if(list.children.length>=6) return;
    var mode=list.id==="optionListMulti"?"check":"radio";
    var div=document.createElement("div");
    div.innerHTML=optionRow(list.children.length,"",mode==="check"?[]:-1,mode);
    list.appendChild(div.firstChild);
  },
  removeOption:function(el){
    var row=el.closest(".optrow"); if(!row) return;
    var list=row.parentElement;
    if(!list||list.children.length<=2) return;
    row.remove();
    [].forEach.call(list.children,function(r,i){
      var box=r.querySelector('input[type="radio"],input[type="checkbox"]');
      if(box) box.value=i;
      r.querySelector('input[type="text"]').placeholder=t("optionN",{n:i+1});
      r.querySelector(".strong").textContent=String.fromCharCode(65+i);
    });
  },
  addPair:function(){
    var list=document.getElementById("pairList"); if(!list) return;
    var div=document.createElement("div");
    div.innerHTML=pairRow(null); list.appendChild(div.firstChild);
  },
  removePair:function(el){
    var list=document.getElementById("pairList");
    if(!list||list.children.length<=2) return;
    el.closest(".pairrow").remove();
  },
  addRubric:function(){
    var list=document.getElementById("rubricList"); if(!list) return;
    var div=document.createElement("div");
    div.innerHTML=rubricRow(null); list.appendChild(div.firstChild);
  },
  removeRubric:function(el){ el.closest(".rubricrow").remove(); },
  addSection:function(){
    var list=document.getElementById("sectionList"); if(!list) return;
    var div=document.createElement("div");
    div.innerHTML=sectionRow(null); list.appendChild(div.firstChild);
  },
  removeSection:function(el){ el.closest(".section-row").remove(); },
  removeQImage:function(){
    ui.pendingQImage=null;
    var p=document.getElementById("qImagePreview");
    if(p) p.innerHTML="";
    var b=document.getElementById("removeQImageBtn");
    if(b) b.classList.add("hidden");
  },
  removePaper:function(){
    ui.pendingPaper=null;
    var p=document.getElementById("paperLabel");
    if(p) p.textContent="—";
    var b=document.getElementById("removePaperBtn");
    if(b) b.classList.add("hidden");
  },
  questionTemplate:function(){
    var tpl=[
      {type:"mcq",text:"",options:["",""],correct:0,marks:1,guide:"",model:"",
       topic:"",difficulty:"medium",negative:0},
      {type:"structured",text:"",marks:1,guide:"",model:""},
      {type:"upload",text:"",marks:1,guide:"",model:""}
    ];
    downloadBlob(new Blob([JSON.stringify(tpl,null,2)],{type:"application/json"}),"questions-template.json");
    toast(t("templateReady"));
  },

  openMarking:function(el){ ui.annot={}; ui.annotOpen={};
    go("markingDetail",{subId:el.getAttribute("data-id")}); },
  exportCsv:function(){ var ex=examById(ui.resultsExamId); if(ex) exportResultsCsv(ex); },
  printReport:function(){ ui.printKind="results"; go("printReport"); },
  printLeaderboard:function(){ if(ui.session.role!=="admin") return; ui.printKind="leaderboard"; go("printReport"); },
  exportLeaderboardCsv:function(){
    if(ui.session.role!=="admin") return;
    if(ui.lbScope==="season"){
      var season=seasonById(ui.lbSeasonId);
      var srows=season?seasonRows(season.id,{cls:ui.lbClass,batch:ui.lbBatch}):[];
      var shead=[t("rank"),t("student"),t("indexNumber"),t("gradeLabel"),t("batch"),
        t("district"),t("medium"),t("seasonPoints"),t("season")];
      var slines=[shead.map(csvCell).join(",")];
      srows.forEach(function(r){
        slines.push([r.rank,r.student.name,r.student.index,
          gradeDisplay(r.student.cls),batchDisplay(r.student.batch),
          districtLabel(r.student.district),mediumLabel(r.student.medium),
          r.points,season?season.name:""]
          .map(csvCell).join(","));
      });
      downloadBlob(new Blob(["\ufeff"+slines.join("\r\n")],
        {type:"text/csv;charset=utf-8"}),"season-leaderboard.csv");
      toast(t("csvReady")); return;
    }
    var rows=leaderboardData(ui.lbScope,ui.lbExamId,
      {cls:ui.lbClass,batch:ui.lbBatch,subject:ui.lbSubject});
    var head=[t("rank"),t("student"),t("indexNumber"),t("gradeLabel"),t("batch"),
      t("district"),t("medium"),t("totalScore"),t("totalMarks"),t("percentage"),t("grade"),t("exams")];
    var lines=[head.map(csvCell).join(",")];
    rows.forEach(function(r){
      lines.push([r.rank,r.student.name,r.student.index,
        gradeDisplay(r.student.cls),batchDisplay(r.student.batch),
        districtLabel(r.student.district),mediumLabel(r.student.medium),
        r.marks,r.max,r.pct+"%",r.grade,r.exams]
        .map(csvCell).join(","));
    });
    downloadBlob(new Blob(["\ufeff"+lines.join("\r\n")],
      {type:"text/csv;charset=utf-8"}),"leaderboard.csv");
    toast(t("csvReady"));
  },
  downloadPdf:function(){
    if(ui.printKind==="leaderboard"&&ui.session.role!=="admin") return;
    if(ui.printKind==="leaderboard"){
      downloadBlob(makePdfBlob(null),"leaderboard.pdf");
      toast(t("pdfReady")); return;
    }
    var ex=examById(ui.resultsExamId); if(!ex) return;
    downloadBlob(makePdfBlob(ex),
      "results-"+ex.title.replace(/[^\w\- ]+/g,"").trim().replace(/\s+/g,"-")+".pdf");
    toast(t("pdfReady"));
  },
  openPrintPage:function(){
    if(ui.printKind==="leaderboard"&&ui.session.role!=="admin") return;
    var ex=examById(ui.resultsExamId);
    if(ui.printKind!=="leaderboard"&&!ex) return;
    var w=null;
    try{ w=window.open("","_blank"); }catch(e){ w=null; }
    if(!w){ toast(t("printBlocked")); return; }
    w.document.write("<!doctype html><html lang=\""+DB.lang+"\"><head><meta charset=\"utf-8\">"+
      "<title>"+esc(t("reportFor"))+"</title><style>"+
      "body{font-family:system-ui,-apple-system,'Segoe UI','Noto Sans Tamil','Noto Sans Sinhala',sans-serif;margin:32px;color:#17222e}"+
      "table{width:100%;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #dde4ec;text-align:left}"+
      "th{background:#f0f4f8}.muted{color:#64748b}.small{font-size:.88rem}.strong{font-weight:700}"+
      "</style></head><body>"+
      (ui.printKind==="leaderboard"?leaderboardReportHtml():reportTableHtml(ex))+
      "<p><button style=\"min-height:44px;padding:8px 18px\" id=\"pb\">"+esc(t("printReport"))+"</button></p>"+
      "</body></html>");
    w.document.close();
    var pb=w.document.getElementById("pb");
    if(pb) pb.addEventListener("click",function(){ w.print(); });
  },
  clearData:function(){
    confirmModal(t("clearAllConfirm"),t("clearAllData"),function(){
      var lang=DB.lang;
      store.del(LEGACY_DB_KEY);
      DB=freshData(lang); normalizeDB(); saveDB(true);
      ui.session=null; ui.view="login"; ui.setupDraft=null;
      ui.loginTab=ENTRY==="student"?"student":"admin";
      toast(t("clearAllDone")); render();
    },true);
  },

  /* student */
  openInstructions:function(el){ go("instructions",{examId:el.getAttribute("data-id")}); },
  resumeExam:function(el){
    var examId=el.getAttribute("data-id");
    if(typeof gsEnsureExamQuestions==="function"){
      showBusy("loading");
      gsEnsureExamQuestions(examId).then(function(){
        hideBusy(); go("takeExam",{examId:examId,qIndex:0});
      }).catch(function(err){
        hideBusy(); toast((err&&err.message)||t("loadFailed"));
      });
      return;
    }
    go("takeExam",{examId:examId,qIndex:0});
  },
  viewMyResult:function(el){
    var subId=el.getAttribute("data-id");
    var sub=subById(subId);
    if(sub&&typeof gsEnsureExamQuestions==="function"){
      showBusy("loading");
      gsEnsureExamQuestions(sub.examId).then(function(){
        hideBusy(); go("myResult",{subId:subId});
      }).catch(function(){
        hideBusy(); go("myResult",{subId:subId});
      });
      return;
    }
    go("myResult",{subId:subId});
  },
  confirmStart:function(){
    var e=examById(ui.examId); if(!e) return;
    var stu=studentById(ui.session.studentId);
    if(!profileComplete(stu)){ go("completeProfileForm"); return; }
    if(!examTargetedTo(e,stu)){
      ui.formError=mediumTargetedTo(e.targetMediums,stu)
        ?t("examClosedMsg"):t("notForYourMedium");
      render(); return;
    }
    if(e.fee>0&&paymentStatusFor(e,ui.session.studentId)!=="approved"){
      go("payExam",{payExamId:e.id}); return; }
    if(e.accessCodeRequired&&typeof gsIsConnected==="function"&&gsIsConnected()&&
       ui._accessOk!==e.id){
      var gsInput=document.getElementById("accessCodeInput");
      var gsEntered=gsInput?gsInput.value.trim():"";
      gsApi("validateAccessCode",{examId:e.id,code:gsEntered}).then(function(){
        ui._accessOk=e.id; actions.confirmStart();
      }).catch(function(err){
        ui.formError=(err&&err.message)||t("wrongAccessCode"); render();
      });
      return;
    }
    if(e.accessCode){
      var input=document.getElementById("accessCodeInput");
      var entered=input?input.value.trim():"";
      if(entered!==e.accessCode){ ui.formError=t("wrongAccessCode"); render(); return; }
    }
    var phase=examPhase(e);
    if(phase==="upcoming"){ ui.formError=t("notYetOpen"); render(); return; }
    if(phase!=="live"){ ui.formError=t("examClosedMsg"); render(); return; }
    if(!qCount(e)){ ui.formError=t("noQuestions"); render(); return; }
    if(!(e.questions&&e.questions.length)&&
       typeof gsEnsureExamQuestions==="function"&&gsIsConnected()&&GS.token){
      showBusy("loading");
      gsEnsureExamQuestions(e.id).then(function(){
        hideBusy(); actions.confirmStart();
      }).catch(function(err){
        hideBusy();
        ui.formError=(err&&err.message)||t("loadFailed"); render();
      });
      return;
    }
    var subs=mySubs(e.id);
    if(subs.find(function(s){return s.status==="inprogress";})){ go("takeExam",{qIndex:0}); return; }
    var done=subs.filter(function(s){return s.status!=="inprogress";}).length;
    if(done>=e.attempts){ ui.formError=t("attemptsUsed"); render(); return; }
    var made=makeAttemptOrder(e);
    DB.submissions.push({id:uid(),examId:e.id,studentId:ui.session.studentId,
      attemptNo:done+1,answers:{},flags:[],marks:{},feedback:"",status:"inprogress",
      startedAt:Date.now(),submittedAt:null,tabWarnings:0,extraMinutes:0,
      order:made.order,optionOrder:made.optionOrder,annotations:{},rubricTicks:{}});
    saveDB();
    if(e.antiCheat&&e.antiCheat.fullscreen){
      try{
        var rootEl=document.documentElement;
        if(rootEl.requestFullscreen){
          var pr=rootEl.requestFullscreen();
          if(pr&&pr.catch) pr.catch(function(){});
        }
      }catch(err){}
    }
    go("takeExam",{qIndex:0});
  },
  gotoQuestion:function(el){ ui.qIndex=+el.getAttribute("data-i"); render(); },
  prevQuestion:function(){ ui.qIndex=Math.max(0,ui.qIndex-1); render(); },
  nextQuestion:function(){ ui.qIndex=ui.qIndex+1; render(); },
  flagQuestion:function(){
    var e=examById(ui.examId), sub=currentAttempt(); if(!e||!sub) return;
    var qid=orderedQuestions(e,sub)[ui.qIndex].id, i=sub.flags.indexOf(qid);
    if(i>-1) sub.flags.splice(i,1); else sub.flags.push(qid);
    saveDB(true); render();
  },
  removeUpload:function(){
    var e=examById(ui.examId), sub=currentAttempt(); if(!e||!sub) return;
    var qid=orderedQuestions(e,sub)[ui.qIndex].id;
    if(sub.answers[qid]){ delete sub.answers[qid].file; delete sub.answers[qid].files; }
    saveDB(true); render();
  },
  movePage:function(el){
    var e=examById(ui.examId), sub=currentAttempt(); if(!e||!sub) return;
    var qid=orderedQuestions(e,sub)[ui.qIndex].id;
    var a=sub.answers[qid]; if(!a||!a.files) return;
    var i=+el.getAttribute("data-i"), j=i+(+el.getAttribute("data-dir"));
    if(j<0||j>=a.files.length) return;
    var tmp=a.files[i]; a.files[i]=a.files[j]; a.files[j]=tmp;
    a.file=a.files[0];
    saveDB(true); render();
  },
  removePage:function(el){
    var e=examById(ui.examId), sub=currentAttempt(); if(!e||!sub) return;
    var qid=orderedQuestions(e,sub)[ui.qIndex].id;
    var a=sub.answers[qid]; if(!a||!a.files) return;
    a.files.splice(+el.getAttribute("data-i"),1);
    a.file=a.files[0]||undefined;
    if(!a.files.length){ delete a.files; delete a.file; }
    saveDB(true); render();
  },
  askSubmit:function(){
    var e=examById(ui.examId), sub=currentAttempt(); if(!e||!sub) return;
    var answered=e.questions.filter(function(x){return isAnswered(x,sub.answers[x.id]);}).length;
    var secWarn="";
    (e.sections||[]).forEach(function(sec){
      var qs=e.questions.filter(function(x){return x.sectionId===sec.id;});
      var n=qs.filter(function(x){return isAnswered(x,sub.answers[x.id]);}).length;
      if(sec.optional>0&&sec.optional<qs.length&&n>sec.optional)
        secWarn=" "+t("optionalWarn",{k:sec.optional});
    });
    confirmModal(t("submitConfirmTitle")+" "+
      t("submitConfirmBody",{a:answered,b:e.questions.length,u:e.questions.length-answered})+secWarn,
      t("confirmSubmit"),function(){ finalizeSubmit(false); });
  },

  /* ---- v2 actions ---- */
  studentProgress:function(el){
    go("progress",{progressStudentId:el.getAttribute("data-id")}); },
  approveReg:function(el){
    var r=DB.registrations.find(function(x){
      return x.id===el.getAttribute("data-id"); });
    if(!r||r.status!=="pending") return;
    canonicalizePerson(r);
    if(!validGradeBatchDistrictMedium(r.cls,r.batch,r.district,r.medium)){
      regEditModal(r,"approve"); return;
    }
    approveRegistration(r);
  },
  editReg:function(el){
    var r=DB.registrations.find(function(x){
      return x.id===el.getAttribute("data-id"); });
    if(!r||r.status!=="pending") return;
    canonicalizePerson(r);
    regEditModal(r,"edit");
  },
  rejectReg:function(el){
    var r=DB.registrations.find(function(x){
      return x.id===el.getAttribute("data-id"); });
    if(!r) return;
    confirmModal(t("reject")+" — "+r.name+"?",t("reject"),function(){
      r.status="rejected"; saveDB(); toast(t("deleted")); render();
    },true);
  },
  newBankQuestion:function(){ ui.pendingQImage=undefined;
    go("questionForm",{questionId:null,qContext:"bank"}); },
  editBankQuestion:function(el){ ui.pendingQImage=undefined;
    go("questionForm",{questionId:el.getAttribute("data-id"),qContext:"bank"}); },
  deleteBankQuestion:function(el){
    var id=el.getAttribute("data-id");
    confirmModal(t("confirmDeleteBank"),t("yesDelete"),function(){
      DB.bank=DB.bank.filter(function(q){return q.id!==id;});
      saveDB(); toast(t("deleted")); render();
    },true);
  },
  saveToBank:function(el){
    var e=examById(ui.examId); if(!e) return;
    var q=e.questions.find(function(x){
      return x.id===el.getAttribute("data-id"); });
    if(!q) return;
    var copy=JSON.parse(JSON.stringify(q));
    copy.id=uid(); copy.sectionId="";
    if(!copy.subject) copy.subject=e.subject||"";
    DB.bank.push(copy); saveDB(); toast(t("bankSaved"));
  },
  addBankToExam:function(el){
    var q=DB.bank.find(function(x){return x.id===el.getAttribute("data-id"); });
    if(!q||!DB.exams.length) return;
    openModal('<h2>'+esc(t("addToExam"))+'</h2>'+
      '<p>'+esc(q.text)+'</p>'+
      '<form data-form="addBankForm" data-id="'+q.id+'">'+
      '<label class="field"><span>'+esc(t("chooseExam"))+'</span>'+
      '<select name="examId" aria-label="'+esc(t("chooseExam"))+'">'+
      DB.exams.map(function(e){
        return '<option value="'+e.id+'">'+esc(e.title)+'</option>'; }).join("")+
      '</select></label>'+
      '<div class="actions"><button type="button" class="btn" data-action="closeModal">'+
      esc(t("cancel"))+'</button>'+
      '<button type="submit" class="btn primary">'+esc(t("addToExam"))+'</button>'+
      '</div></form>');
  },
  openBankPicker:function(){ go("bankPicker"); },
  addBankToCurrentExam:function(el){
    var e=examById(ui.examId); if(!e) return;
    var q=DB.bank.find(function(x){return x.id===el.getAttribute("data-id"); });
    if(!q) return;
    var copy=JSON.parse(JSON.stringify(q));
    copy.id=uid(); copy.sectionId="";
    e.questions.push(copy); saveDB(); toast(t("addedToExam"));
  },
  excelTemplate:function(){
    downloadBlob(makeXlsxBlob(IMPORT_TEMPLATE_ROWS),"questions-template.xlsx");
    toast(t("templateReady"));
  },
  csvTemplateQ:function(){
    var csv=IMPORT_TEMPLATE_ROWS.map(function(r){
      return r.map(csvCell).join(","); }).join("\r\n");
    downloadBlob(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}),
      "questions-template.csv");
    toast(t("templateReady"));
  },
  confirmImport:function(){
    var e=examById(ui.examId); if(!e||!ui.importRows) return;
    var valid=ui.importRows.filter(function(r){return r.question;});
    valid.forEach(function(r){ e.questions.push(r.question); });
    ui.importRows=null;
    saveDB(); toast(t("questionsImported",{n:valid.length}));
    go("questions",{examId:e.id});
  },
  openMonitor:function(el){
    go("monitor",{monitorExamId:el.getAttribute("data-id")}); },
  extendTime:function(el){
    var sub=subById(el.getAttribute("data-id")); if(!sub) return;
    sub.extraMinutes=(sub.extraMinutes||0)+10;
    saveDB(); toast(t("timeExtended"));
    var ex=examById(ui.monitorExamId), body=document.getElementById("monitorBody");
    if(body&&ex) body.innerHTML=monitorRowsHtml(ex);
  },
  reopenAttempt:function(el){
    var sub=subById(el.getAttribute("data-id")); if(!sub) return;
    confirmModal(t("confirmReopen"),t("reopenAttempt"),function(){
      sub.status="inprogress"; sub.submittedAt=null;
      sub.extraMinutes=(sub.extraMinutes||0)+10;
      /* restart the clock window so the student really gets the extra time */
      var ex=examById(sub.examId);
      if(ex) sub.startedAt=Date.now()-(ex.duration)*60000;
      saveDB(); toast(t("saved")); render();
    });
  },
  resetAttempt:function(el){
    var id=el.getAttribute("data-id");
    confirmModal(t("confirmResetAttempt"),t("resetAttempt"),function(){
      DB.submissions=DB.submissions.filter(function(x){return x.id!==id;});
      saveDB(); toast(t("deleted")); render();
    },true);
  },
  approvePayment:function(el){
    var p=DB.payments.find(function(x){
      return x.id===el.getAttribute("data-id"); });
    if(!p) return;
    p.status="approved"; saveDB(); toast(t("proofApproved")); render();
  },
  rejectPayment:function(el){
    var p=DB.payments.find(function(x){
      return x.id===el.getAttribute("data-id"); });
    if(!p) return;
    confirmModal(t("reject")+"?",t("reject"),function(){
      p.status="rejected"; saveDB(); toast(t("proofRejected")); render();
    },true);
  },
  openPayExam:function(el){
    var e=examById(el.getAttribute("data-id"));
    var stu=studentById(ui.session.studentId);
    if(e&&!mediumTargetedTo(e.targetMediums,stu)){
      toast(t("notForYourMedium")); return;
    }
    go("payExam",{payExamId:el.getAttribute("data-id")}); },
  toggleModel:function(el){
    var e=examById(el.getAttribute("data-id")); if(!e) return;
    e.modelReleased=!e.modelReleased; saveDB();
    toast(e.modelReleased?t("modelAnswersReleasedMsg"):t("saved")); render();
  },
  toggleLbExam:function(el){
    var e=examById(el.getAttribute("data-id")); if(!e) return;
    e.leaderboardVisible=!e.leaderboardVisible; saveDB(); render();
  },
  openAnalysis:function(el){
    go("analysis",{analysisExamId:el.getAttribute("data-id")}); },
  openLeaderboardExam:function(el){
    go("leaderboard",{lbScope:"exam",lbExamId:el.getAttribute("data-id")}); },
  newNotice:function(){ go("noticeForm",{noticeId:null}); },
  editNotice:function(el){
    go("noticeForm",{noticeId:el.getAttribute("data-id")}); },
  deleteNotice:function(el){
    var id=el.getAttribute("data-id");
    confirmModal(t("confirmDeleteAnnouncement"),t("yesDelete"),function(){
      DB.announcements=DB.announcements.filter(function(a){return a.id!==id;});
      saveDB(); toast(t("deleted")); render();
    },true);
  },
  copyWhatsapp:function(){
    var box=document.getElementById("waText");
    var text=box?box.value:"";
    function done(){ toast(t("copied")); }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done,function(){
        if(box){ box.select(); try{document.execCommand("copy");}catch(e){} done(); }
      });
    }else if(box){ box.select(); try{document.execCommand("copy");}catch(e){} done(); }
  },
  editComment:function(el){
    var c=DB.commentBank.find(function(x){
      return x.id===el.getAttribute("data-id"); });
    if(!c) return;
    openModal('<h2>'+esc(t("commentBank"))+'</h2>'+
      '<form data-form="commentEditForm" data-id="'+c.id+'">'+
      '<label class="field"><span>'+esc(t("commentText"))+'</span>'+
      '<input type="text" name="text" required value="'+esc(c.text)+'"></label>'+
      '<div class="actions"><button type="button" class="btn" data-action="closeModal">'+
      esc(t("cancel"))+'</button>'+
      '<button type="submit" class="btn primary">'+esc(t("save"))+'</button>'+
      '</div></form>');
  },
  deleteComment:function(el){
    var id=el.getAttribute("data-id");
    DB.commentBank=DB.commentBank.filter(function(c){return c.id!==id;});
    saveDB(); toast(t("deleted")); render();
  },
  insertComment:function(){
    var pick=document.getElementById("commentPick");
    var box=document.getElementById("feedbackBox");
    if(!pick||!box) return;
    box.value=(box.value?box.value.replace(/\s+$/,"")+" ":"")+pick.value;
    box.focus();
  },
  annotOpen:function(el){
    ui.annotOpen[el.getAttribute("data-key")]=true; render();
    restoreAnnotationCanvas(el.getAttribute("data-key"));
  },
  annotUndo:function(el){
    var key=el.getAttribute("data-key");
    if(ui.annot[key]) ui.annot[key].pop();
    redrawAnnotation(key);
  },
  annotClear:function(el){
    var key=el.getAttribute("data-key");
    ui.annot[key]=[]; redrawAnnotation(key);
  },
  annotSave:function(el){
    var qid=el.getAttribute("data-qid"), page=el.getAttribute("data-page");
    var key=qid+":"+page;
    var canvas=document.querySelector(
      'canvas.annot-canvas[data-qid="'+qid+'"][data-page="'+page+'"]');
    var sub=subById(ui.subId);
    if(!canvas||!sub) return;
    if(!sub.annotations) sub.annotations={};
    if(!sub.annotations[qid]) sub.annotations[qid]={};
    sub.annotations[qid][page]=canvas.toDataURL("image/png");
    if(saveDB()) toast(t("annotationSaved"));
    render();
  }

};

/* ============ forms ============ */
var forms={
  adminLogin:function(f){
    var pin=f.pin.value.trim();
    if(!DB.adminPin){ ui.loginError=t("setupRequired"); render(); return; }
    if(pin===DB.adminPin){ ui.adminLoginPin=""; ui.session={role:"admin"}; ui.loginError=""; go("dashboard"); }
    else { ui.loginError=t("invalidAdminPin"); render(); }
  },
  studentLogin:function(f){
    var idx=f.index.value.trim(), pin=f.pin.value.trim();
    ui.loginIndex=idx;
    var stu=DB.students.find(function(s){return s.index.toLowerCase()===idx.toLowerCase();});
    if(!stu){ ui.loginError=t("studentNotFound"); render(); return; }
    if(stu.pin!==pin){ ui.loginError=t("wrongStudentPin"); render(); return; }
    ui.studentLoginPin=""; ui.session={role:"student",studentId:stu.id};
    ui.loginError=""; go(studentLandingView(stu));
  },
  studentForm:function(f){
    var index=f.index.value.trim(), name=f.name.value.trim(), cls=f.cls.value;
    if(!index||!name){ ui.formError=t("fillAll"); render(); return; }
    if(!validGradeBatchDistrictMedium(cls,f.batch.value,f.district.value,
        f.medium.value)){
      ui.formError=t("chooseGradeBatchDistrict"); render(); return;
    }
    var dup=DB.students.some(function(s){
      return s.index.toLowerCase()===index.toLowerCase()&&s.id!==ui.studentId; });
    if(dup){ ui.formError=t("indexExists"); render(); return; }
    var extra={batch:f.batch.value,phone:f.phone.value.trim(),
      school:f.school.value.trim(),district:f.district.value,
      medium:f.medium.value,city:f.city.value.trim()};
    if(ui.studentId){
      var s=studentById(ui.studentId); s.index=index; s.name=name; s.cls=cls;
      Object.assign(s,extra);
    }else{
      var pin=f.pin.value.trim();
      if(!/^\d{4,8}$/.test(pin)){ ui.formError=t("studentPinInvalid"); render(); return; }
      var rec={id:uid(),index:index,name:name,cls:cls,pin:pin};
      Object.assign(rec,extra);
      DB.students.push(rec);
    }
    saveDB(); toast(t("saved")); go("students");
  },
  resetPinForm:function(f){
    var stu=studentById(f.getAttribute("data-id"));
    var pin=f.pin.value.trim(); if(!stu) return;
    if(!/^\d{4,8}$/.test(pin)){ toast(t("studentPinInvalid")); return; }
    stu.pin=pin; saveDB(); closeModal(); toast(t("saved")); render();
  },
  examForm:function(f){
    var title=f.title.value.trim(), date=f.date.value, start=f.start.value, end=f.end.value;
    var duration=+f.duration.value;
    if(!title||!date||!start||!end||!duration){ ui.formError=t("fillAll"); render(); return; }
    if(end<=start){ ui.formError=t("endAfterStart"); render(); return; }
    function csvList(v){ return v.split(",").map(function(x){return x.trim();})
      .filter(Boolean); }
    var sections=[];
    [].forEach.call(
      f.querySelectorAll(".section-row"),function(row){
        var tEl=row.querySelector('input[name="sectionTitle"]');
        var title2=tEl?tEl.value.trim():"";
        if(!title2) return;
        var idEl=row.querySelector('input[name="sectionId"]');
        var optEl=row.querySelector('input[name="sectionOptional"]');
        var insEl=row.querySelector('input[name="sectionInstructions"]');
        sections.push({id:(idEl&&idEl.value)||uid(),title:title2,
          instructions:insEl?insEl.value.trim():"",
          optional:Math.max(0,+optEl.value||0)});
      });
    var targetStudentIds=[].map.call(
      f.querySelectorAll('input[name="targetStudent"]:checked'),
      function(x){return x.value;});
    var data={title:title,subject:f.subject.value.trim(),cls:f.cls.value.trim(),date:date,
      start:start,end:end,duration:duration,pass:Math.min(100,Math.max(0,+f.pass.value||0)),
      attempts:Math.max(1,+f.attempts.value||1),status:f.status.value,release:f.release.value,
      instructions:f.instructions.value,sections:sections,
      accessCode:f.accessCode.value.trim(),
      targetClasses:csvList(f.targetClasses.value),
      targetBatches:csvList(f.targetBatches.value),
      targetStudentIds:targetStudentIds,
      targetMediums:readTargetMediums(f),
      shuffleQuestions:!!f.shuffleQuestions.checked,
      shuffleOptions:!!f.shuffleOptions.checked,
      antiCheat:{fullscreen:!!f.acFullscreen.checked,
        blockCopy:!!f.acBlockCopy.checked,
        watermark:!!f.acWatermark.checked,
        autoSubmitWarnings:Math.max(0,+f.acAutoSubmit.value||0)},
      fee:Math.max(0,+f.fee.value||0),
      paymentInstructions:f.paymentInstructions.value,
      paperEnabled:!!f.paperEnabled.checked,
      modelReleased:!!f.modelReleased.checked,
      leaderboardVisible:!!f.leaderboardVisible.checked,
      showAnnotations:!!f.showAnnotations.checked};
    var clashes=findClashes(data,ui.examId);
    if(clashes.length&&!ui.clashOk){
      openModal('<h2>'+esc(t("clashTitle"))+'</h2>'+
        '<div class="warnbox">'+esc(t("clashBody"))+
        clashes.map(function(c){
          return '<div class="strong" style="margin-top:7px">'+
            esc(t("clashLine",{title:c.title,date:fmtDate(c.date),
              start:fmtTime(c.start),end:fmtTime(c.end)}))+'</div>';
        }).join("")+'</div>'+
        '<div class="actions"><button type="button" class="btn" data-action="closeModal">'+
        esc(t("goBack"))+'</button>'+
        '<button type="button" class="btn primary" data-action="modalConfirm">'+
        esc(t("saveAnyway"))+'</button></div>',
        function(){ ui.clashOk=true; forms.examForm(f); });
      return;
    }
    ui.clashOk=false;
    var exam;
    if(ui.examId){ exam=examById(ui.examId); Object.assign(exam,data); }
    else { data.id=uid(); data.questions=[]; DB.exams.push(data); exam=data; }
    if(ui.pendingPaper!==undefined){
      if(ui.pendingPaper) exam.paperPdf=ui.pendingPaper;
      else delete exam.paperPdf;
      ui.pendingPaper=undefined;
    }
    /* drop section links that no longer exist */
    var secIds=sections.map(function(x){return x.id;});
    exam.questions.forEach(function(q){
      if(q.sectionId&&secIds.indexOf(q.sectionId)<0) q.sectionId="";
    });
    if(!saveDB()){ ui.formError=t("storageFull"); render(); return; }
    toast(t("examSaved")); go("exams");
  },
  questionForm:function(f){
    var inBank=ui.qContext==="bank";
    var inQuiz=ui.qContext==="quiz";
    var quiz=inQuiz?quizById(ui.quizId):null;
    var e=(inBank||inQuiz)?null:examById(ui.examId);
    var type=f.type.value, text=f.text.value.trim(), marks=+f.marks.value;
    if(!text){ ui.formError=t("fillAll"); render(); return; }
    if(!(marks>0)){ ui.formError=t("marksPositive"); render(); return; }
    var existing=ui.questionId
      ? (inBank?DB.bank.find(function(x){return x.id===ui.questionId;})
         :inQuiz?(quiz?quiz.questions.find(function(x){return x.id===ui.questionId;}):null)
               :e.questions.find(function(x){return x.id===ui.questionId;}))
      : null;
    var q={id:ui.questionId||uid(),type:type,text:text,marks:marks,
      options:[],correct:-1,correctMulti:[],accepted:[],pairs:[],
      guide:f.guide?f.guide.value.trim():"",
      model:f.model?f.model.value.trim():"",
      subject:f.subject.value.trim(),topic:f.topic.value.trim(),
      difficulty:f.difficulty.value,
      negative:isObjective({type:type})?Math.max(0,+f.negative.value||0):0,
      sectionId:(f.sectionId?f.sectionId.value:""),
      rubric:[],image:existing?existing.image:undefined};
    if(ui.pendingQImage!==undefined){
      if(ui.pendingQImage) q.image=ui.pendingQImage;
      else delete q.image;
    }
    function optionValues(name){
      return [].map.call(
        f.querySelectorAll('input[name="'+name+'"]'),
        function(i){return i.value.trim();});
    }
    if(type==="mcq"){
      var opts=optionValues("option");
      var checked=f.querySelector('input[name="correct"]:checked');
      var filled=opts.filter(Boolean);
      if(filled.length<2){ ui.formError=t("needTwoOptions"); render(); return; }
      if(!checked||!opts[+checked.value]){ ui.formError=t("pickCorrect"); render(); return; }
      var correctText=opts[+checked.value];
      q.options=filled; q.correct=filled.indexOf(correctText); q.guide="";
    }else if(type==="multi"){
      var mopts=optionValues("optionMulti");
      var mfilled=mopts.filter(Boolean);
      if(mfilled.length<2){ ui.formError=t("needTwoOptions"); render(); return; }
      var picks=[].map.call(
        f.querySelectorAll('input[name="correctMulti"]:checked'),
        function(x){return mopts[+x.value];}).filter(Boolean);
      if(!picks.length){ ui.formError=t("needCorrectMulti"); render(); return; }
      q.options=mfilled;
      q.correctMulti=picks.map(function(p){return mfilled.indexOf(p);});
      q.guide="";
    }else if(type==="truefalse"){
      var tf=f.querySelector('input[name="correctTf"]:checked');
      if(!tf){ ui.formError=t("pickCorrect"); render(); return; }
      q.options=[t("trueWord"),t("falseWord")];
      q.correct=+tf.value; q.guide="";
    }else if(type==="fillblank"){
      q.accepted=f.accepted.value.split(/\n/)
        .map(function(x){return x.trim();}).filter(Boolean);
      if(!q.accepted.length){ ui.formError=t("needAccepted"); render(); return; }
      q.guide="";
    }else if(type==="matching"){
      var lefts=optionValues("pairLeft"), rights=optionValues("pairRight");
      q.pairs=lefts.map(function(l,i){return {left:l,right:rights[i]||""};})
        .filter(function(p){return p.left&&p.right;});
      if(q.pairs.length<2){ ui.formError=t("needPairs"); render(); return; }
      q.guide="";
    }
    if(type==="structured"||type==="upload"){
      var labels=optionValues("rubricLabel"), points=optionValues("rubricPoints");
      q.rubric=labels.map(function(l,i){
        return {label:l,points:+points[i]||0}; })
        .filter(function(r){return r.label&&r.points>0;});
    }
    ui.pendingQImage=undefined;
    if(inQuiz){
      if(!quiz) return;
      q.negative=0; q.sectionId="";
      if(ui.questionId){
        var qi=quiz.questions.findIndex(function(x){return x.id===ui.questionId;});
        if(qi>-1) quiz.questions[qi]=q; else quiz.questions.push(q);
      }else quiz.questions.push(q);
      recalcPoints();
      if(!saveDB()){ ui.formError=t("storageFull"); render(); return; }
      toast(t("questionSaved")); go("dailyQuizForm",{quizId:quiz.id});
    }else if(inBank){
      if(ui.questionId){
        var bi=DB.bank.findIndex(function(x){return x.id===ui.questionId;});
        DB.bank[bi]=q;
      }else DB.bank.push(q);
      if(!saveDB()){ ui.formError=t("storageFull"); render(); return; }
      toast(t("questionSaved")); go("bank");
    }else{
      if(ui.questionId){
        var i=e.questions.findIndex(function(x){return x.id===ui.questionId;});
        e.questions[i]=q;
      }else e.questions.push(q);
      if(!saveDB()){ ui.formError=t("storageFull"); render(); return; }
      toast(t("questionSaved")); go("questions",{examId:e.id});
    }
  },
  markingForm:function(f,ev){
    var s=subById(ui.subId), ex=examById(s.examId);
    var intent=(ev.submitter&&ev.submitter.getAttribute("data-intent"))||"draft";
    if(!s.marks) s.marks={};
    if(!s.rubricTicks) s.rubricTicks={};
    applyAutoMarks(ex,s);
    var missing=false;
    ex.questions.forEach(function(q){
      if(isObjective(q)) return;
      var ticks=[].map.call(
        f.querySelectorAll('input[name="rubric_'+q.id+'"]:checked'),
        function(x){return +x.value;});
      s.rubricTicks[q.id]=ticks;
      var input=f.querySelector('input[name="mark_'+q.id+'"]');
      var v=input?input.value.trim():"";
      if(v===""){
        delete s.marks[q.id];
        /* Optional-section questions the student did not answer
           do not block publishing. */
        var sec=q.sectionId?sectionById(ex,q.sectionId):null;
        var secQs=sec?ex.questions.filter(function(x){
          return x.sectionId===sec.id; }):[];
        var isOptional=sec&&sec.optional>0&&sec.optional<secQs.length;
        if(!isOptional||isAnswered(q,s.answers[q.id])) missing=true;
      }
      else s.marks[q.id]=Math.min(+q.marks,Math.max(0,+v||0));
    });
    s.feedback=f.feedback.value;
    if(intent==="publish"){
      if(missing){ saveDB(true); ui.formError=t("enterAllMarks"); render(); return; }
      s.status="published"; recalcPoints(); checkBadges(s.studentId); saveDB(); toast(t("resultPublished")); go("marking");
    }else{
      saveDB(); toast(t("markingSaved")); render();
    }
  },
  changeAdminPin:function(f){
    if(f.current.value.trim()!==DB.adminPin){ ui.formError=t("wrongCurrentPin"); render(); return; }
    var next=f.next.value.trim();
    if(!/^\d{4,6}$/.test(next)){ ui.formError=t("pinMustBeDigits"); render(); return; }
    DB.adminPin=next; saveDB(); toast(t("pinChanged")); render();
  },
  completeProfileForm:function(f){
    var stu=studentById(ui.session.studentId);
    if(!stu) return;
    var cls=f.cls.value, batch=f.batch.value,
      district=f.district.value, medium=f.medium.value;
    if(!validGradeBatchDistrictMedium(cls,batch,district,medium)){
      ui.formError=t("chooseGradeBatchDistrict"); render(); return;
    }
    stu.cls=cls; stu.batch=batch; stu.district=district; stu.medium=medium;
    saveDB(); toast(t("profileSaved")); go("studentHome");
    /* Google Sheets: push the profile, then pull so exams targeted to
       the student's medium appear without re-login. */
    if(typeof gsPush==="function"&&typeof gsIsConnected==="function"&&
       gsIsConnected()&&GS.token){
      gsPush().then(function(){ return gsPull({force:true}); })
        .then(function(){ if(ui.session) render(); });
    }
  },
  regEditForm:function(f){
    var r=DB.registrations.find(function(x){
      return x.id===f.getAttribute("data-id"); });
    if(!r) return;
    var cls=f.cls.value, batch=f.batch.value, district=f.district.value,
      medium=f.medium.value;
    if(!validGradeBatchDistrictMedium(cls,batch,district,medium)){
      toast(t("chooseGradeBatchDistrict")); return;
    }
    r.cls=cls; r.batch=batch; r.district=district; r.medium=medium;
    if(f.getAttribute("data-mode")==="approve"&&r.status==="pending"){
      approveRegistration(r); return;
    }
    saveDB(); closeModal(); toast(t("saved")); render();
  },
  registerForm:function(f){
    var name=f.name.value.trim(), phone=f.phone.value.trim();
    if(!name||!phone){ ui.loginError=t("fillAll"); render(); return; }
    if(!validGradeBatchDistrictMedium(f.cls.value,f.batch.value,
        f.district.value,f.medium.value)){
      ui.loginError=t("chooseGradeBatchDistrict"); ui.regMessage="";
      render(); return;
    }
    var dup=DB.students.some(function(st){
        return st.phone&&st.phone===phone; })||
      DB.registrations.some(function(r){
        return r.status==="pending"&&r.phone===phone; });
    if(dup){ ui.loginError=t("duplicatePhone"); ui.regMessage=""; render(); return; }
    DB.registrations.push({id:uid(),name:name,cls:f.cls.value,
      batch:f.batch.value,school:f.school.value.trim(),
      district:f.district.value,medium:f.medium.value,
      city:f.city.value.trim(),
      phone:phone,status:"pending",createdAt:Date.now()});
    saveDB();
    ui.loginError=""; ui.regMessage=t("regReceived");
    render();
  },
  addBankForm:function(f){
    var q=DB.bank.find(function(x){return x.id===f.getAttribute("data-id"); });
    var e=examById(f.examId.value);
    if(!q||!e) return;
    var copy=JSON.parse(JSON.stringify(q));
    copy.id=uid(); copy.sectionId="";
    e.questions.push(copy); saveDB(); closeModal();
    toast(t("addedToExam")); render();
  },
  randomDrawForm:function(f){
    var e=examById(ui.examId); if(!e) return;
    var pool=DB.bank.filter(function(q){
      if(f.subject.value&&q.subject!==f.subject.value) return false;
      if(f.topic.value&&q.topic!==f.topic.value) return false;
      if(f.difficulty.value&&q.difficulty!==f.difficulty.value) return false;
      return true;
    });
    var count=Math.max(1,+f.count.value||1);
    var drawn=shuffleArr(pool).slice(0,count);
    drawn.forEach(function(q){
      var copy=JSON.parse(JSON.stringify(q));
      copy.id=uid(); copy.sectionId="";
      e.questions.push(copy);
    });
    saveDB(); toast(t("drawnMsg",{n:drawn.length})); render();
  },
  noticeForm:function(f){
    var title=f.title.value.trim(), body=f.body.value.trim();
    if(!title||!body){ ui.formError=t("fillAll"); render(); return; }
    var data={title:title,body:body,targetType:f.targetType.value,
      targetValue:f.targetValue.value.trim(),examId:f.examId.value};
    if(ui.noticeId){
      var a=DB.announcements.find(function(x){return x.id===ui.noticeId;});
      if(a) Object.assign(a,data);
    }else{
      data.id=uid(); data.createdAt=Date.now();
      DB.announcements.push(data);
    }
    saveDB(); toast(t("saved")); go("notices");
  },
  commentForm:function(f){
    var text=f.text.value.trim(); if(!text) return;
    DB.commentBank.push({id:uid(),text:text});
    saveDB(); toast(t("saved")); render();
  },
  commentEditForm:function(f){
    var c=DB.commentBank.find(function(x){
      return x.id===f.getAttribute("data-id"); });
    if(c) c.text=f.text.value.trim();
    saveDB(); closeModal(); toast(t("saved")); render();
  }

};

/* ============ change / input handlers ============ */
var changes={
  importStudents:function(el){
    var file=el.files&&el.files[0]; el.value=""; if(!file) return;
    showPill("uploading");
    readFileAsText(file,function(text){
      hidePill();
      var lines=text.split(/\r?\n/).filter(function(l){return l.trim();});
      var added=0,skipped=0;
      lines.forEach(function(line,i){
        var cells=line.split(",").map(function(c){return c.trim().replace(/^"|"$/g,"");});
        if(i===0&&/index/i.test(cells[0])) return; /* header */
        /* New: index,name,grade,batch,district,medium,school,city,phone,pin
           Older 9-column and 4-column files are still accepted. */
        var index=cells[0],name=cells[1],pin="",rec=null;
        if(cells.length>=10){
          pin=cells[9]||"";
          rec={id:uid(),index:index,name:name,cls:cells[2]||"",
            batch:cells[3]||"",district:cells[4]||"",medium:cells[5]||"",
            school:cells[6]||"",city:cells[7]||"",phone:cells[8]||"",pin:pin};
        }else if(cells.length===9){
          pin=cells[8]||"";
          rec={id:uid(),index:index,name:name,cls:cells[2]||"",
            batch:cells[3]||"",district:cells[4]||"",medium:"",
            school:cells[5]||"",city:cells[6]||"",phone:cells[7]||"",pin:pin};
        }else{
          pin=cells[3]||"";
          rec={id:uid(),index:index,name:name,cls:cells[2]||"",batch:"",
            district:"",medium:"",school:"",city:"",phone:"",pin:pin};
        }
        if(!index||!name||!pin||DB.students.some(function(s){
          return s.index.toLowerCase()===index.toLowerCase(); })){ skipped++; return; }
        canonicalizePerson(rec);
        DB.students.push(rec); added++;
      });
      saveDB();
      toast(t("studentsImported",{n:added})+(skipped?" "+t("importSkipped",{n:skipped}):""));
      render();
    });
  },
  importQuestions:function(el){
    var file=el.files&&el.files[0]; el.value=""; if(!file) return;
    var e=examById(ui.examId);
    showPill("uploading");
    readFileAsText(file,function(text){
      hidePill();
      var data; try{ data=JSON.parse(text); }catch(err){ toast(t("invalidJson")); return; }
      if(!Array.isArray(data)){ toast(t("invalidJson")); return; }
      var added=0;
      data.forEach(function(item){
        if(!item||!item.text||!(+item.marks>0)) return;
        var type=["mcq","multi","truefalse","fillblank","matching",
          "structured","upload"].indexOf(item.type)>-1?item.type:"structured";
        var q=defaultQuestion({id:uid(),type:type,text:String(item.text),
          marks:+item.marks,options:[],correct:-1,
          guide:item.guide?String(item.guide):"",
          model:item.model?String(item.model):"",
          topic:item.topic?String(item.topic):"",
          difficulty:item.difficulty||"medium",
          subject:item.subject?String(item.subject):(e.subject||""),
          negative:+item.negative||0,
          rubric:Array.isArray(item.rubric)?item.rubric:[]});
        if(type==="mcq"||type==="multi"||type==="truefalse"){
          if(type==="truefalse"&&!Array.isArray(item.options))
            item.options=[t("trueWord"),t("falseWord")];
          if(!Array.isArray(item.options)||item.options.length<2) return;
          q.options=item.options.map(String);
          if(type==="multi")
            q.correctMulti=(item.correctMulti||[]).map(Number)
              .filter(function(x){return x>=0&&x<q.options.length;});
          else q.correct=Math.min(q.options.length-1,Math.max(0,+item.correct||0));
          q.guide="";
        }
        if(type==="fillblank"){
          q.accepted=(item.accepted||[]).map(String);
          if(!q.accepted.length) return;
          q.guide="";
        }
        if(type==="matching"){
          q.pairs=(item.pairs||[]).filter(function(p){return p&&p.left&&p.right;});
          if(q.pairs.length<2) return;
          q.guide="";
        }
        e.questions.push(q); added++;
      });
      saveDB(); toast(t("questionsImported",{n:added})); render();
    });
  },
  questionType:function(el){
    var type=el.value;
    function show(id,types){
      var n=document.getElementById(id);
      if(n) n.classList.toggle("hidden",types.indexOf(type)<0);
    }
    show("mcqFields",["mcq"]);
    show("multiFields",["multi"]);
    show("tfFields",["truefalse"]);
    show("fillFields",["fillblank"]);
    show("matchFields",["matching"]);
    show("guideFields",["structured","upload"]);
    var neg=document.getElementById("negativeField");
    if(neg) neg.style.opacity=isObjective({type:type})?"1":"0.45";
  },
  markFilter:function(el){ ui.markFilter=el.value; render(); },
  resultsExam:function(el){ ui.resultsExamId=el.value; render(); },
  langSelect:function(el){ DB.lang=el.value; saveDB(true); render(); },
  mcqAnswer:function(el){
    var e=examById(ui.examId), sub=currentAttempt(); if(!e||!sub) return;
    var qid=orderedQuestions(e,sub)[ui.qIndex].id;
    if(!sub.answers[qid]) sub.answers[qid]={};
    sub.answers[qid].mcq=+el.value;
    saveDB(true);
    [].forEach.call(document.querySelectorAll(".opt"),function(o){
      o.classList.toggle("selected",o.querySelector("input").checked);
    });
    updatePaletteAndProgress();
  },
  uploadAnswer:function(el){
    var files=el.files?[].slice.call(el.files):[];
    el.value="";
    if(!files.length) return;
    var e=examById(ui.examId), sub=currentAttempt(); if(!e||!sub) return;
    var qid=orderedQuestions(e,sub)[ui.qIndex].id;
    var errEl=document.getElementById("uploadError");
    function fail(msg){ if(errEl) errEl.innerHTML='<div class="err" style="margin-top:12px" role="alert">'+esc(msg)+'</div>'; }
    var pending=files.length, failed=false;
    showPill("uploading");
    function uploadDone(){ hidePill(); }
    files.forEach(function(file){
      var isImg=file.type.indexOf("image/")===0,
          isPdf=file.type==="application/pdf"||/\.pdf$/i.test(file.name);
      if(!isImg&&!isPdf){ failed=true; fail(t("invalidFileType")); pending--;
        if(pending===0) uploadDone(); return; }
      if(isPdf&&file.size>3*1024*1024){ failed=true; fail(t("paperTooLarge")); pending--;
        if(pending===0) uploadDone(); return; }
      compressImageFile(file,function(stored){
        if(!sub.answers[qid]) sub.answers[qid]={};
        if(!sub.answers[qid].files) sub.answers[qid].files=[];
        sub.answers[qid].files.push(stored);
        sub.answers[qid].file=sub.answers[qid].files[0];
        pending--;
        if(pending===0){
          uploadDone();
          if(!saveDB()){ fail(t("storageFull")); return; }
          render();
        }
      });
    });
  },
  replacePage:function(el){
    var file=el.files&&el.files[0]; var idx=+el.getAttribute("data-i");
    el.value=""; if(!file) return;
    var e=examById(ui.examId), sub=currentAttempt(); if(!e||!sub) return;
    var qid=orderedQuestions(e,sub)[ui.qIndex].id;
    var isImg=file.type.indexOf("image/")===0,
        isPdf=file.type==="application/pdf"||/\.pdf$/i.test(file.name);
    if(!isImg&&!isPdf){ toast(t("invalidFileType")); return; }
    showPill("uploading");
    compressImageFile(file,function(stored){
      hidePill();
      var a=sub.answers[qid];
      if(!a||!a.files) return;
      a.files[idx]=stored; a.file=a.files[0];
      if(!saveDB()){ toast(t("storageFull")); return; }
      render();
    });
  },
  multiAnswer:function(el){
    var e=examById(ui.examId), sub=currentAttempt(); if(!e||!sub) return;
    var qid=orderedQuestions(e,sub)[ui.qIndex].id;
    if(!sub.answers[qid]) sub.answers[qid]={};
    var picks=[].map.call(
      document.querySelectorAll('input[name="multiAnswer"]:checked'),
      function(x){return +x.value;});
    sub.answers[qid].multi=picks;
    saveDB(true);
    [].forEach.call(document.querySelectorAll(".opt"),function(o){
      o.classList.toggle("selected",o.querySelector("input").checked);
    });
    updatePaletteAndProgress();
  },
  matchAnswer:function(el){
    var e=examById(ui.examId), sub=currentAttempt(); if(!e||!sub) return;
    var qid=orderedQuestions(e,sub)[ui.qIndex].id;
    if(!sub.answers[qid]) sub.answers[qid]={};
    if(!sub.answers[qid].match) sub.answers[qid].match={};
    sub.answers[qid].match[el.getAttribute("data-i")]=el.value;
    saveDB(true);
    updatePaletteAndProgress();
  },
  questionImage:function(el){
    var file=el.files&&el.files[0]; el.value=""; if(!file) return;
    if(file.type.indexOf("image/")!==0){ toast(t("invalidFileType")); return; }
    showPill("uploading");
    compressImageFile(file,function(stored){
      hidePill();
      ui.pendingQImage={name:stored.name,dataUrl:stored.dataUrl};
      var p=document.getElementById("qImagePreview");
      if(p) p.innerHTML='<img class="thumb" src="'+safeDataUrl(stored.dataUrl,"image")+
        '" alt="'+esc(t("questionImage"))+'">';
      var b=document.getElementById("removeQImageBtn");
      if(b) b.classList.remove("hidden");
    });
  },
  paperPdf:function(el){
    var file=el.files&&el.files[0]; el.value=""; if(!file) return;
    var errEl=document.getElementById("paperError");
    function fail(msg){ if(errEl) errEl.innerHTML=
      '<div class="err" role="alert">'+esc(msg)+'</div>'; }
    var isPdf=file.type==="application/pdf"||/\.pdf$/i.test(file.name);
    if(!isPdf){ fail(t("invalidFileType")); return; }
    if(file.size>3*1024*1024){ fail(t("paperTooLarge")); return; }
    showPill("uploading");
    readAsDataUrl(file,function(url){
      hidePill();
      ui.pendingPaper={name:file.name,size:file.size,
        type:"application/pdf",dataUrl:url};
      var p=document.getElementById("paperLabel");
      if(p) p.textContent=file.name+" · "+fmtSize(file.size);
      var b=document.getElementById("removePaperBtn");
      if(b) b.classList.remove("hidden");
      if(errEl) errEl.innerHTML="";
    });
  },
  importExcel:function(el){
    var file=el.files&&el.files[0]; el.value=""; if(!file) return;
    var e=examById(ui.examId); if(!e) return;
    var errEl=document.getElementById("importError");
    function fail(){ if(errEl) errEl.innerHTML=
      '<div class="err" style="margin-top:12px" role="alert">'+
      esc(t("importReadFail"))+'</div>'; }
    function done(rows){
      if(!rows||!rows.length){ fail(); return; }
      ui.importRows=rowsToImport(rows,e);
      if(!ui.importRows.length){ fail(); return; }
      go("importPreview");
    }
    showPill("uploading");
    if(/\.csv$/i.test(file.name)||file.type==="text/csv"){
      readFileAsText(file,function(text){ hidePill(); done(parseCsv(text)); });
    }else{
      file.arrayBuffer().then(function(buf){
        return parseXlsxBuffer(buf);
      }).then(function(rows){ hidePill(); done(rows); })
      .catch(function(){ hidePill(); fail(); });
    }
  },
  bankSubject:function(el){ ui.bankSubject=el.value; render(); },
  bankTopic:function(el){ ui.bankTopic=el.value; render(); },
  bankDifficulty:function(el){ ui.bankDifficulty=el.value; render(); },
  bankType:function(el){ ui.bankType=el.value; render(); },
  monitorExam:function(el){ ui.monitorExamId=el.value; render(); },
  analysisExam:function(el){ ui.analysisExamId=el.value; render(); },
  progressStudent:function(el){ ui.progressStudentId=el.value; render(); },
  lbScope:function(el){ ui.lbScope=el.value; render(); },
  lbExam:function(el){ ui.lbExamId=el.value; render(); },
  stuGrade:function(el){ ui.stuGrade=el.value; render(); },
  stuBatch:function(el){ ui.stuBatch=el.value; render(); },
  stuDistrict:function(el){ ui.stuDistrict=el.value; render(); },
  stuMedium:function(el){ ui.stuMedium=el.value; render(); },
  examMedium:function(el){ ui.examMedium=el.value; render(); },
  targetMediumToggle:function(el){
    var form=el.closest?el.closest("form"):null;
    if(!form) return;
    var all=form.querySelector('input[name="targetMediumAll"]');
    var boxes=form.querySelectorAll('input[name="targetMedium"]');
    if(el===all&&all.checked){
      [].forEach.call(boxes,function(b){ b.checked=false; });
    }else if(el!==all&&el.checked){
      if(all) all.checked=false;
    }else if(![].some.call(boxes,function(b){return b.checked;})){
      if(all) all.checked=true;
    }
  },
  lbClass:function(el){ ui.lbClass=el.value; render(); },
  lbBatch:function(el){ ui.lbBatch=el.value; render(); },
  lbSubject:function(el){ ui.lbSubject=el.value; render(); },
  lbOverallVisible:function(el){
    DB.settings.leaderboardOverallVisible=!!el.checked;
    saveDB(); toast(t("saved"));
  },
  waExam:function(el){ ui.waExamId=el.value; render(); },
  rubricTick:function(el){
    var qid=el.getAttribute("data-qid");
    var boxes=document.querySelectorAll(
      'input[name="rubric_'+qid+'"]:checked');
    var sum=0;
    [].forEach.call(boxes,function(b){
      sum+=+b.getAttribute("data-points")||0; });
    var input=document.querySelector('input[name="mark_'+qid+'"]');
    if(input) input.value=Math.round(sum*100)/100;
  },
  uploadProof:function(el){
    var file=el.files&&el.files[0]; el.value=""; if(!file) return;
    var e=examById(ui.payExamId); if(!e) return;
    var errEl=document.getElementById("proofError");
    function fail(msg){ if(errEl) errEl.innerHTML=
      '<div class="err" style="margin-top:12px" role="alert">'+esc(msg)+'</div>'; }
    var isImg=file.type.indexOf("image/")===0,
        isPdf=file.type==="application/pdf"||/\.pdf$/i.test(file.name);
    if(!isImg&&!isPdf){ fail(t("invalidFileType")); return; }
    if(isPdf&&file.size>3*1024*1024){ fail(t("paperTooLarge")); return; }
    showPill("uploading");
    compressImageFile(file,function(stored){
      hidePill();
      DB.payments.push({id:uid(),examId:e.id,
        studentId:ui.session.studentId,proof:stored,
        status:"pending",submittedAt:Date.now()});
      if(!saveDB()){
        DB.payments.pop(); fail(t("storageFull")); return;
      }
      toast(t("proofSubmitted")); render();
    });
  }

};
var inputs={
  studentSearch:function(el){
    ui.search=el.value;
    var list=document.getElementById("studentList");
    if(list) list.innerHTML=studentRows();   /* list only — search box keeps focus */
  },
  structuredAnswer:function(el){
    var e=examById(ui.examId), sub=currentAttempt(); if(!e||!sub) return;
    var qid=orderedQuestions(e,sub)[ui.qIndex].id;
    if(!sub.answers[qid]) sub.answers[qid]={};
    sub.answers[qid].text=el.value;
    saveDB(true);                            /* autosave, no re-render while typing */
    updatePaletteAndProgress();
  },
  bankSearch:function(el){
    ui.bankSearch=el.value;
    var list=document.getElementById("bankList");
    if(!list) return;
    if(ui.view==="quizBankPicker"){
      var items=bankFiltered().filter(function(q){return isObjective(q);});
      list.innerHTML=items.length
        ? items.map(function(x){return bankRow(x,"quizPicker");}).join("")
        : '<div class="empty"><div class="big">'+esc(t("noBank"))+'</div></div>';
    }else list.innerHTML=bankListHtml(
      ui.view==="bankPicker"?"picker":"bank");
  },
  markCap:function(el){
    var max=+el.getAttribute("data-max");
    if(el.value!==""&&+el.value>max) el.value=max;
    if(el.value!==""&&+el.value<0) el.value=0;
  }
};


/* ============ v3 handlers: menu / timetable / blueprint ============ */
Object.assign(actions,{
  openMore:function(){ ui.moreOpen=true; render(); },
  closeMore:function(){ ui.moreOpen=false; render(); },
  moreBack:function(el,ev){ if(ev.target===el){ ui.moreOpen=false; render(); } },
  toggleSidebar:function(){ ui.sidebarCollapsed=!ui.sidebarCollapsed; render(); },
  ttSetView:function(el){ ui.ttView=el.getAttribute("data-view"); render(); },
  ttPrev:function(){
    if(ui.ttView==="week") ui.ttAnchor=ttAddDays(ui.ttAnchor,-7);
    else if(ui.ttView==="month"){
      var d=ttParseDate(ui.ttAnchor); d.setMonth(d.getMonth()-1);
      ui.ttAnchor=ttIso(d);
    }
    render();
  },
  ttNext:function(){
    if(ui.ttView==="week") ui.ttAnchor=ttAddDays(ui.ttAnchor,7);
    else if(ui.ttView==="month"){
      var d=ttParseDate(ui.ttAnchor); d.setMonth(d.getMonth()+1);
      ui.ttAnchor=ttIso(d);
    }
    render();
  },
  ttToday:function(){ ui.ttAnchor=isoDay(0); render(); },
  ttOpenExam:function(el){
    var e=examById(el.getAttribute("data-id")); if(!e) return;
    var subs=mySubs(e.id);
    var inprog=subs.find(function(s){return s.status==="inprogress";});
    var done=subs.filter(function(s){return s.status!=="inprogress";});
    var latest=done.length?done[done.length-1]:null;
    if(inprog){ go("takeExam",{examId:e.id,qIndex:0}); return; }
    if(e.fee>0&&paymentStatusFor(e,ui.session.studentId)!=="approved"&&!latest){
      go("payExam",{payExamId:e.id}); return;
    }
    if(latest&&examPhase(e)!=="live"){
      go("myResult",{subId:latest.id}); return;
    }
    go("instructions",{examId:e.id});
  },
  bpAddRule:function(){
    bpState().rules.push({topic:"",difficulty:"",type:"",count:1,marks:2});
    render();
  },
  bpRemoveRule:function(el){
    var bp=bpState();
    bp.rules.splice(+el.getAttribute("data-i"),1);
    if(!bp.rules.length)
      bp.rules.push({topic:"",difficulty:"",type:"",count:1,marks:2});
    ui.bpPreview=[]; ui.bpShortages=[];
    render();
  },
  bpGenerate:function(){
    var bp=bpState();
    if(!bp.rules.some(function(r){return +r.count>0;})){
      ui.formError=t("rulesReq"); render(); return;
    }
    ui.formError="";
    bpGeneratePaper();
    render();
  },
  bpReplace:function(el){
    var i=+el.getAttribute("data-i");
    var item=ui.bpPreview[i]; if(!item) return;
    var rule=bpState().rules[item.ruleIndex];
    if(!rule) return;
    var pool=bpPool(rule,ui.bpPreview.map(function(x){return x.bankId;}));
    if(!pool.length){ toast(t("noReplacement")); return; }
    item.bankId=shuffleArr(pool)[0].id;
    render();
  },
  bpRemoveQ:function(el){
    ui.bpPreview.splice(+el.getAttribute("data-i"),1);
    render();
  },
  bpSaveAsExam:function(){
    var bp=bpState();
    if(!ui.bpPreview.length){ toast(t("generateFirst")); return; }
    if(!bp.name.trim()){ ui.formError=t("blueprintNameReq"); render(); return; }
    openModal('<h2>'+esc(t("saveAsExam"))+'</h2>'+
      ((ui.bpShortages||[]).length
        ?'<div class="warnbox">'+esc(t("shortageBlocks"))+'</div>':"")+
      '<form data-form="blueprintExamForm">'+
      '<label class="field"><span>'+esc(t("examTitle"))+' *</span>'+
      '<input type="text" name="title" required value="'+esc(bp.name)+'"></label>'+
      '<div class="formgrid">'+
      '<label class="field"><span>'+esc(t("date"))+' *</span>'+
      '<input type="date" name="date" required value="'+isoDay(1)+'"></label>'+
      '<label class="field"><span>'+esc(t("durationMin"))+' *</span>'+
      '<input type="number" name="duration" min="1" max="600" required value="60"></label>'+
      '<label class="field"><span>'+esc(t("startTime"))+' *</span>'+
      '<input type="time" name="start" required value="09:00"></label>'+
      '<label class="field"><span>'+esc(t("endTime"))+' *</span>'+
      '<input type="time" name="end" required value="11:00"></label>'+
      '<label class="field"><span>'+esc(t("passMark"))+'</span>'+
      '<input type="number" name="pass" min="0" max="100" value="40"></label>'+
      '<label class="field"><span>'+esc(t("classGrade"))+'</span>'+
      '<input type="text" name="cls"></label>'+
      '</div>'+
      '<div class="actions"><button type="button" class="btn" data-action="closeModal">'+
      esc(t("cancel"))+'</button>'+
      '<button type="submit" class="btn primary">'+esc(t("createDraftExam"))+
      '</button></div></form>');
  },
  bpAddExisting:function(){
    if(!ui.bpPreview.length){ toast(t("generateFirst")); return; }
    if(!DB.exams.length){ toast(t("noExams")); return; }
    ui.bpAddExamId=ui.bpAddExamId&&examById(ui.bpAddExamId)
      ?ui.bpAddExamId:DB.exams[0].id;
    var ex=examById(ui.bpAddExamId);
    openModal('<h2>'+esc(t("addToExisting"))+'</h2>'+
      ((ui.bpShortages||[]).length
        ?'<div class="warnbox">'+esc(t("shortageBlocks"))+'</div>':"")+
      '<form data-form="blueprintAddForm">'+
      '<label class="field"><span>'+esc(t("chooseExam"))+'</span>'+
      '<select name="examId" data-change="bpAddExam" aria-label="'+esc(t("chooseExam"))+'">'+
      DB.exams.map(function(e){
        return '<option value="'+e.id+'"'+(ui.bpAddExamId===e.id?" selected":"")+'>'+
          esc(e.title)+'</option>';}).join("")+'</select></label>'+
      '<label class="field"><span>'+esc(t("chooseSection"))+'</span>'+
      '<select name="sectionId" aria-label="'+esc(t("chooseSection"))+'">'+
      '<option value="">'+esc(t("noSection"))+'</option>'+
      (ex?ex.sections.map(function(sec){
        return '<option value="'+sec.id+'">'+esc(sec.title)+'</option>';
      }).join(""):"")+'</select></label>'+
      '<div class="actions"><button type="button" class="btn" data-action="closeModal">'+
      esc(t("cancel"))+'</button>'+
      '<button type="submit" class="btn primary">'+esc(t("addQuestionsBtn"))+
      ' ('+ui.bpPreview.length+')</button></div></form>');
  }
});
Object.assign(forms,{
  blueprintExamForm:function(f){
    var bp=bpState();
    var title=f.title.value.trim(), date=f.date.value;
    var start=f.start.value, end=f.end.value;
    var duration=+f.duration.value;
    if(!title||!date||!start||!end||!duration){ toast(t("fillAll")); return; }
    if(end<=start){ toast(t("endAfterStart")); return; }
    var exam={id:uid(),title:title,subject:bp.subject||"",
      cls:f.cls.value.trim(),date:date,start:start,end:end,duration:duration,
      pass:Math.min(100,Math.max(0,+f.pass.value||0)),status:"draft",
      attempts:1,release:"teacher",instructions:"",
      questions:bpCopyQuestions("")};
    DB.exams.push(exam);
    normalizeDB();
    if(!saveDB()){ toast(t("storageFull")); return; }
    closeModal();
    toast(t("blueprintSavedExam",{n:exam.questions.length}));
    go("questions",{examId:exam.id});
  },
  blueprintAddForm:function(f){
    var ex=examById(f.examId.value); if(!ex) return;
    var copies=bpCopyQuestions(f.sectionId.value||"");
    copies.forEach(function(q){ ex.questions.push(q); });
    if(!saveDB()){ toast(t("storageFull")); return; }
    closeModal();
    toast(t("blueprintAdded",{n:copies.length}));
    go("questions",{examId:ex.id});
  }
});
Object.assign(changes,{
  ttBatch:function(el){ ui.ttBatch=el.value; render(); },
  ttClass:function(el){ ui.ttClass=el.value; render(); },
  ttSubject:function(el){ ui.ttSubject=el.value; render(); },
  ttStatus:function(el){ ui.ttStatus=el.value; render(); },
  bpRuleSelect:function(el){
    var bp=bpState();
    var rule=bp.rules[+el.getAttribute("data-i")];
    if(rule) rule[el.getAttribute("data-field")]=el.value;
    bpRefreshTotals();
  },
  bpAddExam:function(el){
    ui.bpAddExamId=el.value;
    actions.bpAddExisting();
  }
});
Object.assign(inputs,{
  bpField:function(el){
    var bp=bpState();
    var field=el.getAttribute("data-field");
    bp[field]=field==="target"?(+el.value||0):el.value;
    bpRefreshTotals();
  },
  bpRuleField:function(el){
    var bp=bpState();
    var rule=bp.rules[+el.getAttribute("data-i")];
    if(!rule) return;
    var field=el.getAttribute("data-field");
    rule[field]=(field==="count"||field==="marks")?(+el.value||0):el.value;
    bpRefreshTotals();
  }
});


/* ============ v4: seasons, points, badges, streaks, daily quiz (52 + Daily Quiz) ============ */
Object.assign(ui,{quizId:null,quizAttemptId:null,dqBoard:"daily",dqReportDate:null,
  seasonId:null,lbSeasonId:null,seasonStudentId:null,dqDupOk:false});
function tsToIso(ts){ var d=new Date(ts);
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function monthRange(offset){
  var d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+(offset||0));
  var start=new Date(d.getFullYear(),d.getMonth(),1);
  var end=new Date(d.getFullYear(),d.getMonth()+1,0);
  return {start:tsToIso(start.getTime()),end:tsToIso(end.getTime()),
    label:start.toLocaleDateString("en-GB",{month:"long",year:"numeric"})};
}
function defaultRules(){
  return Object.assign({examPointsPerPercent:1,quizPointsPerCorrect:10,
    streakBonus:5,participation:5},CONFIG.pointsRules||{});
}
function seasonById(id){ return (DB.seasons||[]).find(function(s){return s.id===id;}); }
function seasonForDate(iso){
  var covering=(DB.seasons||[]).filter(function(s){
    return s.start<=iso&&iso<=s.end; });
  if(!covering.length) return null;
  covering.sort(function(a,b){
    if((a.status==="active")!==(b.status==="active"))
      return a.status==="active"?-1:1;
    return a.start<b.start?1:-1; });
  return covering[0];
}
function activeSeason(){
  var act=(DB.seasons||[]).filter(function(s){return s.status==="active";})
    .sort(function(a,b){return a.start<b.start?1:-1;});
  if(act.length) return act[0];
  return seasonForDate(isoDay(0))||
    (DB.seasons||[]).slice().sort(function(a,b){return a.start<b.start?1:-1;})[0]||null;
}
function quizById(id){ return (DB.dailyQuizzes||[]).find(function(q){return q.id===id;}); }
function quizQCount(quiz){
  if(!quiz) return 0;
  return (quiz.questions&&quiz.questions.length)||quiz.questionCount||0;
}
function quizTargetedTo(quiz,stu){
  if(!stu) return false;
  if(!mediumTargetedTo(quiz.targetMediums,stu)) return false;
  if(quiz.cls&&!gradeMatches(quiz.cls,stu.cls)) return false;
  if(quiz.batch&&!batchMatches(quiz.batch,stu.batch)) return false;
  return true;
}
function todaysQuizFor(stu){
  return (DB.dailyQuizzes||[]).filter(function(q){
      return q.date===isoDay(0)&&q.status==="published"&&quizTargetedTo(q,stu); })
    .sort(function(a,b){return (a.createdAt||0)-(b.createdAt||0);})[0]||null;
}
function attemptFor(quizId,studentId){
  return (DB.quizAttempts||[]).find(function(a){
    return a.quizId===quizId&&a.studentId===studentId; })||null;
}
function attemptOnDate(studentId,date){
  return (DB.quizAttempts||[]).filter(function(a){
      return a.studentId===studentId&&a.date===date; })
    .sort(function(a,b){
      if((a.status==="submitted")!==(b.status==="submitted"))
        return a.status==="submitted"?-1:1;
      return (b.submittedAt||b.startedAt||0)-(a.submittedAt||a.startedAt||0); })[0]||null;
}
function quizCorrectCount(quiz,attempt){
  if(typeof gsSanitizedMode==="function"&&gsSanitizedMode()&&
     attempt.correctCount!=null) return attempt.correctCount;
  var n=0;
  (quiz.questions||[]).forEach(function(q){
    var s=objectiveScore(q,(attempt.answers||{})[q.id]);
    if(s!=null&&s>=(+q.marks||0)&&(+q.marks||0)>0) n++;
  });
  return n;
}
function quizPointsFor(quiz,attempt){
  if(typeof gsSanitizedMode==="function"&&gsSanitizedMode()&&
     attempt.pointsEarned!=null) return attempt.pointsEarned;
  return quizCorrectCount(quiz,attempt)*(+quiz.pointsPerCorrect||0);
}
function streakDates(studentId){
  var seen={},out=[];
  (DB.quizAttempts||[]).forEach(function(a){
    if(a.studentId===studentId&&a.status==="submitted"&&!seen[a.date]){
      seen[a.date]=true; out.push(a.date); } });
  return out.sort();
}
function streakInfo(studentId){
  var dates=streakDates(studentId), set={};
  dates.forEach(function(d){set[d]=true;});
  var today=isoDay(0), doneToday=!!set[today];
  var cursor=doneToday?today:isoDay(-1), current=0;
  while(set[cursor]){ current++; cursor=ttAddDays(cursor,-1); }
  var longest=0,run=0,prev=null;
  dates.forEach(function(d){
    run=(prev&&ttAddDays(prev,1)===d)?run+1:1;
    if(run>longest)longest=run;
    prev=d; });
  return {current:current,longest:longest,doneToday:doneToday,
    totalDays:dates.length,dates:dates};
}
/* Points ledger is rebuilt from source data (published exams + submitted
   daily quizzes). Every award is keyed by a unique source id, so
   re-publishing, editing marks or changing rules can never double-count. */
function recalcPoints(){
  if(typeof gsSanitizedMode==="function"&&gsSanitizedMode()) return;
  if(!DB.seasons) DB.seasons=[];
  if(!DB.dailyQuizzes) DB.dailyQuizzes=[];
  if(!DB.quizAttempts) DB.quizAttempts=[];
  if(!DB.badgeAwards) DB.badgeAwards=[];
  var studentIds={}; DB.students.forEach(function(s){studentIds[s.id]=true;});
  DB.quizAttempts=DB.quizAttempts.filter(function(a){return studentIds[a.studentId];});
  DB.badgeAwards=DB.badgeAwards.filter(function(b){return studentIds[b.studentId];});
  var entries=[], seen={};
  function award(studentId,date,sourceType,sourceId,points,label){
    points=round2(+points||0);
    if(!points||!studentIds[studentId]) return;
    var season=seasonForDate(date); if(!season) return;
    var key=studentId+"|"+sourceId;
    if(seen[key]) return; seen[key]=true;
    entries.push({id:uid(),studentId:studentId,seasonId:season.id,date:date,
      sourceType:sourceType,sourceId:sourceId,points:points,label:label||""});
  }
  DB.exams.forEach(function(ex){
    var tot=totalMarks(ex); if(!tot) return;
    latestSubs(ex.id).filter(function(x){return x.status==="published";})
      .forEach(function(sub){
        var pct=subTotal(ex,sub)/tot*100;
        var date=tsToIso(sub.submittedAt||Date.now());
        var season=seasonForDate(date); if(!season) return;
        var rules=Object.assign(defaultRules(),season.rules||{});
        award(sub.studentId,date,"exam","exam:"+ex.id,
          pct*(+rules.examPointsPerPercent||0),ex.title);
        award(sub.studentId,date,"participation","part-exam:"+ex.id,
          +rules.participation||0,ex.title);
      });
  });
  var byStudent={};
  DB.quizAttempts.filter(function(a){return a.status==="submitted";})
    .forEach(function(a){
      if(!byStudent[a.studentId]) byStudent[a.studentId]=[];
      byStudent[a.studentId].push(a);
    });
  Object.keys(byStudent).forEach(function(studentId){
    var attempts=byStudent[studentId].slice()
      .sort(function(a,b){return a.date<b.date?-1:1;});
    var seenDates={}, run=0, prev=null;
    attempts.forEach(function(a){
      var quiz=quizById(a.quizId); if(!quiz) return;
      var season=seasonForDate(a.date); if(!season) return;
      var rules=Object.assign(defaultRules(),season.rules||{});
      award(studentId,a.date,"quiz","quiz:"+quiz.id,
        quizPointsFor(quiz,a),quiz.title);
      award(studentId,a.date,"participation","part-quiz:"+quiz.id,
        +rules.participation||0,quiz.title);
      if(!seenDates[a.date]){
        seenDates[a.date]=true;
        run=(prev&&ttAddDays(prev,1)===a.date)?run+1:1;
        prev=a.date;
        if(run>=2) award(studentId,a.date,"streak","streak:"+a.date,
          +rules.streakBonus||0,t("sourceStreak"));
      }
    });
  });
  entries.sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:0;});
  DB.pointsLedger=entries;
  return entries;
}
function seasonRows(seasonId,filters){
  filters=filters||{};
  var byStudent={};
  (DB.pointsLedger||[]).filter(function(e){return e.seasonId===seasonId;})
    .forEach(function(e){
      var stu=studentById(e.studentId); if(!stu) return;
      if(filters.cls&&String(stu.cls||"")!==filters.cls) return;
      if(filters.batch&&String(stu.batch||"")!==filters.batch) return;
      if(!byStudent[stu.id]) byStudent[stu.id]={student:stu,points:0,awards:0};
      byStudent[stu.id].points=round2(byStudent[stu.id].points+e.points);
      byStudent[stu.id].awards++;
    });
  var rows=Object.keys(byStudent).map(function(k){return byStudent[k];});
  rows.sort(function(a,b){return b.points-a.points;});
  return assignRanks(rows,function(r){return r.points;});
}
function studentSeasonPoints(studentId,seasonId){
  return round2((DB.pointsLedger||[]).filter(function(e){
    return e.studentId===studentId&&(!seasonId||e.seasonId===seasonId); })
    .reduce(function(a,e){return a+e.points;},0));
}
function studentLedger(studentId,seasonId){
  return (DB.pointsLedger||[]).filter(function(e){
      return e.studentId===studentId&&(!seasonId||e.seasonId===seasonId); })
    .slice().sort(function(a,b){return a.date>b.date?-1:a.date<b.date?1:0;});
}
function quizBoardRows(period){
  var today=isoDay(0), from=today, to=today;
  if(period==="weekly"){
    var dow=(ttParseDate(today).getDay()+6)%7; /* Monday = 0 */
    from=ttAddDays(today,-dow); to=ttAddDays(from,6);
  }
  var byStudent={};
  (DB.quizAttempts||[]).filter(function(a){
      return a.status==="submitted"&&a.date>=from&&a.date<=to; })
    .forEach(function(a){
      var quiz=quizById(a.quizId), stu=studentById(a.studentId);
      if(!quiz||!stu) return;
      if(!byStudent[stu.id]) byStudent[stu.id]={student:stu,points:0,correct:0,quizzes:0};
      byStudent[stu.id].points+=quizPointsFor(quiz,a);
      byStudent[stu.id].correct+=quizCorrectCount(quiz,a);
      byStudent[stu.id].quizzes++;
    });
  var rows=Object.keys(byStudent).map(function(k){return byStudent[k];});
  rows.sort(function(a,b){return b.points-a.points||b.correct-a.correct;});
  return assignRanks(rows,function(r){return r.points;});
}
/* ---- badges (awarded once, kept forever) ---- */
var BADGE_DEFS=[
  {id:"firstQuiz",icon:"bolt",name:"badgeFirstQuiz",desc:"badgeFirstQuizDesc",target:1},
  {id:"streak3",icon:"flame",name:"badgeStreak3",desc:"badgeStreak3Desc",target:3},
  {id:"streak7",icon:"flame",name:"badgeStreak7",desc:"badgeStreak7Desc",target:7},
  {id:"perfect",icon:"target",name:"badgePerfect",desc:"badgePerfectDesc",target:1},
  {id:"top10",icon:"trophy",name:"badgeTop10",desc:"badgeTop10Desc",target:1},
  {id:"points100",icon:"medal",name:"badgePoints100",desc:"badgePoints100Desc",target:100},
  {id:"points500",icon:"medal",name:"badgePoints500",desc:"badgePoints500Desc",target:500},
  {id:"quiz10",icon:"calendar",name:"badgeQuiz10",desc:"badgeQuiz10Desc",target:10}
];
function badgeDefs(){
  var list=(CONFIG.badges&&CONFIG.badges.length)?CONFIG.badges:BADGE_DEFS;
  return list.map(function(b){
    var fallback=BADGE_DEFS.find(function(x){ return x.id===b.id; })||{};
    return {id:b.id,icon:b.icon||fallback.icon||"medal",
      name:b.nameKey||b.name||fallback.name,
      desc:b.descriptionKey||b.desc||fallback.desc,
      target:+b.target||fallback.target||1};
  }).filter(function(b){ return b.id&&b.name; });
}
function badgeMetrics(studentId){
  var attempts=(DB.quizAttempts||[]).filter(function(a){
    return a.studentId===studentId&&a.status==="submitted"; });
  var st=streakInfo(studentId);
  var perfect=attempts.some(function(a){
    var quiz=quizById(a.quizId);
    return quiz&&quizQCount(quiz)&&
      quizCorrectCount(quiz,a)===quizQCount(quiz); });
  if(!perfect){
    perfect=DB.exams.some(function(ex){
      var tot=totalMarks(ex); if(!tot) return false;
      return latestSubs(ex.id).some(function(s){
        return s.studentId===studentId&&s.status==="published"&&
          subTotal(ex,s)>=tot; }); });
  }
  var season=activeSeason(), top10=0;
  if(season){
    var mine=seasonRows(season.id,{}).find(function(r){
      return r.student.id===studentId; });
    if(mine&&mine.points>0&&mine.rank<=10) top10=1;
  }
  var maxSeasonPoints=0;
  (DB.seasons||[]).forEach(function(s){
    maxSeasonPoints=Math.max(maxSeasonPoints,
      studentSeasonPoints(studentId,s.id)); });
  return {firstQuiz:attempts.length?1:0,streak3:st.longest,
    streak7:st.longest,perfect:perfect?1:0,top10:top10,
    points100:maxSeasonPoints,points500:maxSeasonPoints,
    quiz10:attempts.length};
}
function badgeProgress(studentId){
  var metrics=badgeMetrics(studentId);
  return badgeDefs().map(function(def){
    var award=(DB.badgeAwards||[]).find(function(b){
      return b.studentId===studentId&&b.badgeId===def.id; });
    return {def:def,current:Math.min(metrics[def.id]||0,def.target),
      rawCurrent:metrics[def.id]||0,target:def.target,
      earned:!!award,earnedAt:award?award.earnedAt:null};
  });
}
function checkBadges(studentId){
  if(!DB.badgeAwards) DB.badgeAwards=[];
  var metrics=badgeMetrics(studentId), fresh=[];
  badgeDefs().forEach(function(def){
    var has=DB.badgeAwards.some(function(b){
      return b.studentId===studentId&&b.badgeId===def.id; });
    if(!has&&(metrics[def.id]||0)>=def.target){
      DB.badgeAwards.push({id:uid(),studentId:studentId,badgeId:def.id,
        earnedAt:Date.now()});
      fresh.push(def);
    }
  });
  return fresh;
}
function checkAllBadges(){
  DB.students.forEach(function(s){ checkBadges(s.id); });
}
function v4Normalize(){
  if(!DB.seasons) DB.seasons=[];
  if(!DB.dailyQuizzes) DB.dailyQuizzes=[];
  if(!DB.quizAttempts) DB.quizAttempts=[];
  if(!DB.pointsLedger) DB.pointsLedger=[];
  if(!DB.badgeAwards) DB.badgeAwards=[];
  DB.seasons.forEach(function(s){
    s.rules=Object.assign(defaultRules(),s.rules||{}); });
  DB.dailyQuizzes.forEach(function(q){
    if(!q.questions) q.questions=[];
    if(q.pointsPerCorrect==null) q.pointsPerCorrect=10;
    if(!q.minutes) q.minutes=5;
    if(!q.status) q.status="draft";
    q.questions.forEach(defaultQuestion);
  });
  /* Points/badges are recalculated on the mutations that change them and
     by the server on sync; recomputing on every load/apply is wasted work
     on large classes. Only a local database with no ledger at all (old
     backup import) needs one rebuild. */
  if(!(typeof gsSanitizedMode==="function"&&gsSanitizedMode())&&
     !DB.pointsLedger.length&&(DB.submissions.length||DB.quizAttempts.length)){
    recalcPoints();
    checkAllBadges();
  }
}


/* ---- v4 shared components ---- */
function initials(name){
  var parts=String(name||"?").trim().split(/\s+/);
  return ((parts[0]||"?")[0]+(parts[1]?parts[1][0]:"")).toUpperCase();
}
function podiumHtml(rows,subFn){
  if(!rows.length) return "";
  return '<div class="podium">'+rows.slice(0,3).map(function(r,i){
    return '<div class="pod'+(i===0?" first":"")+'">'+
      '<div class="avatar-lg" aria-hidden="true">'+esc(initials(r.student.name))+'</div>'+
      '<div style="margin-top:8px"><span class="chip rank'+Math.min(3,r.rank)+
      '" style="font-size:.92rem;padding:4px 12px">'+esc(t("rank"))+' '+r.rank+'</span></div>'+
      '<div class="pname">'+esc(r.student.name)+'</div>'+
      '<div class="pscore">'+esc(subFn(r))+'</div></div>';
  }).join("")+'</div>';
}
function rankRowsHtml(rows,mainFn,subFn){
  if(!rows.length) return '<div class="empty"><div class="big">'+
    esc(t("noLeaderboard"))+'</div></div>';
  var myId=ui.session&&ui.session.role==="student"?ui.session.studentId:null;
  return '<div class="rankrows">'+rows.map(function(r){
    var meta=[r.student.index,
      [r.student.cls?t("gradeLabel")+" "+gradeDisplay(r.student.cls):"",
       batchDisplay(r.student.batch)].filter(Boolean).join(" / ")]
      .filter(Boolean).join(" · ");
    return '<div class="rankrow'+(myId&&r.student.id===myId?" me":"")+'">'+
      '<div class="ranknum r'+Math.min(3,r.rank)+'">'+r.rank+'</div>'+
      '<div class="avatar" aria-hidden="true">'+esc(initials(r.student.name))+'</div>'+
      '<div class="grow" style="flex:1 1 auto;min-width:0">'+
        '<div class="rname">'+esc(r.student.name)+'</div>'+
        '<div class="rmeta">'+esc(meta)+'</div></div>'+
      '<div class="rval"><div class="big">'+esc(mainFn(r))+'</div>'+
        '<div class="small">'+esc(subFn(r))+'</div></div></div>';
  }).join("")+'</div>';
}
function seasonTableHtml(rows){
  return podiumHtml(rows,function(r){return r.points+" "+t("points");})+
    rankRowsHtml(rows,
      function(r){return r.points+" "+t("points");},
      function(r){return t("awardsCount",{n:r.awards});});
}
function streakDotsHtml(studentId){
  var st=streakInfo(studentId), set={};
  st.dates.forEach(function(d){set[d]=true;});
  var cells="";
  for(var off=-13;off<=0;off++){
    var iso=isoDay(off), d=ttParseDate(iso);
    cells+='<div class="streak-dot'+(set[iso]?" done":"")+(off===0?" today":"")+'">'+
      '<div class="dotc">'+(set[iso]?"✓":d.getDate())+'</div>'+
      '<div class="dotl">'+esc(d.toLocaleDateString(
        DB.lang==="ta"?"ta-LK":DB.lang==="si"?"si-LK":"en-GB",
        {weekday:"narrow"}))+'</div></div>';
  }
  return '<div class="streak-dots">'+cells+'</div>';
}
function badgeGridHtml(studentId){
  return '<div class="badgegrid">'+badgeProgress(studentId).map(function(b){
    var pct=b.target?Math.round(b.current/b.target*100):0;
    return '<div class="badge-card '+(b.earned?"earned":"locked")+'">'+
      '<div class="badge-ic">'+icon(b.def.icon)+'</div>'+
      '<div class="bname">'+esc(t(b.def.name))+'</div>'+
      '<div class="bdesc">'+esc(t(b.def.desc))+'</div>'+
      (b.earned
        ? '<div class="bprog"><span class="chip rank1">'+esc(t("earnedWord"))+'</span>'+
          '<div class="muted small" style="margin-top:5px">'+
          esc(t("badgeEarnedOn",{d:fmtDate(tsToIso(b.earnedAt))}))+'</div></div>'
        : '<div class="bprog"><div class="progress-track"><div class="progress-fill" style="width:'+
          pct+'%"></div></div><div class="muted small" style="margin-top:5px">'+
          esc(t("progressOf",{a:b.current,b:b.target}))+'</div></div>')+
      '</div>';
  }).join("")+'</div>';
}
function ledgerHtml(studentId,seasonId,limit){
  var rows=studentLedger(studentId,seasonId);
  if(limit) rows=rows.slice(0,limit);
  if(!rows.length) return '<div class="empty">'+esc(t("noLedger"))+'</div>';
  var icons={exam:"exam",quiz:"bolt",streak:"flame",participation:"usercheck",badge:"medal"};
  var labels={exam:"sourceExam",quiz:"sourceQuiz",streak:"sourceStreak",
    participation:"sourceParticipation",badge:"sourceBadge"};
  return rows.map(function(e){
    var season=seasonById(e.seasonId);
    return '<div class="ledger-row"><div class="iconchip">'+
      icon(icons[e.sourceType]||"medal")+'</div>'+
      '<div style="flex:1 1 auto;min-width:0"><span class="strong">'+
        esc(t(labels[e.sourceType]||"points"))+'</span>'+
        (e.label&&e.sourceType!=="streak"?' <span class="muted small">'+esc(e.label)+'</span>':"")+
        '<div class="meta"><span>'+esc(fmtDate(e.date))+'</span>'+
        (season?'<span>'+esc(season.name)+'</span>':"")+'</div></div>'+
      '<div class="ledger-pts">+'+e.points+'<div class="muted small">'+
        esc(t("points"))+'</div></div></div>';
  }).join("");
}
function rulesBoxHtml(season){
  var rules=Object.assign(defaultRules(),(season&&season.rules)||{});
  return '<div class="rules-box"><h3 style="margin-top:0">'+esc(t("pointsRules"))+'</h3>'+
    '<ul style="margin:0;padding-left:20px">'+
    '<li>'+esc(t("ruleExamText",{n:rules.examPointsPerPercent}))+'</li>'+
    '<li>'+esc(t("ruleQuizText",{n:rules.quizPointsPerCorrect}))+'</li>'+
    '<li>'+esc(t("ruleStreakText",{n:rules.streakBonus}))+'</li>'+
    '<li>'+esc(t("rulePartText",{n:rules.participation}))+'</li>'+
    '<li>'+esc(t("streakRuleText"))+'</li></ul>'+
    '<p class="hint" style="margin-top:9px">'+esc(t("recalcNote"))+'</p></div>';
}
function rewardsSummaryHtml(studentId){
  var season=activeSeason();
  var pts=season?studentSeasonPoints(studentId,season.id):0;
  var st=streakInfo(studentId);
  var earned=badgeProgress(studentId).filter(function(b){return b.earned;}).length;
  var rank=null;
  if(season){
    var mine=seasonRows(season.id,{}).find(function(r){
      return r.student.id===studentId; });
    if(mine) rank=mine.rank;
  }
  return '<div class="grid stats" style="margin-bottom:16px">'+
    '<div class="stat"><div class="bar"></div><div class="num">'+pts+'</div>'+
      '<div class="lbl">'+esc(t("seasonPoints"))+(season?" · "+esc(season.name):"")+'</div></div>'+
    '<div class="stat amber"><div class="bar"></div><div class="num">'+st.current+'</div>'+
      '<div class="lbl">'+esc(t("currentStreak"))+' · '+esc(t("longestStreak"))+': '+st.longest+'</div></div>'+
    '<div class="stat blue"><div class="bar"></div><div class="num">'+(rank||"—")+'</div>'+
      '<div class="lbl">'+esc(t("myRank"))+'</div></div>'+
    '<div class="stat green"><div class="bar"></div><div class="num">'+earned+' / '+BADGE_DEFS.length+'</div>'+
      '<div class="lbl">'+esc(t("badges"))+'</div></div></div>';
}
function todayQuizCardHtml(stu){
  var quiz=todaysQuizFor(stu);
  var attempt=attemptOnDate(stu.id,isoDay(0));
  var st=streakInfo(stu.id);
  var head='<div class="quiz-hero"><h2>'+esc(t("todaysQuiz"))+'</h2>';
  var streakChip='<span class="qm">'+icon("flame")+
    esc(t("streak"))+': '+esc(t("streakDays",{n:st.current}))+'</span>';
  if(attempt&&attempt.status==="submitted"){
    var doneQuiz=quizById(attempt.quizId);
    return head+'<p>'+esc(t("quizDoneToday"))+'</p>'+
      '<div class="quiz-meta">'+streakChip+
      (doneQuiz?'<span class="qm">'+icon("bolt")+
        esc(t("correctCount",{a:quizCorrectCount(doneQuiz,attempt),
          b:quizQCount(doneQuiz)}))+'</span>'+
        '<span class="qm">'+icon("medal")+
        esc(t("pointsEarned"))+': +'+((attempt.breakdown&&attempt.breakdown.total)||
          quizPointsFor(doneQuiz,attempt))+'</span>':"")+'</div>'+
      '<div class="rowactions"><button type="button" class="btn onblue" '+
      'data-action="viewQuizResultBtn" data-id="'+attempt.id+'">'+
      esc(t("viewQuizResult"))+'</button>'+
      '<button type="button" class="btn onblue" data-action="nav" data-view="dailyQuiz">'+
      esc(t("quizHistory"))+'</button></div></div>';
  }
  if(!quiz){
    return head+'<p>'+esc(t("noQuizToday"))+'</p>'+
      '<div class="quiz-meta">'+streakChip+'</div></div>';
  }
  var inProgress=attempt&&attempt.status==="inprogress"&&attempt.quizId===quiz.id;
  return head+'<p class="strong" style="color:#fff">'+esc(quiz.title)+
    ""+'</p>'+
    '<div class="quiz-meta">'+
    '<span class="qm">'+icon("exam")+esc(t("quizQuestionsCount",{n:quizQCount(quiz)}))+'</span>'+
    '<span class="qm">'+icon("clock")+quiz.minutes+' '+esc(t("minutes"))+'</span>'+
    '<span class="qm">'+icon("medal")+esc(t("pointsPerCorrectShort",{n:quiz.pointsPerCorrect}))+'</span>'+
    streakChip+'</div>'+
    '<div class="rowactions"><button type="button" class="btn onblue" '+
    'data-action="'+(inProgress?"resumeDailyQuiz":"startDailyQuiz")+'" data-id="'+quiz.id+'">'+
    esc(inProgress?t("resumeQuiz"):t("startQuiz"))+'</button></div></div>';
}
/* ---- student rewards page ---- */
function viewRewards(){
  var stu=studentById(ui.session.studentId);
  var season=activeSeason();
  return '<main class="wrap">'+pageHead(t("rewards"),t("rewardsSub"))+
    rewardsSummaryHtml(stu.id)+
    '<section class="card"><div class="card-head"><h2>'+esc(t("streak"))+'</h2>'+
      '<span class="streak-flame">'+icon("flame")+
      esc(t("streakDays",{n:streakInfo(stu.id).current}))+'</span></div>'+
      '<p class="muted small">'+esc(t("streakRuleText"))+'</p>'+
      streakDotsHtml(stu.id)+'</section>'+
    '<section class="card"><h2>'+esc(t("myBadges"))+'</h2>'+badgeGridHtml(stu.id)+'</section>'+
    '<section class="card"><h2>'+esc(t("pointsLedger"))+'</h2>'+
      ledgerHtml(stu.id,null,30)+'</section>'+
    '<section class="card">'+rulesBoxHtml(season)+'</section></main>';
}
/* ---- daily quiz: student page ---- */
function viewDailyQuizStudent(){
  var stu=studentById(ui.session.studentId);
  var st=streakInfo(stu.id);
  var attempts=(DB.quizAttempts||[]).filter(function(a){
      return a.studentId===stu.id&&a.status==="submitted"; })
    .sort(function(a,b){return a.date>b.date?-1:1;});
  var history=attempts.slice(0,14).map(function(a){
    var quiz=quizById(a.quizId); if(!quiz) return "";
    return '<div class="listrow"><div class="iconchip">'+icon("bolt")+'</div>'+
      '<div class="grow"><span class="strong">'+esc(quiz.title)+'</span> '+
      ""+
      '<div class="meta"><span>'+esc(fmtDate(a.date))+'</span>'+
      '<span>'+esc(t("correctCount",{a:quizCorrectCount(quiz,a),
        b:quizQCount(quiz)}))+'</span></div></div>'+
      '<span class="chip type">+'+quizPointsFor(quiz,a)+' '+esc(t("points"))+'</span>'+
      '<button type="button" class="btn small" data-action="viewQuizResultBtn" data-id="'+
      a.id+'">'+esc(t("viewWord"))+'</button></div>';
  }).join("");
  var board=quizBoardRows(ui.dqBoard);
  return '<main class="wrap">'+pageHead(t("dailyQuiz"),t("dailyQuizStudentSub"))+
    profileBannerHtml(stu)+
    todayQuizCardHtml(stu)+
    '<section class="card"><div class="card-head"><h2>'+esc(t("streak"))+'</h2>'+
      '<span class="streak-flame">'+icon("flame")+
      esc(t("streakDays",{n:st.current}))+'</span></div>'+
      '<p class="muted small">'+esc(st.doneToday?t("quizDoneToday"):t("keepStreak"))+
      ' · '+esc(t("longestStreak"))+': '+esc(t("streakDays",{n:st.longest}))+'</p>'+
      streakDotsHtml(stu.id)+'</section>'+
    '<section class="card"><h2>'+esc(t("quizLeaderboard"))+'</h2>'+
      '<div class="seg" style="margin-bottom:14px">'+
      '<button type="button" class="segbtn'+(ui.dqBoard==="daily"?" active":"")+
        '" data-action="dqBoardTab" data-tab="daily">'+esc(t("dailyBoard"))+'</button>'+
      '<button type="button" class="segbtn'+(ui.dqBoard==="weekly"?" active":"")+
        '" data-action="dqBoardTab" data-tab="weekly">'+esc(t("weeklyBoard"))+'</button></div>'+
      (board.length?rankRowsHtml(board,
        function(r){return r.points+" "+t("points");},
        function(r){return r.correct+" ✓ · "+r.quizzes+" × "+t("dailyQuiz");})
        :'<div class="empty">'+esc(t("noQuizBoard"))+'</div>')+'</section>'+
    '<section class="card"><h2>'+esc(t("quizHistory"))+'</h2>'+
      (history||'<div class="empty">'+esc(t("noQuizHistory"))+'</div>')+'</section>'+
    '<section class="card">'+rulesBoxHtml(activeSeason())+'</section></main>';
}
/* ---- daily quiz: taking ---- */
function currentQuizAttempt(){
  return (DB.quizAttempts||[]).find(function(a){
    return a.quizId===ui.quizId&&a.studentId===ui.session.studentId&&
      a.status==="inprogress"; })||null;
}
function quizAnswerHtml(q,a){
  if(q.type==="mcq"||q.type==="truefalse"){
    return q.options.map(function(opt,i){
      return '<label class="opt'+(a.mcq===i?" selected":"")+'">'+
        '<input type="radio" name="quizMcq" value="'+i+'" data-change="quizMcq" aria-label="'+
        esc(String.fromCharCode(65+i)+". "+opt)+'" '+(a.mcq===i?"checked":"")+'>'+
        '<span class="letter">'+String.fromCharCode(65+i)+'.</span><span>'+
        esc(opt)+'</span></label>';
    }).join("");
  }
  if(q.type==="multi"){
    var picks=a.multi||[];
    return '<p class="hint" style="margin-bottom:10px">'+esc(t("selectAllCorrect"))+'</p>'+
      q.options.map(function(opt,i){
        var sel=picks.indexOf(i)>-1;
        return '<label class="opt'+(sel?" selected":"")+'">'+
          '<input type="checkbox" name="quizMulti" value="'+i+'" data-change="quizMulti" aria-label="'+
          esc(String.fromCharCode(65+i)+". "+opt)+'" '+(sel?"checked":"")+'>'+
          '<span class="letter">'+String.fromCharCode(65+i)+'.</span><span>'+
          esc(opt)+'</span></label>';
      }).join("");
  }
  if(q.type==="fillblank"){
    return '<input type="text" data-input="quizFill" value="'+esc(a.text||"")+
      '" placeholder="'+esc(t("typeAnswerHere"))+'" aria-label="'+esc(t("answer"))+'">';
  }
  if(q.type==="matching"){
    var rights=uniqueValues(q.matchChoices||(q.pairs||[]).map(function(p){return p.right;}));
    return (q.pairs||[]).map(function(p,i){
      var cur=a.match?a.match[i]:"";
      return '<div class="formgrid" style="align-items:end"><label class="field"><span>'+
        esc(p.left)+'</span>'+
        '<select data-change="quizMatch" data-i="'+i+'" aria-label="'+esc(p.left)+'">'+
        '<option value="">'+esc(t("matchSelect"))+'</option>'+
        rights.map(function(r){
          return '<option value="'+esc(r)+'"'+(cur===r?" selected":"")+'>'+
            esc(r)+'</option>'; }).join("")+'</select></label></div>';
    }).join("");
  }
  return "";
}
function viewQuizTake(){
  var quiz=quizById(ui.quizId), attempt=currentQuizAttempt();
  if(!quiz||!attempt) return viewDailyQuizStudent();
  var qs=quiz.questions;
  if(ui.qIndex>=qs.length) ui.qIndex=qs.length-1;
  if(ui.qIndex<0) ui.qIndex=0;
  var q=qs[ui.qIndex], a=attempt.answers[q.id]||{};
  var answered=qs.filter(function(x){
    return isAnswered(x,attempt.answers[x.id]); }).length;
  var palette=qs.map(function(x,i){
    var cls="palbtn"+(isAnswered(x,attempt.answers[x.id])?" answered":"")+
      (i===ui.qIndex?" current":"");
    return '<button type="button" class="'+cls+'" data-action="quizGoto" data-i="'+i+
      '" aria-label="'+esc(t("questionOf",{a:i+1,b:qs.length}))+'">'+(i+1)+'</button>';
  }).join("");
  return '<main class="wrap" style="padding-top:0">'+
  '<div class="exam-head"><div><div class="exam-title">'+esc(quiz.title)+'</div>'+
    '<div class="small exam-sub">'+esc(t("questionOf",{a:ui.qIndex+1,b:qs.length}))+
    ' · <span id="progressText">'+esc(t("progress",{a:answered,b:qs.length}))+'</span></div></div>'+
    '<div style="text-align:center"><div class="small exam-sub">'+esc(t("timeLeft"))+'</div>'+
    '<div class="timer" id="timerText">--:--</div></div></div>'+
  '<div class="progress-track" style="margin-bottom:16px"><div class="progress-fill" id="progressFill" style="width:'+
    (qs.length?Math.round(answered/qs.length*100):0)+'%"></div></div>'+
  '<div class="exam-layout"><section class="card">'+
    '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px">'+
      '<span class="strong">'+esc(t("questionOf",{a:ui.qIndex+1,b:qs.length}))+'</span>'+
      typeChip(q)+'<span class="chip type">'+esc(t("pointsPerCorrectShort",
        {n:quiz.pointsPerCorrect}))+'</span></div>'+
    '<p class="qtext" style="margin-bottom:14px">'+esc(q.text)+'</p>'+
    (q.image&&safeDataUrl(q.image.dataUrl,"image")?'<img class="qimg" src="'+safeDataUrl(q.image.dataUrl,"image")+
      '" alt="'+esc(t("questionImage"))+'">':"")+
    quizAnswerHtml(q,a)+
    '<p class="hint" style="margin-top:12px">'+esc(t("autosaved"))+'</p>'+
    '<div class="exam-nav">'+
      '<button type="button" class="btn" data-action="quizPrev" '+
        (ui.qIndex===0?"disabled":"")+'>← '+esc(t("previous"))+'</button>'+
      (ui.qIndex<qs.length-1
        ? '<button type="button" class="btn primary" data-action="quizNext">'+
          esc(t("next"))+' →</button>'
        : '<button type="button" class="btn primary" data-action="askSubmitQuiz">'+
          esc(t("submitQuiz"))+'</button>')+
    '</div>'+
    '<div style="margin-top:14px;text-align:right"><button type="button" class="btn danger" '+
      'data-action="askSubmitQuiz">'+esc(t("submitQuiz"))+'</button></div>'+
  '</section>'+
  '<aside class="card palette-card"><h3>'+esc(t("questions"))+'</h3>'+
    '<div class="palette" id="palette">'+palette+'</div>'+
    '<div class="legend">'+
      '<span><span class="dot" style="background:var(--accent)"></span>'+esc(t("answered"))+'</span>'+
      '<span><span class="dot" style="background:#fff"></span>'+esc(t("unanswered"))+'</span>'+
      '<span><span class="dot" style="background:#fff;box-shadow:0 0 0 2px var(--accent)"></span>'+
        esc(t("current"))+'</span>'+
    '</div></aside></div></main>';
}
function quizRemainingMs(){
  var quiz=quizById(ui.quizId), attempt=currentQuizAttempt();
  if(!quiz||!attempt) return 0;
  return attempt.startedAt+(+quiz.minutes||5)*60000-Date.now();
}
function startQuizTimer(){
  function tick(){
    var el=document.getElementById("timerText");
    if(!el){ stopTimer(); return; }
    var ms=quizRemainingMs();
    el.textContent=fmtClock(ms); /* update ONLY the timer text node */
    el.classList.toggle("low",ms<=60000);
    if(ms<=0){ stopTimer(); finalizeQuiz(true); }
  }
  tick();
  timerInt=setInterval(tick,1000);
}
function updateQuizPalette(){
  var quiz=quizById(ui.quizId), attempt=currentQuizAttempt();
  if(!quiz||!attempt) return;
  var pal=document.getElementById("palette");
  if(pal){
    [].forEach.call(pal.querySelectorAll(".palbtn"),function(btn){
      var i=+btn.getAttribute("data-i"), x=quiz.questions[i];
      if(!x) return;
      btn.classList.toggle("answered",isAnswered(x,attempt.answers[x.id]));
      btn.classList.toggle("current",i===ui.qIndex);
    });
  }
  var n=quiz.questions.filter(function(x){
    return isAnswered(x,attempt.answers[x.id]); }).length;
  var pt=document.getElementById("progressText");
  if(pt) pt.textContent=t("progress",{a:n,b:quiz.questions.length});
  var pf=document.getElementById("progressFill");
  if(pf) pf.style.width=(quiz.questions.length?
    Math.round(n/quiz.questions.length*100):0)+"%";
}
function finalizeQuiz(auto){
  var quiz=quizById(ui.quizId), attempt=currentQuizAttempt();
  if(!quiz||!attempt||attempt._submitting) return;
  attempt._submitting=true;
  closeModal();
  showBusy("submitting");
  setTimeout(function(){ finalizeQuizNow(auto,quiz,attempt); },90);
}
function finalizeQuizNow(auto,quiz,attempt){
  try{
  attempt.status="submitted";
  attempt.submittedAt=Date.now();
  attempt.correctCount=quizCorrectCount(quiz,attempt);
  attempt.pointsEarned=quizPointsFor(quiz,attempt);
  recalcPoints();
  var mine=studentLedger(attempt.studentId,null).filter(function(e){
    return e.sourceId==="quiz:"+quiz.id||e.sourceId==="part-quiz:"+quiz.id||
      e.sourceId==="streak:"+attempt.date; });
  function pts(type){ var e=mine.find(function(x){return x.sourceType===type;});
    return e?e.points:0; }
  attempt.breakdown={quiz:pts("quiz"),participation:pts("participation"),
    streak:pts("streak")};
  attempt.breakdown.total=round2(attempt.breakdown.quiz+
    attempt.breakdown.participation+attempt.breakdown.streak);
  var fresh=checkBadges(attempt.studentId);
  attempt.newBadges=fresh.map(function(d){return d.id;});
  delete attempt._submitting;
  saveDB(); closeModal();
  toast(auto?t("quizTimeUp"):t("quizSubmitted"));
  go("quizResult",{quizAttemptId:attempt.id});
  }finally{ hideBusy(); }
}
function viewQuizResult(){
  var attempt=(DB.quizAttempts||[]).find(function(a){
    return a.id===ui.quizAttemptId; });
  if(!attempt) return viewDailyQuizStudent();
  var quiz=quizById(attempt.quizId);
  if(!quiz) return viewDailyQuizStudent();
  var correct=quizCorrectCount(quiz,attempt);
  var pct=quiz.questions.length?Math.round(correct/quiz.questions.length*100):0;
  var bd=attempt.breakdown||{quiz:quizPointsFor(quiz,attempt),participation:0,
    streak:0,total:quizPointsFor(quiz,attempt)};
  var st=streakInfo(attempt.studentId);
  var newBadges=(attempt.newBadges||[]).map(function(id){
    return BADGE_DEFS.find(function(d){return d.id===id;}); }).filter(Boolean);
  var review=quiz.questions.map(function(q,i){
    var a=attempt.answers[q.id]||{};
    var score=objectiveScore(q,a);
    var right=score!=null&&score>=(+q.marks||0);
    return '<div class="answer-review '+(right?"right":"wrong")+'">'+
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px">'+
      '<span class="strong">'+(i+1)+'. '+esc(q.text)+'</span>'+typeChip(q)+
      '<span class="chip '+(right?"pass":"fail")+'">'+
        esc(right?t("correct"):t("incorrect"))+'</span></div>'+
      (q.image&&safeDataUrl(q.image.dataUrl,"image")?'<img class="qimg" src="'+safeDataUrl(q.image.dataUrl,"image")+
        '" alt="'+esc(t("questionImage"))+'">':"")+
      '<p><span class="strong">'+esc(t("yourAnswer"))+':</span> '+
        esc(objectiveAnswerText(q,a))+'</p>'+
      '<p><span class="strong">'+esc(t("correctAnswer"))+':</span> '+
        esc(objectiveCorrectText(q))+'</p>'+
      (q.model?'<div class="answer-view" style="margin-top:8px"><span class="strong">'+
        esc(t("explanation"))+':</span> '+esc(q.model)+'</div>':"")+
      '</div>';
  }).join("");
  return '<main class="wrap">'+
    '<button type="button" class="btn small" data-action="nav" data-view="dailyQuiz" '+
    'style="margin-bottom:12px">← '+esc(t("back"))+'</button>'+
    pageHead(t("quizResultTitle"),quiz.title+" · "+fmtDate(attempt.date))+
    '<div class="result-banner"><div class="points-big">'+correct+' / '+
      quiz.questions.length+'</div>'+
      '<p class="strong" style="margin:4px 0">'+esc(pct>=60?t("wellDone"):t("keepGoing"))+
      ' · '+pct+'%</p>'+
      '<p class="muted">'+esc(t("correctCount",{a:correct,b:quiz.questions.length}))+'</p>'+
      '<div class="quiz-meta" style="justify-content:center">'+
      '<span class="qm" style="background:#fff;color:var(--navy);border-color:#c4d9f8">'+
        icon("bolt")+esc(t("sourceQuiz"))+': +'+bd.quiz+'</span>'+
      (bd.participation?'<span class="qm" style="background:#fff;color:var(--navy);border-color:#c4d9f8">'+
        icon("usercheck")+esc(t("sourceParticipation"))+': +'+bd.participation+'</span>':"")+
      (bd.streak?'<span class="qm" style="background:#fff7e8;color:#8a5a00;border-color:#f3d9a4">'+
        icon("flame")+esc(t("sourceStreak"))+': +'+bd.streak+'</span>':"")+
      '<span class="qm" style="background:var(--accent);color:#fff;border-color:var(--accent)">'+
        icon("medal")+esc(t("pointsEarned"))+': +'+bd.total+'</span></div>'+
      '<p style="margin-top:14px"><span class="streak-flame">'+icon("flame")+
        esc(t("currentStreak"))+': '+esc(t("streakDays",{n:st.current}))+
        '</span></p></div>'+
    (newBadges.length?'<section class="card"><h2>'+esc(t("newBadgeEarned"))+'</h2>'+
      '<div class="badgegrid">'+newBadges.map(function(def){
        return '<div class="badge-card earned"><div class="badge-ic">'+
          icon(def.icon)+'</div><div class="bname">'+esc(t(def.name))+'</div>'+
          '<div class="bdesc">'+esc(t(def.desc))+'</div></div>'; }).join("")+
      '</div></section>':"")+
    '<section class="card"><h2>'+esc(t("breakdown"))+'</h2>'+review+'</section>'+
    '<div class="rowactions">'+
      '<button type="button" class="btn primary" data-action="nav" data-view="dailyQuiz">'+
        esc(t("dailyQuiz"))+'</button>'+
      '<button type="button" class="btn" data-action="nav" data-view="rewards">'+
        esc(t("rewards"))+'</button>'+
      '<button type="button" class="btn" data-action="nav" data-view="leaderboard">'+
        esc(t("leaderboard"))+'</button></div></main>';
}
/* ---- daily quiz: admin manager ---- */
function quizTargetLabel(quiz){
  var parts=[quiz.cls,quiz.batch].filter(Boolean).concat(
    cleanTargetMediums(quiz.targetMediums).map(function(m){
      return mediumLabel(m); }));
  return parts.length?parts.join(" / "):t("targetAll");
}
function quizAttemptStats(quiz){
  var targeted=DB.students.filter(function(s){return quizTargetedTo(quiz,s);});
  var attempts=(DB.quizAttempts||[]).filter(function(a){
    return a.quizId===quiz.id&&a.status==="submitted"; });
  var avg=attempts.length&&quiz.questions.length
    ? Math.round(attempts.reduce(function(sum,a){
        return sum+quizCorrectCount(quiz,a)/quiz.questions.length*100; },0)/
        attempts.length)
    : null;
  var attemptedIds={};
  attempts.forEach(function(a){attemptedIds[a.studentId]=true;});
  return {targeted:targeted,attempts:attempts,avg:avg,
    notAttempted:targeted.filter(function(s){return !attemptedIds[s.id];})};
}
function viewDailyQuizAdmin(){
  if(!ui.dqReportDate) ui.dqReportDate=isoDay(0);
  var quizzes=(DB.dailyQuizzes||[]).slice()
    .sort(function(a,b){return a.date>b.date?-1:a.date<b.date?1:
      (b.createdAt||0)-(a.createdAt||0);});
  function quizRow(quiz){
    var stats=quizAttemptStats(quiz);
    var isToday=quiz.date===isoDay(0);
    return '<div class="rowitem"><div class="rowmain">'+
      '<span class="strong">'+esc(quiz.title)+'</span> '+
      ""+
      (isToday?'<span class="chip live">'+esc(t("todayWord"))+'</span> ':"")+
      '<span class="chip '+(quiz.status==="published"?"published":"draft")+'">'+
        esc(quiz.status==="published"?t("published"):t("draft"))+'</span>'+
      '<div class="meta"><span>'+esc(fmtDate(quiz.date))+'</span>'+
      '<span>'+esc(quiz.subject||"")+'</span>'+
      '<span>'+esc(t("targetLabel"))+': '+esc(quizTargetLabel(quiz))+'</span>'+
      '<span>'+esc(t("quizQuestionsCount",{n:quizQCount(quiz)}))+'</span>'+
      '<span>'+quiz.minutes+' '+esc(t("minutes"))+'</span>'+
      '<span>'+esc(t("pointsPerCorrectShort",{n:quiz.pointsPerCorrect}))+'</span>'+
      '<span>'+esc(t("quizParticipation",{a:stats.attempts.length,
        b:stats.targeted.length}))+'</span>'+
      (stats.avg!=null?'<span>'+esc(t("averageScore"))+': '+stats.avg+'%</span>':"")+
      '</div></div>'+
      '<div class="rowactions">'+
      '<button type="button" class="btn small primary" data-action="editDailyQuiz" data-id="'+
        quiz.id+'">'+esc(t("edit"))+'</button>'+
      '<button type="button" class="btn small" data-action="toggleQuizPublish" data-id="'+
        quiz.id+'">'+esc(quiz.status==="published"?t("unpublishQuiz"):t("publishQuiz"))+'</button>'+
      '<button type="button" class="btn small" data-action="duplicateQuizNext" data-id="'+
        quiz.id+'">'+esc(t("duplicateNextDay"))+'</button>'+
      '<button type="button" class="btn small danger" data-action="deleteDailyQuiz" data-id="'+
        quiz.id+'">'+esc(t("delete"))+'</button>'+
      '</div></div>';
  }
  var reportQuizzes=quizzes.filter(function(q){return q.date===ui.dqReportDate;});
  var report=reportQuizzes.length?reportQuizzes.map(function(quiz){
      var stats=quizAttemptStats(quiz);
      return '<div class="listrow"><div class="iconchip">'+icon("bolt")+'</div>'+
        '<div class="grow"><span class="strong">'+esc(quiz.title)+'</span>'+
        '<div class="meta"><span>'+esc(t("targetLabel"))+': '+
          esc(quizTargetLabel(quiz))+'</span>'+
        '<span>'+esc(t("attempted"))+': '+stats.attempts.length+'</span>'+
        '<span>'+esc(t("notAttempted"))+': '+stats.notAttempted.length+'</span>'+
        (stats.avg!=null?'<span>'+esc(t("averageScore"))+': '+stats.avg+'%</span>':"")+
        '</div>'+
        (stats.notAttempted.length?'<p class="muted small" style="margin-top:5px">'+
          esc(t("notAttempted"))+': '+
          esc(stats.notAttempted.map(function(s){return s.name;}).join(", "))+'</p>':"")+
        '</div></div>';
    }).join("")
    : '<div class="empty">'+esc(t("noQuizThatDay"))+'</div>';
  var board=quizBoardRows(ui.dqBoard);
  return '<main class="wrap">'+pageHead(t("dailyQuiz"),t("dailyQuizAdminSub"))+
    '<div class="toolbar"><span class="chip type">'+quizzes.length+'</span>'+
    '<button type="button" class="btn primary" data-action="newDailyQuiz">'+
      esc(t("newDailyQuiz"))+'</button></div>'+
    '<section class="card"><div class="card-head"><h2>'+esc(t("participationReport"))+'</h2>'+
      '<label class="field" style="margin:0"><span class="hint">'+esc(t("reportDate"))+'</span>'+
      '<input type="date" data-change="dqReportDate" value="'+esc(ui.dqReportDate)+
      '" aria-label="'+esc(t("reportDate"))+'"></label></div>'+report+'</section>'+
    '<section class="card"><h2>'+esc(t("quizLeaderboard"))+'</h2>'+
      '<div class="seg" style="margin-bottom:14px">'+
      '<button type="button" class="segbtn'+(ui.dqBoard==="daily"?" active":"")+
        '" data-action="dqBoardTab" data-tab="daily">'+esc(t("dailyBoard"))+'</button>'+
      '<button type="button" class="segbtn'+(ui.dqBoard==="weekly"?" active":"")+
        '" data-action="dqBoardTab" data-tab="weekly">'+esc(t("weeklyBoard"))+'</button></div>'+
      (board.length?rankRowsHtml(board,
        function(r){return r.points+" "+t("points");},
        function(r){return r.correct+" ✓ · "+r.quizzes+" × "+t("dailyQuiz");})
        :'<div class="empty">'+esc(t("noQuizBoard"))+'</div>')+'</section>'+
    '<section class="card"><h2>'+esc(t("allQuizzes"))+'</h2>'+
      (quizzes.length?quizzes.map(quizRow).join("")
        :'<div class="empty"><div class="big">'+esc(t("noDailyQuizzes"))+'</div></div>')+
    '</section></main>';
}
function viewDailyQuizForm(){
  var quiz=quizById(ui.quizId);
  if(!quiz) return viewDailyQuizAdmin();
  var subjects=uniqueValues(DB.bank.map(function(q){return q.subject;}));
  var topics=uniqueValues(DB.bank.map(function(q){return q.topic;}));
  var qRows=quiz.questions.map(function(q,i){
    return '<div class="rowitem"><div class="rowmain">'+
      '<span class="strong">'+(i+1)+'. '+esc(q.text)+'</span> '+typeChip(q)+
      ""+
      '<div class="meta"><span>'+esc(q.subject||"")+'</span>'+
      (q.topic?'<span>'+esc(q.topic)+'</span>':"")+
      '<span>'+esc(t(q.difficulty||"medium"))+'</span>'+
      '<span>'+esc(t("correctAnswer"))+': '+esc(objectiveCorrectText(q))+'</span></div></div>'+
      '<div class="rowactions">'+
      '<button type="button" class="btn small" data-action="editQuizQuestion" data-id="'+q.id+'">'+
        esc(t("edit"))+'</button>'+
      '<button type="button" class="btn small danger" data-action="removeQuizQuestion" data-id="'+q.id+'">'+
        esc(t("remove"))+'</button></div></div>';
  }).join("");
  return '<main class="wrap">'+
  '<button type="button" class="btn small" data-action="nav" data-view="dailyQuiz" '+
    'style="margin-bottom:12px">← '+esc(t("back"))+'</button>'+
  pageHead(t("editDailyQuiz"),fmtDate(quiz.date)+" · "+quizTargetLabel(quiz))+
  errBox()+
  '<section class="card" style="max-width:860px"><form data-form="dailyQuizForm" id="dailyQuizForm">'+
    '<div class="formgrid">'+
    '<label class="field full"><span>'+esc(t("quizTitle"))+' *</span>'+
      '<input type="text" name="title" required value="'+esc(quiz.title)+
      '" aria-label="'+esc(t("quizTitle"))+'"></label>'+
    '<label class="field"><span>'+esc(t("subject"))+'</span>'+
      '<input type="text" name="subject" value="'+esc(quiz.subject||"")+
      '" aria-label="'+esc(t("subject"))+'"></label>'+
    '<label class="field"><span>'+esc(t("quizDate"))+' *</span>'+
      '<input type="date" name="date" required value="'+esc(quiz.date)+
      '" aria-label="'+esc(t("quizDate"))+'"></label>'+
    '<label class="field"><span>'+esc(t("targetClass"))+'</span>'+
      '<input type="text" name="cls" value="'+esc(quiz.cls||"")+
      '" aria-label="'+esc(t("targetClass"))+'"></label>'+
    '<label class="field"><span>'+esc(t("targetBatch"))+'</span>'+
      '<input type="text" name="batch" value="'+esc(quiz.batch||"")+
      '" aria-label="'+esc(t("targetBatch"))+'"></label>'+
    '<label class="field"><span>'+esc(t("timeLimitMin"))+'</span>'+
      '<input type="number" name="minutes" min="1" max="120" value="'+quiz.minutes+
      '" aria-label="'+esc(t("timeLimitMin"))+'"></label>'+
    '<label class="field"><span>'+esc(t("pointsPerCorrect"))+'</span>'+
      '<input type="number" name="pointsPerCorrect" min="0" step="1" value="'+
      quiz.pointsPerCorrect+'" aria-label="'+esc(t("pointsPerCorrect"))+'"></label>'+
    '<label class="field"><span>'+esc(t("status"))+'</span>'+
      '<select name="status" aria-label="'+esc(t("status"))+'">'+
      '<option value="draft"'+(((ui.dqWantedQuizId===quiz.id?ui.dqWantedStatus:quiz.status)==="draft")?" selected":"")+'>'+esc(t("draft"))+'</option>'+
      '<option value="published"'+(((ui.dqWantedQuizId===quiz.id?ui.dqWantedStatus:quiz.status)==="published")?" selected":"")+'>'+
        esc(t("published"))+'</option></select></label>'+
    '</div><p class="hint">'+esc(t("quizTargetHint"))+'</p>'+
    targetMediumPicker(quiz.targetMediums)+
    '<div class="rowactions" style="margin-top:10px">'+
      '<button type="submit" class="btn primary">'+esc(t("save"))+'</button>'+
      '<button type="button" class="btn" data-action="duplicateQuizNext" data-id="'+quiz.id+'">'+
        esc(t("duplicateNextDay"))+'</button>'+
      '<button type="button" class="btn danger" data-action="deleteDailyQuiz" data-id="'+quiz.id+'">'+
        esc(t("delete"))+'</button></div>'+
  '</form></section>'+
  '<section class="card" style="max-width:860px"><h2>'+esc(t("questionsInQuiz"))+
    ' ('+quiz.questions.length+')</h2>'+
    '<p class="hint" style="margin-bottom:10px">'+esc(t("quizObjectiveOnly"))+'</p>'+
    (qRows||'<div class="empty">'+esc(t("noQuizQuestions"))+'</div>')+
    '<div class="rowactions" style="margin-top:14px">'+
      '<button type="button" class="btn primary" data-action="openQuizBankPicker">'+
        esc(t("addFromBank"))+'</button>'+
      '<button type="button" class="btn" data-action="newQuizQuestion">'+
        esc(t("addManually"))+'</button></div></section>'+
  '<section class="card" style="max-width:860px"><h2>'+esc(t("autoPick"))+'</h2>'+
    '<p class="hint">'+esc(t("autoPickHint"))+'</p>'+
    '<div class="formgrid" style="margin-top:10px">'+
    '<label class="field"><span>'+esc(t("subject"))+'</span>'+
      '<select id="apSubject" aria-label="'+esc(t("subject"))+'">'+
      '<option value="">'+esc(t("allSubjects"))+'</option>'+
      subjects.map(function(s){return '<option value="'+esc(s)+'"'+
        (quiz.subject===s?" selected":"")+'>'+esc(s)+'</option>';}).join("")+
      '</select></label>'+
    '<label class="field"><span>'+esc(t("topic"))+'</span>'+
      '<select id="apTopic" aria-label="'+esc(t("topic"))+'">'+
      '<option value="">'+esc(t("allTopics"))+'</option>'+
      topics.map(function(s){return '<option value="'+esc(s)+'">'+esc(s)+'</option>';}).join("")+
      '</select></label>'+
    '<label class="field"><span>'+esc(t("difficulty"))+'</span>'+
      '<select id="apDifficulty" aria-label="'+esc(t("difficulty"))+'">'+
      '<option value="">'+esc(t("allDifficulties"))+'</option>'+
      ["easy","medium","hard"].map(function(d){
        return '<option value="'+d+'">'+esc(t(d))+'</option>';}).join("")+
      '</select></label>'+
    '<label class="field"><span>'+esc(t("pickCount"))+'</span>'+
      '<input type="number" id="apCount" min="1" max="30" value="5" aria-label="'+
      esc(t("pickCount"))+'"></label></div>'+
    '<button type="button" class="btn primary" data-action="autoPickQuiz">'+
      esc(t("autoPickBtn"))+'</button></section></main>';
}
function viewQuizBankPicker(){
  var quiz=quizById(ui.quizId);
  var list=bankFiltered().filter(function(q){return isObjective(q);});
  return '<main class="wrap">'+
  '<button type="button" class="btn small" data-action="editDailyQuiz" data-id="'+
    (quiz?quiz.id:"")+'" style="margin-bottom:12px">← '+esc(t("back"))+'</button>'+
  pageHead(t("addFromBank"),quiz?quiz.title:"")+
  '<p class="hint" style="margin-bottom:12px">'+esc(t("quizObjectiveOnly"))+'</p>'+
  bankFilterBar()+
  '<section class="card" id="bankList">'+
    (list.length?list.map(function(x){return bankRow(x,"quizPicker");}).join("")
      :'<div class="empty"><div class="big">'+esc(t("noBank"))+'</div></div>')+
  '</section></main>';
}
/* ---- seasons admin ---- */
function viewSeasons(){
  var season=seasonById(ui.seasonId)||activeSeason();
  var editing=seasonById(ui.seasonId);
  var formSeason=editing||season;
  var rules=Object.assign(defaultRules(),(formSeason&&formSeason.rules)||{});
  var cur=monthRange(0);
  var list=(DB.seasons||[]).slice()
    .sort(function(a,b){return a.start>b.start?-1:1;})
    .map(function(s){
      var rows=seasonRows(s.id,{});
      var total=rows.reduce(function(a,r){return a+r.points;},0);
      return '<div class="rowitem"><div class="rowmain">'+
        '<span class="strong">'+esc(s.name)+'</span> '+
        ""+
        '<span class="chip '+(s.status==="active"?"published":"draft")+'">'+
          esc(s.status==="active"?t("activeWord"):t("archivedWord"))+'</span>'+
        '<div class="meta"><span>'+esc(fmtDate(s.start))+' – '+esc(fmtDate(s.end))+'</span>'+
        '<span>'+rows.length+' '+esc(t("students"))+'</span>'+
        '<span>'+total+' '+esc(t("points"))+'</span></div></div>'+
        '<div class="rowactions">'+
        '<button type="button" class="btn small" data-action="openSeasonLeaderboard" data-id="'+
          s.id+'">'+esc(t("leaderboard"))+'</button>'+
        '<button type="button" class="btn small primary" data-action="editSeason" data-id="'+
          s.id+'">'+esc(t("edit"))+'</button>'+
        '<button type="button" class="btn small danger" data-action="deleteSeason" data-id="'+
          s.id+'">'+esc(t("delete"))+'</button></div></div>';
    }).join("");
  var studentId=ui.seasonStudentId||(DB.students[0]&&DB.students[0].id);
  var stu=studentById(studentId);
  var topRows=season?seasonRows(season.id,{}).slice(0,5):[];
  return '<main class="wrap">'+pageHead(t("seasons"),t("seasonsSub"))+
  '<div class="toolbar"><span class="chip type">'+(DB.seasons||[]).length+'</span>'+
    '<button type="button" class="btn primary" data-action="newSeason">'+
      esc(t("newSeason"))+'</button></div>'+
  '<section class="card">'+(list||'<div class="empty"><div class="big">'+
    esc(t("noSeasons"))+'</div></div>')+'</section>'+
  '<section class="card" style="max-width:860px"><h2>'+
    esc(editing?t("editSeason"):t("newSeason"))+'</h2>'+errBox()+
    '<form data-form="seasonForm"><div class="formgrid">'+
    '<label class="field full"><span>'+esc(t("seasonName"))+' *</span>'+
      '<input type="text" name="name" required value="'+
      esc(editing?editing.name:cur.label+" Season")+
      '" aria-label="'+esc(t("seasonName"))+'"></label>'+
    '<label class="field"><span>'+esc(t("startDate"))+'</span>'+
      '<input type="date" name="start" required value="'+
      esc(editing?editing.start:cur.start)+'" aria-label="'+esc(t("startDate"))+'"></label>'+
    '<label class="field"><span>'+esc(t("endDate"))+'</span>'+
      '<input type="date" name="end" required value="'+
      esc(editing?editing.end:cur.end)+'" aria-label="'+esc(t("endDate"))+'"></label>'+
    '<label class="field"><span>'+esc(t("seasonStatus"))+'</span>'+
      '<select name="status" aria-label="'+esc(t("seasonStatus"))+'">'+
      '<option value="active"'+(!editing||editing.status==="active"?" selected":"")+'>'+
        esc(t("activeWord"))+'</option>'+
      '<option value="archived"'+(editing&&editing.status==="archived"?" selected":"")+'>'+
        esc(t("archivedWord"))+'</option></select></label>'+
    '<label class="field"><span>'+esc(t("examPointsPerPercent"))+'</span>'+
      '<input type="number" name="examPointsPerPercent" min="0" step="0.25" value="'+
      rules.examPointsPerPercent+'" aria-label="'+esc(t("examPointsPerPercent"))+'"></label>'+
    '<label class="field"><span>'+esc(t("defaultQuizPoints"))+'</span>'+
      '<input type="number" name="quizPointsPerCorrect" min="0" step="1" value="'+
      rules.quizPointsPerCorrect+'" aria-label="'+esc(t("defaultQuizPoints"))+'"></label>'+
    '<label class="field"><span>'+esc(t("streakBonusPoints"))+'</span>'+
      '<input type="number" name="streakBonus" min="0" step="1" value="'+
      rules.streakBonus+'" aria-label="'+esc(t("streakBonusPoints"))+'"></label>'+
    '<label class="field"><span>'+esc(t("participationPoints"))+'</span>'+
      '<input type="number" name="participation" min="0" step="1" value="'+
      rules.participation+'" aria-label="'+esc(t("participationPoints"))+'"></label>'+
    '</div>'+
    '<div class="rowactions" style="margin-top:8px">'+
      '<button type="submit" class="btn primary">'+esc(t("save"))+'</button>'+
      (editing?'<button type="button" class="btn" data-action="newSeason">'+
        esc(t("cancel"))+'</button>':"")+'</div></form>'+
    '<div style="margin-top:16px">'+rulesBoxHtml(formSeason)+'</div></section>'+
  (season?'<section class="card"><div class="card-head"><h2>'+esc(t("topStudents"))+
    '</h2><button type="button" class="btn small" data-action="openSeasonLeaderboard" data-id="'+
    season.id+'">'+esc(t("leaderboard"))+'</button></div>'+
    '<p class="muted small">'+esc(season.name)+' · '+esc(fmtDate(season.start))+
    ' – '+esc(fmtDate(season.end))+'</p>'+
    (topRows.length?rankRowsHtml(topRows,
      function(r){return r.points+" "+t("points");},
      function(r){return t("rank")+" "+r.rank;})
      :'<div class="empty">'+esc(t("noSeasonPoints"))+'</div>')+'</section>':"")+
  '<section class="card"><h2>'+esc(t("studentPointsLookup"))+'</h2>'+
    '<label class="field" style="max-width:420px"><span>'+esc(t("student"))+'</span>'+
    '<select data-change="seasonStudent" aria-label="'+esc(t("student"))+'">'+
    DB.students.map(function(s){
      return '<option value="'+s.id+'"'+(studentId===s.id?" selected":"")+'>'+
        esc(s.name)+' ('+esc(s.index)+')</option>'; }).join("")+
    '</select></label>'+
    (stu?rewardsSummaryHtml(stu.id)+
      '<h3>'+esc(t("streak"))+'</h3>'+streakDotsHtml(stu.id)+
      '<h3 style="margin-top:18px">'+esc(t("badges"))+'</h3>'+badgeGridHtml(stu.id)+
      '<h3 style="margin-top:18px">'+esc(t("pointsLedger"))+'</h3>'+
      ledgerHtml(stu.id,null,30):"")+
  '</section></main>';
}


/* ---- v4 handlers (delegated, no inline handlers) ---- */
function quizDuplicateExists(quiz){
  return (DB.dailyQuizzes||[]).some(function(other){
    if(other.id===quiz.id||other.date!==quiz.date) return false;
    if(String(other.cls||"").toLowerCase()!==
       String(quiz.cls||"").toLowerCase()) return false;
    if(String(other.batch||"").toLowerCase()!==
       String(quiz.batch||"").toLowerCase()) return false;
    var a=cleanTargetMediums(other.targetMediums);
    var b=cleanTargetMediums(quiz.targetMediums);
    if(!a.length||!b.length) return true;
    return a.some(function(m){return b.indexOf(m)>-1;});
  });
}

function persistQuizFormFields(){
  var quiz=quizById(ui.quizId);
  var f=document.getElementById("dailyQuizForm");
  if(!quiz||!f) return;
  var wanted=f.status.value;
  ui.dqWantedQuizId=quiz.id;
  ui.dqWantedStatus=wanted;
  var data={title:f.title.value.trim()||quiz.title,
    subject:f.subject.value.trim(),date:f.date.value||quiz.date,
    cls:f.cls.value.trim(),batch:f.batch.value.trim(),
    targetMediums:readTargetMediums(f),
    minutes:Math.min(120,Math.max(1,+f.minutes.value||5)),
    pointsPerCorrect:Math.max(0,+f.pointsPerCorrect.value||0),
    status:wanted};
  var probe=Object.assign({},quiz,data);
  if(wanted==="published"&&(!quiz.questions.length||quizDuplicateExists(probe)))
    data.status="draft";
  Object.assign(quiz,data);
  recalcPoints();
  saveDB(true);
}
Object.assign(actions,{
  newDailyQuiz:function(){
    var season=activeSeason();
    var rules=Object.assign(defaultRules(),(season&&season.rules)||{});
    var quiz={id:uid(),date:isoDay(0),title:t("dailyQuiz"),subject:"",
      cls:"",batch:"",targetMediums:[],minutes:5,
      pointsPerCorrect:rules.quizPointsPerCorrect,
      status:"draft",questions:[],createdAt:Date.now()};
    DB.dailyQuizzes.push(quiz); saveDB(true);
    go("dailyQuizForm",{quizId:quiz.id});
  },
  editDailyQuiz:function(el){ go("dailyQuizForm",{quizId:el.getAttribute("data-id")}); },
  deleteDailyQuiz:function(el){
    var id=el.getAttribute("data-id");
    confirmModal(t("confirmDeleteQuiz"),t("yesDelete"),function(){
      DB.dailyQuizzes=DB.dailyQuizzes.filter(function(q){return q.id!==id;});
      DB.quizAttempts=DB.quizAttempts.filter(function(a){return a.quizId!==id;});
      recalcPoints(); saveDB(); toast(t("quizDeleted"));
      if(ui.view==="dailyQuizForm") go("dailyQuiz"); else render();
    },true);
  },
  toggleQuizPublish:function(el){
    var quiz=quizById(el.getAttribute("data-id")); if(!quiz) return;
    if(quiz.status!=="published"){
      if(!quiz.questions.length){ toast(t("noQuizQuestions")); return; }
      if(quizDuplicateExists(quiz)&&!ui.dqDupOk){
        openModal('<h2>'+esc(t("dailyQuiz"))+'</h2><div class="warnbox">'+
          esc(t("quizDuplicateWarn"))+'</div>'+
          '<div class="actions"><button type="button" class="btn" data-action="closeModal">'+
          esc(t("goBack"))+'</button>'+
          '<button type="button" class="btn primary" data-action="modalConfirm">'+
          esc(t("saveAnyway"))+'</button></div>',
          function(){ ui.dqDupOk=true; actions.toggleQuizPublish(el); });
        return;
      }
      ui.dqDupOk=false;
      quiz.status="published";
    }else quiz.status="draft";
    saveDB(); toast(t("quizSaved")); render();
  },
  duplicateQuizNext:function(el){ persistQuizFormFields();
    var quiz=quizById(el.getAttribute("data-id")); if(!quiz) return;
    var copy=JSON.parse(JSON.stringify(quiz));
    copy.id=uid(); copy.status="draft";
    copy.date=ttAddDays(quiz.date,1); copy.createdAt=Date.now();
    copy.questions.forEach(function(q){ q.id=uid(); });
    DB.dailyQuizzes.push(copy); saveDB(); toast(t("quizSaved"));
    go("dailyQuizForm",{quizId:copy.id});
  },
  openQuizBankPicker:function(){ persistQuizFormFields(); go("quizBankPicker"); },
  addBankToQuiz:function(el){
    var quiz=quizById(ui.quizId);
    var src=DB.bank.find(function(x){return x.id===el.getAttribute("data-id");});
    if(!quiz||!src||!isObjective(src)) return;
    var copy=JSON.parse(JSON.stringify(src));
    copy.id=uid(); copy.sectionId=""; copy.negative=0;
    quiz.questions.push(defaultQuestion(copy));
    saveDB(); toast(t("addedToQuiz")); render();
  },
  newQuizQuestion:function(){ persistQuizFormFields(); ui.pendingQImage=undefined;
    go("questionForm",{questionId:null,qContext:"quiz"}); },
  editQuizQuestion:function(el){ persistQuizFormFields(); ui.pendingQImage=undefined;
    go("questionForm",{questionId:el.getAttribute("data-id"),qContext:"quiz"}); },
  removeQuizQuestion:function(el){
    persistQuizFormFields();
    var quiz=quizById(ui.quizId); if(!quiz) return;
    var qid=el.getAttribute("data-id");
    quiz.questions=quiz.questions.filter(function(q){return q.id!==qid;});
    saveDB(true); render();
  },
  autoPickQuiz:function(){
    persistQuizFormFields();
    var quiz=quizById(ui.quizId); if(!quiz) return;
    var subject=document.getElementById("apSubject").value;
    var topic=document.getElementById("apTopic").value;
    var difficulty=document.getElementById("apDifficulty").value;
    var count=Math.max(1,+document.getElementById("apCount").value||1);
    var existingTexts={};
    quiz.questions.forEach(function(q){existingTexts[q.text]=true;});
    var pool=DB.bank.filter(function(q){
      if(!isObjective(q)) return false;
      if(existingTexts[q.text]) return false;
      if(subject&&String(q.subject||"").toLowerCase()!==subject.toLowerCase()) return false;
      if(topic&&String(q.topic||"").toLowerCase()!==topic.toLowerCase()) return false;
      if(difficulty&&q.difficulty!==difficulty) return false;
      return true;
    });
    var picked=shuffleArr(pool).slice(0,count);
    picked.forEach(function(src){
      var copy=JSON.parse(JSON.stringify(src));
      copy.id=uid(); copy.sectionId=""; copy.negative=0;
      quiz.questions.push(defaultQuestion(copy));
    });
    saveDB();
    toast(picked.length<count
      ? t("autoPickShortage",{n:picked.length})
      : t("autoPicked",{n:picked.length}));
    render();
  },
  startDailyQuiz:function(el){
    var quiz=quizById(el.getAttribute("data-id")); if(!quiz) return;
    var stu0=studentById(ui.session.studentId);
    if(!profileComplete(stu0)){ go("completeProfileForm"); return; }
    if(!quizTargetedTo(quiz,stu0)){ toast(t("notForYourMedium")); return; }
    if(!(quiz.questions&&quiz.questions.length)&&quizQCount(quiz)&&
       typeof gsEnsureQuizQuestions==="function"&&gsIsConnected()&&GS.token){
      showBusy("loading");
      gsEnsureQuizQuestions(quiz.id).then(function(){
        hideBusy(); actions.startDailyQuiz(el);
      }).catch(function(err){
        hideBusy(); toast((err&&err.message)||t("loadFailed"));
      });
      return;
    }
    var stu=studentById(ui.session.studentId);
    var existing=attemptOnDate(stu.id,isoDay(0));
    if(existing&&existing.status==="submitted"){
      go("quizResult",{quizAttemptId:existing.id}); return;
    }
    if(existing&&existing.status==="inprogress"){
      go("quizTake",{quizId:existing.quizId,qIndex:0}); return;
    }
    openModal('<h2>'+esc(t("startQuizTitle"))+'</h2>'+
      '<p class="strong">'+esc(quiz.title)+'</p>'+
      '<div class="meta" style="margin-bottom:10px"><span>'+
        esc(t("quizQuestionsCount",{n:quizQCount(quiz)}))+'</span><span>'+
        quiz.minutes+' '+esc(t("minutes"))+'</span><span>'+
        esc(t("pointsPerCorrectShort",{n:quiz.pointsPerCorrect}))+'</span></div>'+
      '<div class="warnbox">'+esc(t("quizOneAttemptRule"))+'</div>'+
      '<div class="actions"><button type="button" class="btn" data-action="closeModal">'+
        esc(t("cancel"))+'</button>'+
      '<button type="button" class="btn primary" data-action="modalConfirm">'+
        esc(t("startNow"))+'</button></div>',
      function(){
        var attempt={id:uid(),quizId:quiz.id,studentId:stu.id,date:isoDay(0),
          answers:{},status:"inprogress",startedAt:Date.now(),submittedAt:null};
        DB.quizAttempts.push(attempt); saveDB();
        go("quizTake",{quizId:quiz.id,qIndex:0});
      });
  },
  resumeDailyQuiz:function(el){
    var quizId=el.getAttribute("data-id");
    if(typeof gsEnsureQuizQuestions==="function"){
      showBusy("loading");
      gsEnsureQuizQuestions(quizId).then(function(){
        hideBusy(); go("quizTake",{quizId:quizId,qIndex:0});
      }).catch(function(err){
        hideBusy(); toast((err&&err.message)||t("loadFailed"));
      });
      return;
    }
    go("quizTake",{quizId:quizId,qIndex:0});
  },
  viewQuizResultBtn:function(el){
    var attemptId=el.getAttribute("data-id");
    var attempt=(DB.quizAttempts||[]).find(function(a){
      return a.id===attemptId; });
    if(attempt&&typeof gsEnsureQuizQuestions==="function"){
      showBusy("loading");
      gsEnsureQuizQuestions(attempt.quizId).then(function(){
        hideBusy(); go("quizResult",{quizAttemptId:attemptId});
      }).catch(function(){
        hideBusy(); go("quizResult",{quizAttemptId:attemptId});
      });
      return;
    }
    go("quizResult",{quizAttemptId:attemptId});
  },
  quizGoto:function(el){ ui.qIndex=+el.getAttribute("data-i"); render(); },
  quizPrev:function(){ ui.qIndex=Math.max(0,ui.qIndex-1); render(); },
  quizNext:function(){ ui.qIndex=ui.qIndex+1; render(); },
  askSubmitQuiz:function(){
    var quiz=quizById(ui.quizId), attempt=currentQuizAttempt();
    if(!quiz||!attempt) return;
    var answered=quiz.questions.filter(function(x){
      return isAnswered(x,attempt.answers[x.id]); }).length;
    openModal('<h2>'+esc(t("submitQuiz"))+'</h2><p>'+
      esc(t("submitConfirmBody",{a:answered,b:quiz.questions.length,
        u:quiz.questions.length-answered}))+'</p>'+
      '<p class="muted small">'+esc(t("submitQuizConfirm"))+'</p>'+
      '<div class="actions"><button type="button" class="btn" data-action="closeModal">'+
        esc(t("keepWorking"))+'</button>'+
      '<button type="button" class="btn primary" data-action="modalConfirm">'+
        esc(t("confirmSubmit"))+'</button></div>',
      function(){ finalizeQuiz(false); });
  },
  dqBoardTab:function(el){ ui.dqBoard=el.getAttribute("data-tab"); render(); },
  newSeason:function(){ go("seasons",{seasonId:null}); },
  editSeason:function(el){ go("seasons",{seasonId:el.getAttribute("data-id")}); },
  deleteSeason:function(el){
    var id=el.getAttribute("data-id");
    confirmModal(t("confirmDeleteSeason"),t("yesDelete"),function(){
      DB.seasons=DB.seasons.filter(function(s){return s.id!==id;});
      if(ui.seasonId===id) ui.seasonId=null;
      if(ui.lbSeasonId===id) ui.lbSeasonId=null;
      recalcPoints(); saveDB(); toast(t("deleted")); render();
    },true);
  },
  openSeasonLeaderboard:function(el){
    ui.lbScope="season"; ui.lbSeasonId=el.getAttribute("data-id");
    go("leaderboard");
  },
  studentRewardsAdmin:function(el){
    ui.seasonStudentId=el.getAttribute("data-id");
    go("seasons");
  }
});
Object.assign(forms,{
  dailyQuizForm:function(f){
    var quiz=quizById(ui.quizId); if(!quiz) return;
    var title=f.title.value.trim(), date=f.date.value;
    if(!title||!date){ ui.formError=t("fillAll"); render(); return; }
    var data={title:title,subject:f.subject.value.trim(),date:date,
      cls:f.cls.value.trim(),batch:f.batch.value.trim(),
      targetMediums:readTargetMediums(f),
      minutes:Math.min(120,Math.max(1,+f.minutes.value||5)),
      pointsPerCorrect:Math.max(0,+f.pointsPerCorrect.value||0),
      status:f.status.value};
    if(data.status==="published"&&!quiz.questions.length){
      ui.formError=t("noQuizQuestions"); render(); return;
    }
    var probe=Object.assign({},quiz,data);
    if(quizDuplicateExists(probe)&&!ui.dqDupOk){
      openModal('<h2>'+esc(t("dailyQuiz"))+'</h2><div class="warnbox">'+
        esc(t("quizDuplicateWarn"))+'</div>'+
        '<div class="actions"><button type="button" class="btn" data-action="closeModal">'+
        esc(t("goBack"))+'</button>'+
        '<button type="button" class="btn primary" data-action="modalConfirm">'+
        esc(t("saveAnyway"))+'</button></div>',
        function(){ ui.dqDupOk=true; forms.dailyQuizForm(f); });
      return;
    }
    ui.dqDupOk=false;
    ui.dqWantedStatus=null; ui.dqWantedQuizId=null;
    Object.assign(quiz,data);
    recalcPoints();
    if(!saveDB()){ ui.formError=t("storageFull"); render(); return; }
    toast(t("quizSaved")); render();
  },
  seasonForm:function(f){
    var name=f.name.value.trim(), start=f.start.value, end=f.end.value;
    if(!name||!start||!end||end<start){ ui.formError=t("fillAll"); render(); return; }
    var data={name:name,start:start,end:end,status:f.status.value,
      rules:{examPointsPerPercent:Math.max(0,+f.examPointsPerPercent.value||0),
        quizPointsPerCorrect:Math.max(0,+f.quizPointsPerCorrect.value||0),
        streakBonus:Math.max(0,+f.streakBonus.value||0),
        participation:Math.max(0,+f.participation.value||0)}};
    var season;
    if(ui.seasonId&&seasonById(ui.seasonId)){
      season=seasonById(ui.seasonId); Object.assign(season,data);
    }else{
      data.id=uid(); DB.seasons.push(data); season=data; ui.seasonId=data.id;
    }
    if(season.status==="active"){
      DB.seasons.forEach(function(s){
        if(s.id!==season.id&&s.status==="active") s.status="archived"; });
    }
    recalcPoints(); checkAllBadges();
    if(!saveDB()){ ui.formError=t("storageFull"); render(); return; }
    toast(t("seasonSaved")); render();
  }
});
Object.assign(changes,{
  dqReportDate:function(el){ ui.dqReportDate=el.value; render(); },
  lbSeason:function(el){ ui.lbSeasonId=el.value; render(); },
  seasonStudent:function(el){ ui.seasonStudentId=el.value; render(); },
  quizMcq:function(el){
    var quiz=quizById(ui.quizId), attempt=currentQuizAttempt();
    if(!quiz||!attempt) return;
    var qid=quiz.questions[ui.qIndex].id;
    if(!attempt.answers[qid]) attempt.answers[qid]={};
    attempt.answers[qid].mcq=+el.value;
    saveDB(true);
    [].forEach.call(document.querySelectorAll(".opt"),function(o){
      o.classList.toggle("selected",o.querySelector("input").checked);
    });
    updateQuizPalette();
  },
  quizMulti:function(el){
    var quiz=quizById(ui.quizId), attempt=currentQuizAttempt();
    if(!quiz||!attempt) return;
    var qid=quiz.questions[ui.qIndex].id;
    if(!attempt.answers[qid]) attempt.answers[qid]={};
    attempt.answers[qid].multi=[].map.call(
      document.querySelectorAll('input[name="quizMulti"]:checked'),
      function(x){return +x.value;});
    saveDB(true);
    [].forEach.call(document.querySelectorAll(".opt"),function(o){
      o.classList.toggle("selected",o.querySelector("input").checked);
    });
    updateQuizPalette();
  },
  quizMatch:function(el){
    var quiz=quizById(ui.quizId), attempt=currentQuizAttempt();
    if(!quiz||!attempt) return;
    var qid=quiz.questions[ui.qIndex].id;
    if(!attempt.answers[qid]) attempt.answers[qid]={};
    if(!attempt.answers[qid].match) attempt.answers[qid].match={};
    attempt.answers[qid].match[el.getAttribute("data-i")]=el.value;
    saveDB(true);
    updateQuizPalette();
  }
});
Object.assign(inputs,{
  quizFill:function(el){
    var quiz=quizById(ui.quizId), attempt=currentQuizAttempt();
    if(!quiz||!attempt) return;
    var qid=quiz.questions[ui.qIndex].id;
    if(!attempt.answers[qid]) attempt.answers[qid]={};
    attempt.answers[qid].text=el.value;
    saveDB(true); /* autosave, no re-render while typing */
    updateQuizPalette();
  }
});


/* ============ release handlers: setup and backup ============ */
Object.assign(actions,{
  exportBackup:function(){
    if(!ui.session||ui.session.role!=="admin") return;
    downloadBlob(new Blob([JSON.stringify(DB,null,2)],
      {type:"application/json"}),"ict-pulse-backup-"+isoDay(0)+".json");
    toast(t("backupExported"));
  }
});
Object.assign(forms,{
  setupForm:function(f){
    var draft={platformName:f.platformName.value.trim(),
      adminName:f.adminName.value.trim(),pin:f.pin.value.trim(),
      confirmPin:f.confirmPin.value.trim()};
    ui.setupDraft=draft;
    if(!draft.platformName||!draft.adminName){
      ui.loginError=t("fillAll"); render(); return;
    }
    if(!/^\d{4,6}$/.test(draft.pin)){
      ui.loginError=t("pinMustBeDigits"); render(); return;
    }
    if(draft.pin!==draft.confirmPin){
      ui.loginError=t("pinMismatch"); render(); return;
    }
    DB.platformName=draft.platformName;
    DB.adminName=draft.adminName;
    DB.adminPin=draft.pin;
    if(!saveDB()){ ui.loginError=t("storageFull"); render(); return; }
    ui.setupDraft=null; ui.loginError="";
    ui.session={role:"admin"};
    toast(t("setupComplete"));
    go("dashboard");
  },
  platformForm:function(f){
    var platform=f.platformName.value.trim(), admin=f.adminName.value.trim();
    if(!platform||!admin){ ui.formError=t("fillAll"); render(); return; }
    DB.platformName=platform; DB.adminName=admin;
    if(!saveDB()){ ui.formError=t("storageFull"); render(); return; }
    toast(t("platformSaved")); render();
  }
});
Object.assign(changes,{
  importBackup:function(el){
    var file=el.files&&el.files[0]; el.value=""; if(!file) return;
    showPill("uploading");
    readFileAsText(file,function(text){
      hidePill();
      var parsed;
      try{ parsed=JSON.parse(text); }catch(e){ parsed=null; }
      if(!parsed||typeof parsed!=="object"||
         !Array.isArray(parsed.students)||!Array.isArray(parsed.exams)||
         !Array.isArray(parsed.submissions)){
        toast(t("backupInvalid")); return;
      }
      var hadLegacy=hasLegacyFlag(parsed);
      var imported=cleanLegacyData(parsed);
      if(!imported){ toast(t("backupInvalid")); return; }
      if(!hadLegacy){
        imported.platformName=parsed.platformName||imported.platformName;
        imported.adminName=parsed.adminName||"";
        imported.adminPin=parsed.adminPin||null;
        imported.commentBank=Array.isArray(parsed.commentBank)?parsed.commentBank:[];
      }
      DB=imported;
      if(typeof gsOnBackupImported==="function") gsOnBackupImported();
      if(!DB.lang) DB.lang=CONFIG.settings.defaultLanguage||"en";
      normalizeDB();
      store.del(LEGACY_DB_KEY);
      if(!saveDB()){ toast(t("storageFull")); return; }
      ui.session=null; ui.view="login"; ui.setupDraft=null;
      ui.loginTab=ENTRY==="student"?"student":"admin";
      toast(t("backupImported")); render();
    });
  }
});
Object.assign(inputs,{
  setupField:function(el){
    if(!ui.setupDraft)
      ui.setupDraft={platformName:platformName(),adminName:"",pin:"",confirmPin:""};
    ui.setupDraft[el.getAttribute("data-field")]=el.value;
  }
});


/* ============ Google Sheets central data ============ */
var GS_KEY="ict_pulse_google_sheets_v1";
var GS={url:"",token:"",role:"",studentId:"",revision:0,lastSync:0,
  pending:false,disabled:false,status:"local",message:"",adminExists:null,
  counts:null,conflict:false,applying:false,pushing:false,pulling:false,
  dirtySeq:0,pushTimer:null,health:null,versions:{},cacheRole:"",
  cacheStudentId:"",partial:false,dataPending:false,stale:false,summary:null,
  inflight:{},pullPromise:null,pushPromise:null,hydrating:{},
  questionsLoading:{},lastPullAt:0,loadedCollections:{},
  lazyAdmin:false,leaderboardLoaded:false,collectionsLoading:{}};

function gsLoadLocal(){
  try{
    var raw=store.get(GS_KEY);
    if(raw){
      var saved=JSON.parse(raw);
      ["url","role","studentId","revision","lastSync","pending",
       "disabled","versions","cacheRole","cacheStudentId","summary",
       "loadedCollections","leaderboardLoaded"]
        .forEach(function(k){ if(saved[k]!=null) GS[k]=saved[k]; });
      GS.token=""; /* session token is memory-only, never stored */
      if(saved.adminExists!=null) GS.adminExists=!!saved.adminExists;
    }
  }catch(e){}
  if(!GS.versions||typeof GS.versions!=="object") GS.versions={};
  /* Cache written by the previous version: it belongs to the last role. */
  if(!GS.cacheRole&&GS.role){
    GS.cacheRole=GS.role; GS.cacheStudentId=GS.studentId||"";
  }
  GS.status=gsEffectiveUrl()?(navigator.onLine===false?"offline":"online"):"local";
}

function gsSaveLocal(){
  store.set(GS_KEY,JSON.stringify({url:GS.url,role:GS.role,
    studentId:GS.studentId,revision:GS.revision,lastSync:GS.lastSync,
    pending:GS.pending,disabled:GS.disabled,versions:GS.versions,
    cacheRole:GS.cacheRole,cacheStudentId:GS.cacheStudentId,
    adminExists:GS.adminExists,summary:GS.summary,
    loadedCollections:GS.loadedCollections,
    leaderboardLoaded:GS.leaderboardLoaded}));
}
function gsCacheMatches(role,studentId){
  return !!GS.cacheRole&&GS.cacheRole===role&&
    (role==="admin"||GS.cacheStudentId===studentId);
}
function gsLoginPayload(){
  return {fast:true,clientVersion:APP_VERSION,
    knownRevision:GS.revision||0,versions:GS.versions||{},
    cacheRole:GS.cacheRole||"",cacheStudentId:GS.cacheStudentId||""};
}
function gsApplyMeta(res){
  if(!res) return;
  if(res.revision!=null) GS.revision=Number(res.revision)||0;
  if(res.versions&&typeof res.versions==="object"){
    if(res.collections){
      Object.keys(res.collections).forEach(function(name){
        if(res.versions[name]) GS.versions[name]=res.versions[name];
      });
    }else GS.versions=res.versions;
  }
  if(res.counts) GS.counts=res.counts;
  if(res.summary) GS.summary=res.summary;
  if(res.adminExists!=null) GS.adminExists=!!res.adminExists;
  if(res.platformName&&DB) DB.platformName=res.platformName;
  if(res.adminName!=null&&DB) DB.adminName=res.adminName;
}
function gsEffectiveUrl(){
  if(GS.url) return GS.url;
  if(!GS.disabled&&CONFIG.googleSheetsWebAppUrl)
    return String(CONFIG.googleSheetsWebAppUrl).trim();
  return "";
}
function gsIsConnected(){ return !!gsEffectiveUrl()&&!GS.disabled; }
function gsSanitizedMode(){
  return gsIsConnected()&&GS.role!=="admin";
}
function gsValidUrl(url){
  return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(?:\?.*)?$/
    .test(String(url||"").trim());
}
function gsSetStatus(status,message){
  GS.status=status;
  if(message!=null) GS.message=message;
  gsSaveLocal();
}
function gsStatusLabel(){
  if(!gsIsConnected()) return t("gsThisDevice");
  if(GS.status==="syncing") return t("gsSyncing");
  if(GS.status==="failed") return t("gsSyncFailed");
  if(GS.status==="offline"||navigator.onLine===false) return t("gsOffline");
  return t("gsOnline");
}
function gsCountsOf(state){
  state=state||DB;
  return {students:(state.students||[]).length,exams:(state.exams||[]).length,
    submissions:(state.submissions||[]).length};
}
function gsCountsText(counts){
  counts=counts||gsCountsOf();
  return t("gsCountsLine",{students:counts.students||0,
    exams:counts.exams||0,submissions:counts.submissions||0});
}
function gsGuideHtml(){
  return '<details style="margin-top:14px"><summary class="strong" '+
    'style="cursor:pointer;min-height:36px">'+esc(t("gsGuideTitle"))+'</summary>'+
    '<ol class="gs-steps">'+t("gsGuideSteps").split("|").map(function(step){
      return '<li>'+esc(step)+'</li>'; }).join("")+'</ol></details>';
}
function gsConnectionFieldsHtml(context){
  var url=ui.gsUrlDraft!=null?ui.gsUrlDraft:gsEffectiveUrl();
  var health=ui.gsHealth;
  var migration=ui.gsMigration;
  var html='<label class="field"><span>'+esc(t("gsUrlLabel"))+'</span>'+
    '<input type="text" id="gsUrlInput" value="'+esc(url)+'" '+
    'data-input="gsUrlField" autocomplete="off" spellcheck="false" '+
    'placeholder="https://script.google.com/macros/s/…/exec" aria-label="'+
    esc(t("gsUrlLabel"))+'"><span class="hint">'+esc(t("gsUrlHint"))+
    '</span></label>';
  if(health){
    html+='<div class="'+(health.ok?"okbox":"err")+'" role="status">'+
      esc(health.messageKey?t(health.messageKey):health.message)+
      (health.counts?'<div class="small" style="margin-top:5px">'+
        esc(gsCountsText(health.counts))+'</div>':"")+'</div>';
  }
  if(GS.message&&context==="settings"){
    html+='<div class="'+(GS.status==="failed"?"err":"okbox")+'" role="status">'+
      esc(L.en[GS.message]?t(GS.message):GS.message)+'</div>';
  }
  if(health&&health.ok&&health.adminExists&&!GS.token){
    html+='<label class="field" style="max-width:320px"><span>'+
      esc(t("gsAdminPinCentral"))+'</span>'+
      '<input type="password" id="gsPinInput" inputmode="numeric" '+
      'autocomplete="current-password" aria-label="'+
      esc(t("gsAdminPinCentral"))+'"></label>';
  }
  html+='<div class="rowactions">'+
    '<button type="button" class="btn" data-action="gsTest">'+
      esc(t("gsTest"))+'</button>'+
    '<button type="button" class="btn primary" data-action="gsConnect">'+
      esc(t("gsConnect"))+'</button>';
  if(gsIsConnected()&&GS.token){
    html+='<button type="button" class="btn" data-action="gsSyncNow">'+
      esc(t("gsSyncNow"))+'</button>';
  }
  if(gsIsConnected()){
    html+='<button type="button" class="btn danger" data-action="gsDisconnect">'+
      esc(t("gsDisconnect"))+'</button>';
  }
  html+='</div>';
  if(migration){
    html+='<div class="warnbox" style="margin-top:14px"><div class="strong">'+
      esc(t("gsMigrationTitle"))+'</div>'+
      '<div class="gs-counts"><div class="gs-countbox"><div class="strong">'+
        esc(t("gsLocalCounts"))+'</div><div>'+esc(gsCountsText(migration.localCounts))+
      '</div></div><div class="gs-countbox"><div class="strong">'+
        esc(t("gsCentralCounts"))+'</div><div>'+esc(gsCountsText(migration.centralCounts))+
      '</div></div></div>'+
      '<div class="rowactions">'+
      '<button type="button" class="btn primary" data-action="gsUploadMigration">'+
        esc(t("gsUploadMine"))+'</button>'+
      '<button type="button" class="btn" data-action="gsDownloadMigration">'+
        esc(t("gsDownloadCentral"))+'</button>'+
      '</div></div>';
  }else if(GS.conflict&&GS.token){
    html+='<div class="warnbox" style="margin-top:14px">'+esc(t("gsConflict"))+
      '<div class="rowactions" style="margin-top:10px">'+
      '<button type="button" class="btn primary" data-action="gsUploadMigration">'+
        esc(t("gsUploadMine"))+'</button>'+
      '<button type="button" class="btn" data-action="gsDownloadMigration">'+
        esc(t("gsDownloadCentral"))+'</button></div></div>';
  }
  return html;
}
function gsSettingsCardHtml(admin){
  if(!admin) return "";
  return '<section class="card gs-card" style="max-width:760px"><h2>'+
    esc(t("gsTitle"))+'</h2><p>'+esc(t("gsSub"))+'</p>'+
    '<div class="gs-status"><span class="chip '+
      (gsIsConnected()?"published":"awaiting")+'">'+
      esc(gsIsConnected()?t("gsConnected"):t("gsThisDevice"))+'</span>'+
      '<span class="chip">'+esc(gsStatusLabel())+'</span>'+
      (GS.pending?'<span class="chip pending">'+esc(t("gsPending"))+'</span>':"")+
      (gsIsConnected()?'<span class="chip">'+esc(t("gsRevision"))+' '+
        esc(String(GS.revision||0))+'</span>':"")+'</div>'+
    '<p class="hint">'+esc(t("gsLastSync"))+': '+
      esc(GS.lastSync?fmtDateTime(GS.lastSync):t("gsNever"))+'</p>'+
    gsConnectionFieldsHtml("settings")+
    '<p class="hint" style="margin-top:12px">'+esc(t("gsDataJsonNote"))+'</p>'+
    '<div class="rowactions" style="margin-top:8px">'+
    '<button type="button" class="btn small" data-action="gsCopyStudentNote">'+
      esc(t("gsCopyStudentNote"))+'</button></div>'+
    gsGuideHtml()+'</section>';
}

function gsApiOnce(action,payload,urlOverride){
  var url=String(urlOverride||gsEffectiveUrl()||"").trim();
  if(!gsValidUrl(url)){
    var bad=new Error(t("gsWrongUrl")); bad.code="WRONG_URL";
    return Promise.reject(bad);
  }
  var body=Object.assign({action:action,clientVersion:APP_VERSION},
    payload||{});
  if(GS.token&&body.token==null&&
     ["health","test","ping","bootstrap","setupAdmin","adminLogin",
      "studentLogin","register"].indexOf(action)<0){
    body.token=GS.token;
  }
  var controller=typeof AbortController!=="undefined"?new AbortController():null;
  var timeoutMs=action==="uploadFile"?60000:
    action==="saveState"?45000:20000;
  var timer=controller?setTimeout(function(){ controller.abort(); },timeoutMs):null;
  return fetch(url,{method:"POST",redirect:"follow",
    headers:{"Content-Type":"text/plain;charset=utf-8"},
    body:JSON.stringify(body),
    signal:controller?controller.signal:undefined})
  .then(function(response){
    if(timer) clearTimeout(timer);
    return response.text().then(function(text){
      var data=null;
      try{ data=JSON.parse(text); }catch(e){}
      if(!data){
        var err=new Error(t("gsTestFail")); err.code="BAD_RESPONSE";
        throw err;
      }
      if(!data.ok){
        var apiErr=new Error(data.message||t("gsTestFail"));
        apiErr.code=data.code||"SERVER_ERROR";
        apiErr.revision=data.revision;
        apiErr.counts=data.counts;
        throw apiErr;
      }
      return data;
    });
  }).catch(function(err){
    if(timer) clearTimeout(timer);
    if(err&&err.code) throw err;
    var wrapped=new Error(navigator.onLine===false?t("gsOffline"):
      t("gsTestFail"));
    wrapped.code=navigator.onLine===false?"OFFLINE":"NETWORK";
    throw wrapped;
  });
}
function gsApi(action,payload,urlOverride){
  /* Single-flight: identical reads in flight share one Google request.
     Safe reads retry once on a network failure; logins/writes never do. */
  var readActions=["ping","bootstrap","health","test","getState",
    "getExamQuestions","getQuizQuestions","validateAccessCode"];
  var isRead=readActions.indexOf(action)>-1;
  var key=isRead?action+"|"+(urlOverride||"")+"|"+
    JSON.stringify(payload||{}):"";
  if(key&&GS.inflight[key]) return GS.inflight[key];
  var job=gsApiOnce(action,payload,urlOverride).catch(function(err){
    var retryable=["ping","bootstrap","getState","health"]
      .indexOf(action)>-1;
    if(retryable&&err&&err.code==="NETWORK"){
      return new Promise(function(resolve){
        setTimeout(resolve,700);
      }).then(function(){
        return gsApiOnce(action,payload,urlOverride);
      });
    }
    throw err;
  });
  if(key){
    GS.inflight[key]=job;
    var clear=function(){ if(GS.inflight[key]===job) delete GS.inflight[key]; };
    job.then(clear,clear);
  }
  return job;
}

function gsCarryLocalExtras(oldDB){
  /* Keep already-downloaded question sets and file contents when a delta
     replaces a collection with metadata-only records. */
  if(!oldDB||!DB) return;
  [["exams"],["dailyQuizzes"]].forEach(function(pair){
    var name=pair[0], oldById={};
    (oldDB[name]||[]).forEach(function(r){ oldById[r.id]=r; });
    (DB[name]||[]).forEach(function(r){
      var old=oldById[r.id];
      if(old&&old.questions&&old.questions.length&&
         !(r.questions&&r.questions.length)) r.questions=old.questions;
    });
  });
  var files={};
  gsCollectDriveRefs(oldDB).forEach(function(ref){
    if(ref.parent[ref.key]) files[ref.id]=ref.parent[ref.key];
  });
  gsCollectDriveRefs(DB).forEach(function(ref){
    if(!ref.parent[ref.key]&&files[ref.id])
      ref.parent[ref.key]=files[ref.id];
  });
}
function gsApplyState(state,revision,options){
  options=options||{};
  if(!state||typeof state!=="object") return;
  var lang=DB&&DB.lang?DB.lang:state.lang;
  var oldDB=DB;
  var localInProgress=[];
  var localQuizInProgress=[];
  if(options.preserveLocalAttempts&&ui.session&&ui.session.role==="student"){
    localInProgress=(DB.submissions||[]).filter(function(s){
      return s.studentId===ui.session.studentId&&s.status==="inprogress"; });
    localQuizInProgress=(DB.quizAttempts||[]).filter(function(a){
      return a.studentId===ui.session.studentId&&a.status==="inprogress"; });
  }
  GS.applying=true;
  DB=state;
  if(lang) DB.lang=lang;
  normalizeDB();
  gsCarryLocalExtras(oldDB);
  localInProgress.forEach(function(local){
    var i=DB.submissions.findIndex(function(s){return s.id===local.id;});
    if(i>-1) DB.submissions[i]=local; else DB.submissions.push(local);
  });
  localQuizInProgress.forEach(function(local){
    var i=DB.quizAttempts.findIndex(function(a){return a.id===local.id;});
    if(i>-1) DB.quizAttempts[i]=local; else DB.quizAttempts.push(local);
  });
  if(revision!=null) GS.revision=Number(revision)||0;
  if(options.res) gsApplyMeta(options.res);
  GS.lastSync=Date.now();
  GS.conflict=false;
  GS.partial=false; GS.dataPending=false; GS.stale=false;
  if(GS.role){ GS.cacheRole=GS.role; GS.cacheStudentId=GS.studentId||""; }
  persistDB();
  saveDirty=false;
  GS.applying=false;
  gsSaveLocal();
}
function gsApplyDelta(res,options){
  options=options||{};
  if(!res) return;
  /* Only scoped collections from authenticated endpoints are applied;
     a legacy full-state field is never accepted by this client. */
  var oldDB=DB;
  var localInProgress=[], localQuizInProgress=[];
  if(options.preserveLocalAttempts&&ui.session&&ui.session.role==="student"){
    localInProgress=(DB.submissions||[]).filter(function(s){
      return s.studentId===ui.session.studentId&&s.status==="inprogress"; });
    localQuizInProgress=(DB.quizAttempts||[]).filter(function(a){
      return a.studentId===ui.session.studentId&&a.status==="inprogress"; });
  }
  GS.applying=true;
  var collections=res.collections||{};
  Object.keys(collections).forEach(function(name){
    if(Array.isArray(collections[name])){
      DB[name]=collections[name];
      GS.loadedCollections[name]=true;
    }
  });
  if(GS.role==="student"&&options.scope==="leaderboard")
    GS.leaderboardLoaded=true;
  if(GS.lazyAdmin&&Object.keys(GS.loadedCollections).length>=13){
    GS.lazyAdmin=false; GS.partial=false;
  }
  var deltas=res.recordDeltas||{};
  Object.keys(deltas).forEach(function(name){
    if(!Array.isArray(DB[name])) DB[name]=[];
    (deltas[name]||[]).forEach(function(record){
      var i=DB[name].findIndex(function(r){return r.id===record.id;});
      if(i>-1) DB[name][i]=record; else DB[name].push(record);
    });
  });
  if(res.settings) DB.settings=res.settings;
  if(res.stateMeta){
    if(res.stateMeta.platformName) DB.platformName=res.stateMeta.platformName;
    if(res.stateMeta.adminName!=null) DB.adminName=res.stateMeta.adminName;
    if(res.stateMeta.adminPin!==undefined) DB.adminPin=res.stateMeta.adminPin;
    if(res.stateMeta.settings) DB.settings=res.stateMeta.settings;
  }
  normalizeDB();
  gsCarryLocalExtras(oldDB);
  localInProgress.forEach(function(local){
    var i=DB.submissions.findIndex(function(s){return s.id===local.id;});
    if(i>-1) DB.submissions[i]=local; else DB.submissions.push(local);
  });
  localQuizInProgress.forEach(function(local){
    var i=DB.quizAttempts.findIndex(function(a){return a.id===local.id;});
    if(i>-1) DB.quizAttempts[i]=local; else DB.quizAttempts.push(local);
  });
  gsApplyMeta(res);
  GS.lastSync=Date.now();
  GS.conflict=false;
  if(!GS.lazyAdmin) GS.partial=false;
  GS.dataPending=false; GS.stale=false;
  if(GS.role){ GS.cacheRole=GS.role; GS.cacheStudentId=GS.studentId||""; }
  persistDB();
  saveDirty=false;
  GS.applying=false;
  gsSaveLocal();
}

function gsOnLocalSave(){
  if(GS.applying||!gsIsConnected()||!GS.token) return;
  GS.pending=true;
  GS.dirtySeq++;
  gsSaveLocal();
  if(GS.pushTimer) clearTimeout(GS.pushTimer);
  GS.pushTimer=setTimeout(function(){ gsPush(); },900);
}
function gsDataUrlParts(dataUrl){
  var match=String(dataUrl||"").match(/^data:([^;,]+)?(;base64)?,(.*)$/);
  if(!match) return null;
  return {type:match[1]||"application/octet-stream",base64:match[3]||""};
}
function gsPrepareUploads(value,path){
  path=path||"";
  if(Array.isArray(value)){
    return Promise.all(value.map(function(item,i){
      return gsPrepareUploads(item,path+"["+i+"]"); }));
  }
  if(!value||typeof value!=="object") return Promise.resolve();
  var jobs=[];
  Object.keys(value).forEach(function(key){
    var item=value[key];
    if(typeof item==="string"&&item.indexOf("data:image/")===0&&
       item.length>5000){
      jobs.push(gsUploadDataUrl(item,"annotation.png","image/png","annotation")
        .then(function(meta){ value[key]="drive:"+meta.fileId; }));
    }else if(item&&typeof item==="object"){
      if(typeof item.dataUrl==="string"&&item.dataUrl.indexOf("data:")===0){
        if(item.driveFileId){
          item.dataUrl="";
        }else{
          var parts=gsDataUrlParts(item.dataUrl);
          var kind=/proof|payment/i.test(path+key)?"payment":
            /paper/i.test(path+key)?"paper":
            /image/i.test(path+key)?"question":"answer";
          jobs.push(gsUploadDataUrl(item.dataUrl,item.name||"upload",
            item.type||(parts&&parts.type)||"application/octet-stream",kind)
            .then(function(meta){
              item.driveFileId=meta.fileId;
              item.name=meta.name; item.type=meta.type; item.size=meta.size;
              item.dataUrl="";
            }));
        }
      }else{
        jobs.push(gsPrepareUploads(item,path+"."+key));
      }
    }
  });
  return Promise.all(jobs);
}
function gsUploadDataUrl(dataUrl,name,type,kind){
  var parts=gsDataUrlParts(dataUrl);
  if(!parts) return Promise.reject(new Error(t("gsSyncFailMsg")));
  return gsApi("uploadFile",{name:name,type:type||parts.type,kind:kind,
    dataBase64:parts.base64}).then(function(res){ return res.file; });
}
function gsCollectDriveRefs(value,refs,seen){
  refs=refs||[]; seen=seen||{};
  if(Array.isArray(value)){
    value.forEach(function(item){ gsCollectDriveRefs(item,refs,seen); });
    return refs;
  }
  if(!value||typeof value!=="object") return refs;
  Object.keys(value).forEach(function(key){
    var item=value[key];
    if(typeof item==="string"&&item.indexOf("drive:")===0){
      var id=item.slice(6);
      if(!seen[id]){ seen[id]=true; refs.push({parent:value,key:key,id:id}); }
    }else if(item&&typeof item==="object"){
      if(item.driveFileId&&!item.dataUrl&&!seen[item.driveFileId]){
        seen[item.driveFileId]=true;
        refs.push({parent:item,key:"dataUrl",id:item.driveFileId});
      }
      gsCollectDriveRefs(item,refs,seen);
    }
  });
  return refs;
}

function gsHydrateVisible(){
  /* Files download only for the screen being opened, never in bulk after
     login/sync. At most 40 refs, four at a time. */
  if(!gsIsConnected()||!GS.token||!DB||!ui.session) return;
  var roots=[];
  var view=ui.view;
  if(view==="markingDetail"){
    var sub=subById(ui.subId);
    roots=[sub,sub?examById(sub.examId):null];
  }else if(view==="myResult"){
    var s2=subById(ui.subId);
    roots=[s2,s2?examById(s2.examId):null];
  }else if(view==="questions"||view==="questionForm"){
    roots=[examById(ui.examId)];
  }else if(view==="bank"||view==="bankPicker"||view==="quizBankPicker"){
    roots=[DB.bank];
  }else if(view==="payments"){
    roots=[(DB.payments||[]).slice(0,24)];
  }else if(view==="payExam"){
    roots=[examById(ui.payExamId),
      (DB.payments||[]).filter(function(p){
        return p.examId===ui.payExamId&&
          p.studentId===ui.session.studentId; })];
  }else if(view==="instructions"||view==="takeExam"){
    roots=[examById(ui.examId)];
  }else if(view==="quizTake"||view==="quizResult"||view==="dailyQuizForm"){
    roots=[quizById(ui.quizId)];
  }else return;
  var refs=[];
  roots.forEach(function(root){
    if(root) gsCollectDriveRefs(root,refs,{}); });
  refs=refs.filter(function(ref){
    return !ref.parent[ref.key]&&!GS.hydrating[ref.id];
  }).slice(0,40);
  if(!refs.length) return;
  var viewAtStart=view, filled=0, index=0;
  function worker(){
    if(index>=refs.length) return Promise.resolve();
    var ref=refs[index++];
    GS.hydrating[ref.id]=true;
    return gsApi("downloadFile",{fileId:ref.id}).then(function(res){
      ref.parent[ref.key]=res.dataUrl; filled++;
    }).catch(function(){}).then(function(){
      delete GS.hydrating[ref.id];
      return worker();
    });
  }
  Promise.all([worker(),worker(),worker(),worker()]).then(function(){
    if(filled&&ui.session&&ui.view===viewAtStart){
      persistDB();
      render();
    }
  });
}
function gsEnsureExamQuestions(examId){
  var exam=examById(examId);
  if(!exam||(exam.questions&&exam.questions.length)||!qCount(exam)||
     !gsIsConnected()||!GS.token) return Promise.resolve(true);
  if(GS.questionsLoading["exam:"+examId])
    return GS.questionsLoading["exam:"+examId];
  var job=gsApi("getExamQuestions",{examId:examId}).then(function(res){
    var current=examById(examId);
    if(current&&res.questions){
      current.questions=res.questions;
      if(res.sections) current.sections=res.sections;
      if(res.paperPdf!==undefined) current.paperPdf=res.paperPdf;
      current.questionCount=res.questionCount||res.questions.length;
      if(res.totalMarksCache!=null)
        current.totalMarksCache=res.totalMarksCache;
      normalizeDB();
      persistDB();
    }
    return true;
  }).catch(function(err){
    if(err&&err.code==="UNKNOWN_ACTION"){
      return gsPull({force:true}).then(function(){
        var current=examById(examId);
        return !!(current&&current.questions&&current.questions.length);
      });
    }
    throw err;
  });
  GS.questionsLoading["exam:"+examId]=job;
  var clear=function(){ delete GS.questionsLoading["exam:"+examId]; };
  job.then(clear,clear);
  return job;
}
function gsEnsureQuizQuestions(quizId){
  var quiz=quizById(quizId);
  if(!quiz||(quiz.questions&&quiz.questions.length)||!quizQCount(quiz)||
     !gsIsConnected()||!GS.token) return Promise.resolve(true);
  if(GS.questionsLoading["quiz:"+quizId])
    return GS.questionsLoading["quiz:"+quizId];
  var job=gsApi("getQuizQuestions",{quizId:quizId}).then(function(res){
    var current=quizById(quizId);
    if(current&&res.questions){
      current.questions=res.questions;
      current.questionCount=res.questionCount||res.questions.length;
      normalizeDB();
      persistDB();
    }
    return true;
  }).catch(function(err){
    if(err&&err.code==="UNKNOWN_ACTION"){
      return gsPull({force:true}).then(function(){
        var current=quizById(quizId);
        return !!(current&&current.questions&&current.questions.length);
      });
    }
    throw err;
  });
  GS.questionsLoading["quiz:"+quizId]=job;
  var clear=function(){ delete GS.questionsLoading["quiz:"+quizId]; };
  job.then(clear,clear);
  return job;
}

function gsPush(options){
  options=options||{};
  if(!gsIsConnected()||!GS.token) return Promise.resolve(false);
  if(GS.partial&&!Object.keys(GS.loadedCollections).length){
    /* Summary only, nothing loaded yet: nothing safe to save. */
    GS.pending=true; gsSaveLocal();
    return Promise.resolve(false);
  }
  if(GS.pushing){
    return GS.pushPromise||Promise.resolve(false);
  }
  if(navigator.onLine===false){
    GS.pending=true; gsSetStatus("offline","gsOffline");
    return Promise.resolve(false);
  }
  flushSaveDB();
  GS.pushing=true;
  var seqAtStart=GS.dirtySeq;
  gsSetStatus("syncing","");
  showPill("saving");
  var outgoing;
  if(GS.role==="student"){
    /* Students send only their own records; the server merges them into
       the canonical state and recalculates points/badges. */
    var meRec=(DB.students||[]).find(function(r){
      return r.id===GS.studentId; });
    outgoing={
      profile:meRec?{cls:meRec.cls||"",batch:meRec.batch||"",
        district:meRec.district||"",medium:meRec.medium||""}:null,
      submissions:(DB.submissions||[]).filter(function(r){
        return r.studentId===GS.studentId; }),
      quizAttempts:(DB.quizAttempts||[]).filter(function(r){
        return r.studentId===GS.studentId; }),
      payments:(DB.payments||[]).filter(function(r){
        return r.studentId===GS.studentId; })
    };
    outgoing=cloneJson(outgoing);
  }else if(GS.lazyAdmin){
    /* Send only loaded collections; server merges them into the
       canonical state and leaves unloaded collections untouched. */
    outgoing={platformName:DB.platformName,adminName:DB.adminName,
      lang:DB.lang,settings:DB.settings};
    Object.keys(GS.loadedCollections).forEach(function(name){
      outgoing[name]=cloneJson(DB[name]||[]);
    });
    (outgoing.exams||[]).forEach(function(e){
      delete e.questionCount; delete e.totalMarksCache;
      delete e.sectionCounts; delete e.accessCodeRequired;
    });
    (outgoing.dailyQuizzes||[]).forEach(function(q){
      delete q.questionCount; });
    (outgoing.submissions||[]).forEach(function(r){
      delete r.summaryTotal; delete r.summaryMax; });
  }else{
    outgoing=cloneJson(DB);
    (outgoing.exams||[]).forEach(function(e){
      delete e.questionCount; delete e.totalMarksCache;
      delete e.sectionCounts; delete e.accessCodeRequired;
    });
    (outgoing.dailyQuizzes||[]).forEach(function(q){
      delete q.questionCount; });
    (outgoing.submissions||[]).forEach(function(r){
      delete r.summaryTotal; delete r.summaryMax; });
  }
  var job=gsPrepareUploads(outgoing).then(function(){
    return gsApi("saveState",{state:outgoing,baseRevision:GS.revision,
      force:!!options.force,fast:true,versions:GS.versions||{},
      partialCollections:GS.lazyAdmin?
        Object.keys(GS.loadedCollections):undefined});
  }).then(function(res){
    GS.pushing=false; GS.pushPromise=null; hidePill();
    GS.pending=GS.dirtySeq!==seqAtStart;
    GS.conflict=false;
    gsSetStatus("online","");
    gsApplyMeta(res);
    if(res.collections||res.recordDeltas)
      gsApplyDelta(res,{preserveLocalAttempts:true});
    GS.lastSync=Date.now(); gsSaveLocal();
    if(!GS.pending&&ui.session&&
       ["settings","dashboard","studentHome","leaderboard","marking",
        "results","dailyQuiz","seasons","students","exams","rewards",
        "progress"].indexOf(ui.view)>-1&&
       !document.getElementById("modalRoot").innerHTML&&
       (res.collections||res.recordDeltas)) render();
    if(GS.pending) gsOnLocalSave();
    return true;
  }).catch(function(err){
    GS.pushing=false; GS.pushPromise=null; hidePill();
    GS.pending=true;
    if(err&&err.code==="CONFLICT"){
      GS.conflict=true;
      gsSetStatus("failed","gsConflict");
      toast(t("gsConflict"));
      if(ui.view==="settings") render();
    }else if(err&&err.code==="AUTH_EXPIRED"){
      gsHandleAuthExpired(err);
    }else{
      gsSetStatus(navigator.onLine===false?"offline":"failed",
        (err&&err.message)||t("gsSyncFailMsg"));
    }
    return false;
  });
  GS.pushPromise=job;
  return job;
}

function gsPull(options){
  options=options||{};
  if(!gsIsConnected()) return Promise.resolve(false);
  if(GS.pullPromise) return GS.pullPromise;
  if(GS.pending&&!options.force){
    return gsPush().then(function(ok){
      return ok?gsPull(options):false;
    });
  }
  if(!options.force&&ui.session&&
     ["takeExam","quizTake"].indexOf(ui.view)>-1)
    return Promise.resolve(false);
  if(!GS.token) return gsBootstrapPublic();
  GS.pulling=true;
  gsSetStatus("syncing","");
  var pillTimer=setTimeout(function(){ showPill("syncingNow"); },600);
  var job=gsApi("getState",{fast:true,
    knownRevision:options.knownRevision!=null?options.knownRevision:
      (GS.revision||0),
    versions:options.versions||GS.versions||{},
    cacheRole:GS.cacheRole||"",cacheStudentId:GS.cacheStudentId||"",
    scope:options.scope||undefined,
    collections:options.collections||undefined})
  .then(function(res){
    clearTimeout(pillTimer);
    if(pillCount) hidePill();
    GS.pulling=false; GS.pullPromise=null; GS.lastPullAt=Date.now();
    var changed=false;
    if(res.unchanged){
      gsApplyMeta(res);
      GS.partial=false; GS.dataPending=false; GS.stale=false;
      gsSaveLocal();
    }else if(res.collections||res.recordDeltas){
      gsApplyDelta(res,{preserveLocalAttempts:true,scope:options.scope});
      changed=true;
    }else{
      gsApplyMeta(res);
    }
    GS.pending=false;
    gsSetStatus("online","");
    if(changed&&options.render!==false&&ui.session&&
       ["takeExam","quizTake"].indexOf(ui.view)<0&&
       !/Form$/.test(ui.view||"")&&
       !document.getElementById("modalRoot").innerHTML) render();
    return true;
  }).catch(function(err){
    clearTimeout(pillTimer);
    if(pillCount) hidePill();
    GS.pulling=false; GS.pullPromise=null;
    if(err&&err.code==="AUTH_EXPIRED"&&GS.token){
      gsHandleAuthExpired(err);
    }else{
      GS.stale=!!ui.session;
      gsSetStatus(navigator.onLine===false?"offline":"failed",
        (err&&err.message)||t("gsTestFail"));
    }
    return false;
  });
  GS.pullPromise=job;
  return job;
}
function gsEnsureData(){
  if(!gsIsConnected()||!GS.token) return Promise.resolve(false);
  GS.dataPending=true;
  if(ui.session) render();
  return gsPull({force:true,render:true}).then(function(ok){
    GS.dataPending=false;
    GS.stale=!ok;
    if(ui.session&&["takeExam","quizTake"].indexOf(ui.view)<0) render();
    return ok;
  });
}

function gsAfterLogin(res,role,studentId){
  var knownRevision=GS.revision||0;
  var knownVersions=GS.versions||{};
  GS.token=res.token; GS.role=role; GS.studentId=studentId||"";
  GS.adminExists=true;
  var cacheMatch=gsCacheMatches(role,studentId||"");
  gsApplyMeta(res);
  if(res.unchanged&&cacheMatch){
    GS.partial=false; GS.lazyAdmin=false;
    GS.dataPending=false; GS.stale=false;
    GS.pending=GS.pending&&!!GS.token;
    GS.lastSync=Date.now();
    if(role==="student"&&DB.students.length>1)
      GS.leaderboardLoaded=true;
  }else{
    if(!cacheMatch){
      var lang=DB.lang;
      DB=freshData(lang);
      DB.platformName=res.platformName||DB.platformName;
      DB.adminName=res.adminName||"";
      DB.adminPin="__google_sheets__";
      normalizeDB();
      GS.versions={};
      GS.loadedCollections={};
      GS.leaderboardLoaded=false;
      knownRevision=0; knownVersions={};
    }
    if(res.profile&&role==="student"){
      var i=DB.students.findIndex(function(x){return x.id===res.profile.id;});
      if(i>-1) DB.students[i]=Object.assign({},DB.students[i],res.profile);
      else DB.students.push(res.profile);
      normalizeDB();
    }
    if(role==="admin"&&!cacheMatch){
      /* Summary-first: dashboard is ready now, heavy collections load
         lazily when their screens are opened. No background full pull. */
      GS.partial=true; GS.lazyAdmin=true; GS.dataPending=false;
    }else{
      GS.partial=false; GS.lazyAdmin=false; GS.dataPending=true;
    }
    GS.stale=false;
    persistDB();
  }
  gsSetStatus("online","");
  ui.session=role==="admin"?{role:"admin"}:
    {role:"student",studentId:studentId};
  ui.loginError="";
  go(role==="admin"?"dashboard":
    studentLandingView(studentById(studentId)));
  if(!GS.dataPending&&GS.pending) gsPush();
  if(GS.dataPending){
    /* Home is already visible; scoped home data fills in behind it.
       Leaderboard summaries load later, when that screen opens. */
    gsPull({force:true,render:true,knownRevision:knownRevision,
      versions:knownVersions,
      scope:role==="student"&&!GS.leaderboardLoaded?"home":undefined})
    .then(function(ok){
      GS.dataPending=false;
      GS.stale=!ok;
      if(ok&&GS.pending) gsPush();
      if(ui.session&&["takeExam","quizTake","completeProfileForm"]
          .indexOf(ui.view)<0) render();
    });
  }
}
var GS_VIEW_COLLECTIONS={
  students:["students","registrations"],
  studentForm:["students"],
  registrations:["registrations","students"],
  payments:["payments","students","exams"],
  exams:["exams","submissions"],
  examForm:["exams"],
  questions:["exams"],
  questionForm:["exams","bank"],
  bank:["bank"],
  bankPicker:["bank","exams"],
  quizBankPicker:["bank","dailyQuizzes"],
  importPreview:["exams","bank"],
  marking:["submissions","students","exams"],
  markingDetail:["submissions","students","exams"],
  results:["submissions","students","exams"],
  printReport:["submissions","students","exams","pointsLedger",
    "seasons","quizAttempts","dailyQuizzes"],
  analysis:["submissions","students","exams"],
  progress:["submissions","students","exams","quizAttempts",
    "dailyQuizzes","pointsLedger","badgeAwards","seasons"],
  leaderboard:["students","submissions","exams","pointsLedger",
    "seasons","quizAttempts","dailyQuizzes","badgeAwards"],
  monitor:["submissions","students","exams"],
  timetable:["exams","dailyQuizzes"],
  blueprint:["bank","exams"],
  dailyQuiz:["dailyQuizzes","quizAttempts","students","bank"],
  dailyQuizForm:["dailyQuizzes","bank"],
  seasons:["seasons","pointsLedger","students"],
  notices:["announcements","exams","students"],
  noticeForm:["announcements","exams"],
  settings:["students","exams","submissions","bank","registrations",
    "announcements","commentBank","payments","seasons","dailyQuizzes",
    "quizAttempts","pointsLedger","badgeAwards"]
};
function gsMissingCollections(view){
  if(!ui.session||typeof GS==="undefined"||!gsIsConnected()||!GS.token)
    return [];
  if(ui.session.role==="admin"){
    if(!GS.lazyAdmin) return [];
    var needed=GS_VIEW_COLLECTIONS[view]||[];
    return needed.filter(function(name){
      return !GS.loadedCollections[name];
    });
  }
  if(!GS.leaderboardLoaded&&
     ["leaderboard","progress","dailyQuiz"].indexOf(view)>-1)
    return ["students","submissions","quizAttempts","pointsLedger"];
  return [];
}
function gsEnsureCollections(view){
  var missing=gsMissingCollections(view);
  if(!missing.length) return Promise.resolve(true);
  var key=missing.slice().sort().join(",");
  if(GS.collectionsLoading[key]) return GS.collectionsLoading[key];
  GS.dataPending=true;
  var job=gsPull({force:true,render:false,collections:missing,
    knownRevision:0,versions:{},
    scope:ui.session&&ui.session.role==="student"?"leaderboard":undefined})
  .then(function(ok){
    GS.dataPending=false;
    GS.stale=!ok;
    if(ui.session&&ui.view===view) render();
    return ok;
  });
  GS.collectionsLoading[key]=job;
  var clear=function(){ delete GS.collectionsLoading[key]; };
  job.then(clear,clear);
  return job;
}
function gsHandleAuthExpired(err){
  GS.token=""; GS.role=""; GS.studentId="";
  gsSetStatus("failed",(err&&err.message)||t("gsSyncFailMsg"));
  ui.session=null; ui.view="login";
  ui.loginError=(err&&err.message)||"";
  render();
}

function gsInit(){
  gsLoadLocal();
  if(!GS._wired){
    GS._wired=true;
    window.addEventListener("online",function(){
      if(!gsIsConnected()) return;
      gsSetStatus("online","");
      if(GS.pending&&GS.token) gsPush();
      else if(ui.session&&GS.token&&!GS.lazyAdmin)
        gsPull({render:true,scope:GS.role==="student"&&
          !GS.leaderboardLoaded?"home":undefined});
      else gsBootstrapPublic();
    });
    window.addEventListener("offline",function(){
      if(gsIsConnected()) gsSetStatus("offline","gsOffline");
    });
    document.addEventListener("visibilitychange",function(){
      if(document.hidden||!gsIsConnected()||!ui.session||!GS.token) return;
      if(Date.now()-GS.lastPullAt<30000) return;
      if(GS.pending) gsPush();
      else if(["takeExam","quizTake"].indexOf(ui.view)<0&&!GS.lazyAdmin)
        gsPull({render:true,scope:GS.role==="student"&&
          !GS.leaderboardLoaded?"home":undefined});
    });
    setInterval(function(){
      if(!gsIsConnected()||!GS.token||document.hidden||!ui.session) return;
      if(GS.pending) gsPush();
      else if(!GS.lazyAdmin&&["takeExam","quizTake"].indexOf(ui.view)<0&&
              !/Form$/.test(ui.view||""))
        gsPull({render:true,scope:GS.role==="student"&&
          !GS.leaderboardLoaded?"home":undefined});
    },60000);
  }
  if(!gsIsConnected()) return Promise.resolve(false);
  /* Warm-up only: a tiny ping wakes Apps Script while the user types
     their PIN, and tells us setup-vs-login. No data download pre-login. */
  return gsBootstrapPublic();
}
function gsCaptureLoginInputs(){
  var out={};
  document.querySelectorAll("#app input[name]").forEach(function(el){
    out[el.getAttribute("name")]=el.value;
  });
  return out;
}
function gsClearChecking(){
  ui.gsChecking=false;
  var checking=document.querySelector(".login-checking");
  if(checking&&checking.parentNode) checking.parentNode.removeChild(checking);
}
function gsResolveLoginScreen(wasSetup){
  ui.gsChecking=false;
  if(ui.session) return;
  if(ENTRY==="student"){
    gsClearChecking();
    if(GS.adminExists===false&&!document.querySelector(".login-card .warnbox")){
      var typedStudent=gsCaptureLoginInputs();
      render();
      Object.keys(typedStudent).forEach(function(name){
        var el=document.querySelector('#app input[name="'+name+'"]');
        if(el&&typedStudent[name]) el.value=typedStudent[name];
      });
    }
    return;
  }
  var needsSetup=!DB.adminPin;
  if(GS.adminExists===true) needsSetup=false;
  else if(GS.adminExists===false&&gsIsConnected()) needsSetup=true;
  var showingSetup=!!document.querySelector('[data-form="setupForm"]');
  var checking=document.querySelector(".login-checking");
  if(checking&&checking.parentNode) checking.parentNode.removeChild(checking);
  if(showingSetup===needsSetup) return;
  var typed=gsCaptureLoginInputs();
  if(needsSetup){
    ui.setupDraft={platformName:platformName(),adminName:"",
      pin:typed.pin||"",confirmPin:""};
  }else if(typed.pin){
    ui.adminLoginPin=typed.pin;
  }
  render();
  Object.keys(typed).forEach(function(name){
    var el=document.querySelector('#app input[name="'+name+'"]');
    if(el&&typed[name]) el.value=typed[name];
  });
}

function gsBootstrapPublic(){
  var platformBefore=DB?DB.platformName:"";
  return gsApi("ping",{}).then(function(res){
    gsApplyMeta(res);
    if(res.platformName&&res.platformName!==platformBefore&&!ui.session){
      var typedAny=false;
      document.querySelectorAll("#app input").forEach(function(el){
        if(el.value) typedAny=true;
      });
      if(!typedAny&&GS.adminExists!=null){
        /* refresh institute name; setup/login flip handled below */
        var keepChecking=ui.gsChecking;
        render();
        ui.gsChecking=keepChecking;
      }
    }
    if(res.settings&&DB) DB.settings=res.settings;
    gsSetStatus("online","");
    gsResolveLoginScreen();
    return true;
  }).catch(function(err){
    if(err&&err.code==="UNKNOWN_ACTION"){
      /* Previous Code.gs: bootstrap returns a minimal public state. */
      return gsApi("bootstrap",{}).then(function(res){
        GS.adminExists=!!res.adminExists;
        GS.counts=res.counts||null;
        if(res.state){
          /* Public bootstrap state is names/settings only; take just
             those fields, never records from an unauthenticated call. */
          DB.platformName=res.state.platformName||DB.platformName;
          DB.adminName=res.state.adminName||DB.adminName;
          if(res.state.settings) DB.settings=res.state.settings;
          if(res.adminExists&&!DB.adminPin) DB.adminPin="__google_sheets__";
          GS.revision=res.revision; GS.lastSync=Date.now();
        }
        gsSetStatus("online","");
        gsResolveLoginScreen();
        return true;
      }).catch(function(){
        gsSetStatus(navigator.onLine===false?"offline":"failed",
          t("gsTestFail"));
        ui.gsChecking=false;
        var checking=document.querySelector(".login-checking");
        if(checking&&checking.parentNode)
          checking.parentNode.removeChild(checking);
        return false;
      });
    }
    gsSetStatus(navigator.onLine===false?"offline":"failed",
      (err&&err.message)||t("gsTestFail"));
    ui.gsChecking=false;
    var checking=document.querySelector(".login-checking");
    if(checking&&checking.parentNode) checking.parentNode.removeChild(checking);
    return false;
  });
}
function gsOnBackupImported(){
  if(gsIsConnected()){
    GS.token=""; GS.role=""; GS.studentId=""; GS.pending=false;
    GS.conflict=false; GS.versions={}; GS.cacheRole="";
    GS.cacheStudentId=""; GS.partial=false; GS.dataPending=false;
    gsSetStatus("online","gsMigrationTitle");
  }
}
function gsReadUrlInput(){
  var input=document.getElementById("gsUrlInput");
  var url=input?input.value.trim():(ui.gsUrlDraft||gsEffectiveUrl());
  ui.gsUrlDraft=url;
  return url;
}
function gsTestConnection(url){
  url=url||gsReadUrlInput();
  if(!gsValidUrl(url)){
    ui.gsHealth={ok:false,messageKey:"gsWrongUrl"};
    render();
    return Promise.resolve(null);
  }
  showBusy("testingConnection");
  return gsApi("health",{},url).then(function(res){
    hideBusy();
    GS.adminExists=!!res.adminExists;
    GS.counts=res.counts||null;
    ui.gsHealth={ok:true,adminExists:!!res.adminExists,counts:res.counts,
      revision:res.revision,
      messageKey:res.adminExists?"gsEnterPinToConnect":"gsNoAdminYet"};
    render();
    return res;
  }).catch(function(err){
    hideBusy();
    ui.gsHealth={ok:false,message:(err&&err.message)||t("gsTestFail")};
    render();
    return null;
  });
}
function gsConnectFlow(){
  var url=gsReadUrlInput();
  var pinBeforeTest=document.getElementById("gsPinInput");
  var capturedPin=pinBeforeTest?pinBeforeTest.value.trim():"";
  if(!gsValidUrl(url)){
    ui.gsHealth={ok:false,messageKey:"gsWrongUrl"}; render(); return;
  }
  showBusy("connecting");
  gsTestConnection(url).then(function(health){
    if(!health){ hideBusy(); return; }
    GS.url=url; GS.disabled=false; gsSaveLocal();
    if(!health.adminExists){
      if(ui.session&&ui.session.role==="admin"&&DB.adminPin&&
         DB.adminPin!=="__google_sheets__"){
        ui.gsMigration={mode:"setup",url:url,localCounts:gsCountsOf(),
          centralCounts:health.counts||gsCountsOf({})};
        ui.gsHealth={ok:true,adminExists:false,counts:health.counts,
          messageKey:"gsNoAdminYet"};
        hideBusy(); render();
      }else{
        GS.revision=health.revision||0;
        DB.adminPin=null;
        gsSetStatus("online","gsSetupCentralNote");
        ui.session=null; ui.view="login"; ui.loginTab="admin";
        hideBusy(); render();
      }
      return;
    }
    var localCounts=gsCountsOf();
    var hasLocalData=localCounts.students||localCounts.exams||
      localCounts.submissions;
    if((ui.session&&ui.session.role==="admin")||hasLocalData){
      var pinInput=document.getElementById("gsPinInput");
      var pin=capturedPin||(pinInput?pinInput.value.trim():"");
      if(!pin){
        ui.gsHealth={ok:true,adminExists:true,counts:health.counts,
          messageKey:"gsEnterPinToConnect"};
        hideBusy(); render();
        return;
      }
      gsApi("adminLogin",{pin:pin,legacyState:true},url).then(function(res){
        ui.gsMigration={mode:"existing",url:url,token:res.token,
          centralState:res.state,revision:res.revision,
          localCounts:gsCountsOf(),centralCounts:res.counts};
        ui.gsHealth={ok:true,adminExists:true,counts:res.counts,
          messageKey:"gsMigrationTitle"};
        hideBusy(); render();
      }).catch(function(err){
        hideBusy();
        ui.gsHealth={ok:false,message:(err&&err.message)||t("gsTestFail")};
        render();
      });
      return;
    }
    GS.revision=health.revision||0;
    return gsBootstrapPublic().then(function(){
      ui.gsHealth={ok:true,adminExists:true,counts:health.counts,
        messageKey:"gsLoginCentralNote"};
      gsSetStatus("online","gsConnectedMsg");
      hideBusy(); render();
    });
  });
}
function gsFinishMigration(upload){
  var migration=ui.gsMigration;
  showBusy(upload?"saving":"syncingNow");
  if(upload){
    if(migration&&migration.mode==="setup"){
      var pin=DB.adminPin;
      gsSetStatus("syncing","");
      var outgoing=cloneJson(DB);
      /* Uploads need a token, so create Admin first with records, then push
         again to move any embedded files to Drive. */
      gsApi("setupAdmin",{platformName:DB.platformName,adminName:DB.adminName,
        pin:pin,state:outgoing},migration.url).then(function(res){
        GS.url=migration.url; GS.disabled=false; GS.token=res.token;
        GS.role="admin"; GS.studentId=""; GS.revision=res.revision;
        ui.gsMigration=null; ui.gsHealth=null;
        if(res.state) gsApplyState(res.state,res.revision,{res:res});
        else{
          gsApplyMeta(res);
          GS.cacheRole="admin"; GS.cacheStudentId="";
          DB.adminPin="__google_sheets__";
          persistDB();
        }
        if(!ui.session) ui.session={role:"admin"};
        GS.pending=true; GS.dirtySeq++;
        return gsPush({force:true});
      }).then(function(){
        hideBusy();
        gsSetStatus("online","gsConnectedMsg");
        toast(t("gsConnectedMsg")); render();
      }).catch(function(err){
        hideBusy();
        gsSetStatus("failed",(err&&err.message)||t("gsTestFail"));
        toast((err&&err.message)||t("gsTestFail")); render();
      });
      return;
    }
    if(migration&&migration.token){
      GS.url=migration.url; GS.disabled=false; GS.token=migration.token;
      GS.role="admin"; GS.studentId=""; GS.revision=migration.revision;
      ui.gsMigration=null; ui.gsHealth=null;
      if(!ui.session) ui.session={role:"admin"};
      GS.pending=true; GS.dirtySeq++;
      gsPush({force:true}).then(function(ok){
        hideBusy();
        if(ok){ toast(t("gsConnectedMsg")); go("dashboard"); }
        else render();
      });
      return;
    }
    /* Conflict resolution: upload current device state. */
    GS.pending=true; GS.dirtySeq++;
    gsPush({force:true}).then(function(ok){
      hideBusy();
      if(ok) toast(t("gsSyncOk"));
      render();
    });
    return;
  }
  if(migration&&migration.token&&!migration.centralState){
    GS.url=migration.url; GS.disabled=false; GS.token=migration.token;
    GS.role="admin"; GS.studentId=""; GS.revision=migration.revision;
    GS.versions={}; GS.cacheRole=""; GS.cacheStudentId="";
    ui.gsMigration=null; ui.gsHealth=null; GS.pending=false;
    gsPull({force:true,render:true}).then(function(ok){
      hideBusy();
      if(ok){
        gsSetStatus("online","gsConnectedMsg");
        toast(t("gsConnectedMsg"));
        if(!ui.session){ ui.session={role:"admin"}; go("dashboard"); }
        else render();
      }else render();
    });
    return;
  }
  if(migration&&migration.centralState){
    GS.url=migration.url; GS.disabled=false; GS.token=migration.token;
    GS.role="admin"; GS.studentId="";
    ui.gsMigration=null; ui.gsHealth=null; GS.pending=false;
    gsApplyState(migration.centralState,migration.revision,{});
    gsSetStatus("online","gsConnectedMsg");
    hideBusy();
    toast(t("gsConnectedMsg"));
    if(!ui.session){ ui.session={role:"admin"}; go("dashboard"); }
    else render();
    return;
  }
  GS.pending=false;
  gsPull({force:true,render:true}).then(function(ok){
    hideBusy();
    if(ok) toast(t("gsSyncOk"));
  });
}

/* Google Sheets actions */
Object.assign(actions,{
  gsTest:function(el){ setBtnBusy(el,"testingConnection"); gsTestConnection(); },
  gsConnect:function(el){ setBtnBusy(el,"connecting"); gsConnectFlow(); },
  gsRetryData:function(){ gsEnsureData(); },
  gsSyncNow:function(el){
    setBtnBusy(el,"syncingNow");
    showBusy("syncingNow");
    gsSetStatus("syncing","");
    var job=GS.pending?gsPush():gsPull({force:true,render:true});
    Promise.resolve(job).then(function(ok){
      hideBusy();
      if(ok) toast(t("gsSyncOk"));
      render();
    }).catch(function(){ hideBusy(); render(); });
  },
  gsDisconnect:function(){
    confirmModal(t("gsDisconnectConfirm"),t("gsDisconnect"),function(){
      GS.url=""; GS.token=""; GS.role=""; GS.studentId="";
      GS.pending=false; GS.conflict=false; GS.disabled=true;
      GS.versions={}; GS.cacheRole=""; GS.cacheStudentId="";
      GS.adminExists=null; GS.partial=false; GS.dataPending=false;
      GS.stale=false; GS.summary=null; GS.lazyAdmin=false;
      GS.loadedCollections={}; GS.leaderboardLoaded=false;
      ui.gsMigration=null; ui.gsHealth=null; ui.gsUrlDraft="";
      if(DB.adminPin==="__google_sheets__") DB.adminPin=null;
      DB.students.forEach(function(s){ delete s.pin; });
      persistDB();
      gsSetStatus("local","gsDisconnectedMsg");
      ui.session=null; ui.view="login"; ui.setupDraft=null;
      ui.loginTab=ENTRY==="student"?"student":"admin";
      toast(t("gsDisconnectedMsg"));
      render();
    },true);
  },
  gsUploadMigration:function(el){ setBtnBusy(el,"saving"); gsFinishMigration(true); },
  gsDownloadMigration:function(el){ setBtnBusy(el,"syncingNow"); gsFinishMigration(false); },
  gsCopyStudentNote:function(){
    var text=t("gsStudentNote")+"\n"+gsEffectiveUrl();
    function done(){ toast(t("gsCopied")); }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done).catch(function(){
        openModal('<h2>'+esc(t("gsCopyStudentNote"))+'</h2><p>'+
          esc(text)+'</p><div class="actions">'+
          '<button type="button" class="btn primary" data-action="closeModal">'+
          esc(t("close"))+'</button></div>');
      });
    }else{
      openModal('<h2>'+esc(t("gsCopyStudentNote"))+'</h2><p>'+esc(text)+
        '</p><div class="actions"><button type="button" class="btn primary" '+
        'data-action="closeModal">'+esc(t("close"))+'</button></div>');
    }
  }
});
Object.assign(inputs,{
  gsUrlField:function(el){ ui.gsUrlDraft=el.value; ui.gsLoginOpen=true; }
});

/* Central auth wrappers: local mode remains unchanged when not connected. */
(function(){
  var localSetup=forms.setupForm;
  var localAdminLogin=forms.adminLogin;
  var localStudentLogin=forms.studentLogin;
  var localRegister=forms.registerForm;
  var localChangePin=forms.changeAdminPin;
  var localLogout=actions.logout;
  var localClear=actions.clearData;
  function whenConfigReady(fn){
    /* Login tapped before data.json arrived (first visit): wait for the
       config instead of guessing local-vs-central. The Signing-in
       animation is already showing. */
    if(ENTRY==="combined"||configLoaded||gsIsConnected()){ fn(); return; }
    loadConfig(function(){ fn(); });
  }

  forms.setupForm=function(f){
    var draft={platformName:f.platformName.value.trim(),
      adminName:f.adminName.value.trim(),pin:f.pin.value.trim(),
      confirmPin:f.confirmPin.value.trim()};
    if(!gsIsConnected()){
      whenConfigReady(function(){
        if(gsIsConnected()) forms.setupForm(f); else localSetup(f);
      });
      return;
    }
    ui.setupDraft=draft;
    if(!draft.platformName||!draft.adminName){
      ui.loginError=t("fillAll"); render(); return;
    }
    if(!/^\d{4,6}$/.test(draft.pin)){
      ui.loginError=t("pinMustBeDigits"); render(); return;
    }
    if(draft.pin!==draft.confirmPin){
      ui.loginError=t("pinMismatch"); render(); return;
    }
    ui.loginError=""; gsSetStatus("syncing","");
    var outgoing=cloneJson(DB);
    outgoing.platformName=draft.platformName;
    outgoing.adminName=draft.adminName;
    gsApi("setupAdmin",Object.assign({platformName:draft.platformName,
      adminName:draft.adminName,pin:draft.pin,state:outgoing},
      gsLoginPayload()))
    .then(function(res){
      GS.token=res.token; GS.role="admin"; GS.studentId="";
      GS.adminExists=true; ui.setupDraft=null;
      if(res.state){
        gsApplyState(res.state,res.revision,{res:res});
      }else{
        DB.platformName=draft.platformName;
        DB.adminName=draft.adminName;
        DB.adminPin="__google_sheets__";
        gsApplyMeta(res);
        GS.cacheRole="admin"; GS.cacheStudentId="";
        GS.partial=false; GS.dataPending=false; GS.pending=false;
        persistDB();
      }
      gsSetStatus("online","gsConnectedMsg");
      ui.session={role:"admin"};
      toast(t("setupComplete"));
      go("dashboard");
    }).catch(function(err){
      if(err&&err.code==="ADMIN_EXISTS"){
        GS.adminExists=true; gsSaveLocal();
        ui.adminLoginPin=draft.pin; ui.setupDraft=null;
      }
      gsSetStatus("failed",(err&&err.message)||t("gsTestFail"));
      ui.loginError=(err&&err.message)||t("gsTestFail");
      render();
    });
  };
  forms.adminLogin=function(f){
    var pin=f.pin.value.trim();
    if(!gsIsConnected()){
      whenConfigReady(function(){
        if(gsIsConnected()) forms.adminLogin(f); else localAdminLogin(f);
      });
      return;
    }
    gsSetStatus("syncing","");
    gsApi("adminLogin",Object.assign({pin:pin},gsLoginPayload()))
    .then(function(res){
      ui.adminLoginPin="";
      gsAfterLogin(res,"admin","");
    }).catch(function(err){
      if(err&&err.code==="SETUP_REQUIRED"){
        GS.adminExists=false; gsSaveLocal();
        ui.setupDraft={platformName:platformName(),adminName:"",
          pin:pin,confirmPin:""};
      }
      gsSetStatus("failed",(err&&err.message)||t("gsTestFail"));
      ui.loginError=(err&&err.message)||t("gsTestFail");
      render();
    });
  };
  forms.studentLogin=function(f){
    var idx=f.index.value.trim(), pin=f.pin.value.trim();
    ui.loginIndex=idx;
    if(!gsIsConnected()){
      whenConfigReady(function(){
        if(gsIsConnected()) forms.studentLogin(f);
        else localStudentLogin(f);
      });
      return;
    }
    gsSetStatus("syncing","");
    gsApi("studentLogin",Object.assign({index:idx,pin:pin},
      gsLoginPayload()))
    .then(function(res){
      ui.studentLoginPin="";
      gsAfterLogin(res,"student",res.studentId);
    }).catch(function(err){
      gsSetStatus("failed",(err&&err.message)||t("gsTestFail"));
      ui.loginError=(err&&err.message)||t("gsTestFail");
      render();
    });
  };
  forms.registerForm=function(f){
    if(!gsIsConnected()){
      whenConfigReady(function(){
        if(gsIsConnected()) forms.registerForm(f);
        else localRegister(f);
      });
      return;
    }
    var payload={name:f.name.value.trim(),cls:f.cls.value,
      batch:f.batch.value,school:f.school.value.trim(),
      district:f.district.value,medium:f.medium.value,
      city:f.city.value.trim(),
      phone:f.phone.value.trim()};
    if(!payload.name||!payload.phone){
      ui.loginError=t("fillAll"); render(); return;
    }
    if(!validGradeBatchDistrictMedium(payload.cls,payload.batch,
        payload.district,payload.medium)){
      ui.loginError=t("chooseGradeBatchDistrict"); ui.regMessage="";
      render(); return;
    }
    gsSetStatus("syncing","");
    showBusy("submitting");
    gsApi("register",payload).then(function(res){
      hideBusy();
      if(res.revision!=null&&GS.cacheRole) GS.revision=res.revision;
      gsSetStatus("online","");
      ui.loginError=""; ui.regMessage=t("regReceived");
      render();
    }).catch(function(err){
      hideBusy();
      gsSetStatus("failed",(err&&err.message)||t("gsTestFail"));
      ui.loginError=(err&&err.message)||t("gsTestFail");
      ui.regMessage="";
      render();
    });
  };
  forms.changeAdminPin=function(f){
    if(!gsIsConnected()||!GS.token){ localChangePin(f); return; }
    var current=f.current.value.trim(), next=f.next.value.trim();
    if(!/^\d{4,6}$/.test(next)){
      ui.formError=t("pinMustBeDigits"); render(); return;
    }
    showBusy("saving");
    gsApi("changeAdminPin",{currentPin:current,newPin:next}).then(function(){
      hideBusy();
      ui.formError="";
      toast(t("pinChanged")); render();
    }).catch(function(err){
      hideBusy();
      ui.formError=(err&&err.message)||t("wrongCurrentPin"); render();
    });
  };
  actions.logout=function(){
    if(gsIsConnected()){
      GS.token=""; GS.role=""; GS.studentId="";
      /* Clear cached central data on logout so the next person on
         this device cannot inspect it. Repeat visits without logout
         still reuse the scoped cache for instant rendering. */
      var lang=DB.lang, platform=DB.platformName, adminName=DB.adminName;
      DB=freshData(lang);
      DB.platformName=platform; DB.adminName=adminName;
      DB.adminPin="__google_sheets__";
      normalizeDB();
      persistDB();
      GS.cacheRole=""; GS.cacheStudentId=""; GS.versions={};
      GS.partial=false; GS.dataPending=false; GS.stale=false;
      GS.lazyAdmin=false; GS.loadedCollections={};
      GS.leaderboardLoaded=false; GS.summary=null;
      gsSaveLocal();
    }
    localLogout();
  };
  actions.clearData=function(){
    if(gsIsConnected()){
      toast(t("gsClearConnected"));
      return;
    }
    localClear();
  };
})();
gsLoadLocal();


/* ============ delegated listeners (no inline handlers anywhere) ============ */
document.addEventListener("click",function(ev){
  var el=ev.target.closest("[data-action]");
  if(!el) return;
  var name=el.getAttribute("data-action");
  if((busyCount>0||ui.loginBusy)&&name!=="bootRetry"&&name!=="bootContinue") return;
  var fn=actions[name];
  if(!fn) return;
  if(name==="toggleQuizPublish"){
    var restore=setBtnBusy(el,"publishing");
    try{ fn(el,ev); }finally{ setTimeout(restore,500); }
    return;
  }
  fn(el,ev);
});
document.addEventListener("submit",function(ev){
  var f=ev.target.closest("[data-form]");
  if(!f) return;
  ev.preventDefault();
  if(busyCount>0||ui.loginBusy) return; /* busy: ignore double submit (Enter key) */
  var name=f.getAttribute("data-form");
  var fn=forms[name];
  if(!fn) return;
  var key="saving";
  if(name==="adminLogin"||name==="studentLogin") key="signingIn";
  else if(name==="registerForm") key="submitting";
  else if(name==="markingForm"&&ev.submitter&&
          ev.submitter.getAttribute("data-intent")==="publish") key="publishing";
  else if((name==="examForm"||name==="dailyQuizForm")&&f.status&&
          f.status.value==="published") key="publishing";
  var btn=ev.submitter||f.querySelector('button[type="submit"]');
  var restore=setBtnBusy(btn,key);
  if(name==="adminLogin"||name==="studentLogin"||name==="setupForm"){
    /* Login/setup: show spinner on the button + overlay on the login card
       immediately, before any network wait, and hold it until the result
       renders (success/error). Typed input is kept for error re-render. */
    if(name==="adminLogin") ui.adminLoginPin=f.pin.value;
    if(name==="studentLogin"){ ui.loginIndex=f.index.value.trim();
      ui.studentLoginPin=f.pin.value; }
    ui.loginBusy=true;
    f.setAttribute("aria-busy","true");
    var card=f.closest?f.closest(".login-card"):null;
    if(card&&!card.querySelector(".login-busy")){
      var ov=document.createElement("div");
      ov.className="login-busy"; ov.setAttribute("role","status");
      ov.setAttribute("aria-live","polite");
      ov.innerHTML='<span class="busy-spinner" aria-hidden="true"></span>'+
        '<p class="login-busy-text">'+esc(t(key))+'</p>'+
        '<p class="busy-sub">'+esc(t("pleaseWait"))+'</p>'+
        '<div class="login-busy-bar" aria-hidden="true"><span></span></div>';
      card.appendChild(ov);
    }
    var clearLoginBusy=function(){
      ui.loginBusy=false; restore();
      var o=document.querySelector(".login-busy");
      if(o&&o.parentNode) o.parentNode.removeChild(o);
      f.removeAttribute("aria-busy");
    };
    /* Safety: network calls time out at 30s; never trap the user. */
    setTimeout(function(){ if(ui.loginBusy) clearLoginBusy(); },35000);
    /* Let the spinner paint before processing starts. */
    setTimeout(function(){
      try{ fn(f,ev); }
      catch(err){ clearLoginBusy(); throw err; }
    },60);
    return;
  }
  try{ fn(f,ev); }
  finally{ setTimeout(restore,450); }
});
document.addEventListener("change",function(ev){
  var el=ev.target.closest("[data-change]");
  if(!el) return;
  var fn=changes[el.getAttribute("data-change")];
  if(fn) fn(el,ev);
});
document.addEventListener("input",function(ev){
  var el=ev.target.closest("[data-input]");
  if(!el) return;
  var fn=inputs[el.getAttribute("data-input")];
  if(fn) fn(el,ev);
});
function recordWarning(kind){
  if(!ui.session||ui.session.role!=="student"||ui.view!=="takeExam") return;
  var e=examById(ui.examId), sub=currentAttempt();
  if(!e||!sub) return;
  sub.tabWarnings=(sub.tabWarnings||0)+1;
  saveDB(true);
  var el=document.getElementById("tabWarnText");
  if(el) el.textContent=t("tabWarnings",{n:sub.tabWarnings});
  var limit=e.antiCheat?+e.antiCheat.autoSubmitWarnings||0:0;
  if(limit>0&&sub.tabWarnings>=limit){ finalizeSubmit("warnings"); return; }
  toast(kind==="copy"?t("copyBlocked"):t("warnSwitch"));
}
document.addEventListener("visibilitychange",function(){
  if(!document.hidden) return;
  recordWarning("tab");
});
["copy","cut","contextmenu"].forEach(function(evtName){
  document.addEventListener(evtName,function(ev){
    if(!ui.session||ui.session.role!=="student"||ui.view!=="takeExam") return;
    var e=examById(ui.examId);
    if(!e||!e.antiCheat||!e.antiCheat.blockCopy) return;
    var target=ev.target;
    var tag=target&&target.tagName;
    /* typing in answer boxes and file upload are never blocked */
    if(tag==="TEXTAREA"||tag==="INPUT"||tag==="SELECT") return;
    ev.preventDefault();
    recordWarning("copy");
  });
});
document.addEventListener("pointerdown",function(ev){
  var canvas=ev.target.closest?ev.target.closest("canvas.annot-canvas"):null;
  if(!canvas) return;
  ev.preventDefault();
  var key=canvas.getAttribute("data-qid")+":"+canvas.getAttribute("data-page");
  if(!ui.annot[key]) ui.annot[key]=[];
  var stroke=[annotPoint(ev,canvas)];
  ui.annot[key].push(stroke);
  annotDrawing={key:key,stroke:stroke};
  redrawAnnotation(key);
});
document.addEventListener("pointermove",function(ev){
  if(!annotDrawing) return;
  var parts=annotDrawing.key.split(":");
  var canvas=document.querySelector(
    'canvas.annot-canvas[data-qid="'+parts[0]+'"][data-page="'+parts[1]+'"]');
  if(!canvas) return;
  annotDrawing.stroke.push(annotPoint(ev,canvas));
  redrawAnnotation(annotDrawing.key);
});
document.addEventListener("pointerup",function(){ annotDrawing=null; });
document.addEventListener("pointercancel",function(){ annotDrawing=null; });

/* ============ init ============ */
(function(){
  /* Instant shell: login/setup renders immediately from the local cache
     and cached config. data.json revalidates and Google warm-up (ping)
     run in the background; neither blocks typing or the login button.
     The static boot markup in #app covers only the first paint before
     this script runs. */
  loadCachedConfig();
  gsLoadLocal();
  loadDB();
  ui.loginTab=ENTRY==="student"?"student":"admin";
  var setupKnown=GS.adminExists!=null||!!DB.adminPin;
  ui.gsChecking=!setupKnown&&(ENTRY!=="combined"||gsIsConnected());
  render();
  loadConfig(function(){
    /* Config may reveal the Google Sheets URL on a first visit. */
    if(gsIsConnected()) gsInit();
    else gsClearChecking();
  });
  if(gsIsConnected()) gsInit();
})();
