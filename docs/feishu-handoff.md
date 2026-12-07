# 现场口译训练｜英文翻译与维护记录

> 本文档由 `npm run export:feishu` 从 `src/data.ts` 生成。请勿只在飞书中修改译文；先修改源码，再重新导出并同步，避免版本分叉。

## 项目记录

- 更新日期：2026-12-07
- GitHub 仓库：https://github.com/Hue-CN-HN/snto-interpreting-trainer
- 手机安装/访问链接：https://hue-cn-hn.github.io/snto-interpreting-trainer/
- 内容规模：38 个句子，每句 3 个英文版本；40 个术语。
- 英文版本顺序：较难（完整表达）→ 适中（现场推荐）→ 简易（应急开口）。
- 数据与进度：练习进度和不熟标记仅保存在当前浏览器，不上传服务器。
- 发音：调用设备浏览器的英文语音，声音与可用性取决于手机系统及浏览器。

## 维护约定

1. 译文唯一源码为 `src/data.ts`；保持句子 ID 稳定，避免影响已保存的练习进度。
2. 修改译文后运行 `npm run export:feishu`，将新生成的 `docs/feishu-handoff.md` 重新导入飞书。
3. 代码推送到 `main` 后由 GitHub Actions 自动发布；发布后检查手机安装、离线打开和发音。
4. 不同 AI 的维护入口和大小限制见仓库根目录 `AGENTS.md`，完整聊天历史不放入交接文件。

## 句子翻译

### 样板间

#### s01｜众所周知，通讯技术已经进入5G时代，我们的模板也经历了五代发展：木模、竹模、钢模、塑模，再到现在的第五代铝模。

1. **较难｜完整表达**：As we all know, communications technology has entered the 5G era, and formwork has similarly evolved through five generations: timber, bamboo, steel, plastic, and now aluminum as the fifth generation.
2. **适中｜现场推荐**：Communications has entered the 5G era, and formwork has also evolved from timber, bamboo, steel and plastic to today’s fifth generation: aluminum formwork.
3. **简易｜应急开口**：Formwork has evolved from timber, bamboo, steel and plastic to today’s aluminum formwork.

#### s02｜目前市场上有两种体系：一种是我集团的拉片体系，另一种是传统螺杆体系；螺杆体系只是沿用传统木模的加固方式，而拉片体系能更充分地发挥铝材的优势。

1. **较难｜完整表达**：There are two main systems on the market: our group’s flat tie system and the traditional tie rod system; the latter simply follows the reinforcement method used for conventional timber formwork, whereas the flat tie system makes much better use of aluminum’s properties.
2. **适中｜现场推荐**：There are two main systems on the market: our flat tie system and the traditional tie rod system. The flat tie system makes better use of the advantages of aluminum.
3. **简易｜应急开口**：The two main systems are our flat tie system and the traditional tie rod system. Our system makes better use of aluminum.

#### s03｜现在各位看到的整个园区成品板都来自我集团的拉片体系，与螺杆体系相比，它主要有四个方面的优势。

1. **较难｜完整表达**：All the finished panels you can see around the facility come from our group’s flat tie system, which offers four major advantages over the conventional tie rod system.
2. **适中｜现场推荐**：The finished panels around the facility all use our flat tie system, which has four main advantages over the tie rod system.
3. **简易｜应急开口**：Our flat tie system has four main advantages over the tie rod system.

#### s04｜第一，铁件重量轻，安装简单，劳动强度低。

1. **较难｜完整表达**：First, the steel components are significantly lighter, which simplifies installation and substantially reduces the physical workload.
2. **适中｜现场推荐**：First, the steel components are lighter, making installation easier and reducing the workload.
3. **简易｜应急开口**：First, it uses lighter steel parts, so installation is easier.

#### s05｜我们拉片体系的方通布置是“内二外三”，而螺杆体系使用双钢管焊接而成的背楞，一般为“内四外五”。

