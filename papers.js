window.PAPERS = [
  {
    "title": "L³: Scene-Agnostic Visual Localization in the Wild",
    "zh": "L³：自然场景下的场景无关视觉定位",
    "authors": "Yu Zhang, Muhua Zhu, Yifei Xue, Tie Ji*, Yizhen Lao*",
    "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
    "year": 2027,
    "thumbnail": "l3-aaai-2027.webp",
    "links": [
      {
        "label": "PDF",
        "url": "https://yizhenlao.github.io/assets/papers/l3-aaai-2027.pdf"
      },
      {
        "label": "Project",
        "url": "https://sulishii.github.io/L3-Scene-Agnostic-Visual-Localization-in-the-Wild/"
      },
      {
        "label": "Code",
        "url": "https://github.com/sulishii/L3-Scene-Agnostic-Visual-Localization-in-the-Wild",
        "note": "review"
      },
      {
        "label": "Supplement",
        "url": "https://sulishii.github.io/L3-Scene-Agnostic-Visual-Localization-in-the-Wild/assets/supplementary.pdf"
      }
    ],
    "graphicalAbstract": {
      "en": "L³ estimates where a photo was taken and which way the camera faced. It recovers local 3D geometry from the query and reference photos without a prebuilt scene map.",
      "zh": "L³ 从待定位照片和参考照片中恢复局部三维结构，推算拍摄位置和朝向，无需预先建好场景地图。"
    }
  },
  {
    "title": "RADAR: Glass-Induced Reflection Artifact Detection and Removal for Terrestrial Laser Scanning",
    "zh": "RADAR：地面激光扫描中的玻璃反射伪影检测与去除",
    "authors": "Wanpeng Shao, Zeyi Guo, Bo Zhang, Qian Zhang, Bowen Yu, Tie Ji, Yifei Xue, Yizhen Lao*",
    "venue": "Remote Sensing (RS)",
    "year": 2026,
    "thumbnail": "radar-2026.webp",
    "article": "https://www.mdpi.com/2072-4292/18/22/3987",
    "links": [
      {
        "label": "PDF",
        "url": "https://mdpi-res.com/d_attachment/remotesensing/remotesensing-18-03987/article_deploy/remotesensing-18-03987.pdf"
      }
    ],
    "graphicalAbstract": {
      "en": "RADAR combines panoramic images and laser scans to locate missing glass surfaces and distinguish reflected points from real structures.",
      "zh": "RADAR 结合全景照片与激光扫描数据，补全玻璃表面的缺测区域，区分真实结构与反射虚点。"
    }
  },
  {
    "title": "PIS3R: Very Large Parallax Image Stitching via Deep Three-Dimensional Reconstruction",
    "zh": "PIS3R：基于深度三维重建的超大视差图像拼接",
    "authors": "Muhua Zhu#, Xinhao Jin#, Chengbo Wang, Yongcong Zhang, Yifei Xue, Tie Ji*, Yizhen Lao*",
    "venue": "Engineered Science",
    "year": 2026,
    "thumbnail": "pis3r-2026.webp",
    "article": "https://www.espublisher.com/journals/articledetails/2643",
    "links": [
      {
        "label": "PDF",
        "url": "https://arxiv.org/pdf/2508.04236",
        "note": "preprint"
      },
      {
        "label": "Code",
        "url": "https://github.com/zmhcasmy/PIS3R",
        "note": "coming"
      }
    ],
    "graphicalAbstract": {
      "en": "PIS3R reconstructs a scene in 3D and projects it back into a common view, aligning near and distant objects when the camera moves between shots.",
      "zh": "PIS3R 先恢复三维场景，再把不同视角的内容投到同一视图，解决大视差下近景和远景难以同时对齐的问题。"
    }
  },
  {
    "title": "Fine-Grained Urban Land-Use Change Detection via Object-Level Topology-Hierarchy Modeling and Spatio-Temporal Graph Interaction",
    "zh": "基于对象级拓扑层次建模与时空图交互的细粒度城市土地利用变化检测",
    "authors": "Yuhang Wang, Mengmeng Li, Xiangtao Zheng, Yizhen Lao",
    "venue": "IEEE Transactions on Geoscience and Remote Sensing (TGRS)",
    "year": 2026,
    "coverLabel": "TGRS",
    "volume": 64,
    "article": "https://ieeexplore.ieee.org/document/11721401/",
    "links": [
      {
        "label": "PDF",
        "url": "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=11721401",
        "note": "ieee"
      }
    ],
    "thumbnail": "urban-land-use-tgrs-2026.webp",
    "graphicalAbstract": {
      "en": "Comparing the arrangement of buildings, roads and other objects in images from two dates reveals changes in how irregular urban parcels are used.",
      "zh": "比较两个时期影像中建筑、道路等地物的空间关系，识别不规则城市地块的用途变化。"
    }
  },
  {
    "title": "Rolling Shutter Camera Self-Calibration",
    "zh": "卷帘快门相机自标定",
    "authors": "Yongcong Zhang，Navid Rabbani, Bangyan Liao, Chengbo Wang, Yizhen Lao，Adrien Bartoli",
    "venue": "European Conference on Computer Vision (ECCV), 2026",
    "year": 2026,
    "links": [
      {
        "label": "PDF",
        "url": "https://arxiv.org/pdf/2608.01509"
      },
      {
        "label": "Project",
        "url": "https://yongcong-zhang.github.io/Rolling-Shutter-Camera-Self-Calibration/"
      },
      {
        "label": "Code",
        "url": "https://github.com/Yongcong-Zhang/RSSC"
      }
    ],
    "thumbnail": "paper-00.webp",
    "graphicalAbstract": {
      "en": "An ordinary image sequence reveals both the camera’s internal geometry and its rolling shutter readout time ratio, without a calibration target.",
      "zh": "利用普通图像序列同时估计相机内参和卷帘快门读出时间比，无需专门的标定板。"
    }
  },
  {
    "title": "Deep Image Stitching for Unmanned Aerial Vehicles",
    "zh": "面向无人机的深度图像拼接",
    "authors": "JiaGang Song，Yizhen Lao*，Lingfeng He，Jian Zhang， Shichao Zhang",
    "venue": "Engineered Science, 2026",
    "year": 2026,
    "links": [
      {
        "label": "PDF",
        "url": "https://www.espublisher.com/uploads/article_pdf/es2164.pdf"
      }
    ],
    "thumbnail": "paper-01.webp",
    "article": "https://www.espublisher.com/journals/articledetails/2164",
    "graphicalAbstract": {
      "en": "Adaptive features and matching across the entire image help stitch low-altitude drone photos despite large shifts in viewpoint.",
      "zh": "自适应提取局部特征并增强全局匹配，让低空无人机在大幅改变拍摄角度后仍能拼接航拍照片。"
    }
  },
  {
    "title": "GRASS: Glass Reflection Artifact Suppression Strategy via Virtual Point Removal in LiDAR Point Clouds",
    "zh": "GRASS：通过虚拟点移除抑制激光点云玻璃反射伪影",
    "authors": "Wanpeng Shao, Yu Zhang, Yifei Xue, Tie Ji, Yizhen Lao*",
    "venue": "Remote Sensing (RS), 2026",
    "year": 2026,
    "links": [
      {
        "label": "PDF",
        "url": "https://mdpi-res.com/d_attachment/remotesensing/remotesensing-18-00332/article_deploy/remotesensing-18-00332-v2.pdf"
      },
      {
        "label": "Data",
        "url": "https://github.com/wpshao/GRASS"
      }
    ],
    "thumbnail": "paper-02.webp",
    "article": "https://www.mdpi.com/2072-4292/18/2/332",
    "graphicalAbstract": {
      "en": "GRASS identifies glass from multiple laser returns. It traces the rays and compares shapes on both sides to remove virtual copies of real objects.",
      "zh": "GRASS 利用激光多回波定位玻璃，再追踪光路、比较两侧形状，去除真实物体在点云中的反射虚像。"
    }
  },
  {
    "title": "ACM Multimedia 2025 Grand Challenge report for Image-to-Video Generation Model Acceleration",
    "zh": "ACM 多媒体 2025 图像到视频生成模型加速挑战赛报告",
    "authors": "Jie Yang, Shien Song, Jin Chen, Haoyuan Xie, Han Qi, Yifei Xue, Yizhen Lao*",
    "venue": "ACM International Conference on Multimedia (ACM MM), 2025",
    "year": 2025,
    "links": [
      {
        "label": "PDF",
        "url": "https://yizhenlao.github.io/assets/papers/paper-04-pdf.pdf"
      }
    ],
    "thumbnail": "paper-03.webp",
    "graphicalAbstract": {
      "en": "This challenge compared ways to turn a still image into video faster and with less GPU memory while preserving visual quality.",
      "zh": "这项挑战赛比较了不同的图生视频加速方案，目标是在保持画质的同时缩短生成时间、降低显存占用。"
    }
  },
  {
    "title": "复杂玻璃环境下地面激光雷达点云去噪方法",
    "zh": "复杂玻璃环境下地面激光雷达点云去噪方法",
    "authors": "劳奕臻、张宇、薛逸飞、邵万朋*",
    "venue": "城市勘测, 2025",
    "year": 2025,
    "links": [
      {
        "label": "PDF",
        "url": "https://yizhenlao.github.io/assets/papers/paper-05-pdf.pdf"
      }
    ],
    "thumbnail": "paper-04.webp",
    "graphicalAbstract": {
      "en": "Laser return intensity locates reflective glass. Ray tracing narrows the search for noise, and geometric and learned features identify false points.",
      "zh": "根据回波强度估计玻璃区域，追踪激光路径缩小噪声搜索范围，再结合几何和深度特征识别虚点。"
    }
  },
  {
    "title": "BirdNeRF: Fast neural reconstruction of large-scale scenes from aerial imagery",
    "zh": "BirdNeRF：从航拍影像快速重建大规模场景",
    "authors": "Huiqing Zhang,Yifei Xue, Ming Liao, Yizhen Lao*",
    "venue": "Scientific Reports, 2025",
    "year": 2025,
    "links": [
      {
        "label": "PDF",
        "url": "https://www.nature.com/articles/s41598-025-21206-z.pdf"
      },
      {
        "label": "Data",
        "url": "https://github.com/Kikihqq/BirdNeRF-Dataset"
      }
    ],
    "thumbnail": "paper-05.webp",
    "article": "https://www.nature.com/articles/s41598-025-21206-z",
    "graphicalAbstract": {
      "en": "BirdNeRF divides overlapping aerial views into smaller regions, trains a separate radiance field for each and combines them into one large scene.",
      "zh": "BirdNeRF 把航拍影像按空间位置分成相互重叠的区域，分别训练神经辐射场，再合成大规模场景。"
    }
  },
  {
    "title": "DisorientLiDAR: Physical Attacks on LiDAR-based Localization",
    "zh": "DisorientLiDAR：激光雷达定位的物理攻击",
    "authors": "Yizhen Lao，Yu Zhang, Ziting Wang, Chengbo Wang, Yifei Xue, Tie Ji, Wanpeng Shao*",
    "venue": "Engineered Science, 2025",
    "year": 2025,
    "links": [
      {
        "label": "PDF",
        "url": "https://arxiv.org/pdf/2509.12595"
      }
    ],
    "thumbnail": "paper-06.webp",
    "graphicalAbstract": {
      "en": "DisorientLiDAR shows how missing landmarks in a laser scan can shift a vehicle’s estimated position away from its actual location.",
      "zh": "DisorientLiDAR 展示了激光扫描中部分关键地标缺失时，车辆估计位置如何偏离真实位置。"
    }
  },
  {
    "title": "Faster and Better 3D Splatting via Group Training",
    "zh": "通过分组训练实现更快更好的三维高斯泼溅",
    "authors": "Chengbo wang, Guozheng Ma, Yifei Xue, and Yizhen Lao*",
    "venue": "International Conference on Computer Vision (ICCV), 2025",
    "year": 2025,
    "links": [
      {
        "label": "PDF",
        "url": "https://arxiv.org/pdf/2412.07608"
      },
      {
        "label": "Project",
        "url": "https://chengbo-wang.github.io/3DGS-with-Group-Training/"
      },
      {
        "label": "Code",
        "url": "https://github.com/Chengbo-Wang/3DGS-with-Group-Training"
      }
    ],
    "thumbnail": "paper-07.webp",
    "graphicalAbstract": {
      "en": "Updating selected groups of Gaussian splats reduces training work while preserving the fine detail needed to render new viewpoints.",
      "zh": "把三维高斯基元分组，每次选择部分基元参与训练，减少计算量并改善新视角下的细节。"
    }
  },
  {
    "title": "Predicting rare drug-drug interaction events with dual-granular structure-adaptive and pair variational representation",
    "zh": "基于双粒度结构自适应与成对变分表示的罕见药物相互作用预测",
    "authors": "Zhonghao Ren, Xiangxiang Zeng, Yizhen Lao, Zhuhong You, Yifan Shang, Quan Zou, and Chen Lin",
    "venue": "Nature Communications, 2025",
    "year": 2025,
    "links": [
      {
        "label": "PDF",
        "url": "https://www.nature.com/articles/s41467-025-59431-9.pdf"
      },
      {
        "label": "Code",
        "url": "https://github.com/MrPhil/RareDDIE"
      }
    ],
    "thumbnail": "paper-08.webp",
    "article": "https://www.nature.com/articles/s41467-025-59431-9",
    "graphicalAbstract": {
      "en": "RareDDIE learns how pairs of molecular structures interact to predict rare drug interaction events from limited examples.",
      "zh": "RareDDIE 从有限的样本中学习两种药物的分子结构关系，预测少见的药物相互作用事件。"
    }
  },
  {
    "title": "IOVS4NeRF: Incremental Optimal View Selection for Large-Scale NeRFs",
    "zh": "IOVS4NeRF：面向大规模神经辐射场的增量最优视角选择",
    "authors": "Jingpeng Xie, Shiyu Tan, Yuanlei Wang, Tianle Du, Yifei Xue, and Yizhen Lao*",
    "venue": "International Conference on Acoustics, Speech, and Signal Processing (ICASSP), 2025",
    "year": 2025,
    "links": [
      {
        "label": "PDF",
        "url": "https://arxiv.org/pdf/2407.18611"
      }
    ],
    "thumbnail": "paper-09.webp",
    "graphicalAbstract": {
      "en": "IOVS4NeRF uses uncertainty in the rendered views and camera positions to choose which photograph will add the most information next.",
      "zh": "IOVS4NeRF 综合渲染结果与相机位置的不确定性，逐次选出最能补充场景信息的视角。"
    }
  },
  {
    "title": "A spatial hierarchical network learning framework for drug repositioning allowing interpretation from macro to micro scale",
    "zh": "从宏观到微观可解释的空间层次网络药物重定位框架",
    "authors": "Zhonghao Ren, Xiangxiang Zeng, Yizhen Lao, Heping Zheng, Zhuhong You, Hongxin Xiang, and Quan Zou",
    "venue": "Communications Biology , 2025",
    "year": 2025,
    "links": [
      {
        "label": "PDF",
        "url": "https://www.nature.com/articles/s42003-024-07107-3.pdf"
      },
      {
        "label": "Code",
        "url": "https://github.com/MrPhil/SpHN-VDA"
      }
    ],
    "thumbnail": "paper-10.webp",
    "article": "https://www.nature.com/articles/s42003-024-07107-3",
    "graphicalAbstract": {
      "en": "Linking the 3D arrangement of atoms to a network of drug–virus associations helps identify possible new uses for existing drugs.",
      "zh": "把分子内部的原子空间结构与药物和病毒之间的关联网络结合起来，寻找已有药物的潜在新用途。"
    }
  },
  {
    "title": "Ego-motion Estimation for Vehicles with a Rolling Shutter Camera",
    "zh": "卷帘快门相机的车辆自运动估计",
    "authors": "Yongcong Zhang, Bangyan Liao, Delin Qu, Junde Wu, Xinyu Lu, Wanting Li, Yifei Xue, and Yizhen Lao*",
    "venue": "IEEE Transactions on Intelligent Vehicles (T-IV), 2024",
    "year": 2024,
    "links": [
      {
        "label": "PDF",
        "url": "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10620617",
        "note": "ieee"
      }
    ],
    "thumbnail": "paper-11.webp",
    "article": "https://ieeexplore.ieee.org/abstract/document/10620617",
    "graphicalAbstract": {
      "en": "A single point matched across two consecutive rolling shutter frames lets the solver estimate a vehicle’s motion.",
      "zh": "在车载卷帘快门相机拍摄的连续两帧中，只需匹配一对图像点，就能估计车辆自身的运动。"
    }
  },
  {
    "title": "RSL-BA: Rolling Shutter Line Bundle Adjustment",
    "zh": "RSL-BA：卷帘快门直线光束法平差",
    "authors": "Yongcon Zhang, Bangyan Liao#, Yifei Xue, Lu Chen, Peidong Liu and Yizhen Lao*",
    "venue": "European Conference on Computer Vision (ECCV), 2024",
    "year": 2024,
    "links": [
      {
        "label": "PDF",
        "url": "https://arxiv.org/pdf/2408.05409"
      },
      {
        "label": "Code",
        "url": "https://github.com/Yongcong-Zhang/RSL-BA"
      }
    ],
    "thumbnail": "paper-12.webp",
    "graphicalAbstract": {
      "en": "RSL-BA uses line features across multiple views to jointly refine camera motion and 3D structure, even when point features are unreliable.",
      "zh": "RSL-BA 利用多个视角中的线特征，联合优化相机运动与三维结构，缓解仅靠点特征容易出现的退化。"
    }
  },
  {
    "title": "Towards Nonlinear-Motion-Aware and Occlusion-Robust Rolling Shutter Correction",
    "zh": "面向非线性运动与遮挡的鲁棒卷帘快门校正",
    "authors": "Delin Qu, Yizhen Lao#, Dong Wang, Zhigang Wang, Xuelong Li and Bin Zhao*",
    "venue": "International Conference on Computer Vision (ICCV), 2023",
    "year": 2023,
    "links": [
      {
        "label": "PDF",
        "url": "https://arxiv.org/pdf/2303.18125"
      },
      {
        "label": "Project",
        "url": "https://delinqu.github.io/QRSC/"
      },
      {
        "label": "Code",
        "url": "https://github.com/DelinQu/QRSC"
      },
      {
        "label": "Video",
        "url": "https://youtu.be/Or-yvKHUrZ0"
      }
    ],
    "thumbnail": "paper-13.webp",
    "graphicalAbstract": {
      "en": "Modeling curved pixel paths and combining neighboring frames helps correct rolling shutter distortion when motion changes and objects pass behind obstacles.",
      "zh": "对像素的曲线运动轨迹建模，结合相邻帧补充遮挡区域的信息，校正复杂运动中的卷帘快门畸变。"
    }
  },
  {
    "title": "Fast Rolling Shutter Correction in the Wild",
    "zh": "野外场景下的快速卷帘快门校正",
    "authors": "Delin Qu, Bangyan Liao#, Huiqing Zhang, Omar Ait-Aider and Yizhen Lao*",
    "venue": "IEEE Transactions on Pattern Analysis and Machine Intelligence (T-PAMI), 2023",
    "year": 2023,
    "links": [
      {
        "label": "PDF",
        "url": "https://hal.science/hal-04280534/document"
      },
      {
        "label": "Code",
        "url": "https://github.com/DelinQu/rspy/"
      }
    ],
    "thumbnail": "paper-14.webp",
    "graphicalAbstract": {
      "en": "Rescaling each pixel’s optical flow corrects local rolling shutter distortions in real time, without first estimating camera motion or scene depth.",
      "zh": "逐像素调整光流，实时校正画面不同区域的卷帘快门畸变，无需先估计相机运动或场景深度。"
    }
  },
  {
    "title": "Revisiting Rolling Shutter Bundle Adjustment: Toward Accurate and Fast Solution",
    "zh": "重访卷帘快门光束法平差：高效精确的求解方法",
    "authors": "Bangyan Liao, Delin Qu#, Yifei Xue, Huiqing Zhang and Yizhen Lao*",
    "venue": "IEEE Conference on Computer Vision and Pattern Recognition (CVPR), 2023",
    "year": 2023,
    "links": [
      {
        "label": "PDF",
        "url": "https://arxiv.org/pdf/2209.08503"
      },
      {
        "label": "Project",
        "url": "https://delinqu.github.io/NW-RSBA/"
      },
      {
        "label": "Code",
        "url": "https://github.com/DelinQu/NW-RSBA"
      }
    ],
    "thumbnail": "paper-15.webp",
    "graphicalAbstract": {
      "en": "Accounting for the uncertainty of each image measurement helps refine 3D points and rolling shutter camera poses together.",
      "zh": "根据图像测量的不确定性调整重投影误差的权重，同时优化三维点和卷帘快门相机的位姿。"
    }
  },
  {
    "title": "DFR: Depth from Rotation by Uncalibrated Image Rectification with Latitudinal Motion Assumption",
    "zh": "DFR：基于纬向运动假设的非标定图像校正与旋转深度恢复",
    "authors": "Yongcon Zhang, Yifei Xue#, Ming Liao, Huiqing Zhang and Yizhen Lao*",
    "venue": "IEEE International Conference on Multimedia and Expo (ICME), 2023",
    "year": 2023,
    "links": [
      {
        "label": "PDF",
        "url": "https://arxiv.org/pdf/2307.05129"
      },
      {
        "label": "Code",
        "url": "https://github.com/Yongcong-Zhang/DFR"
      }
    ],
    "thumbnail": "paper-16.webp",
    "graphicalAbstract": {
      "en": "DFR uses two point matches to align views from a rotating camera on a fixed-latitude arc, making depth estimation possible with a short baseline.",
      "zh": "DFR 利用相机沿固定纬度圆弧旋转的约束，通过两对匹配点校正视图，在短基线条件下估计景物深度。"
    }
  },
  {
    "title": "FEC: Fast Euclidean Clustering for Point Cloud Segmentation",
    "zh": "FEC：面向点云分割的快速欧氏聚类",
    "authors": "Yu Cao, Yancheng Wang#, Yifei Xue, Huiqing Zhang and Yizhen Lao*",
    "venue": "Drones, 2022",
    "year": 2022,
    "links": [
      {
        "label": "PDF",
        "url": "https://mdpi-res.com/d_attachment/drones/drones-06-00325/article_deploy/drones-06-00325-v2.pdf"
      },
      {
        "label": "Code",
        "url": "https://github.com/YizhenLAO/FEC"
      }
    ],
    "thumbnail": "paper-17.webp",
    "article": "https://www.mdpi.com/2504-446X/6/11/325",
    "graphicalAbstract": {
      "en": "FEC groups nearby 3D points into distinct objects. A point-wise search avoids repeatedly traversing entire clusters.",
      "zh": "FEC 根据三维点之间的距离分离不同物体。逐点搜索减少了对整簇点的重复遍历。"
    }
  },
  {
    "title": "Augmenting TV Shows via Uncalibrated Camera Small Motion Tracking in Dynamic Scene",
    "zh": "通过非标定相机小运动跟踪增强电视节目",
    "authors": "Yizhen Lao, Jie Yang#, Xinying Wang, Jianxin Lin, Yu Cao and Shien Song*",
    "venue": "ACM Multimedia (ACM MM), 2021",
    "year": 2021,
    "links": [
      {
        "label": "PDF",
        "url": "https://yizhenlao.github.io/assets/papers/paper-19-pdf.pdf"
      }
    ],
    "thumbnail": "paper-18.webp",
    "graphicalAbstract": {
      "en": "Tracking small camera movements and changes in focal length keeps virtual props anchored to a TV set as people move through the shot.",
      "zh": "跟踪镜头的小幅运动和焦距变化，让后期添加的虚拟道具在人物走动、镜头移动时依然贴合真实布景。"
    }
  },
  {
    "title": "Solving Rolling Shutter 3D Vision Problems using Analogies with Non-rigidity",
    "zh": "利用非刚性类比求解卷帘快门三维视觉问题",
    "authors": "Yizhen Lao*, Omar Ait-Aider, and Adrien Bartoli",
    "venue": "International Journal of Computer Vision (IJCV), 2020",
    "year": 2020,
    "links": [
      {
        "label": "PDF",
        "url": "https://yizhenlao.github.io/assets/papers/paper-20-pdf.pdf"
      }
    ],
    "thumbnail": "paper-19.webp",
    "article": "https://link.springer.com/article/10.1007/s11263-020-01368-1",
    "graphicalAbstract": {
      "en": "Treating rolling shutter distortion as a temporary deformation of a rigid surface helps recover the actual shape and camera pose.",
      "zh": "把卷帘快门造成的畸变看作刚性表面的虚拟形变，再从中恢复物体真实形状与相机位姿。"
    }
  },
  {
    "title": "Rolling Shutter Homography and its Applications",
    "zh": "卷帘快门单应性及其应用",
    "authors": "Yizhen Lao*, Omar Ait-Aider",
    "venue": "IEEE Transactions on Pattern Analysis and Machine Intelligence (T-PAMI), 2020",
    "year": 2020,
    "links": [
      {
        "label": "PDF",
        "url": "https://yizhenlao.github.io/assets/papers/paper-21-pdf.pdf"
      },
      {
        "label": "Supplement",
        "url": "https://yizhenlao.github.io/assets/papers/paper-21-supplymentalmeterial.pdf"
      }
    ],
    "thumbnail": "paper-20.webp",
    "article": "https://ieeexplore.ieee.org/document/9020067/",
    "graphicalAbstract": {
      "en": "A rolling shutter homography accounts for exposure at different image rows, allowing warped views to be stitched and relative camera poses to be estimated.",
      "zh": "卷帘快门单应性模型考虑不同行的曝光时刻，用于拼接畸变图像和估计相机之间的相对位姿。"
    }
  },
  {
    "title": "3D Vision Geometry for Rolling Shutter Cameras",
    "zh": "卷帘快门相机的三维视觉几何",
    "authors": "Yizhen Lao",
    "venue": "Ph.D. Thesis, 2019",
    "year": 2019,
    "links": [
      {
        "label": "PDF",
        "url": "https://theses.hal.science/tel-02276486/document"
      }
    ],
    "thumbnail": "paper-21.webp",
    "graphicalAbstract": {
      "en": "This thesis examines how exposing an image row by row changes the geometry of motion, from correcting skewed photos to recovering a 3D scene.",
      "zh": "这篇博士论文研究逐行曝光如何改变成像几何，涵盖图像畸变校正、相机位姿估计与三维场景恢复。"
    }
  },
  {
    "title": "Rolling Shutter Pose and Ego-motion Estimation using Shape-from-Template",
    "zh": "基于形状模板的卷帘快门位姿与自运动估计",
    "authors": "Yizhen Lao*, Omar Ait-Aider, and Adrien Bartoli",
    "venue": "European Conference on Computer Vision (ECCV), 2018",
    "year": 2018,
    "links": [
      {
        "label": "PDF",
        "url": "https://yizhenlao.github.io/assets/papers/paper-23-pdf.pdf"
      }
    ],
    "thumbnail": "paper-22.webp",
    "graphicalAbstract": {
      "en": "Registering the apparent deformation of a known template against its original shape reveals the camera’s pose and motion during exposure.",
      "zh": "把卷帘快门图像中表观变形的模板与已知形状对齐，估计相机的位姿与曝光期间的运动。"
    }
  },
  {
    "title": "A Robust Method for Strong Rolling Shutter Effects Correction Using Lines with Automatic Feature Selection",
    "zh": "利用直线与自动特征选择校正强卷帘快门效应",
    "authors": "Yizhen Lao*, Omar Ait-Aider",
    "venue": "IEEE Conference on Computer Vision and Pattern Recognition (CVPR), 2018",
    "year": 2018,
    "links": [
      {
        "label": "PDF",
        "url": "https://yizhenlao.github.io/assets/papers/paper-24-pdf.pdf"
      },
      {
        "label": "Supplement",
        "url": "https://yizhenlao.github.io/assets/papers/paper-24-supplymentalmeterial.pdf"
      },
      {
        "label": "Video",
        "url": "https://youtu.be/aNnlblYHqB8"
      }
    ],
    "thumbnail": "paper-23.webp",
    "graphicalAbstract": {
      "en": "The method selects image curves that correspond to straight edges in the world, correcting distortion without treating naturally curved features as straight.",
      "zh": "自动选出由真实直线投影而来的图像曲线，用它们校正强卷帘快门畸变，避免误用本来就弯曲的结构。"
    }
  },
  {
    "title": "Robustified SfM with Rolling-Shutter Camera Using Straightness Constraint",
    "zh": "利用直线约束的鲁棒卷帘快门运动恢复结构",
    "authors": "Yizhen Lao*, Omar Ait-Aider, and Helder Araujo",
    "venue": "Pattern Recognition Letters (PRL), 2018",
    "year": 2018,
    "links": [
      {
        "label": "PDF",
        "url": "https://hal.science/hal-03032638/document"
      }
    ],
    "thumbnail": "paper-24.webp",
    "article": "https://www.sciencedirect.com/science/article/pii/S0167865518301247",
    "graphicalAbstract": {
      "en": "Edges known to be straight help separate camera rotation from other motion and recover 3D structure from multiple rolling shutter images.",
      "zh": "利用真实空间中的直线约束分离相机旋转与其他运动，从多张卷帘快门图像恢复三维结构。"
    }
  }
];
