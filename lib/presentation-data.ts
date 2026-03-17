export type NavStatus = 'done' | 'missing-image' | 'review';

export type SlideLayout = 'focus' | 'flow' | 'contrast' | 'space-map' | 'full';

export type SlidePoint = { title: string; body: string };

export type SlideVisual = {
  type:
    | 'prediction-bars'
    | 'token-flow'
    | 'id-vs-vector'
    | 'semantic-map'
    | 'sentence-matrix'
    | 'barcode-vs-radar'
    | 'language-radar'
    | 'feature-space'
    | 'semantic-distance'
    | 'high-dim'
    | 'matrix-grid'
    | 'vector-magic'
    | 'token-id-flow'
    | 'distribution-hypothesis'
    | 'regression-fit'
    | 'fit-iterations'
    | 'gradient-valley'
    | 'vector-transform'
    | 'matrix-multiply'
    | 'feature-engineering'
    | 'cpu-gpu-compare'
    | 'cpu-only'
    | 'gpu-only'
    | 'neural-network'
    | 'neural-network-apps'
    | 'attention-links'
    | 'parameter-scale'
    | 'parameter-tradeoff'
    | 'parameter-deploy'
    | 'context-window'
    | 'parameter-distill'
    | 'model-name-case'
    | 'thought-question'
    | 'industry-ecosystem'
    | 'industry-tiers'
    | 'prompt-engineering'
    | 'rag-application'
    | 'agent-workflow'
    | 'workflow-tool'
    | 'function-calling'
    | 'skill-orchestration'
    | 'mcp-protocol'
    | 'react-loop'
    | 'outline-placeholder'
    | 'generation-mechanism'
    | 'pretraining-flow'
    | 'sft-flow'
    | 'rlhf-loop'
    | 'benchmark-board';
};

export type SlideRecord = {
  id: string;
  code: string;
  title: string;
  status: NavStatus;
  section: string;
  pagePosition: string;
  currentPage: string;
  footerPage: string;
  slideTitle: string;
  subtitle?: string;
  layout: SlideLayout;
  points: SlidePoint[];
  visual: SlideVisual;
  bottomNote?: string;
};

export type NavSection = {
  id: string;
  title: string;
  collapsed?: boolean;
  slideIds?: string[];
};

export type NavChapter = {
  id: string;
  title: string;
  collapsed?: boolean;
  sections?: NavSection[];
};