1. **较难｜完整表达**：In our flat tie system, the square tubes are arranged in a “two inside, three outside” configuration, whereas the tie rod system typically uses walers made from welded double steel tubes in a “four inside, five outside” configuration.
2. **适中｜现场推荐**：Our system uses two internal and three external square tubes, while the tie rod system normally uses four internal and five external walers made from double steel tubes.
3. **简易｜应急开口**：Our system uses fewer steel support tubes: two inside and three outside, compared with four inside and five outside.

#### s06｜仅方通与背楞的重量差距，就使拉片体系比螺杆体系轻约15吨；这些钢材原本需要由工人不断安装、拆除并传递到30层，劳动强度的差别非常明显。

1. **较难｜完整表达**：The difference between the square tubes and the walers alone makes the flat tie system approximately 15 tons lighter; otherwise, that steel would have to be repeatedly installed, removed and manually carried up 30 floors, creating a clearly heavier workload.
2. **适中｜现场推荐**：Our system is about 15 tons lighter, and this steel would otherwise need to be installed, removed and carried up 30 floors by hand.
3. **简易｜应急开口**：Our system is about 15 tons lighter, which greatly reduces manual work on a 30-storey project.

#### s07｜第二，调校方便，成型质量好。

1. **较难｜完整表达**：Second, the system requires much less adjustment and delivers a consistently higher-quality concrete finish.
2. **适中｜现场推荐**：Second, it is easier to adjust and provides better concrete finish quality.
3. **简易｜应急开口**：Second, adjustment is easier and the concrete finish is better.

#### s08｜螺杆体系通过拧紧螺母来加固墙体，每个螺母的松紧程度并不一致，这会导致墙厚不一致，影响后期成型质量。

1. **较难｜完整表达**：In the tie rod system, walls are reinforced by tightening nuts, and variations in tightness from one nut to another can produce inconsistent wall thickness and compromise the final concrete finish.
2. **适中｜现场推荐**：The tie rod system relies on tightening nuts, and uneven tightening can lead to inconsistent wall thickness and affect the final quality.
3. **简易｜应急开口**：Unevenly tightened nuts can cause uneven wall thickness and affect concrete quality.

#### s09｜我们的拉片长度根据墙厚定制，当拉片与铝模板通过销钉连接紧固之后，墙厚也随之固定。

1. **较难｜完整表达**：Our flat ties are custom-manufactured to match the specified wall thickness, so once the ties and aluminum panels are securely locked together with pins, the wall thickness is fixed.
2. **适中｜现场推荐**：Our flat ties are made to match the wall thickness, and locking the ties and panels with pins fixes the wall thickness.
3. **简易｜应急开口**：The flat ties match the wall thickness, so the pins lock everything at the correct thickness.

#### s10｜这减少了大量调校工作，也使后期成型质量更容易控制。

1. **较难｜完整表达**：This eliminates a substantial amount of adjustment work and makes the quality of the finished concrete considerably easier to control.
2. **适中｜现场推荐**：This reduces adjustment work and makes the final concrete quality easier to control.
3. **简易｜应急开口**：This means less adjustment and more consistent concrete quality.

#### s11｜第三，无需堵洞，无渗水隐患。

1. **较难｜完整表达**：Third, there is no need to patch tie-rod holes, and the associated risk of water seepage is eliminated.
2. **适中｜现场推荐**：Third, no hole patching is required, and there is no leakage risk from tie-rod holes.
3. **简易｜应急开口**：Third, there are no tie-rod holes to patch and no related leakage risk.

#### s12｜螺杆体系拆模后会在墙上留下大量螺杆孔，这些孔需要后期专门封堵，如果没有堵好就会有渗水隐患。

1. **较难｜完整表达**：After formwork removal, the tie rod system leaves numerous holes in the wall that must subsequently be sealed, and inadequate patching can create a risk of water leakage.
2. **适中｜现场推荐**：The tie rod system leaves many holes after formwork removal, and poor patching can lead to water leakage.
3. **简易｜应急开口**：Tie-rod holes must be patched after removal, or water may leak through them.

