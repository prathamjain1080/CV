const topics=[
{title:'Interview Ops',match:/interv[i]?ew\s*ops|interview coach|mock interview|agentforge|hackathon|langgraph|multi agent|\brag\b|pgvector|adaptive interview/,
intro:'Interview Ops turns a candidate’s own project evidence into interview practice. It produces a preparation brief with citations, runs a mock interview that adapts to the answers, and identifies what to practice next.\n\nPratham won first place among 20 participants in Coding Shuttle’s individual AI hackathon with this project.',
architecture:'FastAPI serves a Next.js client. Five LangGraph agents analyze the interview, research evidence, plan preparation, conduct the mock interview and evaluate answers against a rubric. PostgreSQL checkpoints let a session resume after an interruption.',
deep:'Documents are versioned and split into chunks. The retrieval pipeline combines keyword search with pgvector similarity search, merges the ranked lists using reciprocal rank fusion, then reranks the results. The coach can cite the evidence behind its advice.',
ops:'Workers send heartbeats so interrupted jobs can be recovered. Before taking an action in Gmail or Calendar, the workflow pauses for approval. An action ledger records what happened.',
stack:'Python, FastAPI, Next.js, LangGraph, PostgreSQL, pgvector and S3-compatible MinIO storage.',
prompts:['How do the five agents work?','How does retrieval work?','How does it recover from failures?','Show code and demo']},
{title:'AppForge',match:/app\s*forge|code\s*gen|code generation|react app|app builder|saas|spring ai|kubernetes|\bsse\b|stripe/,
intro:'AppForge is Pratham’s AI code generation platform. A user describes a React application in plain English, watches the code stream in, and sees the result in a live preview. Teams can collaborate on the same project.',
architecture:'The Java 21 backend is a Spring Boot modular monolith. Controllers delegate to domain services. Spring Data handles persistence, and adapters connect those services to Spring AI, MinIO, Stripe, Redis and Kubernetes.',
deep:'New projects start from a template in MinIO. The model can read project files and return structured edits. Spring AI streams output through server-sent events. Kubernetes runs the preview, and Redis routes requests to the right runner.',
ops:'Spring Security and JWT handle authentication. Owners, editors and viewers have different permissions. Redis tracks token quotas, Stripe handles subscriptions and webhooks, and PostgreSQL stores usage, subscription and chat records.',
stack:'Java 21, Spring Boot, Spring AI, PostgreSQL, Redis, Docker, Kubernetes, MinIO and Stripe.',
prompts:['How is AppForge structured?','How do live previews work?','How are permissions handled?','Show code and demo']},
{title:'Care Scheduling',match:/care scheduling|health\s*care|medical scheduling|essen|scheduling platform/,
intro:'Pratham built backend services for a healthcare scheduling platform that replaced paper workflows for around 500 active users. Staff could use existing operational data instead of repeatedly copying information by hand.',
architecture:'He designed REST endpoints in FastAPI, modeled scheduling data in PostgreSQL and connected the operational records to the scheduling workflow. His work also covered authentication, authorization and background jobs.',
deep:'The main design problem was connecting existing records to the scheduling process. The API and database schema had to support the way staff actually arranged visits. Pratham’s work reduced manual administration.',
ops:'Pratham worked on access control and deployed the backend with Nginx. The client implementation is not linked from the portfolio.',
stack:'Python, FastAPI, PostgreSQL and Nginx.',
prompts:['What did he build?','How many users?','What was the stack?','Contact Pratham']},
{title:'Salesloft',match:/sales\s*loft|support|jira|ticket|customer success|guardrails/,
intro:'At Bounteous x Accolite, Pratham worked directly with Salesloft’s support and customer success teams. He gathered requirements, demonstrated new tools and helped roll them out. Internal automation reduced support workload by about 50%.',
architecture:'He designed a LangGraph and LangChain workflow for investigating Jira tickets. The agent calls internal tools, keeps track of the investigation and can pause for a person to approve an action.',
deep:'The agent work targeted roughly 30% of selected Jira support queries for automatic resolution. That figure covers a specific set of tickets. The broader workload reduction of about 50% came from the full suite of support tools.',
ops:'Pratham designed retry handling and stopping conditions. When a step fails or confidence is low, the workflow can stop and escalate to an engineer. Human approval gates keep sensitive decisions with the team.',
stack:'Python, LangGraph, LangChain, tool calling and human approval workflows.',
prompts:['How did the agent work?','What was the impact?','How were failures handled?','Show all projects']},
{title:'dsaMixer',match:/dsa\s*mixer|dsa planner|daily planner|spaced repetition/,
intro:'dsaMixer is a local interview practice planner. It builds a daily board from 507 coding questions and balances difficulty, topics, upcoming contests and reviews. A learner can include classes and homework alongside coding practice.',
architecture:'A Python application builds the board locally from a configurable question list and study schedule. The core planner needs no account or API key. Optional integrations can bring in LeetCode activity.',
deep:'At the end of the day, the learner logs completed work. The next plan includes unfinished problems, classes and contests. Reviews are scheduled after 3, 7, 21 and 45 days, or sooner when hints were needed. A weekly view and statistics help track progress.',
ops:'The project supports macOS and Linux with Python 3.10 or newer, plus Windows through WSL. Users can configure study budgets, time estimates and contests in Settings.',
stack:'Python 3.10+, SQLite, local configuration and optional LeetCode integration.',
prompts:['How does planning work?','How do I run it?','View code','Show all projects']}
]
const overview=['Show all projects','Work experience','Technical skills','Education and certifications','Contact Pratham']
const profile='Pratham Jain is a Senior Software Engineer at Bounteous x Accolite in Gurugram, India. He builds Python and Java backends and AI tools that use real project data.\n\nHis work spans customer support automation at Salesloft, scheduling software for healthcare teams, and personal projects like Interview Ops, his hackathon-winning AI interview coach.'
const experience='Pratham joined Bounteous x Accolite as an engineering intern in March 2024, building APIs and deploying to Azure with GitHub Actions. He became a full-time Software Engineer in December 2024 and a Senior Software Engineer in July 2025.\n\nHe worked on healthcare scheduling, an Azure Data Factory to Databricks migration and AI-assisted support tools for Salesloft.'
const skills='Pratham builds REST APIs with Python and FastAPI or Java and Spring Boot. He works with PostgreSQL, Redis, Docker, Kubernetes, Azure and GitHub Actions.\n\nFor AI applications he uses LangGraph, LangChain, Spring AI, retrieval with pgvector, tool calling and human approval steps. His data engineering experience includes Snowflake and Databricks.'
const education='Pratham earned a B.Tech. in Computer Science and Engineering at Manipal University Jaipur (2020–2024).\n\nHis certifications include Claude Certified Architect – Foundations, Databricks Certified Data Engineer Associate and SnowPro Core.'
const projectList=topics.map(t=>t.title)
function answer(input,context){
 const q=input.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
 const result=(title,body,choices=overview,links=[],topic=null)=>({title,body,choices,links,topic})
 const named=[/interview *ops/,/app *forge|code generation/,/care scheduling|health *care/,/sales *loft/,/dsa *mixer/].findIndex(r=>r.test(q))
 if(/\b(resum[eé]|cv|curriculum vitae|pdf)\b/.test(input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')))return result('Pratham Jain · Résumé','Open or download Pratham’s one-page résumé for his engineering experience, projects, skills and certifications.',overview,[['View résumé','Pratham_Jain_Resume.pdf'],['Download PDF','Pratham_Jain_Resume.pdf']],context)
 const direct=named>=0?named:topics.findIndex(t=>t.match.test(q))
 const id=direct>=0?direct:context
 const t=topics[id]
 const contact=[['Email Pratham','mailto:'+email],['LinkedIn','https://www.linkedin.com/in/pratham-jain-748227146/'],['GitHub',gh]]
 if(/contact|reach out|hire him|email|linkedin|connect with|recruit|hiring|availability/.test(q)&&!/gmail|email approval/.test(q))return result('Get in touch','For roles, collaborations or questions about his work, email Pratham at '+email+' or message him on LinkedIn.',overview.slice(0,3),contact)
 if(/compare|difference between| vs /.test(q)&&topics.filter(x=>x.match.test(q)).length>1){
 const list=topics.filter(x=>x.match.test(q))
 return result('Project comparison',(list.length>1?list:topics.slice(0,2)).map(x=>x.title+' — '+x.intro.split('. ')[0]+'.\n'+x.stack).join('\n\n'),projectList)
 }
 if(direct<0){
 if(/(detail|everything|more).*(about (him|pratham|you))|about (him|pratham|you).*(detail|depth)|^tell me more$/.test(q)&&(!t||/about/.test(q)))return result('About Pratham',[profile,experience,skills,education].join('\n\n'))
 if(/about me|about pratham|^who are you|^who is he|^about him/.test(q))return result('About Pratham',profile)
 if(/your projects|his projects|s projects|project list|any project|what has he built|what have you built/.test(q))return result('Projects', 'Choose a project to explore what Pratham built, how it works and which tools he used.', projectList)
 if(/how (long|many years)|years.*experience/.test(q))return result('Engineering experience',experience,['Salesloft','Care Scheduling','Technical skills'])
 if(/^(hi|hey|hello) there|^hey pratham|^hello pratham/.test(q))return result('About Pratham',profile)

 if(/all projects|other projects|which projects|what projects|list.*project|portfolio|^projects?$|personal projects|show.*work|built so far/.test(q)||(!t&&/project/.test(q)&&!/java|python|ai |best|top/.test(q)))return result('Selected work','Interview Ops — adaptive AI interview coach\nAppForge — AI React app builder\nCare Scheduling — healthcare backend\nSalesloft — support automation\ndsaMixer — local coding practice planner\n\nChoose a project for the technical details.',projectList)
 if(/education|degree|certif|university|college|study|studied|graduate|qualification/.test(q))return result('Education and certifications',education)
 if(/experience|career|previous|employment|job history|intern|bounteous|accolite|work history|where.*work|current role|company|employer|senior|years of|background/.test(q))return result('Experience',experience,['Salesloft','Care Scheduling','Technical skills','Contact Pratham'])
 if(/tell me about (him|yourself|pratham)|^pratham( jain)?$|who (is|s|are)|introduc|about you|^about|^hi$|^hello|^hey$|location|based|summary|bio$|why.*hire|where.*live/.test(q))return result('About Pratham',profile)
 if(/leetcode|competitive programming|^dsa$|coding problems/.test(q))return result('Problem solving','Pratham has solved around 500 data structures and algorithms problems. He also built dsaMixer to organize practice, spaced reviews and contests.',['dsaMixer','Technical skills'],[['LeetCode','https://leetcode.com/u/prathamjain0016/']])
 if(/java|spring boot/.test(q)&&!t)return answer('AppForge',null)
 if(/skills|expertise|languages|proficien|technologies.*(he|pratham)|data engineering|cloud|python|^ai$|backend experience/.test(q)||(!t&&/stack|technologies|backend|database|docker|redis|postgres/.test(q)))return result('Technical skills',skills,['Interview Ops','AppForge','Care Scheduling','Salesloft'])
 if(!t&&/best|flagship|proud|achievement|ai project|award|winner/.test(q))return answer('Interview Ops',null)
 if(!t&&/github|source code|repos/.test(q))return result('Code repositories','Explore Pratham’s GitHub or choose a project for its source links.',projectList,[['GitHub',gh]])
 if(!t&&/demo|video/.test(q))return result('Project demos','Watch a walkthrough of either project.',['Interview Ops','AppForge'],projects.slice(0,2).map((p,i)=>[topics[i].title,p[5][0][1]]))
 }
 if(t){
 const links=id<2?projects[id][5]:id===4?[['View code',gh+'/dsaMixer']]:[]
 const show=(body,choices=t.prompts)=>result(t.title,body,choices,links,id)
 const parts=[]
 if(/architecture|structured|how.*(work|built|build|implement|design)|agents|technical|backend|system design|workflow|what did he build/.test(q))parts.push(t.architecture)
 if(/spaced repetition|review schedule|retriev|rag\b|pgvector|fusion|search|chunk|preview|stream|\bsse\b|planning|impact|jira|metrics|results|how much|performance/.test(q))parts.push(t.deep)
 if(/recover|failure|retry|retries|safety|permission|auth|security|approval|guardrails|run it|deployment|stripe|billing|escalat|risk|challenge/.test(q))parts.push(t.ops)
 if(/stack|technolog|language|framework|tools|database|what.*use\b/.test(q))parts.push(t.stack)
 if(/more|detail|deep dive|everything|elaborate|go deeper|explain fully/.test(q))return show([t.intro,t.architecture,t.deep,t.ops].join('\n\n'),['What was the stack?','Show all projects'])
 if(/demo|video|github|repo|source code|^view code|^code$/.test(q)&&!parts.length)return show(links.length?'These are the available project links.':'This was client work. There’s no public code or demo linked here.',['How does it work?','Show all projects','Contact Pratham'])
 if(parts.length)return show([...new Set(parts)].join('\n\n'),t.prompts.filter(p=>p.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()!==q).concat('Show all projects'))
 if(direct>=0||/how many users|what is it|purpose|solve|overview|what does it|tell me about (it|this)|what did.*do/.test(q))return show(t.intro)
 }
 return result('I don’t have that detail','I can answer questions about Pratham’s engineering work, education and projects. Try a topic below or contact him directly.',t?[...t.prompts,'Contact Pratham']:overview,[],context)
}
