// Public website copy. Project records and private notes are not bundled here.
const contactEmail = 'lettuce1318by@163.com';
const files = [
  {
    id:'remember', name:'RememberMe', color:'#d71e1e', ink:'#fff', category:'叙事游戏',
    role:'剧本与剧情设计主责，参与部分开发和评估', kind:'Unity 2D / 小组项目',
    lead:'RememberMe 是一个围绕阿尔茨海默病与家庭照护展开的叙事游戏。玩家以七岁女孩 Grace 的视角，进入一座逐渐失稳的记忆之屋，在探索和解谜中接触家人的记忆与关系。',
    sections:[
      {title:'我负责什么', paragraphs:['我主要负责剧本与剧情设计，也参与了部分开发实现和评估工作。设计需要同时考虑故事、玩法和教育目标：玩家为什么进入这个场景，要在这里做什么，完成行动之后又能理解什么。']},
      {title:'一个具体的设计问题', paragraphs:['制作中反复遇到的问题，是怎样把疾病和照护知识放进游戏。如果主要靠人物讲解，游戏容易变成一段可以点击的科普；但如果只追求象征性的场景和解谜，玩家又未必能理解它们与疾病的联系。','因此，我尝试把信息放进人物行动、物件和任务里。例如，厨房既是玩家探索的空间，也承载着家庭日常逐渐变化的线索。剧情和玩法需要一起调整，不能先把故事写完，再单独补一套任务。']},
      {title:'目前的成果', paragraphs:['项目已有可试玩版本，也进行了小规模的游玩前后问卷与体验反馈收集。这些反馈用于了解玩家如何理解故事和教育内容，并帮助我们判断哪些部分还需要调整。']}
    ],
    url:'https://github.com/HesseLaia/RememberMe', demo:'https://hesselaia.github.io/RememberMe/', demoLabel:'试玩游戏'
  },
  {
    id:'luoyang', name:'iLuoyang', color:'#1e4bd7', ink:'#fff', category:'文化导览',
    role:'前端整体框架、RAG 后端与部署，参与导览流程设计', kind:'全景浏览与 AI 问答 / 小组项目',
    lead:'iLuoyang 是一个洛阳文化导览网站。访客可以进入景点全景，通过热点阅读讲解，再向 AI Guide 追问。项目覆盖龙门石窟、白马寺、老君山和洛阳古墓博物馆。',
    sections:[
      {title:'我负责什么', paragraphs:['我主要负责前端整体框架与 RAG 后端，包括景点资料整理、检索与回答流程、导览口吻和部署，也参与了页面浏览流程与交互调整。']},
      {title:'从场景讲解到自由提问', paragraphs:['导览里有两种不同的需要：刚进入一个地点时，访客希望先知道眼前有什么；开始探索后，又可能提出与当前地点没有直接关系的问题。因此，当前位置的开场讲解与自由问答使用了不同的检索范围。','回答也需要区分信息来源。景点知识从整理过的资料中检索；预约、票务等容易变化的信息，则引向官方网页查询。知识库没有覆盖时，模型补充内容会另作标注，方便访客判断。']},
      {title:'实现中的取舍', paragraphs:['项目从图文导览逐渐转向全景探索，素材质量、热点位置和操作方式也随之成为需要处理的问题。有限时间内，我们优先让“进入场景—了解地点—继续追问”这条流程能够跑通。评估方面完成了轻量人工验证，还没有开展系统的检索与回答质量测试。']}
    ],
    url:'https://github.com/HesseLaia/iLuoyang', demo:'https://hesselaia.github.io/iLuoyang/', demoLabel:'体验网站'
  },
  {
    id:'rebind', name:'TextRebind', color:'#0c7866', ink:'#fff', category:'个人出版',
    role:'内容结构设计、OCR 与校对流程、工具实现及阅读验证', kind:'PDF → Markdown → EPUB / 个人项目',
    lead:'TextRebind 起于一次阅读上的不方便：纸质教材的扫描 PDF 放到手机上，往往需要反复缩放；直接提取文字，又会打乱正文、页边材料和注释的关系。我想尝试把它重新整理成适合屏幕阅读的电子书。',
    sections:[
      {title:'需要重建什么', paragraphs:['第一份实验材料是《做哲学》的第一章。书中的思想实验、案例、引文和注释，在纸上依靠位置和版式区分。转换成可以调整字号的 EPUB 后，这些关系需要重新表达。','我按页面区域保存 OCR 与来源记录，再整理结构化正文，确定模块层级、注释往返和页边材料的处理方式。其中一些决定属于编辑工作：重复摘要是否进入正文，实质补充放在哪里，原书注号存在问题时怎样保留来源并说明更正。']},
      {title:'阶段结果', paragraphs:['第一章样本共 64 页，整理了 17 类教学与阅读结构，以及两套注释关系。完整章版本通过 EPUBCheck 格式校验，阅读器反馈也促成了注释、引文和长网址显示的修订。','目前公开的是工作流、小工具、原创样例和少量阅读对照节选，还不是通用的一键转换器。下一步需要用其他材料验证，这套方法能复用到什么程度。']}
    ],
    url:'https://github.com/HesseLaia/TextRebind', demo:'materials/textrebind/index.html', demoLabel:'阅读对照演示'
  },
  {
    id:'rag', name:'CogSci RAG', color:'#581e70', ink:'#fff', category:'认知科学伴学',
    role:'产品构思、资料整理、原型实现与体验迭代', kind:'Python / RAG / 个人原型',
    lead:'实习期间需要跑通 RAG 流程，我选择了自己感兴趣的认知科学，尝试做一个面向跨学科入门者的伴学原型：除了回答问题，也希望它能帮助使用者进入一个陌生的研究方向。',
    sections:[
      {title:'做了什么', paragraphs:['我从论文摘要知识库开始，串起资料采集、本地向量检索与模型生成，加入入门引导、论文来源展示和引用量过滤，再扩展对话历史、用户认知建模与概念地图等功能。原型跑通了知识检索到个性化回答的链路。']},
      {title:'功能跑通之后', paragraphs:['尝试了一周左右，我发现它的学习体验仍明显不如自己与通用对话助手讨论论文。即使提示词里已经加入类比解释和追问，回答还是容易标准化，更像完成一次问答，而不是延续一场讨论。','同期，我也在和自己部署的 OpenClaw agent 交流。我开始怀疑，差距可能与对话历史如何使用、是否持续理解我的知识背景，以及角色和回答策略怎样组织有关。但这些因素没有经过控制比较，不能仅凭体验就确定原因，也不能归结为缺少某一个人格文件。']},
      {title:'留下的问题', paragraphs:['这次实践让我把“检索到相关资料”和“帮助一个人学下去”区分开来。前者是伴学的一部分，后者还需要知道使用者已经理解了什么、卡在哪里，以及下一步怎样接着讨论。后续如果继续做，我会先用真实学习对话比较这些环节，而不是继续叠加功能。']}
    ],
    url:'https://github.com/HesseLaia/cogsci_rag'
  },
  {
    id:'bots', name:'Telegram Bots', color:'#ffeb29', ink:'#101010', category:'产品实践',
    role:'想法、PRD、实现与部署', kind:'两个 Bot / 实习项目',
    lead:'实习期间制作并上线的两个 Telegram Bot。我从产品想法和 PRD 开始，通过 AI 辅助开发完成实现与部署。',
    paragraphs:['这是我最早完整经历从需求到上线的实践，功能规模较小，也让我开始接触产品落地时那些需要逐项处理的细节。'],
    url:'https://github.com/HesseLaia?tab=repositories', urlLabel:'在 GitHub 查看项目'
  },
  {
    id:'miniapp', name:'Mini App', color:'#070707', ink:'#fff', category:'产品实践',
    role:'产品构思、需求文档、实现与部署', kind:'Telegram Mini App / 实习项目',
    lead:'与两个 Bot 同期完成的 Telegram 平台内应用，由我推进产品构思、需求文档、实现与部署。',
    paragraphs:['这是一次从产品想法到上线的完整实践。通过 AI 辅助开发，我逐步接触页面交互、平台接入与部署，也开始理解需求文档之外还需要处理哪些实现细节。'],
    url:'https://github.com/HesseLaia?tab=repositories', urlLabel:'在 GitHub 查看项目'
  },
  {
    id:'writing', name:'Writing', color:'#d71e1e', ink:'#fff', category:'文字',
    lead:'这里会放一些阅读、项目和个人经历中的文字，正在整理。', paragraphs:[]
  },
  {
    id:'about', name:'About Laia', color:'#1e4bd7', ink:'#fff', category:'关于',
    role:'Laia / 赖柏雅', kind:'计算社会科学硕士在读',
    lead:'我是 Laia，赖柏雅，本科读应用心理学，目前是计算社会科学硕士生。',
    paragraphs:[
      '心理学的学习让我接触了问卷、实验和数据分析。后来在实习和课程项目中，我开始尝试产品设计与开发：写需求文档，用 AI 辅助编程，把想法做成可以实际使用的东西。最早做的是 Telegram 上的两个 Bot 和一个 Mini App，之后又做了认知科学知识库、叙事游戏和文化导览网站。',
      '这些项目里，我承担的工作不太一样。有时主要写剧本、设计剧情，有时负责网站和 RAG 后端，也有从内容整理到工具实现都自己完成的个人项目。我还在通过这些实践了解，自己更适合做什么，以及一个想法从提出到落地，中间究竟要处理哪些问题。',
      '项目之外，我喜欢阅读，对认知科学、哲学和交互式学习感兴趣。最近的个人出版项目，就来自一个很具体的需要：想在手机和平板上更舒服地读一本排版复杂的教材。',
      '目前正在寻找产品与 AI 应用方向的实习。欢迎通过邮件联系我。'
    ],
    url:'https://github.com/HesseLaia', urlLabel:'GitHub', email:contactEmail
  }
];
const groups = [
  {name:'交互与叙事',desc:'游戏与文化导览。通过人物、场景和交互来组织一次体验。',ids:['remember','luoyang']},
  {name:'个人出版',desc:'从纸张上的内容关系出发，重新整理屏幕上的阅读。',ids:['rebind']},
  {name:'工具与实验',desc:'实习和个人兴趣中做过的技术尝试，从需求、实现到部署。',ids:['rag','bots','miniapp']},
  {name:'个人与文字',desc:'我对认知、学习和叙事感兴趣，也喜欢阅读和写东西。这里整理我做过的项目，之后也会放一些个人文字。',ids:['about','writing']}
];