export const slidesById: Record<string, SlideRecord> = {
  'slide-1': {
    id: 'slide-1',
    code: '1.1',
    title: '大模型的本质',
    status: 'done',
    section: '1.1 大模型本质',
    pagePosition: '1.1 / 大模型的本质',
    currentPage: '01 / 37',
    footerPage: 'PAGE 01',
    slideTitle: '大模型的本质',
    layout: 'focus',
    points: [
      {
        title: '1. 文字接龙（Next Token Prediction）',
        body: '本质上大语言模型都在做预测：输入问题后先算第一个字的概率，选最高的，再继续预测下一个字，形成连续生成。',
      },
      {
        title: '2. 大模型并不“理解”',
        body: '它看起来聪明，是因为见过海量文本，对“人类会怎么说”有统计把握；但它并不知道自己在说什么，这也是幻觉来源之一。',
      },
      {
        title: '3. 大模型如何计算？',
        body: '计算机只认识 0 和 1，它怎么认识“白日依山”？这会引出下一节：语言如何转成数学表达。',
      },
    ],
    visual: { type: 'prediction-bars' },
    bottomNote: '示例：输入“白日依山”，预测“尽”的概率 99%，预测“海”的概率 0.01%。',
  },
  'slide-2': {
    id: 'slide-2',
    code: '1.2-1',
    title: '语言的复杂性',
    status: 'review',
    section: '1.2 语言如何表示',
    pagePosition: '1.2 / 语言的复杂性',
    currentPage: '03 / 37',
    footerPage: 'PAGE 03',
    slideTitle: '语言特征',
    subtitle: '既然要计算，就必须先把语言转成数字。但语言本身非常复杂，同一个词在不同语境里可能有不同含义。',
    layout: 'focus',
    points: [
      {
        title: '特征向量表达',
        body: '向量是一个数组：狗=[驯化0.9, 颜色0.4, 体型0.2, 速度0.6, 物种0.8]。',
      },
      {
        title: '维度足够多，含义就能被装进去',
        body: '如果为文字提供足够多的数字来表示，也就是提供足够多的维度（特征），那理论上文字里更丰富、更细腻的含义都可以被表达出来。',
      },
    ],
    visual: { type: 'language-radar' },
    bottomNote: '例子：同一个“香”，在“这花真香”与“这手机真香”里含义明显不同。',
  },
  'slide-3': {
    id: 'slide-3',
    code: '1.2-2',
    title: '特征坐标系',
    status: 'done',
    section: '1.2 语言如何表示',
    pagePosition: '1.2 / 特征坐标系',
    currentPage: '04 / 37',
    footerPage: 'PAGE 04',
    slideTitle: '“向量”如何表达？先建立三维特征坐标系',
    layout: 'space-map',
    points: [
      {
        title: 'X轴：体型大小',
        body: '负数=极小，正数=极大。',
      },
      {
        title: 'Y轴：驯化程度',
        body: '负数=纯野生，正数=温顺宠物。',
      },
      {
        title: 'Z轴：物种类别',
        body: '负数=猫科，正数=犬科。',
      },
    ],
    visual: { type: 'feature-space' },
    bottomNote: '坐标示例：狗[0.2,0.9,0.8]，狼[0.6,-0.9,0.8]，猫[-0.5,0.7,-0.8]。实际模型维度会非常多，常见有 768 / 2736 / 4096 维及更高（具体数值按模型版本确认）。',
  },
  'slide-5': {
    id: 'slide-5',
    code: '1.2-4',
    title: '高维向量',
    status: 'review',
    section: '1.2 语言如何表示',
    pagePosition: '1.2 / 高维向量',
    currentPage: '05 / 37',
    footerPage: 'PAGE 05',
    slideTitle: '高维向量',
    subtitle: '真实大模型，确实就是在几千到上万维的空间里表示语言。',
    layout: 'focus',
    points: [
      {
        title: '真实模型直接使用高维向量',
        body: '一个 Token 在真实模型里，往往会被表示成几千甚至上万维的数组。很多开源模型常见 4096 维；GPT-3 量级模型常见可达 12288 维。',
      },
      {
        title: '维度为什么重要',
        body: '你可以把它理解成：模型同时拿着几千把“尺子”去刻画一个词。维度越多，越能表达细微含义；但计算量、显存和推理成本也会一起上升。',
      },
    ],
    visual: { type: 'high-dim' },
    bottomNote: '所以，高维向量不是“炫技参数”，而是模型能够细致表达语言含义的基础。',
  },
  'slide-7': {
    id: 'slide-7',
    code: '1.3-2',
    title: '一句话的数学形态',
    status: 'review',
    section: '1.2 语言如何表示',
    pagePosition: '1.2 / 一句话的数学形态',
    currentPage: '06 / 37',
    footerPage: 'PAGE 06',
    slideTitle: '一句话的数据形态 - 矩阵',
    subtitle: '1个词 = 1条向量（4096个数字）；1句话 = 多条向量叠加 = 1个矩阵（Matrix）',
    layout: 'flow',
    points: [
      {
        title: '举例：“动手用 AI”',
        body: '[动] -> [ 0.12, -0.45, 0.89, ...... 0.31 ]',
      },
      {
        title: '继续堆叠',
        body: '[手] -> [ 0.77, 0.33, -0.11, ...... -0.05 ]  [用] -> [-0.55, 0.88, 0.22, ...... 0.67 ]',
      },
      {
        title: '结论',
        body: '在大模型眼里，这句话就是一个 4 x 4096 的巨大数字表格。',
      },
    ],
    visual: { type: 'matrix-grid' },
    bottomNote: '[AI] -> [ 0.99, -0.01, 0.66, ...... 0.88 ]',
  },
  'slide-10': {
    id: 'slide-10',
    code: '1.3-1',
    title: '向量赋值',
    status: 'review',
    section: '1.2 语言如何表示',
    pagePosition: '1.2 / 向量赋值',
    currentPage: '07 / 37',
    footerPage: 'PAGE 07',
    slideTitle: '向量赋值：分布假说如何变成数字',
    subtitle: '文字太多了，不可能人为地去为每个字赋予一个 4096 维向量。这个过程是 AI 通过海量文本，在无监督学习中逐步学到的。',
    layout: 'contrast',
    points: [
      {
        title: '1 核心原则：分布假说',
        body: '如果两个词经常出现在相同的上下文中，它们的含义就是相近的。',
      },
      {
        title: '2 举例',
        body: '“我今天去超市买了两斤苹果，洗干净吃了一个，很脆。”与“我今天去超市买了两把香蕉，剥开皮吃了一个，很甜。”这两句里，“苹果”和“香蕉”的上下文（超市、买、吃、水果属性）高度重合。',
      },
      {
        title: '3 千百亿次计算',
        body: '在千百亿次误差计算与反向微调中，“苹果”和“香蕉”会被相同上下文词不断朝同一方向拉扯，最终在高维空间被挤到非常接近的位置，甚至在“可食用性”“植物果实”等未命名维度上数值也趋同。',
      },
    ],
    visual: { type: 'distribution-hypothesis' },
    bottomNote: '本质：在海量“完形填空”训练里，误差反向传播持续微调，自动形成“语义邻近 = 几何邻近”。',
  },
  'slide-8': {
    id: 'slide-8',
    code: '1.4.1',
    title: '向量的魔法',
    status: 'review',
    section: '1.2 语言如何表示',
    pagePosition: '1.2 / 向量的魔法',
    currentPage: '09 / 37',
    footerPage: 'PAGE 09',
    slideTitle: '向量计算：数学运算 = 逻辑推理',
    layout: 'full',
    points: [],
    visual: { type: 'vector-magic' },
    bottomNote: '结论：语言的逻辑，变成了纯粹的加减法。',
  },
  'slide-9': {
    id: 'slide-9',
    code: '1.4.2',
    title: 'TokenID转换',
    status: 'review',
    section: '1.2 语言如何表示',
    pagePosition: '1.2 / TokenID 转换',
    currentPage: '08 / 37',
    footerPage: 'PAGE 08',
    slideTitle: '实际工程实现：不用传矩阵，传 ID！',
    subtitle: 'Token ID 与 Embedding Table：轻传输，重计算在云端还原。',
    layout: 'flow',
    points: [
      {
        title: '痛点',
        body: '每次发送带有几万个浮点数的巨大矩阵，网络和内存都会崩溃。',
      },
      {
        title: '客户端发送轻量级号码',
        body: '“我爱 AI” -> [105, 2033, 998]，只上传 Token ID，不上传大矩阵。',
      },
      {
        title: '云端查表还原真身',
        body: '服务器收到 ID 后，在 Embedding Table 中查表：105 -> 对应 4096 维向量。',
      },
    ],
    visual: { type: 'token-id-flow' },
  },
  'slide-11': {
    id: 'slide-11',
    code: '1.5.1',
    title: '线性回归',
    status: 'review',
    section: '1.3 模型如何计算',
    pagePosition: '1.3 / 线性回归',
    currentPage: '10 / 37',
    footerPage: 'PAGE 10',
    slideTitle: '机器学习入门：线性回归',
    subtitle: '目标：输入面积，预测售价。',
    layout: 'contrast',
    points: [
      {
        title: '核心任务',
        body: '找到一条直线，尽可能贴合所有真实数据点。',
      },
      {
        title: '数学公式',
        body: 'y = ax + b（y 是房价，x 是面积，a 是权重，b 是偏移）。',
      },
      {
        title: '抛出问题',
        body: '面对一堆散点，机器怎么知道 a 和 b 到底等于几？',
      },
    ],
    visual: { type: 'regression-fit' },
    bottomNote: '从“数据点”到“拟合线”，这就是机器学习第一步。',
  },
  'slide-12': {
    id: 'slide-12',
    code: '1.5.2',
    title: '“猜”公式',
    status: 'review',
    section: '1.3 模型如何计算',
    pagePosition: '1.3 / “猜”公式',
    currentPage: '11 / 37',
    footerPage: 'PAGE 11',
    slideTitle: '机器是如何“猜”出公式的？',
    subtitle: '先瞎猜一个，看看错得离谱不离谱，再慢慢调。',
    layout: 'contrast',
    points: [
      {
        title: '损失函数（Loss Function）',
        body: '衡量“猜得有多错”的尺子：预测值与真实值的差距总和。',
      },
      {
        title: '梯度下降（Gradient Descent）',
        body: '告诉机器该往哪个方向调参数的指南针。',
      },
      {
        title: '学习率（Learning Rate）',
        body: '每次调整步伐的大小：太大易错过最优，太小训练太慢。',
      },
    ],
    visual: { type: 'fit-iterations' },
  },
  'slide-13': {
    id: 'slide-13',
    code: '1.5.3',
    title: '梯度下降',
    status: 'review',
    section: '1.3 模型如何计算',
    pagePosition: '1.3 / 梯度下降',
    currentPage: '12 / 37',
    footerPage: 'PAGE 12',
    slideTitle: '训练的本质：不断下山，寻找谷底',
    layout: 'space-map',
    points: [
      {
        title: '纵轴：损失/误差（Loss）',
        body: '越高表示猜得越差，越低表示更接近真实。',
      },
      {
        title: '横轴：参数（如 a）',
        body: '我们要找到让误差最小的参数位置。',
      },
      {
        title: '训练动作',
        body: '随机起点 -> 计算梯度 -> 按学习率下山 -> 收敛到谷底。',
      },
    ],
    visual: { type: 'gradient-valley' },
    bottomNote: '无论房价预测还是大模型训练，底层逻辑都是“最小化误差”。',
  },
  'slide-14': {
    id: 'slide-14',
    code: '1.6.1',
    title: '转换',
    status: 'review',
    section: '1.3 模型如何计算',
    pagePosition: '1.3 / 转换',
    currentPage: '13 / 37',
    footerPage: 'PAGE 13',
    slideTitle: '转换',
    subtitle: '刚才我们只看了“面积”，但现实中影响房价的因素往往有上百个。',
    layout: 'contrast',
    points: [
      {
        title: '场景升级',
        body: '刚才我们只看了“面积”。但现实中，影响房价的因素可能有 100 个：房龄、楼层、离地铁距离、学区评分、绿化率……',
      },
      {
        title: '公式转换',
        body: '这时候公式不能只写 ax+b，会变成超长线性组合；一般会简化成 y = W · X + b。',
      },
      {
        title: '向量含义',
        body: '所有特征 x1…x100 是输入向量 X；所有权重 w1…w100 是权重向量 W；本质是一次向量点积（Dot Product）。',
      },
    ],
    visual: { type: 'vector-transform' },
    bottomNote: '所以，上面的超级长公式，在计算机里只需要一次点积运算。',
  },
  'slide-16': {
    id: 'slide-16',
    code: '1.6.3',
    title: '特征工程',
    status: 'review',
    section: '1.6 补充与思考',
    pagePosition: '1.6 / 特征工程',
    currentPage: '26 / 37',
    footerPage: 'PAGE 26',
    slideTitle: '1.6.3 特征工程：为什么它是训练前的关键步骤',
    subtitle: '先搞清楚“该看什么”，模型才有机会学对。',
    layout: 'flow',
    points: [
      {
        title: '为什么需要它（场景）',
        body: '很多业务里我们一开始并不知道哪些变量最影响结果，直接喂数据会让模型学到噪声。',
      },
      {
        title: '它是什么（本质）',
        body: '特征工程就是把原始数据转成更有信息量的输入：筛选、构造、编码、归一化、交叉组合。',
      },
      {
        title: '怎么落地（工具）',
        body: '落地上常见两条路：手工+业务知识，或借助框架自动挖掘特征关系；工业界常用 XGBoost 做强基线。',
      },
    ],
    visual: { type: 'feature-engineering' },
    bottomNote: '讲法建议：先讲“为什么必须做”，再讲“怎么做”，最后点到“XGBoost 这类可落地框架”。',
  },
  'slide-17': {
    id: 'slide-17',
    code: '1.7.1',
    title: 'CPU',
    status: 'review',
    section: '1.5 模型能力边界',
    pagePosition: '1.5 / CPU',
    currentPage: '19 / 37',
    footerPage: 'PAGE 19',
    slideTitle: '1.7.1 CPU（中央处理器）',
    subtitle: '核少但强，擅长复杂逻辑处理。',
    layout: 'contrast',
    points: [
      {
        title: '架构',
        body: '核很少，但每个核极其强大（复杂 ALU），可理解为“16 只全能手”。',
      },
      {
        title: '特长',
        body: '擅长复杂 if...else 判断、分支逻辑和通用任务调度。',
      },
      {
        title: '工作方式',
        body: '面对 100 万个同构计算，通常是串行为主：一个一个算，吞吐受限。',
      },
    ],
    visual: { type: 'cpu-only' },
  },
  'slide-18': {
    id: 'slide-18',
    code: '1.7.2',
    title: 'GPU',
    status: 'review',
    section: '1.5 模型能力边界',
    pagePosition: '1.5 / GPU',
    currentPage: '20 / 37',
    footerPage: 'PAGE 20',
    slideTitle: '1.7.2 GPU（图形处理器）',
    subtitle: '核极多、单核简单，用并行吞吐换时间。',
    layout: 'contrast',
    points: [
      {
        title: '架构',
        body: '核极多（例如 6912 CUDA Core），每个核更简单（Simple ALU）。',
      },
      {
        title: '空间换时间',
        body: '芯片上密密麻麻全是计算单元，专门处理大量重复乘加运算。',
      },
      {
        title: '并行爆发',
        body: '面对百万级矩阵乘法，数千核心同时开工，几百轮可完成。',
      },
    ],
    visual: { type: 'gpu-only' },
  },
  'slide-19': {
    id: 'slide-19',
    code: '1.8.1',
    title: '神经网络',
    status: 'review',
    section: '1.3 模型如何计算',
    pagePosition: '1.3 / 神经网络',
    currentPage: '14 / 37',
    footerPage: 'PAGE 14',
    slideTitle: '神经网络',
    subtitle: '线性回归是一条直线，复杂问题需要非线性分割能力。',
    layout: 'contrast',
    points: [
      {
        title: '为什么需要它',
        body: '现实数据常常不是线性可分。比如螺旋或环形分布，一条直线无法完成有效分类。',
      },
      {
        title: '直观原理',
        body: '每个神经元本质是一个 y = wx + b。每一层把上一层学到的简单形状组合成更复杂形状。',
      },
      {
        title: '关键结论',
        body: '大量简单的 wx+b，通过层层叠加与矩阵乘法，最终获得对复杂世界模式的表达能力。',
      },
    ],
    visual: { type: 'neural-network' },
  },
  'slide-20': {
    id: 'slide-20',
    code: '1.8.2',
    title: '神经网络的应用',
    status: 'review',
    section: '1.6 补充与思考',
    pagePosition: '1.6 / 神经网络的应用',
    currentPage: '25 / 37',
    footerPage: 'PAGE 25',
    slideTitle: '神经网络的应用',
    subtitle: '底层认“碎片” -> 中层认“规律” -> 高层输出“生产力”。',
    layout: 'full',
    points: [],
    visual: { type: 'neural-network-apps' },
  },
  'slide-21': {
    id: 'slide-21',
    code: '1.9.1',
    title: '注意力机制',
    status: 'review',
    section: '1.3 模型如何计算',
    pagePosition: '1.3 / 注意力机制',
    currentPage: '15 / 37',
    footerPage: 'PAGE 15',
    slideTitle: '注意力机制',
    subtitle: 'The 2008 Beijing game was great.',
    layout: 'contrast',
    points: [
      {
        title: '老模型为什么会翻错',
        body: '读到 game 时只会查词典，忽略前文语境，于是可能翻成“2008年北京的游戏非常棒”。',
      },
      {
        title: '注意力机制做了什么',
        body: '翻译 game 时，不孤立查词，而是和句子里的每个词计算关联度，做到“划重点、顾全局”。',
      },
      {
        title: '结果',
        body: '当 game 与 2008、Beijing 的关联最强，模型会推断“奥林匹克运动会”，翻译自然更准确。',
      },
    ],
    visual: { type: 'attention-links' },
    bottomNote: '本质：在矩阵运算里学会结合上下文，也就是“听话听音”。',
  },
  'slide-23': {
    id: 'slide-23',
    code: '1.10',
    title: '生成机制',
    status: 'review',
    section: '1.1 大模型本质',
    pagePosition: '1.1 / 生成机制',
    currentPage: '02 / 37',
    footerPage: 'PAGE 02',
    slideTitle: '1.10 生成机制',
    subtitle: 'AI 到底是怎么“说话”的？ 自回归生成与概率采样（Next-Token Prediction）',
    layout: 'full',
    points: [
      {
        title: '用户输入',
        body: '用户输入的问题会先被转换成矩阵，模型后续所有计算都是围绕这个输入矩阵展开的。',
      },
      {
        title: '大模型预测',
        body: '模型把输入矩阵和整个词汇表（约 10 万）的矩阵做点积，得到“下一个词”的概率数组。',
      },
      {
        title: '循环过程',
        body: '系统从分布里选出一个词（如“奥”），再把它拼回上下文，重新跑整套网络去预测下一个词（如“林”）。因此输出是一个字一个字蹦出来，也导致推理成本很高。',
      },
    ],
    visual: { type: 'generation-mechanism' },
  },
  'slide-24': {
    id: 'slide-24',
    code: '1.10.1',
    title: '预训练 (Pre-training)',
    status: 'review',
    section: '1.4 模型如何学会',
    pagePosition: '1.4 / 预训练',
    currentPage: '16 / 37',
    footerPage: 'PAGE 16',
    slideTitle: '预训练 (Pre-training)',
    subtitle: '暴力美学，大力出奇迹',
    layout: 'contrast',
    points: [
      {
        title: '核心目标与产出物',
        body: '核心目标：让模型拥有全世界的知识、常识和基础逻辑。产出物是基座模型（Base Model）：很聪明，但不会聊天，常像输入法一样顺着你往下接。',
      },
      {
        title: '过程：数据收集 + 清洗',
        body: '先吃进全网公开语料（维基百科、GitHub、电子书、Common Crawl），规模可达数十万亿 Token；再清洗广告、乱码和低质量脏数据，保留高质量纯文本。',
      },
      {
        title: '过程：开始炼丹',
        body: '把海量 Token 丢进上万张 GPU 集群，任务只有一个：预测下一个词。\n\n填空题：苹果掉在了（    ）的头上\n大模型：苹果掉在了（我的）的头上\n回答错误❌，正确答案是“牛顿”\n\n随后计算 Loss，并通过梯度下降微调向量坐标与参数矩阵，反复迭代到更合理答案。',
      },
      {
        title: '最终结果',
        body: '几个月反复训练、巨额算力成本后，随机矩阵被“盘出形状”，模型逐步学会了语言的几何形状。',
      },
    ],
    visual: { type: 'pretraining-flow' },
  },
  'slide-27': {
    id: 'slide-27',
    code: '1.10.2',
    title: '监督微调 (SFT)',
    status: 'review',
    section: '1.4 模型如何学会',
    pagePosition: '1.4 / 监督微调',
    currentPage: '17 / 37',
    footerPage: 'PAGE 17',
    slideTitle: '监督微调 (SFT)',
    subtitle: '从“读书人”变身“懂规矩的助手”',
    layout: 'contrast',
    points: [
      {
        title: '核心目标',
        body: '纠正行为模式，让模型学会“一问一答”的对话格式。很多垂类模型就是从开源基座模型的 SFT 阶段起步。',
      },
      {
        title: '高质量标注数据',
        body: 'SFT 依赖昂贵的人工数据：由医生、程序员、研究者等专家手写大量 Prompt + 标准回答。',
      },
      {
        title: '微调权重',
        body: '把这批精品 QA 对喂给基座模型，告诉它“用户输入这段矩阵时，应按标准答案风格输出”，从而改变行为分布。',
      },
      {
        title: '结果',
        body: '经过 Fine-Tuning，模型内部权重发生小幅迁移，最终变成有问必答、格式可控的 ChatBot。',
      },
    ],
    visual: { type: 'sft-flow' },
  },
  'slide-28': {
    id: 'slide-28',
    code: '1.10.3',
    title: '强化学习 (RLHF)',
    status: 'review',
    section: '1.4 模型如何学会',
    pagePosition: '1.4 / 强化学习',
    currentPage: '18 / 37',
    footerPage: 'PAGE 18',
    slideTitle: '强化学习 (RLHF)',
    subtitle: '注入人类价值观与审美',
    layout: 'contrast',
    points: [
      {
        title: '核心目标',
        body: '解决“乱说话、说废话、有害内容”等问题，让模型不仅答得对，还要答得符合人类心意。',
      },
      {
        title: '第一步：训练裁判（Reward Model）',
        body: '同题生成多个答案，让人工排序优劣，再用这批排序数据训练奖励模型，让它能自动给回答打分。',
      },
      {
        title: '第二步：模型自己卷自己（PPO）',
        body: '主模型海量作答，奖励模型实时打分；主模型通过强化学习算法持续调权重，追求更高奖励。',
      },
      {
        title: '结果',
        body: '模型学会“高分表达方式”：分点作答、语气礼貌、敏感问题拒答。这也是顶级闭源模型的重要护城河。',
      },
    ],
    visual: { type: 'rlhf-loop' },
  },
  'slide-29': {
    id: 'slide-29',
    code: '1.10.4',
    title: '大模型考试',
    status: 'review',
    section: '1.5 模型能力边界',
    pagePosition: '1.5 / 大模型考试',
    currentPage: '21 / 37',
    footerPage: 'PAGE 21',
    slideTitle: '大模型考试 (Benchmark)',
    subtitle: '大模型的“跑分图”',
    layout: 'contrast',
    points: [
      {
        title: 'MMLU（综合文化课）',
        body: '57 学科多项选择题，测知识广度与逻辑判断。顶级模型通常在 88% 左右。',
      },
      {
        title: 'HumanEval（代码能力）',
        body: '补全 Python 函数并跑测试，测工程可用性。顶级模型常在 90% 左右。',
      },
      {
        title: 'GSM8K（小学奥数与逻辑推理）',
        body: '包含 8500 道高质量小学数学应用题，重点测多步推理与拆解能力（Chain of Thought），顶级模型可达 95% 以上。',
      },
      {
        title: 'HLE（Humanity\'s Last Exam）',
        body: '测“人类智识的绝对边界”：3000 道极高难度专业题，横跨 100+ 学科，由全球 500+ 机构的数千名顶尖学者与专家联合出题。刚发布时，顶尖模型正确率甚至不到 10%。',
      },
    ],
    visual: { type: 'benchmark-board' },
  },
  'slide-26': {
    id: 'slide-26',
    code: '1.11.1',
    title: '上下文窗口',
    status: 'review',
    section: '1.5 模型能力边界',
    pagePosition: '1.5 / 上下文窗口',
    currentPage: '22 / 37',
    footerPage: 'PAGE 22',
    slideTitle: '所谓的“AI 记忆”与上下文窗口',
    layout: 'flow',
    points: [
      {
        title: '大模型是没有记忆的（无状态）',
        body: '每次提问时，系统会把你的历史聊天记录、上传文件等上下文重新打包，再一次性发给模型。',
      },
      {
        title: '上下文窗口（Context Window）',
        body: '比如 200 万 Token（约 300 万汉字）。这是它单次计算时“可同时看到的信息上限”。',
      },
      {
        title: '为什么聊多了会“变傻/发晕”？',
        body: '触达上限后，最早记录会被丢弃或压缩成模糊摘要，关键细节丢失；同时长上下文会让注意力连线极度稀释，模型抓不住重点，容易开始胡言乱语。',
      },
      {
        title: '实战应对策略',
        body: '把核心身份与规则写入系统记忆/自定义指令区，这部分在计算时权重更高，更不容易被压缩丢失。',
      },
    ],
    visual: { type: 'context-window' },
  },
  'slide-30': {
    id: 'slide-30',
    code: '1.11.2',
    title: '参数与蒸馏',
    status: 'review',
    section: '1.5 模型能力边界',
    pagePosition: '1.5 / 参数与蒸馏',
    currentPage: '23 / 37',
    footerPage: 'PAGE 23',
    slideTitle: '参数与蒸馏',
    subtitle: '从体量、量化到蒸馏：如何在算力约束下保住模型能力',
    layout: 'flow',
    points: [
      {
        title: '模型体量：70B vs 8B',
        body: 'B = Billion（十亿）。70B 代表模型内部权重矩阵 W 与截距 b 加起来约 700 亿参数。参数本质是高维空间里划分数据边界的坐标点，参数越多，矩阵维度更高、网络更深，特征表达能力越强。',
      },
      {
        title: '量化（Quantization）：打破显存墙',
        body: '默认 FP16 每参数 2 字节，70B 仅权重加载就约 140GB 显存。量化把 16 位浮点压缩为 INT8 / INT4，牺牲少量精度，换来显存占用下降 2-4 倍，并显著降低带宽压力，让消费级显卡也能跑大模型推理。',
      },
      {
        title: '蒸馏（Distillation）：暗知识转移',
        body: '不让小模型只学原始文本（Hard Label），而是拟合大模型给出的概率分布（Soft Label，如“医生0.8、护士0.15”）。这些分布携带推理路径与词间关系，小模型可在更小参数规模下获得远超同级能力。',
      },
    ],
    visual: { type: 'parameter-distill' },
  },
  'slide-31': {
    id: 'slide-31',
    code: '1.11.3',
    title: '实例分析',
    status: 'review',
    section: '1.5 模型能力边界',
    pagePosition: '1.5 / 实例分析',
    currentPage: '24 / 37',
    footerPage: 'PAGE 24',
    slideTitle: '实例分析',
    subtitle: '模型名称都表达了什么',
    layout: 'contrast',
    points: [
      {
        title: '例1：DeepSeek-R1-0528-Qwen3-8B-MLX-4bit',
        body: 'DeepSeek-R1-0528=家族与版本；Qwen3=底座架构；8B=80亿参数轻量级；MLX=苹果M系列优化格式；4bit=量化压缩，体积大幅下降、显存门槛显著降低。',
      },
      {
        title: '例2：DeepSeek-R1-Distill-Qwen-14B-GGUF',
        body: 'Distill=蒸馏徒弟模型；14B=140亿中等体量；GGUF=偏CPU与通用显卡兼容优化，是开源侧常见分发格式。',
      },
    ],
    visual: { type: 'model-name-case' },
  },
  'slide-32': {
    id: 'slide-32',
    code: '1.12',
    title: '思考题',
    status: 'review',
    section: '1.6 补充与思考',
    pagePosition: '1.6 / 思考题',
    currentPage: '27 / 37',
    footerPage: 'PAGE 27',
    slideTitle: '1.12 思考题',
    layout: 'full',
    points: [],
    visual: { type: 'thought-question' },
  },
  'slide-33': {
    id: 'slide-33',
    code: '2.0',
    title: '工业界生态',
    status: 'review',
    section: '2.0 工业界生态',
    pagePosition: '2.0 / AI 大厂与聚合平台',
    currentPage: '28 / 37',
    footerPage: 'PAGE 28',
    slideTitle: 'AI 大厂与聚合平台',
    subtitle: 'AI 原厂 vs 模型供应商/聚合平台',
    layout: 'full',
    points: [
      {
        title: '1. AI 原厂（基础模型提供商）',
        body: '代表企业：国内的通义千问（Qwen）、豆包、DeepSeek；海外的 OpenAI、Google、Anthropic。\n\n核心模式：投资数十亿美金构建庞大的算力集群，从零开始训练基座大模型。其商业模式主要为直接对外提供官方 API 接口调用服务，以及面向 C 端 / B 端的会员订阅服务。',
      },
      {
        title: '2. 聚合平台 / 分发商',
        body: '代表平台：国内的魔搭社区（ModelScope）、海外的 OpenRouter。\n\n核心模式：这类平台自身不主导底层模型的训练，而是作为生态枢纽。它们将各家原厂的 API 聚合并统一调用格式，为开发者提供模型比价、路由分发甚至合规的跨域访问服务。主要盈利模式为赚取 API 调用的服务费、差价或平台会员费。',
      },
      {
        title: '3. 开源托管社区与本地运行工具',
        body: '代表平台：Hugging Face、Ollama、LM Studio。\n\n核心模式：作为“大模型界的 GitHub”，提供平台供全球开发者免费上传、下载开源大模型的权重文件，并提供便捷的本地化部署与运行工具，极大降低了私有化部署的门槛。',
      },
    ],
    visual: { type: 'industry-ecosystem' },
  },
  'slide-34': {
    id: 'slide-34',
    code: '2.0.2',
    title: '模型能力梯队',
    status: 'review',
    section: '2.0 工业界生态',
    pagePosition: '2.0 / 模型能力梯队',
    currentPage: '29 / 37',
    footerPage: 'PAGE 29',
    slideTitle: '模型能力梯队',
    layout: 'full',
    points: [
      {
        title: '1. 国际第一梯队（前沿探索者）',
        body: '经过持续迭代，目前海外顶尖模型已演进至极高水平，如 OpenAI 的 GPT-5.4、Google 的 Gemini 3.1 等。它们在极复杂逻辑推理、超长上下文处理及多模态原生生成方面保持着行业最高天花板。',
      },
      {
        title: '2. 国内梯队（商业落地主力军）',
        body: '优势：以通义千问（Qwen）、DeepSeek 为代表的国内模型，不仅在中文语境和特定编程 / 数学能力上实现了全方位对标甚至局部超越，更凭借极具侵略性的 API 定价和极度活跃的开源生态，成为了当前国内企业实际商业应用、私有化落地的主力军。',
      },
    ],
    visual: { type: 'industry-tiers' },
  },
  'slide-35': {
    id: 'slide-35',
    code: '2.1.1',
    title: '提示词',
    status: 'review',
    section: '2.1 AI 应用相关概念',
    pagePosition: '2.1 / 提示词',
    currentPage: '30 / 37',
    footerPage: 'PAGE 30',
    slideTitle: '提示词 (Prompt Engineering)',
    subtitle: '与 AI 协作的“标准化协议”',
    layout: 'full',
    points: [
      {
        title: '核心认知转变',
        body: '随着大模型指令遵循能力的跨越式提升，“提示词工程”不再是一门需要死记硬背的“玄学咒语”，早期的“提示词工程师”岗位需求也随之大幅缩减。现在的 AI 更像是一个具备极高智商、但对您的具体业务一无所知的“高能新员工”。',
      },
      {
        title: '最佳实践框架',
        body: '角色设定 + 明确指令 + 上下文背景 + 输出格式要求 + 少量正面示例（Few-shot）。',
      },
    ],
    visual: { type: 'prompt-engineering' },
  },
  'slide-36': {
    id: 'slide-36',
    code: '2.1.2',
    title: 'RAG 应用',
    status: 'review',
    section: '2.1 AI 应用相关概念',
    pagePosition: '2.1 / RAG 应用',
    currentPage: '31 / 37',
    footerPage: 'PAGE 31',
    slideTitle: 'RAG 应用 (检索增强生成)',
    subtitle: '为大模型外挂“企业知识库”',
    layout: 'full',
    points: [
      {
        title: '场景与痛点（为什么需要 RAG？）',
        body: '记忆瓶颈：企业内部的文档、代码库动辄数十 GB，远超模型单次对话的上下文窗口限制，无法一次性“喂”给大模型。\n\n精准语义搜索：传统搜索靠关键字匹配（容易搜不到）。例如携程旅行网早期引入 RAG 技术后，用户搜索“我想看星星”，系统不再机械地返回名字叫“星星酒店”的快捷酒店，而是能够通过向量语义，精准找出带有“全景天窗”、“观星露台”的特色民宿。',
      },
      {
        title: '实现原理',
        body: '核心流程：先把企业资料切块并向量化，检索阶段先从向量数据库找出最相关内容，再把这些结果和用户问题一起喂给大模型生成答案。',
      },
      {
        title: '工程局限性（RAG 的缺点）',
        body: '切块截断问题：机械的文本切块可能会把“代词”和“主语”切分到不同的块中，导致检索时丢失语义上下文。\n\n检索精度依赖：如果前置的向量数据库没有把正确的文档搜出来，大模型后续的回答必然会发生“基于错误资料的幻觉”。',
      },
    ],
    visual: { type: 'rag-application' },
  },
  'slide-37': {
    id: 'slide-37',
    code: '2.1.3',
    title: 'Agent',
    status: 'review',
    section: '2.1 AI 应用相关概念',
    pagePosition: '2.1 / Agent',
    currentPage: '32 / 37',
    footerPage: 'PAGE 32',
    slideTitle: 'Agent (智能体)',
    subtitle: 'AI 大脑的“手和脚”',
    layout: 'full',
    points: [
      {
        title: '【深度揭秘：官网 Web App 的幕后真相】',
        body: '讲师破冰：“大家平时在网页上用豆包或 Gemini 时，是不是以为自己是在跟那个几千亿参数的底层大模型直接聊天？其实不是。那个网页背后，是一个高度复杂的 Agent 工作流。”',
      },
      {
        title: '为什么需要 Agent？',
        body: '大模型本身只能输出文字，它不会自己收邮件、发邮件，也不能直接替我们操作外部世界。换句话说，LLM 只有“大脑”，没有“手和脚”。而人类发明 AI 的核心目的，是希望它能够真正帮我们做事情、完成替代与辅助。',
      },
      {
        title: '公式定义',
        body: '所以必须有一个程序（代理）来接住外部任务，例如把邮件收下来、转发给大模型、再把大模型分析后的结果显示到屏幕上给我们看。从广义上说，所有围绕 AI 模型去完成人工替代和辅助的工具，都可以被看作 Agent。\n\nAgent = LLM（作为中央大脑） + 记忆（Memory） + 规划（Planning / 拆解任务） + 技能 / 工具（Tools / Skills，如搜索、执行代码、调 API）。',
      },
      {
        title: '拆解工作流（配合架构图）',
        body: '输入与路由（Router Agent）：当你输入“帮我查一下今天北京的股票大盘，然后用 Python 画个趋势图”，你的话首先交给了路由 Agent。它会规划：这需要“联网搜索”和“代码执行”两步。\n\n安全风控（Safety Agent）：独立的风控智能体并联工作，检查你的提示词是否包含违规或恶意注入。\n\n工具调用（Tool Agents）：大脑（LLM）发现自己没有实时数据，于是生成一段指令，唤醒“搜索 Agent”去获取大盘数据；拿到数据后，再唤醒“代码解析器（Code Interpreter）Agent”在沙盒里运行 Python 绘图。\n\n最终综合（Summary Agent）：最后，所有的执行结果被打包送回给 LLM 重新组织语言，才有了我们在屏幕上看到的那段完美图文并茂的回答。',
      },
      {
        title: '总结',
        body: 'Agent 的本质是让 AI 从“静态的知识检索器”，进化成了“能够自主规划、自主调用外部工具的数字员工”。',
      },
    ],
    visual: { type: 'agent-workflow' },
  },
  'slide-38': {
    id: 'slide-38',
    code: '2.1.4',
    title: 'AI Workflow 工具',
    status: 'review',
    section: '2.1 AI 应用相关概念',
    pagePosition: '2.1 / AI Workflow 工具',
    currentPage: '33 / 37',
    footerPage: 'PAGE 33',
    slideTitle: 'AI Workflow 工具',
    layout: 'full',
    points: [
      {
        title: '业务痛点（为什么需要 Workflow）',
        body: '大模型本质上是一个“文本处理大脑”，但在真实的商业环境中，一个完整的业务闭环绝不只是“生成一段文字”。它需要逻辑分支判断、需要多步协作、还需要与企业内部现有的 IT 系统（如 ERP、CRM）进行数据交互。',
      },
      {
        title: '【真实场景剖析：客户评价智能分发系统】',
        body: '原始需求：每天产生海量客户评价，人工分拣极耗时。我们需要一个系统，能自动看懂评价，并推送到对应部门的后台系统。',
      },
      {
        title: 'Workflow 流程拆解',
        body: '数据输入（Start）：接收客户的原始评价文本。\n\n意图路由（Question Classifier 1）：调用 LLM（如 GPT-3.5），仅仅让它做判断题——这是正面评价还是负面评价？\n\n分支动作（HTTP Request）：如果是正面评价，系统不依赖大模型，而是直接触发 HTTP 请求，将数据通过 API 发送给“品牌营销部门”的内部系统。\n\n二次深度分析（Question Classifier 2）：如果是负面评价，再调一次 LLM，判断到底是“售后问题”还是“运输问题”。\n\n精准分发（HTTP Request 2/3）：根据二次分类结果，分别通过 API 调用，将客诉精准推送到“售后部门”或“物流产品部门”。',
      },
      {
        title: '总结',
        body: '大家看，在这个流程中，大模型被“降级”成了一个逻辑判断节点。Workflow 工具的价值，就是通过可视化的编排，把 LLM 的推理能力与传统的代码执行（HTTP 调用）完美结合起来。',
      },
      {
        title: '主流 Workflow 生态与技术选型',
        body: '1. Dify（企业级 AI 应用基建的绝对主流）\n特点：开源生态极其繁荣，完全支持私有化部署。它的核心优势在于极其扎实的 RAG（检索增强生成）数据清洗管线和直观的编排画布。绝大多数企业内部的 AI 知识库 SaaS，底层都是基于 Dify 二次开发的。\n\n2. n8n（传统自动化的 AI 升级版）\n特点：n8n 原本是极其强大的 API 自动化集成工具（类似企业级的 Zapier）。最近全面接入了 AI 节点。如果你的业务场景需要连接公司内部的 50 个异构系统（ERP、飞书、邮件平台），n8n 的集成广度是无敌的。\n\n3. Coze（字节跳动 - 云端生态强，本地部署弱）\n特点剖析：Coze 在云端版本拥有极其丰富的现成插件库。但大家要注意，如果企业出于数据安全考虑去下载 Coze 的开源本地部署版（Coze Studio），你会发现它是个“空壳引擎”。\n局限性：开源版剥离了云端的繁荣生态，本地部署后，所有的外部 API 插件、模型接入密钥，都需要开发者自己重新编写和配置。它适合有极强二次开发能力的团队，但不适合开箱即用。',
      },
    ],
    visual: { type: 'workflow-tool' },
    bottomNote: 'Dify Workflow 示例：https://cloud.dify.ai/app/e455fb08-9cec-41e9-a8d1-c4636fbb88e2/workflow',
  },
  'slide-39': {
    id: 'slide-39',
    code: '2.1.5',
    title: 'Function Calling',
    status: 'review',
    section: '2.1 AI 应用相关概念',
    pagePosition: '2.1 / Function Calling',
    currentPage: '34 / 37',
    footerPage: 'PAGE 34',
    slideTitle: 'Function Calling',
    layout: 'full',
    points: [
      {
        title: '它解决的问题',
        body: '它解决的问题不是“让模型更会说”，而是“让模型在回答之前，先拿到它本来没有的实时数据、业务数据或系统能力”。比如最新新闻、订单状态、库存、客户资料、会议创建，这些都不应该靠模型直接猜，而应该靠外部系统提供。',
      },
      {
        title: '应用场景',
        body: '用户问：“请告诉我美伊冲突的最新进展，并给我一个简要总结。”\n\n如果系统没有给它联网搜索或自定义新闻查询能力，它只能基于训练时已有知识来回答。\n\n如果目前启用了工具调用能力，且有个“web_search()”函数工具，模型会发现有“最新进展”，那模型就可以先请求搜索，再基于搜索结果组织答案。',
      },
      {
        title: '最终回答示意',
        body: '模型拿到这些结果后，才生成最终面对用户的回答，比如：\n\n“根据最新检索到的报道，目前事件主要有三点值得关注：第一……第二……第三……如果你需要，我也可以继续按时间线整理各方表态和后续影响。”',
      },
      {
        title: '总结',
        body: '1、最终答案仍然是模型生成的，但答案所依赖的信息，不再只是模型记忆，而是刚刚由外部工具取回来的最新数据。\n\n2、Function Calling 不是“让模型自己去做”，而是“让模型学会发起受控调用”。',
      },
      {
        title: 'Function Calling 的标准流程',
        body: '用户提出意图\n比如：“告诉我美伊冲突的最新进展。”\n\n模型判断是否需要调用函数\n它发现“最新进展”需要实时信息，不能只靠已有知识回答，于是选择调用搜索函数或 web search。启用了工具后，模型可以自动决定是否使用它们；OpenAI 文档明确写到，当问题需要训练截止点之后的信息而 web search 又可用时，模型通常会调用 web search。\n\n应用/后端执行函数\n后端根据模型给出的函数名和参数，真正发起搜索、查询数据库或调用第三方服务。OpenAI 文档要求开发者在收到 function_call 后执行函数并返回结果。\n\n模型基于结果生成最终回复\n模型将外部结果整理成用户能看懂的自然语言，并按当前对话目标输出。',
      },
    ],
    visual: { type: 'function-calling' },
  },
  'slide-40': {
    id: 'slide-40',
    code: '2.1.6',
    title: 'Skill',
    status: 'review',
    section: '2.1 AI 应用相关概念',
    pagePosition: '2.1 / Skill',
    currentPage: '35 / 37',
    footerPage: 'PAGE 35',
    slideTitle: 'Skill',
    layout: 'full',
    points: [
      {
        title: '通俗定义',
        body: 'Skill 是针对某一类任务的处理流程定义。\n它不负责直接查询数据，也不直接发送邮件。\n它负责告诉模型：遇到这类任务时，应该按什么顺序处理、什么时候调用函数、最后输出什么结果。',
      },
      {
        title: '它解决的问题',
        body: '有些请求不是“查一次数据”就能完成，而是包含：\n\n分析\n判断\n调用多个函数\n执行后续动作\n\n这时，单靠 Function Calling 不够。\n因为 Function Calling 只解决“有哪些能力可以调用”，\n但不解决“这类任务应该怎么完整做完”。\n\nSkill 解决的是流程问题。',
      },
      {
        title: '应用场景',
        body: '用户问：\n\n请帮我分析下订单 1101 是否有异常情况，并发送邮件给业务负责人。\n\n这个请求不是一个单一步骤动作。\n它至少包含两件事：\n\n第一，分析订单是否异常。\n第二，如果异常成立，通知业务负责人。\n\n所以这里既需要 Function Calling，也需要 Skill。\n\nSkill 负责定义这类任务的处理流程\nFunction Calling 负责完成查询订单、查日志、查负责人、发邮件这些具体动作',
      },
      {
        title: 'Skill 负责',
        body: '识别这是“订单异常分析与通知”类任务\n决定整体处理流程\n决定先查什么、后查什么\n决定依据什么规则判断异常\n决定异常后是否发送邮件\n决定最终回复怎么组织',
      },
      {
        title: 'Function Calling 负责',
        body: '查询订单详情\n查询支付状态\n查询库存或履约状态\n查询订单操作日志\n查询业务负责人信息\n发送邮件',
      },
      {
        title: '执行过程',
        body: '01 用户提出请求\n\n用户输入：\n请帮我分析下订单 1101 是否有异常情况，并发送邮件给业务负责人。\n\n这不是一个单独查询，而是一类完整任务。\n\n---\n\n02 模型识别任务并进入对应 Skill\n\n这一步：大模型 + Skill\n\n模型识别到：\n用户不是只想查订单状态，\n而是想完成一项“订单异常分析与通知”任务。\n\n因此，模型不会立刻生成最终回答，\n而是先按照这类任务对应的 Skill 流程开始处理。\n\n---\n\n03 Skill 驱动流程，模型决定调用哪些函数\n\n这一步：Skill + 大模型\n\nSkill 告诉模型，处理这类任务时需要依次完成这些步骤：\n\n1. 读取订单基础信息\n2. 检查支付、库存、履约、状态流转\n3. 查看操作日志中是否存在异常变更或长时间停滞\n4. 判断订单是否异常\n5. 如果异常成立，再通知业务负责人\n\n到这里，Skill 负责的是流程编排。\n它定义了“接下来应该做什么”。\n\n---\n\n04 调用具体函数获取数据\n\n这一步：Function Calling + 应用/后端\n\n模型根据 Skill 当前步骤，依次发起函数调用请求，例如：\n\n查询订单详情\n查询支付状态\n查询库存与履约状态\n查询订单操作日志\n\n然后由应用或后端真正执行这些函数，\n并把结果返回给模型。\n\n这里要强调：\n\n模型负责决定要调用什么\nFunction Calling 负责把调用请求结构化表达出来\n应用 / 后端负责真正执行\n\n---\n\n05 模型基于结果完成异常判断\n\n这一步：大模型 + Skill\n\n模型拿到函数返回结果后，\n按照 Skill 规定的判断逻辑进行分析。\n\n例如，它可能发现：\n\n支付已完成\n库存锁定失败\n订单状态长时间未继续流转\n\n这时模型得出结论：\n订单 1101 存在异常情况。\n\n这一步不是 Function Calling，\n而是模型基于已获取的数据，按 Skill 的规则完成判断。\n\n---\n\n06 调用函数执行后续动作\n\n这一步：Function Calling + 应用/后端\n\n如果异常成立，Skill 会要求继续执行后续动作：\n\n查询业务负责人联系方式\n生成邮件内容\n调用发送邮件函数\n\n这时模型再次发起函数调用请求，\n由应用 / 后端完成负责人查询和邮件发送。\n\n---\n\n07 返回最终结果\n\n这一步：大模型\n\n模型基于前面所有执行结果，生成最终回复。\n\n例如：\n\n订单 1101 存在异常情况。\n当前发现的问题是：支付已完成，但库存锁定失败，且订单状态在过去 4 小时内没有继续流转。\n系统已将异常情况发送给业务负责人，邮件通知已完成。',
      },
      {
        title: '一句话总结',
        body: 'Skill 定义任务流程，Function Calling 执行具体动作，大模型负责在流程中理解、判断和组织最终结果。',
      },
      {
        title: '最后一行收口',
        body: 'Function Calling 解决“能调用什么”，Skill 解决“某类任务该怎么做”。',
      },
    ],
    visual: { type: 'skill-orchestration' },
  },
  'slide-41': {
    id: 'slide-41',
    code: '2.1.7',
    title: 'MCP',
    status: 'review',
    section: '2.1 AI 应用相关概念',
    pagePosition: '2.1 / MCP',
    currentPage: '36 / 37',
    footerPage: 'PAGE 36',
    slideTitle: 'MCP',
    layout: 'full',
    points: [
      {
        title: 'MCP 是什么',
        body: 'MCP（Model Context Protocol）是一种让 AI 客户端与外部系统按统一方式连接的标准协议。\n接入一个 MCP Server 之后，客户端可以从这个 Server 发现并使用它提供的能力，例如可调用工具、可读取资源，以及可复用的提示模板。OpenAI 也把 remote MCP servers 归类为一种可给模型接入新能力和新数据源的方式。',
      },
      {
        title: '它解决的问题',
        body: '如果没有 MCP，每接一个系统都要单独做一套接入方式：接 GitHub 是一套，接 Notion 是一套，接内部知识库又是一套。\nMCP 解决的是“怎么把外部系统标准化地接进 AI”这个问题。官方把它定义为开放协议，并把它描述为正在成为扩展 AI 模型能力与知识的行业标准。',
      },
      {
        title: '应用场景',
        body: '用户问：\n\n请帮我查看这个 GitHub 仓库最近 7 天已合并的 PR，找出可能影响线上稳定性的改动，并给我一个总结。\n\n这个请求的关键不只是“分析”，而是模型必须先拿到 GitHub 里的真实数据：PR 列表、改动内容、合并时间、涉及文件，必要时还要继续读取相关代码或讨论。\n如果系统没有接入 GitHub，模型就拿不到这些信息；如果系统接入了 GitHub MCP Server，客户端就可以从这个 Server 发现可用能力，并把 GitHub 数据带进当前任务。',
      },
      {
        title: 'MCP 负责',
        body: '把 GitHub 以统一协议接进 AI 客户端\n暴露这套系统中可用的能力和资源\n让客户端知道“这里有哪些工具、哪些内容可以读、哪些模板可以用”',
      },
      {
        title: '大模型 / Tool Calling / 应用分别负责',
        body: '大模型负责\n理解用户意图\n判断需要读取哪些 GitHub 信息\n决定先看 PR 列表，还是先看某个具体 PR\n基于拿到的数据完成分析和总结\n\nFunction Calling / Tool Calling 负责\n在当前任务里，发起具体调用请求\n例如读取 PR、获取文件改动、继续拉取相关上下文\n在很多产品实现里，这一步对外表现出来和 Function Calling 很像：都是模型判断“现在要调用什么”，然后由系统去执行并返回结果。\n\n应用 / 后端负责\n维护与 MCP Server 的连接\n转发调用请求\n接收返回结果\n再把结果交给模型继续处理',
      },
      {
        title: '执行过程',
        body: '01 用户提出请求\n\n用户输入：\n请帮我查看这个 GitHub 仓库最近 7 天已合并的 PR，找出可能影响线上稳定性的改动，并给我一个总结。\n\n这个请求不能只靠模型已有知识回答，因为它依赖当前仓库中的真实数据。\n\n---\n\n02 系统已接入 GitHub MCP Server\n\n这一步：MCP + 应用\n\n客户端已经连接了 GitHub MCP Server，因此当前系统具备访问 GitHub 能力。\n对模型来说，这意味着它不再是“只能凭记忆回答”，而是可以使用这个外部系统暴露出的工具和资源。\n\n---\n\n03 模型判断需要读取 GitHub 数据\n\n这一步：大模型\n\n模型识别到：\n要回答这个问题，必须先获取最近 7 天已合并的 PR，再进一步查看其中哪些改动可能影响稳定性。\n所以它不会直接输出最终答案，而是先开始请求访问 GitHub 相关能力。\n\n---\n\n04 通过 MCP 提供的能力获取数据\n\n这一步：大模型 + MCP + 应用\n\n模型开始使用 GitHub MCP Server 提供的能力，例如：\n\n读取最近 7 天已合并的 PR\n打开具体 PR\n查看改动文件和变更内容\n必要时继续读取相关上下文\n\n这一步最重要的点是：\nMCP 提供“接入和能力暴露”，模型发起“当前要用什么”的请求，应用负责真正连通和返回结果。\n\n---\n\n05 模型基于结果完成分析\n\n这一步：大模型\n\n模型拿到 GitHub 数据后，开始完成业务分析。\n例如，它可能发现：\n\n某些 PR 修改了核心服务的配置\n某些改动涉及数据库迁移\n某些 PR 影响了认证、缓存或流量入口\n某些改动虽然已合并，但缺少足够验证信息\n\n然后模型再基于这些结果整理出“哪些改动更可能影响线上稳定性”。这一部分是模型的分析能力，不是 MCP 本身在做判断。\n\n---\n\n06 返回最终结果\n\n这一步：大模型\n\n模型最终输出给用户的，不是“我调用了哪些 MCP 能力”，而是一份面向业务或研发负责人可直接阅读的总结。\n例如：\n\n最近 7 天已合并的 PR 中，有 3 项改动值得重点关注：\n第一，某次配置变更影响了核心服务启动参数；\n第二，某次数据库迁移涉及订单主表结构；\n第三，某次认证逻辑调整可能影响登录链路。',
      },
      {
        title: '一句话总结',
        body: 'MCP 不是一个具体函数，也不是一套任务流程；它是把外部系统能力标准化接入 AI 的方式。',
      },
      {
        title: '最后一行收口',
        body: 'MCP 是接入标准，Function Calling 是具体调用动作，Skill 是任务流程定义。',
      },
    ],
    visual: { type: 'mcp-protocol' },
  },
  'slide-42': {
    id: 'slide-42',
    code: '2.1.8',
    title: 'ReAct',
    status: 'review',
    section: '2.1 AI 应用相关概念',
    pagePosition: '2.1 / ReAct',
    currentPage: '37 / 37',
    footerPage: 'PAGE 37',
    slideTitle: 'ReAct（推理和行动）',
    layout: 'full',
    points: [
      {
        title: '定义',
        body: 'ReAct（Reason + Act，推理和行动）是一种让大模型在执行任务时持续循环“判断下一步 → 执行动作 → 获取结果 → 再判断”的工作方式。\n\n它不是一次性生成一段命令或一份答案，而是会根据每一步执行后的结果，继续决定下一步该做什么。',
      },
      {
        title: '它解决的问题',
        body: '过去很多任务虽然可以让大模型“给建议”，但真正执行时仍然要靠人来回搬运信息。\n\n例如：\n\n用户让模型生成一段 Shell 命令\n→ 人工复制到终端执行\n→ 终端报错\n→ 人工把报错贴回对话\n→ 模型重新改命令\n→ 人工再执行一次\n\n问题不在于模型不会写命令，而在于它拿不到真实环境的反馈，也不能基于反馈自动继续处理。\n\nReAct 解决的，就是这个“人肉传声筒”问题。',
      },
      {
        title: '应用场景',
        body: '用户说：\n\n请帮我把服务部署到测试环境，并检查为什么启动失败。\n\n这类任务通常不会一次成功。模型需要先执行动作，再根据环境返回的结果继续处理。\n\n例如它可能会遇到：\n\n缺少依赖\n配置错误\n端口冲突\n权限不足\n数据库连接失败\n\n如果没有 ReAct，模型只能先给一版命令，后续靠人不断反馈报错。\n\n如果有 ReAct，系统就可以形成自动闭环：\n\n模型决定下一步动作\n系统执行动作\n环境返回结果\n模型根据结果继续判断下一步\n\n直到任务完成，或需要人工介入。',
      },
      {
        title: '大模型负责',
        body: '理解目标\n根据当前结果判断下一步该做什么\n决定是继续执行、修改方案，还是停止并汇报',
      },
      {
        title: 'Function Calling / 工具调用负责',
        body: '把“执行命令”“读取日志”“查询状态”这类动作变成可调用请求',
      },
      {
        title: 'Agent / 应用负责',
        body: '真正执行命令或工具调用\n收集执行结果\n把结果返回给模型继续处理',
      },
      {
        title: '环境负责',
        body: '返回真实反馈\n例如成功、失败、报错、日志、状态变化',
      },
      {
        title: 'ReAct 负责',
        body: '把上面这些步骤串成一个持续循环\n让任务不是“一问一答”，而是“边做边判断”',
      },
      {
        title: '执行过程',
        body: '01 用户提出目标\n\n用户输入：\n请帮我把服务部署到测试环境，并检查为什么启动失败。\n\n这个请求不是单次回答任务，而是一个需要执行、观察、再处理的过程。\n\n---\n\n02 模型判断第一步该做什么\n\n这一步：大模型\n\n模型先根据当前目标判断：要完成部署，应该先执行部署命令，再检查启动结果。\n\n这时它不会直接给最终结论，而是先决定当前要执行的动作。\n\n---\n\n03 系统执行动作\n\n这一步：Function Calling + Agent / 应用\n\n模型发起动作请求，例如：\n\n执行部署命令\n查看服务启动日志\n查询容器状态\n检查依赖是否安装成功\n\n然后由 Agent 或应用真正执行这些动作。\n\n---\n\n04 环境返回观察结果\n\n这一步：环境 + Agent / 应用\n\n执行之后，环境返回真实反馈，例如：\n\n服务启动失败\n日志提示缺少系统依赖\n容器状态异常退出\n端口已被占用\n\n这些结果会被返回给模型，作为新的观察信息。\n\n---\n\n05 模型基于观察结果继续判断\n\n这一步：大模型\n\n模型拿到执行结果后，不是停下来等待人工继续提问，而是继续判断下一步。\n\n例如它可能得出：\n\n当前失败原因是缺少依赖\n下一步应该先安装依赖，再重新启动服务\n\n然后继续发起下一轮动作。\n\n这就是 ReAct 的核心：不是一次输出，而是基于反馈持续迭代。\n\n---\n\n06 循环执行直到结束\n\n这一步：ReAct 闭环\n\n系统会不断重复下面这个过程：\n\n判断下一步 → 执行动作 → 获取结果 → 再判断\n\n直到出现以下情况之一：\n\n任务已经完成\n达到停止条件\n需要人工介入\n\n---\n\n07 返回最终结果\n\n这一步：大模型\n\n当任务完成后，模型再向用户汇报最终结果。\n\n例如：\n\n服务已成功部署到测试环境。\n启动失败的原因是缺少系统依赖，系统已自动完成安装并重新启动服务，当前运行状态正常。',
      },
    ],
    visual: { type: 'react-loop' },
  },
};