#### s13｜拉片体系拆模后，拉片本身存留在墙身内部，不会留下孔洞，既降低了渗水风险，也节省了堵洞成本。

1. **较难｜完整表达**：With the flat tie system, the ties remain embedded within the wall after formwork removal, leaving no holes, reducing the risk of seepage and eliminating the cost of patching.
2. **适中｜现场推荐**：Our flat ties remain inside the wall, so no holes are left, reducing leakage risk and saving patching costs.
3. **简易｜应急开口**：The ties stay in the wall, leaving no holes and no patching work.

#### s14｜第四，适用于超层高项目。

1. **较难｜完整表达**：Fourth, the system is particularly well suited to projects with exceptionally high floor-to-floor heights.
2. **适中｜现场推荐**：Fourth, it is suitable for projects with exceptionally high floor-to-floor heights.
3. **简易｜应急开口**：Fourth, it works well on projects with very high floors.

#### s15｜当建筑层高越高、墙厚越厚时，螺杆的套管越容易破损，导致螺杆无法顺利拆除，后期需要切割，浪费大量人力物力。

1. **较难｜完整表达**：As floor heights and wall thicknesses increase, tie rod sleeves become more susceptible to damage, preventing smooth rod removal and requiring subsequent cutting, which consumes considerable labor and materials.
2. **适中｜现场推荐**：With higher floors and thicker walls, tie rod sleeves are more likely to break, leaving rods stuck and requiring extra cutting work.
3. **简易｜应急开口**：Higher floors and thicker walls can damage the sleeves and leave rods stuck, which means more cutting work.

#### s16｜一次性拉片没有这个问题，因为拉片本来就要留在墙内，无论墙多厚都不会影响拉片体系的拆模。

1. **较难｜完整表达**：Single-use flat ties avoid this problem entirely because they are designed to remain inside the wall, so wall thickness does not interfere with formwork removal.
2. **适中｜现场推荐**：Our single-use flat ties remain in the wall, so wall thickness does not affect formwork removal.
3. **简易｜应急开口**：The ties stay in the wall, so wall thickness does not affect removal.

#### s17｜去年，我司珠海横琴万象世界项目的标准层层高为4.9米。

1. **较难｜完整表达**：Last year, our MixC World project in Hengqin, Zhuhai, had a standard floor-to-floor height of 4.9 meters.
2. **适中｜现场推荐**：At our MixC World project in Hengqin, Zhuhai, the standard floor height was 4.9 meters.
3. **简易｜应急开口**：The standard floors at this Zhuhai project were 4.9 meters high.

#### s18｜该项目实现全国首个铝模超层高全拉片体系“55标准”，评分96%，广受客户好评。

1. **较难｜完整表达**：The project achieved China’s first full flat tie aluminum formwork system for exceptionally high story heights under the “55 standard,” earning a score of 96% and widespread praise from the client.
2. **适中｜现场推荐**：It was China’s first full flat tie system of its kind under the “55 standard,” with a score of 96% and high praise from the client.
3. **简易｜应急开口**：It met the “55 standard,” scored 96% and was highly praised by the client.

#### s19｜我集团生产概况就介绍到这里，接下来我们将参观配套教育体系。

1. **较难｜完整表达**：That concludes this overview of our group’s production; next, we will visit our supporting education and training system.
2. **适中｜现场推荐**：That concludes the production overview, and next we will visit our education and training facilities.
3. **简易｜应急开口**：Next, we will visit our training facilities.

### 地下室样板间

#### s20｜在我们前方看到的是晟通研发的第一代地下室项目。

1. **较难｜完整表达**：Ahead of you is the first-generation basement formwork project independently developed by SNTO.
2. **适中｜现场推荐**：Ahead of you is SNTO’s first-generation basement formwork system.
3. **简易｜应急开口**：This is SNTO’s first-generation basement system.

#### s21｜地下室铝模是行业难题，晟通经过五年探索，推出了第一代“铝行者”地下室体系。

