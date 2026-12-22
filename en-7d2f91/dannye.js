// Тренажёр английского к зачёту 26.12.2026 - содержание (ver. 1.00)
// Слово: w - слово, d - определение из курса, ru - перевод, ex - пример (в [] то, что вписывать),
// exRu - перевод примера, t - тестовое предложение (в [] ответ; варианты через |).
// Сцена: {вариант1|вариант2|...} - первый вариант верный, на экране перемешиваются.
// Грамматика: choice - o[0] верный; type - a - принимаемые ответы.

window.KURS = { bloki: [

// ───────────────────────────── 1
{ id: "b1", tip: "slova", nazv: "Понедельник. Планёрка в «Траектории»", opis: "20 фраз для совещаний: отменить встречу, мозговой штурм, вехи проекта", min: 20,
  slova: [
  { w: "to come up with ideas", d: "to generate new suggestions or concepts", ru: "придумывать, выдвигать идеи",
    ex: "Our managers [came up with] great ideas for the open day.", exRu: "Наши менеджеры придумали отличные идеи для дня открытых дверей.",
    t: "Can everyone [come up with] two ideas for the MChina website by Friday?" },
  { w: "to call off a meeting", d: "to cancel a scheduled meeting", ru: "отменить встречу",
    ex: "We [called off] the meeting because half of the team was ill.", exRu: "Мы отменили встречу, потому что половина команды болела.",
    t: "The partner is stuck at the airport, so we have to [call off] today's meeting." },
  { w: "to hand out materials", d: "to distribute documents or resources to participants", ru: "раздать материалы",
    ex: "Please [hand out] the materials before the parents' meeting starts.", exRu: "Пожалуйста, раздай материалы до начала родительского собрания.",
    t: "At the start of the lesson the teacher will [hand out] the worksheets." },
  { w: "to map out a strategy", d: "to outline a detailed plan for achieving objectives", ru: "расписать стратегию, наметить план",
    ex: "Let's [map out] a strategy for the first year of Trajectory.", exRu: "Давайте распишем стратегию на первый год «Траектории».",
    t: "The family council met to [map out] a strategy for our savings." },
  { w: "to keep track of actions", d: "to monitor the progress of tasks", ru: "отслеживать выполнение задач",
    ex: "We use a task app to [keep track] of actions after every meeting.", exRu: "Мы ведём приложение задач, чтобы отслеживать поручения после каждой встречи.",
    t: "Who will [keep track] of the actions we agreed on today?" },
  { w: "to dive into details", d: "to explore specific aspects of a topic thoroughly", ru: "углубиться в детали",
    ex: "Let's not [dive] into details now - we only have ten minutes.", exRu: "Давайте не будем углубляться в детали - у нас всего десять минут.",
    t: "First the big picture, then we can [dive] into the details of the budget." },
  { w: "conflict of interest", d: "a situation where personal interests may affect professional decisions", ru: "конфликт интересов",
    ex: "Hiring my cousin as our accountant could create a [conflict] of interest.", exRu: "Взять двоюродного брата бухгалтером - это может создать конфликт интересов.",
    t: "A manager who also sells a competitor's courses has a [conflict] of interest." },
  { w: "project milestones", d: "significant points in a project timeline", ru: "ключевые этапы (вехи) проекта",
    ex: "Launching the new website is the first project [milestone].", exRu: "Запустить новый сайт - первая веха проекта.",
    t: "Hiring two teachers and finding the first ten students are the main project [milestones]." },
  { w: "strategic objectives", d: "long-term goals that guide the direction of decisions", ru: "стратегические цели",
    ex: "One of our [strategic] objectives is to open a second office.", exRu: "Одна из наших стратегических целей - открыть второй офис.",
    t: "Teaching Chinese to every student is one of our long-term [strategic] objectives." },
  { w: "preliminary discussion", d: "an initial conversation to explore ideas", ru: "предварительное обсуждение",
    ex: "We had a [preliminary] discussion with the university about a partnership.", exRu: "Мы предварительно обсудили с университетом партнёрство.",
    t: "This is only a [preliminary] discussion; we won't make any decisions today." },
  { w: "brainstorming session", d: "a meeting focused on generating creative ideas", ru: "мозговой штурм",
    ex: "We held a [brainstorming] session to find a name for the new centre.", exRu: "Мы провели мозговой штурм, чтобы придумать название новому центру.",
    t: "Let's have a [brainstorming] session and write down every idea, even the crazy ones." },
  { w: "executive summary", d: "a brief overview of the main points of a report", ru: "краткое резюме отчёта (для руководства)",
    ex: "Please start the report with a one-page [executive] summary.", exRu: "Пожалуйста, начни отчёт с краткого резюме на одну страницу.",
    t: "I don't have time to read 40 pages - just send me the [executive] summary." },
  { w: "to bounce around ideas", d: "to share and discuss various concepts or suggestions", ru: "накидывать идеи, обмениваться идеями",
    ex: "The marketers [bounced] around ideas for the New Year campaign.", exRu: "Маркетологи накидывали идеи для новогодней кампании.",
    t: "Let's [bounce] around a few ideas before we choose one." },
  { w: "to roll out initiatives", d: "to implement new projects or strategies", ru: "запускать, внедрять инициативы",
    ex: "We will [roll out] the new teacher journal in January.", exRu: "Мы запустим новый журнал преподавателя в январе.",
    t: "The company plans to [roll out] a new bonus system next month." },
  { w: "to take away insights", d: "to gain valuable knowledge or understanding from discussions", ru: "вынести полезные выводы",
    ex: "What insights did you [take away] from the parents' survey?", exRu: "Какие выводы ты вынес из опроса родителей?",
    t: "The main insight I [took away] from the conference: parents want honest advice." },
  { w: "to highlight achievements", d: "to emphasize successful outcomes or milestones", ru: "подчеркнуть, выделить достижения",
    ex: "In the annual report we [highlight] our students' achievements.", exRu: "В годовом отчёте мы выделяем достижения наших учеников.",
    t: "At the parents' meeting, [highlight] the achievements of last year's graduates." },
  { w: "to gather collective input", d: "to collect opinions and feedback from all participants", ru: "собрать мнения всех участников",
    ex: "Before changing the prices, let's [gather] collective input from the team.", exRu: "Прежде чем менять цены, давайте соберём мнения всей команды.",
    t: "We need to [gather] collective input from all managers before we decide." },
  { w: "to adhere to guidelines", d: "to follow established rules and procedures", ru: "соблюдать правила, инструкции",
    ex: "All managers must [adhere] to the guidelines for calling parents.", exRu: "Все менеджеры обязаны соблюдать правила звонков родителям.",
    t: "Teachers must [adhere] to the brand guidelines when they make slides." },
  { w: "to respond to feedback", d: "to react to comments or suggestions made by participants", ru: "реагировать на отзывы",
    ex: "We [respond] to feedback from parents within one day.", exRu: "Мы отвечаем на отзывы родителей в течение одного дня.",
    t: "A good company always [responds] to feedback quickly." },
  { w: "to ask for clarification", d: "to request further explanation or details", ru: "попросить пояснений",
    ex: "If the task is not clear, [ask for] clarification.", exRu: "Если задача непонятна, попроси пояснений.",
    t: "The lawyer's answer was confusing, so I asked [for] clarification." }
  ],
  story: { zag: "Планёрка в понедельник",
    text: "Good morning, everyone, let's get started. First, I'm afraid we have to {call off|hand out|roll out|map out} the trip to Vladivostok - our partner is ill. Second, Anna will {hand out|call off|dive|bounce} the materials for today. Our main goal is to {map out|take away|adhere|respond} a strategy for the winter. I don't want to {dive|gather|keep|map} into details yet; this is only a {preliminary|executive|strategic|brainstorming} discussion. So let's have a short {brainstorming|preliminary|executive|departmental} session and {bounce|dive|call|roll} around some ideas. Max, could you {keep|take|hand|gather} track of the actions? And if anything is unclear, please ask {for|about|to|with} clarification." }
},

// ───────────────────────────── 2
{ id: "g1", tip: "grammar", nazv: "Present Simple и Present Continuous", opis: "Обычно или прямо сейчас: как выбрать время", min: 25,
  teoriya: `
<h3>Карта времён: два вопроса</h3>
<p>В курсе шесть времён. Чтобы выбрать нужное, задайте себе два вопроса:</p>
<table class="t">
<tr><th>1. Когда?</th><th>2. Факт или процесс?</th></tr>
<tr><td><b>Present</b> - обычно, всегда, сейчас<br><b>Past</b> - в прошлом, время закончилось<br><b>Present Perfect</b> - из прошлого, но важно сейчас</td>
<td><b>Simple</b> - факт, привычка, правило<br><b>Continuous</b> - процесс, «в моменте» (be + глагол-ing)</td></tr>
</table>
<p>Этот блок про первые два времени.</p>

<h3>Present Simple - «обычно, всегда, факт»</h3>
<table class="t">
<tr><th>Когда</th><td>1. Регулярные действия: <i>We <b>hold</b> meetings every Monday.</i><br>2. Постоянное: <i>The company <b>has</b> offices in two cities.</i><br>3. Факты, правила: <i>The CEO <b>approves</b> all major decisions.</i></td></tr>
<tr><th>Маркеры</th><td><b>always, usually, often, sometimes, never, every day / week / month, on Mondays, daily</b></td></tr>
<tr><th>Форма</th><td>глагол как в словаре (V1). <b>He / she / it</b> → +s: manage → manag<b>es</b>, check → check<b>s</b>, watch → watch<b>es</b>, study → stud<b>ies</b>, have → <b>has</b></td></tr>
<tr><th>Отрицание</th><td><b>don't / doesn't + V1</b>: <i>We <b>don't accept</b> late payments. She <b>doesn't attend</b> client calls.</i></td></tr>
<tr><th>Вопрос</th><td><b>Do / Does + кто + V1?</b> <i><b>Do</b> you <b>work</b> remotely? <b>Does</b> the department <b>meet</b> its targets?</i></td></tr>
</table>

<h3>Present Continuous - «прямо сейчас, временно»</h3>
<table class="t">
<tr><th>Когда</th><td>1. Прямо сейчас: <i>We <b>are holding</b> a meeting right now.</i><br>2. Временно: <i>She <b>is covering</b> for the manager this week.</i><br>3. Тенденция: <i>Our sales <b>are increasing</b>.</i><br>4. Договорились на будущее: <i>I <b>am flying</b> to Xi'an next Tuesday.</i></td></tr>
<tr><th>Маркеры</th><td><b>now, right now, at the moment, currently, today, this week / month / year, Look!, next ... (договорённость)</b></td></tr>
<tr><th>Форма</th><td><b>am / is / are + глагол-ing</b>: I <b>am</b> writing, he / she / it <b>is</b> writing, we / you / they <b>are</b> writing</td></tr>
<tr><th>Отрицание</th><td><b>am / is / are + not + -ing</b>: <i>We <b>aren't expecting</b> visitors today.</i></td></tr>
<tr><th>Вопрос</th><td><b>Am / Is / Are + кто + -ing?</b> <i><b>Are</b> you <b>working</b> on the project now?</i></td></tr>
</table>

<h3>Ловушки, на которых теряют баллы</h3>
<ol>
<li><b>После does / doesn't глагол без -s:</b> She doesn't <b>attend</b> (не attends). Does he <b>work</b>? (не works).</li>
<li><b>He / she / it / компания / отдел → +s:</b> The company <b>has</b>, the department <b>meets</b>, Anna <b>manages</b>.</li>
<li><b>Видите always / usually / every → Simple.</b> В тестах Миреры автор почти всегда хочет Simple, если в предложении есть такое слово.</li>
<li><b>Глаголы состояния не ставятся в -ing:</b> know, understand, want, like, need, believe, own, cost, have (владеть). <i>I <b>understand</b> you</i>, а не <i>I am understanding</i>.</li>
<li><b>Как писать -ing:</b> write → writ<b>ing</b> (е выпадает), run → ru<b>nn</b>ing, study → study<b>ing</b>.</li>
</ol>`,
  choice: [
    { q: "We ___ meetings every Monday.", o: ["hold", "are holding", "holds", "held"], e: "every Monday - регулярно → Present Simple. We - без -s." },
    { q: "Look! The manager ___ with a new client right now.", o: ["is talking", "talks", "talk", "was talking"], e: "Look!, right now - прямо сейчас → Present Continuous: is + talking." },
    { q: "Our centre ___ students from the 7th to the 11th grade.", o: ["teaches", "is teaching", "teach", "are teaching"], e: "Постоянная ситуация → Present Simple. Our centre = it → teach + es." },
    { q: "This week Anna ___ for the head of sales, who is on holiday.", o: ["is working", "works", "work", "worked"], e: "this week, временно → Present Continuous." },
    { q: "She ___ the CRM every morning.", o: ["checks", "is checking", "check", "checking"], e: "every morning → Present Simple, she → checks." },
    { q: "Tuition fees in China ___ steadily this year.", o: ["are rising", "rise", "rises", "is rising"], e: "Тенденция сейчас + this year → Present Continuous. Fees - множественное → are." },
    { q: "I ___ to Xi'an next Tuesday - the tickets are already booked.", o: ["am flying", "fly", "flies", "flew"], e: "Договорённость на ближайшее будущее (билеты куплены) → Present Continuous." },
    { q: "The director ___ late submissions.", o: ["doesn't accept", "don't accept", "isn't accept", "doesn't accepts"], e: "Правило → Present Simple. He / she → doesn't + глагол БЕЗ -s." },
    { q: "___ you work with Chinese universities directly?", o: ["Do", "Does", "Are", "Is"], e: "Вопрос в Present Simple: Do + you + V1." },
    { q: "___ the department meet its targets every month?", o: ["Does", "Do", "Is", "Are"], e: "The department = it → Does; meet после does - без -s." },
    { q: "I ___ what you mean.", o: ["understand", "am understanding", "understands", "understanding"], e: "understand - глагол состояния, в -ing не ставится." },
    { q: "We usually ___ reports to the owner on Fridays.", o: ["send", "are sending", "sends", "sent"], e: "usually, on Fridays → Present Simple; we → без -s." },
    { q: "At the moment our marketer ___ a new landing page.", o: ["is designing", "designs", "design", "are designing"], e: "at the moment → Present Continuous; marketer = he / she → is." },
    { q: "Our family ___ a small flat that we rent out.", o: ["owns", "is owning", "own", "are owning"], e: "own (владеть) - глагол состояния → Present Simple; our family = it → owns." },
    { q: "Parents always ___ about the price first.", o: ["ask", "are asking", "asks", "asked"], e: "always → Present Simple. Parents - они → ask без -s." },
    { q: "Why ___ you smiling?", o: ["are", "do", "is", "does"], e: "smiling (-ing) → Present Continuous: are you smiling." }
  ],
  type: [
    { q: "He ___ (manage) the Vladivostok office.", a: ["manages"], e: "Постоянное → Present Simple, he → +s." },
    { q: "We ___ (not / accept) cash payments.", a: ["don't accept", "do not accept"], e: "Отрицание Present Simple: don't + V1." },
    { q: "They ___ (discuss) the merger this week.", a: ["are discussing"], e: "this week, процесс → are + discussing." },
    { q: "I ___ (prepare) the report today, so I can't come.", a: ["am preparing"], e: "today, процесс → am + preparing (e выпадает)." },
    { q: "The CEO always ___ (approve) major decisions.", a: ["approves"], e: "always → Present Simple, CEO = he / she → +s." },
    { q: "Our teacher ___ (watch) every lesson recording on Sundays.", a: ["watches"], e: "on Sundays → Present Simple; после -ch пишем -es." },
    { q: "Is the company ___ (expand) to Asia?", a: ["expanding"], e: "Is ... → Present Continuous: is + expanding." },
    { q: "She ___ (study) Chinese every evening.", a: ["studies"], e: "every evening → Present Simple; согласная + y → -ies." }
  ],
  story: { zag: "Обычная неделя и эта неделя",
    text: "Every morning I {check|am checking|checks|checked} the CRM. Our managers usually {call|are calling|calls|calling} parents after lunch. But this week is special: we {are preparing|prepare|prepares|is preparing} for the open day, and two teachers {are writing|write|writes|is writing} new materials. Right now I {am sitting|sit|sits|is sitting} in the office and planning the programme. On Saturday we {are meeting|meets|met|is meeting} the university partners - it's all arranged." }
},

// ───────────────────────────── 3
{ id: "b2", tip: "slova", nazv: "Вторник. Родители и переговоры", opis: "15 слов про отношения с клиентами: убедить, уточнить, обратная связь", min: 15,
  teoriya: `
<h3>Глагол или существительное?</h3>
<p>В этом блоке есть пары: <b>collaborate</b> (сотрудничать) - <b>collaboration</b> (сотрудничество), <b>persuade</b> (убеждать) - <b>persuasion</b> (убеждение), <b>advise</b> (советовать) - <b>advice</b> (совет).</p>
<table class="t">
<tr><th>Перед пропуском стоит</th><th>Нужен</th><th>Пример</th></tr>
<tr><td>a / an / the / our / this / прилагательное</td><td>существительное</td><td><i>a <b>collaboration</b>, our main <b>message</b>, real <b>empathy</b></i></td></tr>
<tr><td>to / will / must / can / could / let me</td><td>глагол</td><td><i>to <b>collaborate</b>, will <b>negotiate</b>, let me <b>clarify</b></i></td></tr>
</table>
<p>Предлоги, которые проверяют: <b>feedback on</b> something, <b>ask for</b> feedback, <b>collaborate with</b> someone, <b>negotiate with</b> someone.</p>`,
  slova: [
  { w: "negotiate", d: "to have formal discussions with someone in order to reach an agreement with them", ru: "вести переговоры, договариваться",
    ex: "We [negotiated] a lower rent for the second office.", exRu: "Мы договорились о более низкой аренде второго офиса.",
    t: "Our lawyer will [negotiate] with the landlord about the price." },
  { w: "collaborate", d: "to work with someone else for a special purpose", ru: "сотрудничать",
    ex: "We [collaborate] with three schools in Khabarovsk.", exRu: "Мы сотрудничаем с тремя школами в Хабаровске.",
    t: "Teachers and managers must [collaborate] to help each student." },
  { w: "engage", d: "to interest someone in something and keep them thinking about it", ru: "вовлечь, увлечь",
    ex: "A good first lesson [engages] students from the first minute.", exRu: "Хороший первый урок увлекает учеников с первой минуты.",
    t: "Short videos help us [engage] teenagers on social media." },
  { w: "advise", d: "to give someone advice", ru: "советовать (глагол; совет - advice)",
    ex: "We [advise] parents to start preparing in the 8th grade.", exRu: "Мы советуем родителям начинать подготовку в 8 классе.",
    t: "Could you [advise] me which university is better for a future economist?" },
  { w: "convince", d: "to persuade someone or make someone certain", ru: "убедить",
    ex: "It took two meetings to [convince] the father that his daughter could study in China.", exRu: "Понадобилось две встречи, чтобы убедить отца, что его дочь может учиться в Китае.",
    t: "Honest numbers [convinced] the parents to sign the contract." },
  { w: "clarify", d: "to make something clear or easier to understand by giving more details or a simpler explanation", ru: "уточнить, прояснить",
    ex: "Could you [clarify] the payment terms, please?", exRu: "Не могли бы вы уточнить условия оплаты?",
    t: "Let me [clarify] one point: the price includes all materials." },
  { w: "message", d: "the main idea that an artist, writer, speaker, or group is trying to communicate", ru: "главная мысль, посыл",
    ex: "Our main [message] is simple: we are on the child's side.", exRu: "Наш главный посыл прост: мы на стороне ребёнка.",
    t: "The [message] of an advert must be clear in five seconds." },
  { w: "feedback", d: "information or statements of opinion about something that can tell you if it is successful or liked", ru: "обратная связь, отзывы",
    ex: "Every month teachers give [feedback] to parents.", exRu: "Каждый месяц преподаватели дают родителям обратную связь.",
    t: "We asked the students for [feedback] on the new course." },
  { w: "audience", d: "the people watching or listening to a programme, reading a book, or visiting a website", ru: "аудитория",
    ex: "The [audience] of our Telegram channel is mostly parents.", exRu: "Аудитория нашего Telegram-канала - в основном родители.",
    t: "Before writing a post, think about your target [audience]." },
  { w: "empathy", d: "the ability to share someone else's feelings by imagining what it would be like to be in that person's situation", ru: "эмпатия, сопереживание",
    ex: "Managers need [empathy] when parents are worried about exams.", exRu: "Менеджерам нужна эмпатия, когда родители переживают из-за экзаменов.",
    t: "She listened with real [empathy] and understood the mother's fears." },
  { w: "collaboration", d: "the situation of two or more people working together to create or achieve the same thing", ru: "сотрудничество",
    ex: "Our [collaboration] with the university started this year.", exRu: "Наше сотрудничество с университетом началось в этом году.",
    t: "This project is a [collaboration] between our team and a Chinese university." },
  { w: "discussion", d: "the activity in which people talk about something and tell each other their ideas or opinions", ru: "обсуждение",
    ex: "After a long [discussion], we chose the new price.", exRu: "После долгого обсуждения мы выбрали новую цену.",
    t: "We had a heated [discussion] about the budget." },
  { w: "conversation", d: "talk between two or more people in which thoughts, feelings, and ideas are expressed", ru: "разговор, беседа",
    ex: "The first [conversation] with a family usually lasts 40 minutes.", exRu: "Первая беседа с семьёй обычно длится 40 минут.",
    t: "I had a short phone [conversation] with the mother this morning." },
  { w: "persuasion", d: "a form of speech or writing that uses argument or emotion to make the listener believe what the author is saying", ru: "убеждение (как приём)",
    ex: "Good [persuasion] uses facts, not pressure.", exRu: "Хорошее убеждение опирается на факты, а не на давление.",
    t: "Honest numbers are the best tool of [persuasion]." },
  { w: "presentation", d: "a talk to a group in which information about a new product, plan, etc. is presented", ru: "презентация, выступление",
    ex: "On Saturday I'm giving a [presentation] for parents.", exRu: "В субботу я выступаю с презентацией для родителей.",
    t: "The manager is preparing a [presentation] about studying in China." }
  ],
  story: { zag: "Встреча с семьёй Петровых",
    text: "Yesterday I had a long {conversation|audience|message|persuasion} with the Petrov family. The mother wasn't sure, so I tried to {clarify|clarity|message|engagement} how the course works. I didn't push: {empathy|persuade|audience|feedback} matters more than pressure. I showed them honest numbers, and that {convinced|advised|negotiated|engaged} them. Our main {message|audience|presentation|conversation} was simple: we are on the child's side. Next week we will {negotiate|collaboration|convince|clarify} the payment schedule, and after the first month we will ask them for {feedback|advise|empathy|message}." }
},

// ───────────────────────────── 4
{ id: "g2", tip: "grammar", nazv: "Past Simple и Past Continuous", opis: "Что сделал и что делал в тот момент", min: 20,
  teoriya: `
<h3>Past Simple - «сделал, случилось, закончилось»</h3>
<table class="t">
<tr><th>Когда</th><td>1. Завершённое действие: <i>We <b>signed</b> the contract last week.</i><br>2. Цепочка действий: <i>We <b>drove</b> to the office and <b>met</b> the partners.</i><br>3. Привычка в прошлом и факты: <i>The company <b>launched</b> a course in 2022.</i></td></tr>
<tr><th>Маркеры</th><td><b>yesterday, last week / month / year, ... ago, in 2020, when? (вопрос), then</b></td></tr>
<tr><th>Форма</th><td>правильные: +<b>ed</b> (work → work<b>ed</b>, finalize → finaliz<b>ed</b>, study → stud<b>ied</b>)<br>неправильные: 2-я форма (go → <b>went</b>), таблица ниже</td></tr>
<tr><th>Отрицание</th><td><b>didn't + V1</b>: <i>We <b>didn't agree</b>. She <b>didn't reply</b>.</i> (не didn't replied!)</td></tr>
<tr><th>Вопрос</th><td><b>Did + кто + V1?</b> <i><b>Did</b> you <b>send</b> the invoice?</i></td></tr>
</table>

<h3>Past Continuous - «делал в тот момент, был в процессе»</h3>
<table class="t">
<tr><th>Когда</th><td>1. Процесс в конкретный момент прошлого: <i>At 3 p.m. yesterday we <b>were having</b> a meeting.</i><br>2. Длинное действие, которое прервали: <i>I <b>was presenting</b> when the client <b>called</b>.</i><br>3. Два процесса одновременно: <i>Some <b>were working</b> while others <b>were discussing</b> the project.</i></td></tr>
<tr><th>Маркеры</th><td><b>at 5 o'clock yesterday, while, when (прервали), all morning / day, at that moment</b></td></tr>
<tr><th>Форма</th><td><b>was / were + глагол-ing</b>: I / he / she / it <b>was</b>, we / you / they <b>were</b></td></tr>
<tr><th>Отрицание</th><td><b>wasn't / weren't + -ing</b>: <i>He <b>wasn't listening</b>.</i></td></tr>
<tr><th>Вопрос</th><td><b>Was / Were + кто + -ing?</b> <i><b>Were</b> you <b>working</b> late yesterday?</i></td></tr>
</table>

<h3>Главная схема: «делал, когда случилось»</h3>
<p><i>I <b>was talking</b> to a parent (длинное, Continuous) <b>when</b> the internet <b>went</b> down (короткое, Simple).</i><br>
После <b>while</b> обычно процесс (Continuous), после <b>when</b> - короткое событие (Simple).</p>

<h3>Неправильные глаголы этого курса</h3>
<table class="t">
<tr><td>be - <b>was / were</b></td><td>go - <b>went</b></td><td>write - <b>wrote</b></td><td>send - <b>sent</b></td></tr>
<tr><td>have - <b>had</b></td><td>meet - <b>met</b></td><td>take - <b>took</b></td><td>give - <b>gave</b></td></tr>
<tr><td>hold - <b>held</b></td><td>pay - <b>paid</b></td><td>sell - <b>sold</b></td><td>buy - <b>bought</b></td></tr>
<tr><td>think - <b>thought</b></td><td>drive - <b>drove</b></td><td>find - <b>found</b></td><td>leave - <b>left</b></td></tr>
</table>`,
  choice: [
    { q: "We ___ the contract last week.", o: ["signed", "have signed", "sign", "were signing"], e: "last week → Past Simple." },
    { q: "At 3 p.m. yesterday we ___ a meeting.", o: ["were having", "was having", "have", "are having"], e: "Процесс в конкретный момент прошлого (at 3 p.m. yesterday) → Past Continuous." },
    { q: "I ___ when the client called.", o: ["was presenting", "presented", "am presenting", "present"], e: "Длинное действие прервали коротким (when the client called) → длинное в Past Continuous." },
    { q: "She ___ to the client's email.", o: ["didn't reply", "didn't replied", "wasn't reply", "don't reply"], e: "Отрицание Past Simple: didn't + V1 (без -ed)." },
    { q: "___ you send the invoice?", o: ["Did", "Were", "Do", "Was"], e: "send без -ing и без -ed → вопрос Past Simple: Did + you + V1." },
    { q: "While the managers ___ parents, the director was writing a report.", o: ["were calling", "called", "was calling", "are calling"], e: "while + два процесса одновременно → Past Continuous; managers → were." },
    { q: "The company ___ a new course in 2022.", o: ["launched", "was launching", "launches", "has launched"], e: "in 2022 → Past Simple." },
    { q: "He ___ an email to the university two days ago.", o: ["wrote", "writed", "has written", "was write"], e: "ago → Past Simple; write - wrote - written." },
    { q: "We drove to Vladivostok and ___ the partners in the afternoon.", o: ["met", "were meeting", "meet", "meeted"], e: "Цепочка завершённых действий → Past Simple; meet - met." },
    { q: "He ___ listening during the briefing.", o: ["wasn't", "didn't", "weren't", "isn't"], e: "listening (-ing) в прошлом → was / were; he → wasn't." },
    { q: "___ the manager reviewing the documents when you came in?", o: ["Was", "Did", "Were", "Is"], e: "reviewing (-ing) → Was the manager reviewing...?" },
    { q: "When the internet went down, I ___ to a parent.", o: ["was talking", "talked", "am talking", "talk"], e: "Что делал в момент, когда случилось событие → Past Continuous." },
    { q: "Last year we ___ our first group in Vladivostok.", o: ["opened", "were opening", "open", "have opened"], e: "last year → Past Simple." },
    { q: "The phones ___ constantly at 9 a.m. yesterday.", o: ["were ringing", "are ringing", "was ringing", "ring"], e: "Процесс в момент прошлого → Past Continuous; phones → were." }
  ],
  type: [
    { q: "They ___ (finalize) the deal in January.", a: ["finalized", "finalised"], e: "in January → Past Simple, правильный глагол +d." },
    { q: "I ___ (prepare) the contract all morning.", a: ["was preparing"], e: "all morning - процесс → Past Continuous." },
    { q: "We ___ (not / agree) on the terms.", a: ["didn't agree", "did not agree"], e: "Отрицание Past Simple: didn't + V1." },
    { q: "She ___ (go) to Moscow yesterday.", a: ["went"], e: "go - went." },
    { q: "They ___ (attend) a conference when the news came.", a: ["were attending"], e: "Процесс, который прервало событие → Past Continuous." },
    { q: "The mother ___ (pay) for the course last Friday.", a: ["paid"], e: "pay - paid (не payed)." },
    { q: "I ___ (send) the report two hours ago.", a: ["sent"], e: "ago → Past Simple; send - sent." },
    { q: "What were you ___ (do) at 8 p.m. yesterday?", a: ["doing"], e: "were you ... → Past Continuous: doing." }
  ],
  story: { zag: "Сумасшедший вторник",
    text: "Yesterday was crazy. At 10 a.m. I {was talking|talked|am talking|talk} to a parent when the internet suddenly {went|was going|goes|gone} down. While the technician {was fixing|fixed|fixes|is fixing} it, the managers {were calling|called|was calling|are calling} clients from their phones. Then the partner from China {sent|was sending|sends|sended} an email. I {didn't answer|didn't answered|wasn't answer|don't answer} it until the evening." }
},

// ───────────────────────────── 5
{ id: "b3", tip: "slova", nazv: "Среда. Обучение менеджеров и опрос родителей", opis: "20 слов из видео: HR, исследование рынка, жалобы, тренер, основы", min: 20,
  slova: [
  { w: "Human Resources", d: "the company department charged with finding, recruiting and training job applicants, and administering benefits", ru: "отдел кадров, HR",
    ex: "[Human] Resources is looking for two new managers.", exRu: "Отдел кадров ищет двух новых менеджеров.",
    t: "Please send your CV to the [Human] Resources department." },
  { w: "training programme", d: "teaching or developing skills and knowledge that relate to specific useful competencies", ru: "программа обучения",
    ex: "Every new manager takes a two-week training [programme].", exRu: "Каждый новый менеджер проходит двухнедельную программу обучения.",
    t: "We are launching a new training [programme] for the call centre." },
  { w: "market research", d: "creating new knowledge about markets and customers", ru: "маркетинговое исследование",
    ex: "Before launching MChina, we did market [research] on six competitors.", exRu: "Перед запуском MChina мы исследовали шесть конкурентов.",
    t: "Our market [research] showed that parents want honest advice." },
  { w: "finding", d: "a piece of information that is discovered during an official examination of a problem or situation", ru: "вывод, результат исследования",
    ex: "The main [finding] of the survey surprised us.", exRu: "Главный вывод опроса нас удивил.",
    t: "Could you give us a short summary of the [findings]?" },
  { w: "complaint", d: "an objection to something that is unfair, unacceptable, or not up to normal standards", ru: "жалоба",
    ex: "We received a [complaint] about a cancelled lesson.", exRu: "Мы получили жалобу на отменённый урок.",
    t: "If a parent makes a [complaint], the manager must reply within a day." },
  { w: "customer profile", d: "all the relevant information and data about a customer, including their interactions with your brand", ru: "профиль клиента",
    ex: "Our typical customer [profile]: a parent of a 9th-grader who is worried about exams.", exRu: "Наш типичный профиль клиента: родитель девятиклассника, который переживает из-за экзаменов.",
    t: "The CRM stores the full customer [profile] for every family." },
  { w: "refresher course", d: "a course in which people improve their knowledge or skills and learn about new developments in their job", ru: "курс повышения квалификации, курс-напоминание",
    ex: "Teachers take a short [refresher] course every August.", exRu: "Каждый август преподаватели проходят короткий курс повышения квалификации.",
    t: "The staff don't need a new programme, just a [refresher] course." },
  { w: "training approach", d: "the key steps in a systematic approach to training: needs assessment, objectives, design, implementation, evaluation", ru: "подход к обучению",
    ex: "We changed our training [approach]: less theory, more role-play.", exRu: "Мы поменяли подход к обучению: меньше теории, больше ролевых игр.",
    t: "Which [training] approach works best for new sales managers?" },
  { w: "survey", d: "an activity in which many people are asked questions to find out what most people do or think", ru: "опрос, анкетирование",
    ex: "We ran a [survey] of 300 parents after the open day.", exRu: "После дня открытых дверей мы опросили 300 родителей.",
    t: "According to the [survey], most parents prefer evening classes." },
  { w: "report", d: "a document that presents information in an organized format for a specific audience and purpose", ru: "отчёт",
    ex: "Please prepare a [report] on December sales.", exRu: "Пожалуйста, подготовь отчёт о продажах за декабрь.",
    t: "I've brought copies of the [report] to discuss today." },
  { w: "coach", d: "someone whose job is to teach people to improve at a sport, skill, or school subject", ru: "тренер, наставник",
    ex: "A good [coach] helps the team improve every week.", exRu: "Хороший тренер помогает команде расти каждую неделю.",
    t: "She works as a sales [coach] and trains our new managers." },
  { w: "iconic", d: "very famous or popular, especially representing a particular opinion or time", ru: "культовый, знаковый",
    ex: "Tsinghua is an [iconic] university in China.", exRu: "Цинхуа - знаковый университет Китая.",
    t: "The Golden Bridge is an [iconic] symbol of Vladivostok." },
  { w: "fundamentals", d: "the main or most important rules or parts", ru: "основы",
    ex: "First we teach the [fundamentals] of sales: listening and asking questions.", exRu: "Сначала мы учим основам продаж: слушать и задавать вопросы.",
    t: "Before advanced tasks, students must learn the [fundamentals] of algebra." },
  { w: "discipline", d: "the ability to control yourself or other people, even in difficult situations", ru: "дисциплина, самоконтроль",
    ex: "Preparing for exams takes [discipline], not just talent.", exRu: "Подготовка к экзаменам требует дисциплины, а не только таланта.",
    t: "Investing a little every month requires [discipline]." },
  { w: "to care about", d: "to think that something or someone is important and to feel interested in it", ru: "заботиться, быть небезразличным",
    ex: "Our teachers really [care] about each student.", exRu: "Нашим преподавателям правда важен каждый ученик.",
    t: "Parents [care] about results; children care about interest." },
  { w: "a winning team", d: "a team where all members have strong skills, discipline, and care for each other", ru: "команда победителей",
    ex: "Strong fundamentals plus discipline make a [winning] team.", exRu: "Крепкие основы плюс дисциплина - вот команда победителей.",
    t: "We want to build a [winning] team of managers in both cities." },
  { w: "to conduct", d: "to organize and perform a particular activity", ru: "проводить (исследование, встречу)",
    ex: "We [conduct] a survey after every intensive course.", exRu: "Мы проводим опрос после каждого интенсива.",
    t: "An agency [conducted] market research for us last year." },
  { w: "departmental", d: "connected with a department rather than with the whole organization", ru: "относящийся к отделу",
    ex: "We hold a [departmental] meeting every Monday.", exRu: "Каждый понедельник у нас собрание отдела.",
    t: "Sales and marketing have separate [departmental] budgets." },
  { w: "inter-company", d: "used to describe arrangements and agreements between companies", ru: "межкорпоративный, между компаниями",
    ex: "We signed an [inter-company] agreement with a Chinese partner.", exRu: "Мы подписали соглашение между компаниями с китайским партнёром.",
    t: "Our two firms organised an [inter-company] football match." },
  { w: "championship", d: "a high-level competition to decide who is the best, especially in a sport", ru: "чемпионат",
    ex: "Our team trained hard for the [championship].", exRu: "Наша команда усердно готовилась к чемпионату.",
    t: "Only the best team wins the [championship]." }
  ],
  story: { zag: "Новая программа обучения",
    text: "Our {Human|Humane|Human's|Humanity} Resources manager decided to {conduct|overshadow|reveal|care} a survey of all managers. The main {finding|founding|survey|coach} was clear: new managers don't know the {fundamentals|discipline|championship|complaint} of sales. So we are launching a new training {programme|approach|profile|research} with a professional {coach|couch|customer|finding}. Experienced managers will only take a short {refresher|fresher|training|customer} course." },
  tf: { zag: "Прочитайте и ответьте True / False",
    text: "Last month our head of sales, Maria, called a meeting to discuss a new training programme for the managers. The company had conducted a survey of 200 parents, and the results were mixed: parents liked the teachers, but there were several complaints about slow replies from managers. Maria did not want to start from scratch. \"Our managers already know the fundamentals,\" she said. \"They need a short refresher course, not a new system.\" The HR manager suggested a different training approach: less theory and more role-play with a coach. Everyone agreed to read the full report together before making a final decision.",
    q: [ ["The meeting was about a new marketing strategy.", false],
         ["The survey showed that parents were happy with everything.", false],
         ["Some parents complained about slow replies.", true],
         ["Maria thinks the managers' training should start from scratch.", false],
         ["The HR manager wanted more practice and less theory.", true],
         ["The final decision was made at the meeting.", false] ] }
},

// ───────────────────────────── 6
{ id: "g3", tip: "grammar", nazv: "Present Perfect, Present Perfect Continuous, Past Simple", opis: "Уже сделал, делаю с тех пор, сделал вчера", min: 25,
  teoriya: `
<h3>Как различить три времени</h3>
<table class="t">
<tr><th>Время</th><th>Смысл</th><th>Форма</th><th>Маркеры</th></tr>
<tr><td><b>Present Perfect</b></td><td>Сделано, результат важен <b>сейчас</b>. Когда именно - не важно или период не закончился</td><td><b>have / has + V3</b><br><i>We <b>have</b> already <b>written</b> the agreement.</i></td><td>already, just, ever, never, yet, recently, lately, so far, today, this week / year</td></tr>
<tr><td><b>Present Perfect Continuous</b></td><td>Начал в прошлом и <b>делаю до сих пор</b>, важна длительность</td><td><b>have / has been + -ing</b><br><i>We <b>have been working</b> on it since last week.</i></td><td>for, since, all day, all week, lately, for ages</td></tr>
<tr><td><b>Past Simple</b></td><td>Сделано в <b>закончившемся</b> прошлом, есть точное время</td><td><b>V2 / -ed</b>, didn't, did<br><i>I <b>presented</b> the report yesterday.</i></td><td>yesterday, ago, last week, in 2020, when?</td></tr>
</table>

<h3>Правило-решалка</h3>
<ol>
<li>Есть <b>yesterday, ago, last, in 2020</b> или вопрос <b>When?</b> → <b>Past Simple</b>. Present Perfect с ними нельзя!</li>
<li>Есть <b>for / since</b> и действие продолжается → <b>have been + -ing</b>. Но глаголы состояния (know, be, have, like) → просто <b>have known</b>: <i>We <b>have known</b> each other for five years.</i></li>
<li>Есть <b>already, just, ever, never, yet, so far, recently</b> → <b>have / has + V3</b>.</li>
</ol>

<h3>Где стоят маркеры</h3>
<p><b>just, already, never, ever</b> - между have и V3: <i>I've <b>just</b> finished.</i><br>
<b>yet</b> - в конце, в отрицаниях и вопросах: <i>He hasn't replied <b>yet</b>.</i><br>
<b>He / she / it → has</b>: <i>The university <b>has</b> replied.</i></p>

<h3>Третья форма (V3) частых глаголов</h3>
<table class="t">
<tr><td>write - wrote - <b>written</b></td><td>do - did - <b>done</b></td><td>see - saw - <b>seen</b></td></tr>
<tr><td>go - went - <b>gone / been</b></td><td>take - took - <b>taken</b></td><td>give - gave - <b>given</b></td></tr>
<tr><td>meet - met - <b>met</b></td><td>send - sent - <b>sent</b></td><td>be - was - <b>been</b></td></tr>
<tr><td>know - knew - <b>known</b></td><td>hold - held - <b>held</b></td><td>sign - signed - <b>signed</b></td></tr>
</table>`,
  choice: [
    { q: "We have already ___ the agreement.", o: ["written", "wrote", "write", "writing"], e: "have + V3: write - wrote - written." },
    { q: "I ___ the sales report yesterday.", o: ["presented", "have presented", "have been presenting", "present"], e: "yesterday → Past Simple. Present Perfect с yesterday не используется." },
    { q: "We ___ on the presentation since last week.", o: ["have been working", "worked", "are working", "work"], e: "since + действие ещё идёт → Present Perfect Continuous." },
    { q: "He ___ recently joined the team.", o: ["has", "have", "was", "did"], e: "recently + joined (V3) → Present Perfect; he → has." },
    { q: "___ you ever raised concerns about the budget?", o: ["Have", "Did", "Do", "Has"], e: "ever (когда-нибудь) → Present Perfect: Have you ever + V3?" },
    { q: "They ___ the new product last week.", o: ["didn't launch", "haven't launched", "hasn't launched", "don't launch"], e: "last week → Past Simple: didn't + V1." },
    { q: "I ___ reports for the last three days - I'm exhausted.", o: ["have been preparing", "prepared", "am preparing", "prepare"], e: "for the last three days + длительность до сих пор → Present Perfect Continuous." },
    { q: "We ___ the annual meeting two months ago.", o: ["held", "have held", "hold", "have been holding"], e: "ago → Past Simple; hold - held." },
    { q: "The university ___ to our email yet.", o: ["hasn't replied", "didn't reply", "haven't replied", "isn't replying"], e: "yet в отрицании → Present Perfect; university = it → hasn't." },
    { q: "We ___ each other for five years.", o: ["have known", "have been knowing", "know", "knew"], e: "know - глагол состояния: вместо have been knowing → have known." },
    { q: "When ___ you open the office?", o: ["did", "have", "has", "were"], e: "Вопрос When? → Past Simple: When did you open...?" },
    { q: "So far this year we ___ 40 contracts.", o: ["have signed", "signed", "sign", "have been signing"], e: "so far, this year (год не закончился), результат → Present Perfect." },
    { q: "She has ___ been to China.", o: ["never", "ever", "yet", "ago"], e: "has never been - никогда не была. ever - в вопросах, yet - в конце, ago - только с Past Simple." },
    { q: "I've ___ finished the report - here it is.", o: ["just", "yet", "ago", "since"], e: "just - только что, стоит между have и V3." }
  ],
  type: [
    { q: "She ___ (attend) meetings lately to gather input.", a: ["has been attending"], e: "lately + длительный процесс → has been + -ing." },
    { q: "We ___ (just / sign) the contract.", a: ["have just signed", "'ve just signed"], e: "just → Present Perfect: have just + V3." },
    { q: "I ___ (meet) the partner in Xi'an in 2025.", a: ["met"], e: "in 2025 → Past Simple; meet - met." },
    { q: "They ___ (never / study) abroad.", a: ["have never studied"], e: "never → Present Perfect: have never + V3." },
    { q: "Our sales ___ (grow) since September.", a: ["have been growing", "have grown"], e: "since + продолжается → have been growing (have grown - тоже верно)." },
    { q: "He ___ (already / send) the invoice.", a: ["has already sent"], e: "already → has already + V3; send - sent - sent." }
  ],
  story: { zag: "Отчёт для семейного совета",
    text: "So far this year we {have opened|opened|open|have been opening} one new office. Last month we {signed|have signed|sign|have been signing} twelve contracts. Our marketer {has been working|worked|works|have been working} on the MChina website since October, but she {hasn't finished|didn't finish|doesn't finish|haven't finished} it yet. Two weeks ago I {met|have met|meet|have been meeting} a partner from Xi'an, and we {have already agreed|already agree|are already agree|has already agreed} on a pilot group." }
},

// ───────────────────────────── 7
{ id: "b4", tip: "slova", nazv: "Четверг. MChina: гости и поездка в Китай", opis: "20 слов: встреча партнёров, кампания, опрос, предубеждения", min: 20,
  slova: [
  { w: "to have an appointment", d: "to have an arranged meeting or event", ru: "иметь назначенную встречу",
    ex: "I [have] an appointment with the dean at 10 a.m.", exRu: "У меня встреча с деканом в 10 утра.",
    t: "Hello, my name is Ivan. I [have] an appointment with Mr Li." },
  { w: "to welcome smb", d: "to meet and speak to someone in a friendly way when they arrive", ru: "радушно встречать, приветствовать",
    ex: "We [welcomed] the Chinese partners at the airport.", exRu: "Мы встретили китайских партнёров в аэропорту.",
    t: "Hello, and [welcome] to our centre!" },
  { w: "to drive down", d: "to go to some place (by car)", ru: "доехать, съездить (на машине)",
    ex: "We flew to Vladivostok and then [drove down] to the campus.", exRu: "Мы прилетели во Владивосток, а потом доехали до кампуса.",
    t: "We flew to Beijing and then [drove down] to Tianjin." },
  { w: "to take back", d: "to take something home with you; to accept something back", ru: "привезти с собой домой; забрать обратно",
    ex: "I always [take back] some tea from China for my family.", exRu: "Я всегда привожу из Китая чай для семьи.",
    t: "What souvenirs do you usually [take back] from China?" },
  { w: "to suggest", d: "to mention an idea, possible plan, or action for other people to consider", ru: "предложить, посоветовать",
    ex: "Can you [suggest] a good hotel near the university?", exRu: "Можете посоветовать хороший отель рядом с университетом?",
    t: "Could you [suggest] a good place for lunch?" },
  { w: "to miss", d: "to arrive too late to get on a bus, train, or aircraft", ru: "опоздать на (поезд, самолёт)",
    ex: "We [missed] the train and arrived two hours late.", exRu: "Мы опоздали на поезд и приехали на два часа позже.",
    t: "Hurry up, or we'll [miss] the flight to Harbin!" },
  { w: "to get smth for lunch", d: "to be given or to buy something for a particular meal", ru: "взять, купить что-то на обед",
    ex: "Let's [get] some dumplings for lunch.", exRu: "Давайте возьмём пельменей на обед.",
    t: "Don't worry, we'll [get] you some fish for lunch." },
  { w: "an outline", d: "a description of the main facts about something", ru: "план, краткое описание",
    ex: "I sent you an [outline] of the programme for the day.", exRu: "Я отправил вам план программы на день.",
    t: "Here is an [outline] of the trip: three universities in four days." },
  { w: "a report on smth", d: "a description of an event or situation", ru: "отчёт о чём-либо",
    ex: "We wrote a [report] on the trip to Xi'an.", exRu: "Мы написали отчёт о поездке в Сиань.",
    t: "Please prepare a report [on] the campaign results." },
  { w: "a campaign", d: "a plan consisting of a number of activities directed toward the achievement of an aim", ru: "кампания",
    ex: "Our New Year [campaign] starts on 1 December.", exRu: "Наша новогодняя кампания стартует 1 декабря.",
    t: "The advertising [campaign] brought us fifty new leads." },
  { w: "reveal", d: "to show or make something known that was hidden", ru: "раскрыть, показать (скрытое)",
    ex: "The survey [revealed] that many parents don't know about studying in China.", exRu: "Опрос показал, что многие родители не знают об учёбе в Китае.",
    t: "The report [revealed] some hidden problems in our sales process." },
  { w: "poll", d: "a survey where people answer questions to share opinions", ru: "опрос (быстрый)",
    ex: "We ran a quick [poll] in our Telegram channel.", exRu: "Мы провели быстрый опрос в Telegram-канале.",
    t: "According to a recent [poll], most students prefer evening classes." },
  { w: "cuddly sisterhood", d: "a friendly, warm group of women who support each other (informal)", ru: "дружное «сестринство», тёплая женская компания (разг.)",
    ex: "The article says women at work are not always a [cuddly] sisterhood.", exRu: "В статье говорится, что женщины на работе не всегда дружное «сестринство».",
    t: "People expect a female team to be a [cuddly] sisterhood, but reality is more complex." },
  { w: "clash with reality", d: "when ideas or beliefs don't match what's actually true", ru: "столкнуться с реальностью, расходиться с ней",
    ex: "Students' dreams about China sometimes [clash] with reality.", exRu: "Мечты студентов о Китае иногда расходятся с реальностью.",
    t: "Our plans [clashed] with reality when the prices doubled." },
  { w: "harbor", d: "to keep a feeling (like anger or hope) inside for a long time", ru: "таить, держать в себе (обиду, надежду)",
    ex: "He still [harbors|harbours] a hope of studying in Shanghai.", exRu: "Он всё ещё таит надежду учиться в Шанхае.",
    t: "Don't [harbor|harbour] anger after a difficult meeting - talk about it." },
  { w: "traditional biases", d: "old-fashioned, unfair opinions about people or groups", ru: "традиционные предубеждения",
    ex: "Some parents have traditional [biases] against Chinese universities.", exRu: "У некоторых родителей есть старые предубеждения против китайских вузов.",
    t: "We must fight traditional [biases] when we talk about studying abroad." },
  { w: "conduct crisper meetings", d: "to organize meetings that are shorter and more efficient", ru: "проводить более чёткие, короткие встречи",
    ex: "To save time, we decided to conduct [crisper] meetings.", exRu: "Чтобы экономить время, мы решили проводить более чёткие встречи.",
    t: "Our new rule: conduct [crisper] meetings - twenty minutes maximum." },
  { w: "scarce", d: "rare or not enough of something", ru: "редкий, дефицитный",
    ex: "Good Chinese teachers are [scarce] in Khabarovsk.", exRu: "Хороших преподавателей китайского в Хабаровске мало.",
    t: "Free places at top universities are [scarce], so apply early." },
  { w: "accustomed to traditional hierarchy", d: "used to a system where some people have more power than others", ru: "привыкший к традиционной иерархии",
    ex: "Our Chinese partners are accustomed [to] traditional hierarchy, so the director must attend.", exRu: "Наши китайские партнёры привыкли к традиционной иерархии, поэтому директор должен присутствовать.",
    t: "Many older managers are [accustomed] to traditional hierarchy." },
  { w: "overshadow", d: "to make something seem less important or noticeable", ru: "затмить, отодвинуть на второй план",
    ex: "One bad review can [overshadow] a hundred good ones.", exRu: "Один плохой отзыв может затмить сотню хороших.",
    t: "Don't let small problems [overshadow] our big achievements." }
  ],
  story: { zag: "Приезд в университет-партнёр",
    text: "- Hello, my name is Ivan Petrov. I {have|make|take|do} an appointment with Mr Li. - Oh, hello! {Welcome|Welcomed|Wellcome|Well come} to Xi'an! Did you have a good trip? - Yes, thanks. I flew to Beijing and then {drove|drive|driven|take} down here. I nearly {missed|lost|skipped|lacked} my train, but everything was fine. Could you {suggest|tell to|offer me to|advise to} a good place to buy tea? I always {take|give|make|do} back some tea for my family. - Of course. And we'll {get|make|do|have} you some dumplings for lunch. I sent you an {outline|outlook|output|outcome} of today's programme. First we'll look at a report {on|about of|for to|at} our last advertising {campaign|champion|company|complaint}." }
},

// ───────────────────────────── 8
{ id: "p1", tip: "slova", nazv: "Предлоги места: новый офис", opis: "18 предлогов: next to, across, in front of, aside...", min: 15,
  teoriya: `
<h3>Предлоги места - коротко</h3>
<table class="t">
<tr><th>Предлог</th><th>Значение</th><th>Пример</th></tr>
<tr><td><b>at</b></td><td>в точке, у</td><td><i>at the entrance, at the reception</i></td></tr>
<tr><td><b>in</b></td><td>внутри</td><td><i>in the room, in the drawer</i></td></tr>
<tr><td><b>on</b></td><td>на поверхности</td><td><i>on the table, on the wall</i></td></tr>
<tr><td><b>under / below</b></td><td>под / ниже по уровню</td><td><i>under the desk; below the agenda</i></td></tr>
<tr><td><b>above</b></td><td>над, выше</td><td><i>above the door</i></td></tr>
<tr><td><b>next to = beside</b></td><td>рядом с, сбоку</td><td><i>next to the HR office, sit beside me</i></td></tr>
<tr><td><b>near</b></td><td>недалеко, поблизости</td><td><i>near the bus station</i></td></tr>
<tr><td><b>between</b></td><td>между (двумя)</td><td><i>between the kitchen and the library</i></td></tr>
<tr><td><b>in front of / behind</b></td><td>перед / позади, за</td><td><i>in front of the building; behind the desk</i></td></tr>
<tr><td><b>before</b></td><td>перед (лицом кого-то, официально)</td><td><i>stood before the board</i></td></tr>
<tr><td><b>across</b></td><td>на другой стороне, через</td><td><i>across the street, across the hall</i></td></tr>
<tr><td><b>around</b></td><td>вокруг</td><td><i>around the table</i></td></tr>
<tr><td><b>outside</b></td><td>снаружи, вне</td><td><i>outside the office</i></td></tr>
<tr><td><b>off</b></td><td>с (убрать с поверхности)</td><td><i>take it off the table</i></td></tr>
<tr><td><b>aside</b></td><td>в сторону, отложить</td><td><i>put the details aside</i></td></tr>
</table>
<p>Подсказка: <b>off</b> и <b>aside</b> почти всегда идут с глаголами take / put. <b>Across</b> - когда между объектами улица, коридор, зал.</p>`,
  slova: [
  { w: "at", d: "is used to indicate a specific point or location", ru: "у, в (в точке)",
    ex: "Let's meet [at] the reception at 9.", exRu: "Встретимся у ресепшена в 9.", t: "I'll wait for you [at] the entrance." },
  { w: "in", d: "indicates being inside a space or area", ru: "в, внутри",
    ex: "The open day will take place [in] the main hall.", exRu: "День открытых дверей пройдёт в главном зале.", t: "The signed contracts are [in] the top drawer." },
  { w: "under", d: "indicates a position that is lower than or beneath something else", ru: "под",
    ex: "I found the contract [under] a pile of invoices.", exRu: "Я нашёл договор под стопкой счетов.", t: "Your laptop bag is [under] the desk." },
  { w: "on", d: "refers to a surface", ru: "на (поверхности)",
    ex: "Put the documents [on] the table, please.", exRu: "Положи документы на стол, пожалуйста.", t: "The price list is [on] the wall by the door." },
  { w: "next to", d: "indicates being adjacent or beside something", ru: "рядом с, возле",
    ex: "The director's office is [next to] the reception.", exRu: "Кабинет директора - рядом с ресепшеном.", t: "The finance office is [next to] the HR department." },
  { w: "between", d: "refers to a space separating two entities", ru: "между",
    ex: "The kitchen is [between] the two classrooms.", exRu: "Кухня - между двумя кабинетами.", t: "The negotiation took place [between] our company and the client." },
  { w: "above", d: "indicates a higher position or level", ru: "над, выше",
    ex: "Our logo hangs [above] the door.", exRu: "Наш логотип висит над дверью.", t: "Our office is on the second floor, [above] a bank." },
  { w: "below", d: "indicates a lower position or level", ru: "ниже, под (по уровню)",
    ex: "Please find the minutes of the last meeting [below] the agenda.", exRu: "Протокол прошлой встречи - ниже повестки.", t: "Please sign your name [below] the line." },
  { w: "behind", d: "indicates being at the back of something", ru: "за, позади",
    ex: "The administrator sits [behind] the reception desk.", exRu: "Администратор сидит за стойкой ресепшена.", t: "There is a small car park [behind] the building." },
  { w: "in front of", d: "refers to a position ahead of something", ru: "перед, впереди",
    ex: "There is a bus stop right [in front of] our centre.", exRu: "Прямо перед нашим центром - остановка.", t: "The speaker stood [in front of] the parents and started the presentation." },
  { w: "around", d: "indicates being in a surrounding area", ru: "вокруг",
    ex: "We sat [around] the table and discussed the project.", exRu: "Мы сели вокруг стола и обсудили проект.", t: "Twelve chairs stand [around] the big table." },
  { w: "near", d: "indicates proximity to someone or something", ru: "рядом, недалеко от",
    ex: "Our office is [near] the bus station.", exRu: "Наш офис недалеко от автовокзала.", t: "The conference room is [near] the reception area, so clients find it easily." },
  { w: "across", d: "is used to indicate something on the opposite side of an area", ru: "через, на другой стороне",
    ex: "There is a café [across] the street from our office.", exRu: "Через дорогу от офиса есть кафе.", t: "The marketing department is [across] the hall from the finance department." },
  { w: "before", d: "indicates physical position in relation to another object, person, or location", ru: "перед (лицом кого-то)",
    ex: "The CFO stood [before] the board, presenting the annual report.", exRu: "Финансовый директор стоял перед советом и представлял годовой отчёт.", t: "The student stood [before] the exam committee and answered the questions." },
  { w: "beside", d: "indicates next to or alongside someone or something", ru: "рядом, сбоку",
    ex: "Please sit [beside] me during the meeting.", exRu: "Пожалуйста, сядь рядом со мной на встрече.", t: "The new teacher sat [beside] the director." },
  { w: "outside", d: "indicates a position that is not within a specified area", ru: "снаружи, вне",
    ex: "Let's discuss it [outside] the office to avoid interruptions.", exRu: "Давай обсудим это вне офиса, чтобы нас не отвлекали.", t: "Please leave your umbrella [outside] the classroom." },
  { w: "off", d: "refers to a position that is away from a particular surface or location", ru: "с (снять с поверхности), прочь",
    ex: "Please take this document [off] the table before the meeting starts.", exRu: "Убери, пожалуйста, этот документ со стола до начала встречи.", t: "Take your bag [off] the chair, please - a parent is coming." },
  { w: "aside", d: "indicates a position that is to one side or out of the main focus", ru: "в сторону, отложив",
    ex: "Let's put the technical details [aside] and focus on the main goals.", exRu: "Отложим технические детали и сосредоточимся на главных целях.", t: "Put your phone [aside] and listen to the client." }
  ],
  story: { zag: "Экскурсия по новому офису",
    text: "Welcome to our new office! The reception desk is right {in front of|behind|under|off} the entrance, and the administrator sits {behind|above|off|aside} it. The director's office is {next to|between|across|off} the reception. Classroom 1 is {between|among|across|off} the kitchen and the library. Our logo hangs {above|below|under|off} the main door. There is a nice café {across|between|above|aside} the street. Please take your coat {off|aside|outside|under} the chair and put it in the wardrobe." }
},

// ───────────────────────────── 9
{ id: "b5", tip: "slova", nazv: "Пятница. Семейный совет по капиталу", opis: "15 слов: вести встречу, выделить, подтвердить, подвести итог", min: 15,
  slova: [
  { w: "a discussion point", d: "a subject that people talk about or argue about", ru: "пункт обсуждения",
    ex: "The first [discussion] point is where to invest our savings.", exRu: "Первый пункт обсуждения - куда вложить сбережения.",
    t: "We have three [discussion] points on today's agenda." },
  { w: "abled / disabled", d: "(not) having one or more of the physical or mental abilities that most people have", ru: "abled - без ограничений здоровья; disabled - с инвалидностью",
    ex: "Our new office must be accessible for [disabled] visitors.", exRu: "Новый офис должен быть доступен для посетителей с инвалидностью.",
    t: "The building has a ramp for [disabled] people." },
  { w: "an assessment", d: "the act of judging or forming an opinion about someone or something", ru: "оценка",
    ex: "Before buying the flat, we asked for an independent [assessment].", exRu: "Перед покупкой квартиры мы заказали независимую оценку.",
    t: "The bank made an [assessment] of our risks." },
  { w: "an input", d: "help, ideas, or knowledge that someone gives to a project or organization", ru: "вклад (идеи, знания)",
    ex: "Thanks for your [input] - it helped us choose the right fund.", exRu: "Спасибо за твои идеи - они помогли выбрать правильный фонд.",
    t: "Dad's [input] was very useful: he knows the property market well." },
  { w: "an observer", d: "a person who watches what happens but has no active part in it", ru: "наблюдатель",
    ex: "My younger sister joined the family council as an [observer].", exRu: "Младшая сестра пришла на семейный совет наблюдателем.",
    t: "She didn't vote; she was only an [observer]." },
  { w: "entire", d: "whole or complete, with nothing missing", ru: "весь, целый",
    ex: "We spent the [entire] evening discussing the budget.", exRu: "Мы весь вечер обсуждали бюджет.",
    t: "The [entire] family must agree before we sell the house." },
  { w: "hurtful", d: "causing emotional pain", ru: "обидный, ранящий",
    ex: "Criticism can be honest without being [hurtful].", exRu: "Критика может быть честной и не обидной.",
    t: "Please avoid [hurtful] comments during the discussion." },
  { w: "time waster", d: "a person or activity that wastes time", ru: "пустая трата времени",
    ex: "Long meetings without an agenda are a real [time] waster.", exRu: "Долгие встречи без повестки - настоящая трата времени.",
    t: "Endless chats without decisions are a [time] waster." },
  { w: "to allot", d: "to give a share of something available for a particular purpose or to a particular person", ru: "выделить, распределить",
    ex: "We [allot] 20% of our income to savings.", exRu: "Мы выделяем 20% дохода на сбережения.",
    t: "Let's [allot] ten minutes to each discussion point." },
  { w: "to confuse smth with smth", d: "to mix up two or more things in your mind", ru: "путать что-то с чем-то",
    ex: "Don't [confuse] income with profit.", exRu: "Не путай доход с прибылью.",
    t: "Many people [confuse] saving with investing." },
  { w: "to initiate", d: "to start or cause something to happen", ru: "начать, выступить инициатором",
    ex: "Mum [initiated] the idea of a family budget.", exRu: "Идею семейного бюджета предложила мама.",
    t: "Who will [initiate] the discussion today?" },
  { w: "to keep smb focused on smth", d: "to make someone continue to give their attention to one particular thing", ru: "удерживать чьё-то внимание на чём-то",
    ex: "A good chair [keeps] everyone focused on the agenda.", exRu: "Хороший ведущий удерживает внимание всех на повестке.",
    t: "Please [keep] the team focused on the main question." },
  { w: "to run a meeting", d: "to be in charge of a meeting", ru: "вести встречу",
    ex: "This month I'm [running] the family meeting.", exRu: "В этом месяце семейную встречу веду я.",
    t: "Who is going to [run] the meeting today?" },
  { w: "to validate", d: "to prove that something is correct", ru: "подтвердить, проверить правильность",
    ex: "A financial advisor [validated] our plan.", exRu: "Финансовый консультант подтвердил наш план.",
    t: "We need an expert to [validate] these numbers." },
  { w: "to wrap up", d: "to complete something successfully", ru: "завершить, подвести итог",
    ex: "Let's [wrap up]: we invest in bonds and review the plan in March.", exRu: "Подведём итог: вкладываем в облигации и пересматриваем план в марте.",
    t: "We're out of time, so let's [wrap up] the meeting." }
  ],
  story: { zag: "Конец семейного совета",
    text: "OK, let's {wrap|wrapped|run|allot} up, everyone. Thank you for your {input|output|observer|entire} - it was really useful. We have {allotted|alloted|allowed|initiated} 20% of our income to savings. And remember: don't {confuse|confused|validate|initiate} income with profit. Next month Dad will {run|make|do|keep} the meeting and {keep|keeps|hold|run} us focused on the agenda. And please, no {hurtful|hurtless|entire|time} comments - criticism can be honest and kind." },
  tf: { zag: "Прочитайте и ответьте True / False",
    text: "Every month our family holds a council to discuss our savings. This time my father ran the meeting. The first discussion point was a flat that we want to buy and rent out. My brother asked a bank expert for an independent assessment of the price, and the expert's input was very useful. My younger sister joined as an observer: she listened but did not vote. Father allotted ten minutes to each point and kept everyone focused on the agenda, so the meeting was not a time waster. At the end, my mother asked a financial advisor to validate our plan. We wrapped up in forty minutes.",
    q: [ ["The mother ran the meeting this time.", false],
         ["The first discussion point was about buying a flat.", true],
         ["The brother asked for an independent assessment of the price.", true],
         ["The younger sister voted on every point.", false],
         ["Each discussion point had ten minutes.", true],
         ["The meeting lasted more than an hour.", false] ] }
},

// ───────────────────────────── 10
{ id: "final", tip: "final", nazv: "Итоговый тест в формате зачёта", opis: "Слова, времена, предлоги, сцена и чтение вперемешку - примерно 35 заданий", min: 25 }

] };