export const navChapters: NavChapter[] = [
  {
    id: 'chapter-1',
    title: '一、基础部分',
    sections: [
      {
        id: 'section-1-1',
        title: '1.1 大模型本质',
        slideIds: ['slide-1', 'slide-23'],
      },
      {
        id: 'section-1-2',
        title: '1.2 语言如何表示',
        slideIds: ['slide-2', 'slide-3', 'slide-5', 'slide-7', 'slide-10', 'slide-9', 'slide-8'],
      },
      {
        id: 'section-1-3',
        title: '1.3 模型如何计算',
        slideIds: ['slide-11', 'slide-12', 'slide-13', 'slide-14', 'slide-19', 'slide-21'],
      },
      {
        id: 'section-1-4',
        title: '1.4 模型如何学会',
        slideIds: ['slide-24', 'slide-27', 'slide-28'],
      },
      {
        id: 'section-1-5',
        title: '1.5 模型能力边界',
        slideIds: ['slide-17', 'slide-18', 'slide-29', 'slide-26', 'slide-30', 'slide-31'],
      },
      {
        id: 'section-1-6',
        title: '1.6 补充与思考',
        slideIds: ['slide-20', 'slide-16', 'slide-32'],
      },
    ],
  },
  {
    id: 'chapter-2',
    title: '二、大语言模型的应用',
    sections: [
      {
        id: 'section-2-0-app',
        title: '2.0 工业界生态',
        slideIds: ['slide-33', 'slide-34'],
      },
      {
        id: 'section-2-1-app',
        title: '2.1 AI 应用相关概念',
        slideIds: ['slide-35', 'slide-36', 'slide-37', 'slide-38', 'slide-39', 'slide-40', 'slide-41', 'slide-42'],
      },
    ],
  },
];

export const orderedSlideIds = [
  'slide-1',
  'slide-23',
  'slide-2',
  'slide-3',
  'slide-5',
  'slide-7',
  'slide-10',
  'slide-9',
  'slide-8',
  'slide-11',
  'slide-12',
  'slide-13',
  'slide-14',
  'slide-19',
  'slide-21',
  'slide-24',
  'slide-27',
  'slide-28',
  'slide-17',
  'slide-18',
  'slide-29',
  'slide-26',
  'slide-30',
  'slide-31',
  'slide-20',
  'slide-16',
  'slide-32',
  'slide-33',
  'slide-34',
  'slide-35',
  'slide-36',
  'slide-37',
  'slide-38',
  'slide-39',
  'slide-40',
  'slide-41',
  'slide-42',
];

export const deckTitle = 'AI 技术交流';