1. **较难｜完整表达**：Aluminum formwork for basements has long been an industry challenge, and after five years of exploration, SNTO launched its first-generation “Xingzhe” basement system.
2. **适中｜现场推荐**：Basement aluminum formwork is technically challenging, so SNTO spent five years developing the first-generation “Xingzhe” system.
3. **简易｜应急开口**：After five years of development, SNTO launched the “Xingzhe” basement system.

#### s22｜第一，标准化设计，少规格，高周转。

1. **较难｜完整表达**：First, its standardized design minimizes the number of panel specifications while maximizing reuse.
2. **适中｜现场推荐**：First, the standardized design uses fewer specifications and allows high reuse.
3. **简易｜应急开口**：First, fewer panel types make the system easier to reuse.

#### s23｜铝行者地下室体系只有86种规格，墙、柱、梁、板模板通用，逻辑简单，安装安全高效，周转率高。

1. **较难｜完整表达**：The Xingzhe basement system uses only 86 specifications, with interchangeable panels for walls, columns, beams and slabs, creating a straightforward system that supports safe, efficient installation and a high reuse rate.
2. **适中｜现场推荐**：It has only 86 specifications, and the same panels can be used for walls, columns, beams and slabs, making installation simple, safe and efficient.
3. **简易｜应急开口**：Only 86 panel specifications are needed, and walls, columns, beams and slabs can share panels.

#### s24｜第二，盘扣单顶安全、高效、便捷，它将传统盘扣支撑与铝模独立支撑结合在一起。

1. **较难｜完整表达**：Second, the ringlock single-prop support system is safe, efficient and convenient, combining conventional ringlock support with independent aluminum formwork props.
2. **适中｜现场推荐**：Second, the ringlock single-prop system combines traditional ringlock support with independent aluminum formwork props.
3. **简易｜应急开口**：Second, this support system combines ringlock support with individual aluminum props.

#### s25｜该体系采用两道水平杆，整体稳定性好，降低了垮塌风险。

1. **较难｜完整表达**：By incorporating two horizontal ledgers, the system achieves excellent overall stability and reduces the risk of structural collapse.
2. **适中｜现场推荐**：Two horizontal ledgers improve overall stability and reduce the risk of collapse.
3. **简易｜应急开口**：Two horizontal bars make the structure more stable.

#### s26｜第三，拉片体系无孔洞、防渗水，全面采用带有止水片结构的止水拉片，能有效阻挡压力水。

1. **较难｜完整表达**：Third, the hole-free flat tie system helps prevent seepage through the comprehensive use of water-stop flat ties fitted with water-stop plates, effectively resisting pressurized water.
2. **适中｜现场推荐**：Third, water-stop flat ties with water-stop plates leave no holes and help block pressurized water.
3. **简易｜应急开口**：Third, special water-stop ties leave no holes and help prevent water seepage.

#### s27｜合理的拉片布局和加固设计，可将垂直度和平整度偏差控制在5毫米以内。

1. **较难｜完整表达**：Through a carefully engineered tie layout and reinforcement design, deviations in verticality and surface flatness can be controlled within five millimeters.
2. **适中｜现场推荐**：The tie layout and reinforcement design keep verticality and flatness deviations within 5 millimeters.
3. **简易｜应急开口**：The design keeps verticality and flatness within 5 millimeters.

### 德国派利（PERI）

#### s28｜这是从德国派利引进的两套模板体系：轻质聚合物模板系统和派利铝模板体系，目前应用于拉丁美洲、非洲和中东等地区的重复性经济适用房项目。

1. **较难｜完整表达**：These two formwork systems were introduced from PERI of Germany—the lightweight polymer formwork system and the PERI aluminum formwork system—and are currently used for standardized affordable housing projects with repeated layouts across Latin America, Africa and the Middle East.
2. **适中｜现场推荐**：These are PERI’s lightweight polymer and aluminum formwork systems, used in standardized affordable housing projects in Latin America, Africa and the Middle East.
3. **简易｜应急开口**：These two PERI systems are used for affordable housing in Latin America, Africa and the Middle East.

