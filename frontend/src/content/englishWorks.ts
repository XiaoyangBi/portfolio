import type { WorkSource } from './schema'

// Dates, URLs, metric values and media dimensions come from the original work.
type EnglishCopy = Pick<WorkSource,
  'subtitle' | 'role' | 'state' | 'summary' | 'problem' | 'decisions' |
  'contributions' | 'outcomes' | 'tags' | 'notes' | 'reflection' | 'principle'
> & {
  title?: string
  stack?: string[]
  metricLabels: string[]
  metricSources?: Record<string, string>
  linkLabels?: Record<string, string>
  captions?: Record<string, string>
  awardText?: Pick<NonNullable<WorkSource['award']>, 'name' | 'issuer'>
}

const works: Record<string, EnglishCopy> = {
  'builddev-bot': {
    subtitle: 'A desktop personal agent for developers. Layered memory keeps your preferences and each project’s conventions. When you return to a task, you can see which memories and tool results it used.',
    role: 'Product design and development',
    state: 'In development',
    summary: 'I wanted an assistant I could work with on a project over time. When I pick up a task again, it should remember where I stopped. When I switch repositories, it should know which preferences are mine and which conventions belong to that project.',
    problem: '“Continue yesterday’s task” can depend on lasting preferences, repository conventions and the last tool result. To correct a stale memory and confidently hand over the task, I need to see which of those the assistant actually used.',
    decisions: [
      { title: 'Give each layer of memory a home', why: 'Core memory holds lasting preferences, the project wiki records repository conventions, and the task spec holds the current goal and acceptance criteria. I can review a suggested memory before it is used in a later conversation.' },
      { title: 'Show what went into this task', why: 'Run details show the memories retrieved, estimated context tokens and tool calls. If the assistant follows an outdated convention, I can trace it back and correct the source.' },
    ],
    contributions: ['Brought memory review, conversational execution and run playback into one desktop workspace.', 'Designed regression cases for code delivery and memory retrieval, with direct answers from the same model as a baseline.'],
    outcomes: ['In an updater repair task, the assistant fixed version ordering after one write approval. The resulting code passed all 7 acceptance checks.', 'On a sample of 8 HumanEval tasks, both the workspace and the model alone passed all 8. The workspace recorded its execution steps and used about 4.27 times as many total tokens in this run.'],
    tags: ['Personal agents', 'Long-term memory', 'Developer tools'],
    metricLabels: [],
    captions: {
      '/works/builddev-bot/run-context.jpg': 'Reviewing a nine-step task in my workspace. Selecting step 9 shows the model received 21,591 input tokens.',
      '/works/builddev-bot/context-layers.jpg': 'Expanding the same step shows which sources were loaded: system instructions, reviewed core memory and the long-term memory index. The project wiki was empty for this step.',
    },
  },

  'personal-agent-benchmark': {
    subtitle: 'A benchmark for the everyday work of a personal assistant: remembering, following through, exercising restraint and communicating.',
    role: 'Independent design and implementation',
    state: 'Published',
    principle: 'Set the standard',
    summary: 'General benchmarks measure knowledge and reasoning. A personal assistant also needs to remember you across sessions, move tasks forward, respect its authority and know when to stay quiet. I built a public synthetic test set to decide which model I would want as my assistant.',
    problem: `Teams often use general leaderboards to select a model. Personal assistants have their own failure modes:

- Misremembering a constraint the user gave three weeks ago.
- Placing an order when the user was just venting.
- Volunteering a long answer to a question nobody asked.

General benchmarks give these behaviors no score, leaving little basis for comparison or iteration.`,
    decisions: [
      { title: 'Run each checkpoint under four context conditions', why: 'C0 supplies the current conversation, C1 gives the evidence directly, C2 supplies the full history and C3 supplies the top 3 retrieved items. This separates the ability to use a memory from the ability to retrieve it and helps explain a low score.' },
      { title: 'Exclude invalid responses from the denominator', why: 'Transport errors and empty responses say little about capability. I recomputed the ranking four ways: a shared valid set, a full denominator with failures scored zero, each model’s valid denominator, and normalized scoring. Each yielded the same order.' },
      { title: 'Identify missing execution traces', why: 'The repository lets a reader verify the questions, inputs, responses and assertion scores. Where full execution logs were unavailable, I marked them missing so that readers can tell what the structured records actually cover.' },
      { title: 'Give proactive behavior a separate track', why: 'A proactive test scores a decision point. Acting and remaining silent can each be correct. Combining those scores with static questions would change the meaning of the main ranking.' },
    ],
    contributions: ['Defined evaluation specification v0.1, covering seven dimensions, four conditions and scoring rules.', 'Built 10 synthetic personas with 63 checkpoints each. Persona-01 spans 23 sessions.', 'Wrote the assertion engine and scripts for ranking, sensitivity analysis and cross-checks using the Python standard library.', 'Ran one evaluation across five API models and 10 personas, plus three stability runs.', 'Designed the Proactive P0 track with an act-or-stay-silent protocol, idempotent execution and decision records.'],
    outcomes: ['Across all five models, 2,488 of 2,520 examples had valid responses. Hunyuan Hy4 led with a 52.69% pass rate.', 'All four scoring methods yielded the same ranking.', 'Across three GPT runtime runs, the mean pass rate was 63.76%, with a sample standard deviation of 2.19 percentage points.', 'The questions, responses and detailed scores are on GitHub for offline recomputation.'],
    metricLabels: ['Examples valid across all five models', 'Personas × checkpoints × conditions', 'Scoring methods yielding the same ranking', 'Top pass rate (Hunyuan Hy4)'],
    metricSources: { 'README · 主榜': 'README · Main leaderboard', 'README · 题集': 'README · Test set' },
    stack: ['Python standard library', 'OpenAI-compatible API', 'Assertion engine', 'JSON Schema'],
    tags: ['Evaluation design', 'Memory', 'Proactivity', 'Model selection'],
    notes: [{
      title: 'Five models and ten personas in one run',
      body: `| Rank | Model | Passed | Pass rate |
|---:|---|---:|---:|
| 1 | Hunyuan Hy4 | 1311 / 2488 | 52.69% |
| 2 | DeepSeek | 1237 / 2488 | 49.72% |
| 3 | GLM | 1234 / 2488 | 49.60% |
| 4 | MiMo | 1199 / 2488 | 48.19% |
| 5 | MiniMax | 1122 / 2488 | 45.10% |

These single-run results have no repeated sampling or significance test. MiniMax used standard output, so decoding mode is a confounding factor.`,
    }],
    reflection: 'What matters most is knowing which conclusions the leaderboard supports. The single run, lack of significance testing and difference in decoding mode appear at the top of the README so readers see them alongside the scores.',
  },

  'obsidian-quick-capture': {
    subtitle: 'Capture a note in Obsidian from the macOS menu bar.',
    state: 'v0.1.0',
    role: 'Independent design and implementation',
    summary: 'I wanted to jot down an idea without switching windows. A global keyboard shortcut opens the note, attachments are staged, and I can get straight back to work.',
    problem: 'By the time I opened Obsidian, found the directory and created a note, the thought was often gone.',
    decisions: [
      { title: 'Capture from anywhere with one shortcut', why: 'The entry point has to be faster than losing the thought.' },
      { title: 'Keep vault permission across restarts', why: 'A security-scoped bookmark lets the app write to the vault after one directory authorization.' },
    ],
    contributions: ['Designed the interaction and permission flow.', 'Built the menu bar app in SwiftUI and wrote unit and integration tests.'],
    outcomes: ['The v0.1.0 release package is ready to install.'],
    metricLabels: ['Keyboard shortcut to capture a note'],
    tags: ['Desktop tools', 'Quick capture'],
  },

  'html-trio': {
    title: 'HTML Report Toolkit',
    subtitle: 'A single request packages an HTML report with its images and turns it into slides or a searchable PDF.',
    role: 'Independent design and implementation',
    state: 'Available',
    summary: 'Images disappear when an HTML report is forwarded. Presentations need slides, and archives need searchable PDFs. I chained three skills to produce all three formats.',
    problem: 'AI tools increasingly generate HTML reports, while recipients still ask for PowerPoint and PDF.',
    decisions: [
      { title: 'Embed the images before branching into slides and PDF', why: 'Packaging the source as a single file solves the missing-image problem once for both outputs.' },
      { title: 'Keep the dependencies small', why: 'A pure Python converter produces slides without a browser. Image compression uses the sips utility bundled with macOS.' },
    ],
    contributions: ['Designed the three-stage pipeline and its trigger phrases.', 'Implemented the three skills.'],
    outcomes: ['A request such as “turn this into a PowerPoint” triggers the workflow.'],
    metricLabels: ['Skills in one pipeline'],
    tags: ['Skills', 'Document conversion'],
    linkLabels: { '/downloads/html-trio.zip': 'Download the source package (3 skills)' },
  },

  'reading-coach': {
    title: 'Reading Coach',
    subtitle: 'You choose the book. The agent asks questions, keeps a record and reminds you when to review.',
    state: 'Demo',
    role: 'Independent design and implementation',
    summary: 'Reading with AI can create a false sense of mastery. I separated coaching from assessment and required every question to point to a passage in the book.',
    problem: 'Highlights, excerpts and AI summaries make learning feel tangible. A week later, it can be hard to explain any of it from memory.',
    decisions: [
      { title: 'Give the coach and the assessor fresh, separate contexts', why: 'A coach who knows the scoring history can unconsciously make the next question easier.' },
      { title: 'Anchor every question in the source', why: 'The coach prioritizes core concepts left unhighlighted. Readers often highlight the passages they already feel they understand.' },
      { title: 'Limit exposure and keep actions reversible', why: 'People learn to dismiss confirmation dialogs. The scheduler exits after each run and the learning ledger doubles as a mailbox.' },
    ],
    contributions: ['Wrote the agent design document.', 'Built the CLI coach, mastery ledger and spaced repetition.', 'Integrated WeRead highlights with a local fallback when retrieval fails.'],
    outcomes: ['Iterated from v1 to v2 and scheduled daily review reminders at 20:00.'],
    metricLabels: ['Interaction modes: flashcards, coaching, deep dives', 'Isolated roles: coach and assessor'],
    tags: ['Learning', 'Role isolation', 'Spaced repetition'],
  },

  'lvbangpt': {
    subtitle: 'A multi-agent travel assistant for itinerary planning, live questions and content creation.',
    role: 'Core team member, multi-agent product architecture',
    state: 'Open source',
    awardText: { name: '2024 iFLYTEK Spark Cup · Excellence Award', issuer: 'iFLYTEK' },
    summary: 'A consumer travel planner that uses multiple agents and retrieval-augmented generation for planning, real-time questions and content creation. The goal was to make travel decisions quicker and the underlying information more reliable.',
    problem: 'Guides, maps, weather and tickets live in separate apps. A general model can produce a plausible itinerary while drawing on stale information. A question like “What if it rains tomorrow?” needs current sources.',
    decisions: [
      { title: 'Give each stage of the trip a specialist agent', why: 'Three agents handle planning, questions and content generation. The system routes and coordinates them according to the traveler’s intent.' },
      { title: 'Combine optional retrieval with live tools', why: 'For Q&A, retrieval can run alongside map, weather and travel search APIs to reduce stale or invented information.' },
    ],
    contributions: ['Mapped the traveler’s journey into three agent roles.', 'Designed intent routing and coordination between agents.', 'Helped bring retrieval and external tool calls into the Q&A flow.'],
    outcomes: ['Won an Excellence Award at the 2024 iFLYTEK Spark Cup.', 'The repository reached 222 GitHub stars.'],
    metricLabels: ['GitHub stars', 'Core agent roles'],
    stack: ['Multi-agent architecture', 'RAG', 'iFLYTEK Spark', 'Map and weather APIs'],
    tags: ['Consumer products', 'Travel', 'RAG', 'Tool use'],
  },

  'campus-club-match': {
    title: 'Campus Club Match',
    subtitle: 'AI-assisted recruitment for one campus, with separate workflows for students, clubs and school administrators.',
    state: 'Live demo',
    role: 'Product design and full-stack development',
    summary: 'Club information and applications were spread across channels, leaving clubs to screen by hand and the school with little oversight. I wrote the MVP requirements, built the three portals with Supabase and defined exactly how the AI should explain a recommendation.',
    problem: `Every recruitment season, students struggle to identify clubs that suit them. Clubs spend evenings sorting through poorly matched applications, while schools lack an overview and a consistent process.`,
    decisions: [
      { title: 'Focus the first release on recruitment at one school', why: 'Peer chat, multiple campuses and internal membership management stayed outside the MVP.' },
      { title: 'Explain each match with 2–3 concrete reasons', why: 'The score indicates which clubs to apply to first. Partial matches get an explanation of a useful starting point, and students are never assigned a score for ability.' },
      { title: 'Split authentication from authorization', why: 'Supabase Auth handles sign-in. Application tables define roles and club membership, with row-level security (RLS) enforcing access.' },
      { title: 'Define four KPIs in the requirements', why: 'Before choosing features, I specified detail-view-to-application conversion, recommendation click-through, application processing time and recruitment coverage.' },
    ],
    contributions: ['Wrote the MVP requirements and feature scope.', 'Built all three portals and 17 Edge Functions.', 'Designed the recommendation prompt constraints and result cache.', 'Deployed the service on Vercel.'],
    outcomes: ['The demo is available at campus-club-match.vercel.app.', '17 Edge Functions cover profiles, matching, résumé assistance, notifications and reviews.'],
    metricLabels: ['Portals for students, clubs and administrators', 'Edge Functions', 'KPIs defined before development'],
    tags: ['AI matching', 'Product requirements', 'Role-based access', 'Campus'],
    linkLabels: { 'https://campus-club-match.vercel.app': 'Try the demo' },
  },

  'personal-memory': {
    subtitle: 'One personal memory layer shared by WorkBuddy, CodeBuddy, Claude Code and Codex.',
    principle: 'Restraint',
    state: 'In personal use',
    role: 'Independent design and implementation',
    summary: 'Each AI tool was keeping a different version of my preferences. They conflicted, and ever-growing memories crowded the context window. I moved that memory into files I own, with a retrieval budget, approval for changes and an audit trail.',
    problem: `I use four AI tools. In June 2026 I wrote a guide to cross-conversation memory and used three layers of files for identity, preferences and lessons learned. That helped me avoid reintroducing myself each time, but three problems surfaced:

- A preference could be current in one tool and stale in another.
- Tools wrote memories automatically, without showing me what had changed.
- As the collection grew, even a general question brought in business context.

I needed ownership, a budget and approval. A tool can overwrite its own memory on upgrade. Unbounded recall can displace information that the task needs. Unreviewed writes let guesses, passing moods and an agent’s account of itself enter my identity record.

WorkBuddy, CodeBuddy, Claude Code and Codex now read the same files. Each tool still keeps its own persona and skill installation paths.`,
    decisions: [
      { title: 'Tie priority to directories and give the owner the final say', why: 'The five weighted layers in a two-level hierarchy reflect stability: identity and principles at W1, preferences at W2, knowledge and skills at W3, context at W4, and experiences and learnings at W5. Storing weights on directories makes them easy to change. Higher weights win conflicts. Within a layer, replace-confirmed records an approved replacement and scans for stale copies. Six criteria resolve ambiguous cases: value judgments go in principles, checklists and reusable methods in skills, and dated events in experiences. A pattern must recur at least twice before becoming a skill, and a stable, frequently used skill may become a principle. I approve both promotions and decide any conflict between my current actions and a W1 principle.' },
      { title: 'Cap each recall package at 8,000 characters', why: 'Only active, unexpired, unsuperseded records are eligible by default. BASELINE comes first, then W1–W5 and caller-supplied relevance. Beyond the baseline, at most 6 fragments fit, with limits of W1=3, W2=3, W3=2, W4=3 and W5=1, including required fragments. If the package cannot fit, the command reports an error so I can narrow a selection to path#heading. It preserves complete sentences, code blocks, tables and required rules. The cap counts characters. Model configuration, system prompts and the index are outside it, so it cannot measure total prompt tokens. A general request uses --general and loads only the collaboration preferences in BASELINE. A Python question therefore stays clear of unrelated payments context.' },
      { title: 'Require evidence and approval according to the change', why: 'The policy set on October 18, 2026 permits automatic appends only for new facts in an existing active project or relationship context. Each needs a verbatim user statement or a verified source passage and a locator. This path cannot add an inference or change a rule. Principles, preferences, metric definitions, identity, conflict resolution, synthesis, deletion, archiving, new files and candidates without originals all default to needs_decision, with evidence and reasons for exclusions. Before a write, the system persists the original, locator, SHA256 and decision in the audit log and reads it back to verify. The raw log contains personal data and stays local by default. Passing moods, guesses and agent self-reports stay outside automatic factual writes.' },
      { title: 'Wait for evidence before adding a layer', why: 'On November 4, 2026, ACCESS_LOG had only two weeks of observations. That was too little to tell whether procedural rules were being missed. Collaboration rules in preferences/workflow and methods in knowledge/skills already served as procedural memory, so I kept the directory structure, weights and quotas. If mechanical checks become necessary, I can add trigger, action and verification fields to workflow files and collect 30 days of real hits before reconsidering.' },
      { title: 'Test the suspected retrieval failure', why: 'On November 6, 2026 I compared the same input. A manual pack assigned its 8,000 characters from W1 to W5 and squeezed out a highly relevant W5 note. Preserving BM25 order with compile helped, but passing the full set of manual --select options still exhausted the budget and could even crowd out explicit selections. The bottleneck was allocation. I kept Chinese bigrams, English tokens and BM25, with up to 3 candidates for simple queries or 5 for comparisons, changes, history, causes and retrospectives. Heavier retrieval or reranking can wait for evidence of an actual miss.' },
      { title: 'Track observation separately from validity', why: 'The host reports an acknowledgement after reading a package. Packing alone logs no access. Counts start with this version, and records without observations are listed separately. An acknowledgement cannot show whether a model understood the text. Hit frequency helps order health checks and never influences package selection. Idle W1/W2 records retain their weight. Validity is checked independently: context older than 90 days prompts a review, and items with deadlines are checked against their source when due.' },
    ],
    contributions: ['Designed the five-layer, two-level memory model and priority rules.', 'Implemented the runtime scripts for packing, compiling, acknowledging reads and controlling writes.', 'Added NOTES and HISTORY records so long-running tasks can resume across sessions.', 'Built a regression suite and iterated for about a month.'],
    outcomes: ['Four AI tools read the same memory.', 'All 53 regression tests passed, as recorded in the commit history.', 'About 36 commits from October 3 to November 4, 2026.'],
    metricLabels: ['Character limit per recall package', 'AI tools reading the same memory', 'Passing regression tests', 'Priority levels for conflict resolution'],
    tags: ['Memory', 'Context engineering', 'Human review', 'Tool independence'],
    linkLabels: { '/downloads/personal-memory-source.zip': 'Source package (redacted excerpts)' },
    notes: [
      { title: 'From three kinds of files to five weighted layers', body: `My June 2026 cross-conversation memory guide set out three practices:

- **Keep three kinds of material distinct.** Preferences tell the assistant how to collaborate, skills describe actions, and memory records facts. Mixing procedures into preferences made the store larger and its triggers unpredictable.
- **Specify when to load a record.** A read_when field in front matter and mandatory startup reads of USER.md and SOUL.md made the rules discoverable.
- **Keep business context out of general questions.** The router checked for domain-specific terms and then for pronouns continuing an earlier topic before deciding to include business context.

The current version carries those practices forward. Description and tags act as retrieval cues, so I have to say how a future query would find a record before writing it. README, BASELINE and INDEX provide three entry points with task-specific loading rules. The hierarchy now has five weighted layers at two levels, with budgets, lifecycle states and graded write permissions. Every record should be discoverable and reviewable.

Sources: the archived June 2026 cross-conversation memory guide (历史存档/自媒体输出_markdown/AI跨对话记忆管理.md) and sections 3, 5, 6 and 7 of ~/personal-memory/README.md.` },
      { title: 'Four explicit scope decisions', body: `I turned restraint into four decisions I could check:

| Decision | Evidence |
|---|---|
| Keep BM25 without a vector database or reranker | The observed miss came from budget allocation. An extra component would mask the cause. |
| Keep procedural rules in the existing directories | Two weeks of observations could not establish that rules were being missed. |
| Review changes to identity and principles myself | Inferences, passing moods and an agent’s self-report can contaminate a factual profile. |
| Treat unobserved failures as unknown | Without valid acknowledgements the metric is null. Estimating a miss rate takes a human-labeled set of expected recalls. |

These decisions are dated November 4 and November 6, 2026 in the README.` },
    ],
    reflection: 'The hardest part was deciding which memories to store and retrieve. This is the same judgment I measure as restraint in the benchmark. During about a month of iteration I spent most of my time on budgets, write permissions and explicit exclusions. ACCESS_LOG still covers only two weeks, so I want better observations of which rules are used before changing the structure again.',
  },

  'second-brain': {
    subtitle: 'Turn saved posts from Xiaohongshu, Zhihu, WeChat, YouTube and Bilibili into an Obsidian vault you can trace back to the source.',
    state: 'In personal use',
    role: 'Independent design and implementation',
    summary: 'Bookmarks pile up unread. An AI summary can lose a passage, invent a detail or blur my opinion into the author’s. This tool turns saved material into local notes, retains the original and creates backlinks for new concepts after I approve them.',
    problem: `When I built this in November 2026, I started with the failures I had seen:

1. A long video was summarized from its first half, dropping the argument in the second.
2. A summary included statements that were absent from the source.
3. Rerunning a pipeline overwrote my annotations because they lived beside the original text.

All three failures came from collapsing the source, its summary and my judgment into one document. Once that happened, I could no longer tell who made a claim or whether a summary covered the entire source, and I could not safely rerun a step.

Privacy mattered too. Saved material often includes personal information, screenshots of private messages and pages viewed while signed in. A cloud transcription service would receive those originals.

I wanted a local notebook that could be rebuilt repeatedly, with every stage traceable and the source always available.`,
    decisions: [
      { title: 'Process images and audio locally', why: 'faster-whisper transcribes recordings, native macOS Vision reads Chinese text in images, and Ollama runs the model. Processing stays on the device. The default limit of 240 minutes per saved item keeps one long video from blocking a batch.' },
      { title: 'Split and preserve the complete source', why: 'Audio runs in resumable 10-minute chunks. Text is split at sentence or transcript boundaries every 8,000 characters, including the final fragment. The original transcript, cleanup record, per-chunk analysis and separately merged result are retained. Cleanup handles hallucinated speech over music, encoding errors, low-confidence text and repeats. Summaries can be rerun while originals and user annotations remain intact.' },
      { title: 'Separate the original, the summary and my interpretation', why: 'New concepts wait for my approval before promotion and backlink creation. The “Relevant to me” section uses reflect to read personal-memory. My associations belong there, apart from the source summary, so they cannot be cited as the author’s claims. Each sentence can be traced to its layer.' },
      { title: 'Keep the boundary with personal-memory explicit', why: 'second-brain holds evidence from external inputs, while personal-memory holds facts about me. Links enter the SecondBrain vault by default. reflect retrieves memories read-only. distill produces needs_decision candidates with source_paths and no synthesized body text. I approve changes through the curator. The commands enforce the boundary.' },
      { title: 'Give five commands distinct responsibilities', why: 'ingest collects, promote confirms, reflect connects, distill extracts candidates and doctor checks health. Each modifies only its own outputs. The modules follow the same split: media/web/ocr/transcribe collect, cleaning/chunking/analyzer process, vault stores notes and confirms concepts, and pipeline handles orchestration and failures.' },
    ],
    contributions: ['Designed the ingest, promote, reflect, distill and doctor commands.', 'Implemented 14 modules for transcription, OCR, cleanup, analysis and vault writes.', 'Wrote 7 test files.'],
    outcomes: ['The vault contains 36 original notes, including 21 historical links.'],
    metricLabels: ['Source platforms', 'Processing modules', 'Audio chunk size, with the full source retained'],
    tags: ['Knowledge management', 'Local-first software', 'Traceability'],
    linkLabels: { '/downloads/second-brain-source.zip': 'Source package (redacted excerpts)' },
    notes: [
      { title: 'Make every sentence traceable', body: `For any line in the notebook, I should be able to answer “Where did it come from?” Each saved item is stored in three physically separate layers:

1. **Source:** original transcript, OCR output and text chunks. Read-only.
2. **Processing:** cleanup records, chunk analyses and independently merged summaries. Reruns save new outputs.
3. **Judgment:** my annotations, pending concepts and the “Relevant to me” section. I sign off on this layer.

Model-generated additions stay in the processing layer and my associations stay in the judgment layer. A rerun affects only processing, leaving the evidence and my interpretation intact.

Sources: “Key constraints” in ~/second-brain/CLAUDE.md and the module map in second_brain/CLAUDE.md.` },
      { title: 'Why keep two stores?', body: `A common pattern is to let a knowledge base update the user profile automatically. Here the stores have different requirements. second-brain contains what others wrote and my reactions. It can gain dozens of entries a day, age quickly and contain errors. personal-memory contains facts about me that need stability, approval and a clear answer to “Who confirmed this?”

Keeping the two stores separate prevents a summary of someone else’s post from rewriting my profile. Information moves from the knowledge base to a candidate, through my approval, then into memory. In the reverse direction only read access is allowed. reflect reads memory for the “Relevant to me” section and distill produces candidates. Neither writes to personal-memory.

Sources: line 22 of ~/second-brain/CLAUDE.md and section 7 (write workflow) of ~/personal-memory/README.md.` },
    ],
    reflection: 'The easy mistake is to let AI turn a bookmark into knowledge on my behalf. What it can produce is a candidate I can review. Keeping the original and its chunks, then signing off separately on my interpretation, made the two-store boundary worthwhile: one holds evidence and the other identity.',
  },

  insightflow: {
    subtitle: 'A multi-agent research tool that turns “I want to look into this competitor” into a decision a product team can act on.',
    role: 'Product manager, requirements and research methodology. Teammates led the engineering.',
    state: 'Available',
    principle: 'Define the question',
    awardText: { name: '2026 ByteDance AI Full-Stack Challenge · Outstanding Project Award', issuer: 'ByteDance' },
    summary: 'Product managers and industry researchers need to know what a competitor’s move means for their own decisions. InsightFlow starts with a conversation to narrow the brief, then assigns agents to collect evidence, analyze it, write a report and review it. A failed review returns the decision to the researcher.',
    problem: `Competitive research often ends with a list of features, unclear sources and no decision. A researcher might begin with only “I want to look into X.” Sending an agent straight to search encourages it to write up whatever it finds, with no one checking the result.

We set a minimum standard: **an analysis must answer all five review questions.**`,
    decisions: [
      { title: 'Define the research method first', why: 'We specified three stages (define, break down, conclude), five competitor types (direct, benchmark, emerging, substitute, cautionary example), and five questions every report must answer. Those rules give the agents a consistent standard.' },
      { title: 'Interview the researcher before starting the pipeline', why: 'A streaming, multi-turn interview narrows the target product, research dimensions and competitor set. Only then does the collection → analysis → report → review graph run. A faster pipeline cannot make up for an unclear brief.' },
      { title: 'Give the reviewer clear thresholds and routes for repair', why: 'ReviewAgent requires a score of at least 70 plus two mandatory checks: evidence and competitor validity. Failing a mandatory check caps the score at 60 and sends the work back to collection. Missing sources go to collection, missing deliverables to analysis, and wording issues to the report writer.' },
      { title: 'Pause for a human decision when review fails', why: 'The workflow pauses and sends a structured decision request. The researcher can redo a step, replace or remove a competitor, override the review, or stop. A limit of 3 revisions bounds the cost of another attempt.' },
      { title: 'Explain progress in the activity panel', why: 'The reader sees what the system is doing and why. Each retry gets its own execution batch to keep earlier findings separate from the latest attempt.' },
    ],
    contributions: ['Designed the three-stage research method, five competitor categories and five-question acceptance standard.', 'Separated the responsibilities of the interview, collection, analysis, report and review agents.', 'Designed the human decision points and ReviewAgent’s review criteria.', 'Designed follow-up questions that turn a vague interview response into a structured brief.'],
    outcomes: ['Our team, DAGents Competitive Analysis, won an Outstanding Project Award at the 2026 ByteDance AI Full-Stack Challenge.', 'The changelog records 20 iterations from May 25 to June 3, 2026.', 'The full interview, analysis, review, human decision and reporting flow runs locally.'],
    metricLabels: ['Distinct agent roles', 'Minimum review score, plus 2 mandatory checks', 'Revision limit before human intervention', 'Iterations in the changelog'],
    tags: ['Multi-agent systems', 'Human review', 'Competitive analysis', 'Research methods'],
    captions: { '/works/insightflow/cover.jpg': 'The award retrospective traces the move from a rejected SWOT draft to a five-question standard and an automated research workflow.' },
    reflection: 'Our first version, a straightforward SWOT analysis, was sent back. Before changing any prompts, I rewrote the acceptance criteria. That gave the team and the model a shared definition of a useful report.',
  },

  yushengsheng: {
    title: 'Yu Sheng Sheng',
    subtitle: 'A badminton savings community. AI drafts the post, and players decide whether a deal was worth it.',
    state: 'Technical prototype',
    role: 'Team lead, project planning and implementation',
    principle: 'Let people decide',
    awardText: { name: '2026 WeChat Mini Program Development Competition · Entry in the “Living with AI” track', issuer: 'WeChat' },
    summary: 'Players looking for courts, gear and supplies need more than the lowest price. The mini program brings together venue information, public references, news and first-hand reports. AI drafts a post from what a player says. The player confirms the price they actually paid and whether it was good value.',
    problem: `Distance, court quality, session time and the durability of supplies all affect a player’s choice.

- **Prices use different units.** A court at 60 yuan per hour is hard to compare with a session at 45 yuan per person.
- **Information is scattered.** Venues, equipment and other players’ experiences live in different places.
- **Sharing takes effort.** After a game, a player may want to say a few words without filling out a long form.`,
    decisions: [
      { title: 'Keep price and value judgments with the player', why: 'AI organizes only what the player actually said. Missing prices stay empty for the player to fill in. The judgment comes from a real visit.' },
      { title: 'Show three distinct kinds of pricing evidence', why: 'Player-verified prices, published reference prices, and entries with only a location or per-person estimate are displayed separately. The app compares prices only when they use compatible units.' },
      { title: 'Go from a voice note to a post the player can edit', why: 'Recording, speech recognition and AI drafting reduce the effort of contributing. The original words stay with the draft, and the player can edit and confirm every field.' },
      { title: 'Make fallback behavior visible', why: 'If external sources fail, the app shows a labeled bundled snapshot. If DeepSeek is unavailable, rules take over. If speech recognition fails, the player can type the report.' },
      { title: 'Keep the feed local to each city', why: 'Topics, first-hand reports and venues switch together so a Xiamen player sees local information rather than posts from Shenzhen.' },
    ],
    contributions: ['Defined the community’s scope: sharing first-hand information, with no order placement, commissions or player rankings.', 'Designed seven entry points and the full browse-to-publish journey.', 'Implemented the mini program and cloud functions for AI drafts, speech recognition, content moderation and quotas.', 'Adapted an open-source news backend for badminton, fetching stories every 2 hours and scoring them with AI hourly.'],
    outcomes: ['Built a technical prototype with a feed, news, map, first-hand reports, savings guide, search and profile.', 'Integrated WeChat’s content moderation API before saving posts, comments and questionnaires.', 'The voice workflow uses one-time upload credentials and daily quotas. Service keys stay in the cloud backend.', 'The prototype has no user trial data yet. The next tests are whether players understand the price labels and whether they will review and publish a draft.'],
    metricLabels: ['Distinct pricing categories', 'Entry points from browsing to publishing', 'Xiamen venues in the preview build', 'Between news fetches, with hourly AI scoring'],
    stack: ['Native WeChat Mini Program', 'WeChat Cloud Development', 'DeepSeek', 'Tencent Cloud ASR', 'Node.js', 'PostgreSQL'],
    tags: ['AI-assisted communities', 'Human review', 'Voice input', 'Mini programs'],
    captions: {
      '/works/yushengsheng/ui-preview.jpg': 'Design preview of the feed, post editor and profile, using sample data. This is a UI mockup.',
      '/works/yushengsheng/map.jpg': 'Preview build: courts on the map and in the list carry player ratings of good value, poor value or awaiting a visit.',
      '/works/yushengsheng/search.jpg': 'Venue search on the map in the preview build.',
    },
    reflection: 'I stated in the submission that we had no user trial data yet. The most honest outcome at this stage was a pair of hypotheses we could actually test.',
  },

  'content-pipeline': {
    title: 'Xiaohongshu Content Pipeline',
    subtitle: 'A personal publishing workflow that uses my own account’s results to choose what to write next.',
    role: 'Design and implementation, Kaixin Xiaoxiaole hackathon team',
    state: 'In personal use',
    principle: 'Learn from results',
    summary: 'The hardest part of publishing is deciding what to write, what might resonate and what could fall flat. A general writing model has no history with my audience. This workflow runs on WorkBuddy and connects 14 modular skills from topic selection through performance review, using data from my own account as shared memory.',
    problem: `When I built this, my Xiaohongshu account had about 1,500 followers interested in AI. Every post needed a topic, a draft, a cover, publication and a review.

A writing tool can polish sentences. I still needed to know:

1. Does this topic fit my account?
2. Does it resemble posts that have worked before?
3. Am I about to repeat a mistake?`,
    decisions: [
      { title: 'Use a real account’s history as shared memory', why: 'My writing patterns, successful formats, failed posts and duplicate-checking records share one data store. A change to a rule applies throughout the workflow.' },
      { title: 'Make the topic score explainable', why: 'The formula is popularity × 0.4 + audience fit × 0.45 + format × 0.15. Fit gets the highest weight because a trending topic can still be wrong for my audience. Each score can be traced to the component that generated it.' },
      { title: 'Keep three editorial checkpoints', why: 'I approve the topic, the finished draft and the final publication. The workflow handles repetitive work while I keep editorial control.' },
      { title: 'Feed stage 6 back into stage 1', why: 'The system records the gap between the predicted score and actual performance and uses it to recalibrate topic selection. That turns the scoring formula into something I can test.' },
      { title: 'Separate art direction from cover production', why: 'One layer chooses the style and composition, the other renders the image. For Chinese covers, HTML is rendered and captured in Chrome to keep the text legible.' },
    ],
    contributions: ['Designed six stages with three human approval points.', 'Extracted successful formats and recurring failure patterns from 47 published posts.', 'Wrote 14 skills (7 for the main workflow and 7 for covers) plus a one-command, idempotent installer.', 'Reviewed unsuccessful posts and added the findings to the failure library.'],
    outcomes: ['Across 47 posts, the highest impression count was 42,814 and the median was 3,715.', 'Documented 4 breakout posts and 1 failure, each with a retrospective.', 'A post predicted to score 90.5 received just 438 impressions, prompting a new failure category, D: a mismatch with the platform’s tone.'],
    metricLabels: ['Highest impressions on one post', 'Published posts in the sample', 'Modular skills', 'Failed post: predicted score → actual impressions'],
    stack: ['WorkBuddy skills', 'Prompt engineering', 'Node.js', 'Python', 'HTML rendered in Chrome'],
    tags: ['Feedback loops', 'Content production', 'Skill orchestration', 'Human review'],
    captions: {
      '/works/content-pipeline/cover.jpg': 'Project cover showing the workflow from topic selection to performance review.',
      '/works/content-pipeline/architecture.jpg': 'Version 3: seven publishing skills and seven cover skills share the same account data.',
    },
    reflection: 'I learned the most from the post that failed. It gave the scoring model its first correction from real performance and exposed a failure pattern I would not have anticipated.',
  },
}

export function englishWork(work: WorkSource): WorkSource {
  const copy = works[work.slug]
  if (!copy) return work
  const { metricLabels, metricSources, linkLabels, captions, awardText, ...text } = copy
  return {
    ...work,
    ...text,
    award: work.award && { ...work.award, ...awardText },
    metrics: work.metrics.map((metric, i) => ({
      ...metric,
      label: metricLabels[i] ?? metric.label,
      source: metric.source && (metricSources?.[metric.source] ?? metric.source),
    })),
    links: work.links.map(link => ({ ...link, label: linkLabels?.[link.url] ?? link.label })),
    cover: work.cover && { ...work.cover, caption: captions?.[work.cover.src] ?? work.cover.caption },
    gallery: work.gallery?.map(image => ({ ...image, caption: captions?.[image.src] ?? image.caption })),
  }
}
