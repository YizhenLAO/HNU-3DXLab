// Bilingual fields are ordered [English, 中文]. Publication references use stable thumbnail names.
const LAB = {
  email: "yizhenlao@hnu.edu.cn",
  school: "https://design.hnu.edu.cn/",
  profile: "https://design.hnu.edu.cn/info/1023/8820.htm",
  director: "https://yizhenlao.github.io/",
  areas: [
    {
      id:"vision", work:"vision", name:["3D Vision","三维视觉"],
      image:["A sculpted face dissolves into a cloud of blue points","一张雕塑面孔化作蓝色点云"],
      intro:["How can a single photo tell us where the camera stood?","只凭一张照片，能推算出拍摄者站在哪里吗？"],
      text:["We recover the geometry of a scene from images and laser scans. Our work covers camera motion, 3D reconstruction and localization in new environments.","我们通过图像和激光扫描恢复场景的空间结构，研究相机运动、三维重建和陌生环境下的视觉定位。"],
      projects:[
        {paper:"l3-aaai-2027.webp",title:["L³ · Visual localization","L³ · 视觉定位"]},
        {paper:"radar-2026.webp",title:["RADAR · Scanning glass","RADAR · 玻璃环境扫描"]},
        {paper:"paper-07.webp",title:["3D Gaussian splatting","三维高斯泼溅"]},
        {paper:"paper-17.webp",title:["FEC · Point cloud segmentation","FEC · 点云分割"]}
      ]
    },
    {
      id:"touch",work:"experience",name:["Immersive Interaction","沉浸感知与交互"],
      image:["A virtual cube balanced on a fingertip","指尖托起一个虚拟立方体"],
      intro:["What makes a virtual object feel like it belongs in the room?","怎样让虚拟物体像真实物体一样存在于眼前？"],
      text:["We study how people judge depth in XR and how moving cameras capture space. These questions inform the design of displays, interactive scenes and tools for media production.","我们研究人在 XR 中如何感知深度，以及运动相机如何记录空间。这些研究为显示设备、交互场景和影像创作工具提供设计依据。"],
      projects:[
        {title:["Binocular perception in XR","XR 中的双目空间感知"],meta:["Huawei Luojia Forum · Wuhan, 2026","华为珞珈论坛 · 武汉，2026"],text:["How do the two eyes work together to judge distance in a headset? This talk examines the role of gaze, focus and depth in designing XR displays.","佩戴头显时，双眼怎样配合判断距离？报告从注视、调焦和深度知觉出发，讨论 XR 显示设计。"],url:"https://yizhenlao.github.io/invited-talks.html",action:["Talk listing","查看报告"]},
        {paper:"paper-18.webp",title:["Augmenting TV shows","电视节目的虚实融合"]},
        {paper:"paper-03.webp",title:["Image-to-video generation","图生视频模型加速"]}
      ]
    },
    {
      id:"textile",work:"craft",name:["Digital Heritage","数字文化遗产"],
      image:["Brocade patterns unfold into threads and points","织锦纹样在空中展开，化为线与点"],
      intro:["What can an algorithm learn from a weaver?","织娘的经验能教会算法什么？"],
      text:["Working with Dong brocade, we study how motifs pass from one generation to the next. We document pattern structures and build tools that let weavers and designers explore variations together.","我们从侗锦出发，研究纹样如何代代相传。通过记录纹样结构，开发支持织娘与设计师共同创作的工具，让传统织锦进入新的设计实践。"],
      projects:[
        {title:["Weaving with AI","织颜纺颂"],meta:["Dong brocade design system · 2026","侗锦智能设计系统 · 2026"],text:["A motif library and a notation for colors and repeats help designers build new compositions and edit them thread by thread.","通过纹样库和记录配色、排列规则的「锦谱」，设计师可以重新组合图案，逐处调整纹样。"],url:"https://www.dong-ai.cn/",action:["Open design system","访问设计系统"]},
        {title:["Inside a pattern","从一枚纹样到一幅织锦"],meta:["Interactive study · 2026","互动案例 · 2026"],text:["Compare large and small motifs, follow a repeat across the fabric and see how a design takes shape on the loom.","从大花锦与小花锦的区别入手，观察基本单元如何重复铺展，再回到织机上的实际织造过程。"],url:"https://yizhenlao.github.io/weaving.html",action:["Explore the project","查看项目"]}
      ]
    }
  ],
  news:[
    ["AAAI 2027","paper",["L³ accepted to AAAI 2027 for scene-agnostic visual localization","场景无关视觉定位研究 L³ 被 AAAI 2027 录用"],"https://sulishii.github.io/L3-Scene-Agnostic-Visual-Localization-in-the-Wild/"],
    ["2026.12","award",["Weaving with AI wins gold at the National Student Industrial Design Competition","「织颜纺颂」获全国大学生工业设计大赛金奖"],"https://news.hnu.edu.cn/info/1004/40516.htm"],
    ["2026.12","talk",["Yizhen Lao presents research on binocular perception in XR at the Huawei Luojia Forum","劳奕臻在华为珞珈论坛分享 XR 设备中的双目空间感知研究"],"https://yizhenlao.github.io/invited-talks.html"],
    ["2026.11","talk",["Human–AI co-creation and cultural heritage at the university alliance meeting in Shanghai","在上海高校非遗帮扶联盟工作会议上探讨人智共创与数字文化创新"],"https://design.hnu.edu.cn/info/1032/9405.htm"],
    ["2026.07","talk",["Spatial intelligence at the Hunan University × Huawei design forum","在湖南大学与华为终端设计领域技术交流论坛分享空间智能研究"],"https://design.hnu.edu.cn/info/1032/9269.htm"],
    ["2026.03","award",["UNESCO’s International Centre for Creativity and Sustainable Development features Weaving with AI as a cultural diversity case study","「织颜纺颂」入选联合国教科文组织国际创意与可持续发展中心文化多样性示范案例"],"https://design.hnu.edu.cn/info/1032/9174.htm"]
  ],
  teams:[
    {label:["L³ · AAAI 2027 authors","L³ · AAAI 2027 作者"],names:["Yu Zhang, Muhua Zhu, Yifei Xue, Tie Ji, Yizhen Lao","Yu Zhang、Muhua Zhu、Yifei Xue、Tie Ji、Yizhen Lao"],url:"https://sulishii.github.io/L3-Scene-Agnostic-Visual-Localization-in-the-Wild/"},
    {label:["Weaving with AI · Student design team","织颜纺颂 · 学生设计团队"],names:["Chenxuyang Huo, Zhenyi Xia, Yang Zhang, Xianghua Liao, Hao Zhang","霍辰旭阳、夏祯怿、张扬、廖湘华、张昊"],url:"https://news.hnu.edu.cn/info/1004/40516.htm"}
  ],
  alumni:[
    ["2025","Yongcong Zhang, Xinyu Lu","张永聪、鹿馨玉"],
    ["2024","Huiqing Zhang","张惠晴"],
    ["2023","Yu Cao","曹羽"]
  ]
};