#### s29｜为了持续研发和改进，我们一直与全球同行业优秀伙伴合作，目前正在研究第三代模板系统：第一代是螺杆，第二代是拉片。

1. **较难｜完整表达**：To sustain research and continuous improvement, we collaborate with leading partners across the global industry and are now developing a third-generation formwork system, following the first-generation tie rod system and the second-generation flat tie system.
2. **适中｜现场推荐**：We work with leading global partners to keep improving, and we are developing a third-generation system after the tie rod and flat tie generations.
3. **简易｜应急开口**：We are now developing the third generation, after tie rods and flat ties.

#### s30｜晟通以追求卓越、开放包容、精诚合作的心态，与世界知名模架企业加强合作共研，整合资源、打造优势，致力于推动模架行业发展与社会进步。

1. **较难｜完整表达**：With a commitment to excellence, openness and sincere collaboration, SNTO works closely with world-renowned formwork and scaffolding companies on joint research, integrating resources and complementary strengths to advance both the industry and society.
2. **适中｜现场推荐**：SNTO works openly with leading global formwork companies, combining resources and strengths to support industry development.
3. **简易｜应急开口**：SNTO works with leading global partners to improve formwork technology.

### 无C槽体系样板间

#### s31｜2020年，为打造安装更高效的铝模体系，我们CEO提出了无C槽体系的设计理念，历经四年研发，无C槽体系应运而生。

1. **较难｜完整表达**：In 2020, with the aim of creating a more efficient aluminum formwork system, our CEO proposed the C-channel-free concept, which became a reality after four years of dedicated research and development.
2. **适中｜现场推荐**：Our CEO proposed the C-channel-free system in 2020 to improve installation efficiency, and it was developed over four years.
3. **简易｜应急开口**：We began developing this system in 2020 and completed it after four years.

#### s32｜第一，成型质量卓越，杜绝了C槽外翻的质量顽疾。

1. **较难｜完整表达**：First, it delivers outstanding forming quality by eliminating the persistent defect of C-channel flaring.
2. **适中｜现场推荐**：First, it improves concrete finish quality and prevents C-channel flaring.
3. **简易｜应急开口**：First, it prevents C-channel flaring and improves quality.

#### s33｜混凝土成型面的垂直度和平整度稳定在4毫米以内，开间尺寸也能得到有效控制。

1. **较难｜完整表达**：The verticality and flatness of the finished concrete surface remain consistently within four millimeters, while bay dimensions are also effectively controlled.
2. **适中｜现场推荐**：It keeps concrete verticality and flatness within 4 millimeters and controls bay dimensions.
3. **简易｜应急开口**：Concrete flatness and verticality stay within 4 millimeters.

#### s34｜第二，安装效率实现突破，改变了传统楼面铝梁需要多人操作的方法，合模过程顺畅，避免了安装卡顿。

1. **较难｜完整表达**：Second, it represents a breakthrough in installation efficiency by replacing the traditional method requiring several workers to handle slab beams, allowing panels to close smoothly without jamming.
2. **适中｜现场推荐**：Second, fewer workers are needed for slab beams, and the panels close smoothly without jamming.
3. **简易｜应急开口**：Second, installation is faster, smoother and needs fewer workers.

#### s35｜施工效率突破40平方米／工，即每个工日可完成40平方米以上。

1. **较难｜完整表达**：Construction productivity now exceeds 40 square meters per worker-day, meaning that one worker can complete more than 40 square meters in a single working day.
2. **适中｜现场推荐**：Installation efficiency exceeds 40 square meters per worker per day.
3. **简易｜应急开口**：One worker can install more than 40 square meters per day.

#### s36｜第三，施工安全稳定，首创简支梁承力体系，替代传统悬挑支承模式，模板系统抗变形能力提升30%。

1. **较难｜完整表达**：Third, it provides safer and more stable construction through an original simply supported beam system that replaces conventional cantilever support and increases the formwork system’s deformation resistance by 30 percent.
2. **适中｜现场推荐**：Third, our simply supported beam system replaces cantilever support, improving stability and increasing deformation resistance by 30 percent.
3. **简易｜应急开口**：Third, the new beam system improves safety and increases deformation resistance by 30 percent.

#### s37｜通过专用模板实现楼面模板的自平衡安装，降低了工人长期在高空托举模板的风险。

1. **较难｜完整表达**：Specially designed panels enable self-balancing installation of slab formwork, reducing the risks associated with workers holding panels overhead for prolonged periods.
2. **适中｜现场推荐**：Special panels allow self-balancing slab installation and reduce the risk of workers holding panels overhead.
3. **简易｜应急开口**：The panels can balance themselves, so workers do not need to hold them overhead for long.

#### s38｜整个铝模车间的介绍就到这里，接下来请随我一同上车前往展厅参观，各位贵宾这边请。

1. **较难｜完整表达**：That concludes our tour of the aluminum formwork workshop; please now follow me to the shuttle for our visit to the exhibition hall. This way, please.
2. **适中｜现场推荐**：That concludes the workshop tour, and please follow me to the shuttle to the exhibition hall.
3. **简易｜应急开口**：Please follow me to the shuttle. This way, please.

## 关键词汇

### 基础术语

| ID | 中文 | English |
| --- | --- | --- |
| v01 | 铝模板 | aluminum formwork |
| v02 | 木模 | timber formwork |
| v03 | 竹模 | bamboo formwork |
| v04 | 钢模 | steel formwork |
| v05 | 塑模 | plastic formwork |

### 体系与部件

| ID | 中文 | English |
| --- | --- | --- |
| v06 | 拉片体系 | flat tie system |
| v07 | 螺杆体系 | tie rod system |
| v08 | 方通 | square tubes |
| v09 | 背楞 | walers |
| v10 | 双钢管焊接背楞 | walers made from welded double steel tubes |
| v11 | 销钉 | pins |
| v12 | 一次性拉片 | single-use flat ties |

### 施工与质量

| ID | 中文 | English |
| --- | --- | --- |
| v13 | 拆模 | formwork removal |
| v14 | 成型质量 | concrete finish quality |
| v15 | 墙厚 | wall thickness |
| v16 | 螺杆孔 | tie-rod holes |
| v17 | 堵洞 | hole patching |
| v18 | 渗水隐患 | risk of water leakage |
| v19 | 层高 | floor-to-floor height |
| v20 | 超层高项目 | projects with exceptionally high floor-to-floor heights |
| v21 | 标准层 | standard floor |
| v29 | 垂直度和平整度 | verticality and flatness |
| v40 | 工日 | worker-day |

### 地下室

| ID | 中文 | English |
| --- | --- | --- |
| v22 | 地下室体系 | basement formwork system |
| v23 | 少规格，高周转 | fewer specifications and a high reuse rate |
| v24 | 盘扣单顶 | ringlock single-prop support system |
| v25 | 水平杆 | horizontal ledgers |
| v26 | 止水拉片 | water-stop flat ties |
| v27 | 止水片 | water-stop plates |
| v28 | 压力水 | pressurized water |

### PERI

| ID | 中文 | English |
| --- | --- | --- |
| v30 | 轻质聚合物模板 | lightweight polymer formwork |
| v31 | 经济适用房 | affordable housing |

### 无C槽

| ID | 中文 | English |
| --- | --- | --- |
| v32 | 无C槽体系 | C-channel-free system |
| v33 | C槽外翻 | C-channel flaring |
| v34 | 开间尺寸 | bay dimensions |
| v35 | 合模 | panel closing |
| v36 | 简支梁承力体系 | simply supported beam system |
| v37 | 悬挑支承模式 | cantilever support system |
| v38 | 抗变形能力 | deformation resistance |
| v39 | 自平衡安装 | self-balancing installation |

## 简短变更记录

> 飞书中只保留最近 5 条记录；新增第 6 条时删除最旧条，完整历史以 Git 提交为准。

- 2026-12-07：初始化 PWA、38 个三版英文句子、40 个术语、AI 交接约束和自动发布配置。
