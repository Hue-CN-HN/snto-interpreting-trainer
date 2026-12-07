export type SectionId = 'showroom' | 'basement' | 'peri' | 'cfree'

export interface SentenceCard {
  id: string
  section: SectionId
  zh: string
  en: [string, string, string]
}

export interface VocabularyCard {
  id: string
  zh: string
  en: string
  group: string
}

export const sections: { id: SectionId; name: string; shortName: string }[] = [
  { id: 'showroom', name: '样板间', shortName: '样板间' },
  { id: 'basement', name: '地下室样板间', shortName: '地下室' },
  { id: 'peri', name: '德国派利（PERI）', shortName: 'PERI' },
  { id: 'cfree', name: '无C槽体系样板间', shortName: '无C槽' },
]

export const sentences: SentenceCard[] = [
  {
    id: 's01', section: 'showroom',
    zh: '众所周知，通讯技术已经进入5G时代，我们的模板也经历了五代发展：木模、竹模、钢模、塑模，再到现在的第五代铝模。',
    en: [
      'As we all know, communications technology has entered the 5G era, and formwork has similarly evolved through five generations: timber, bamboo, steel, plastic, and now aluminum as the fifth generation.',
      'Communications has entered the 5G era, and formwork has also evolved from timber, bamboo, steel and plastic to today’s fifth generation: aluminum formwork.',
      'Formwork has evolved from timber, bamboo, steel and plastic to today’s aluminum formwork.',
    ],
  },
  {
    id: 's02', section: 'showroom',
    zh: '目前市场上有两种体系：一种是我集团的拉片体系，另一种是传统螺杆体系；螺杆体系只是沿用传统木模的加固方式，而拉片体系能更充分地发挥铝材的优势。',
    en: [
      'There are two main systems on the market: our group’s flat tie system and the traditional tie rod system; the latter simply follows the reinforcement method used for conventional timber formwork, whereas the flat tie system makes much better use of aluminum’s properties.',
      'There are two main systems on the market: our flat tie system and the traditional tie rod system. The flat tie system makes better use of the advantages of aluminum.',
      'The two main systems are our flat tie system and the traditional tie rod system. Our system makes better use of aluminum.',
    ],
  },
  {
    id: 's03', section: 'showroom',
    zh: '现在各位看到的整个园区成品板都来自我集团的拉片体系，与螺杆体系相比，它主要有四个方面的优势。',
    en: [
      'All the finished panels you can see around the facility come from our group’s flat tie system, which offers four major advantages over the conventional tie rod system.',
      'The finished panels around the facility all use our flat tie system, which has four main advantages over the tie rod system.',
      'Our flat tie system has four main advantages over the tie rod system.',
    ],
  },
  {
    id: 's04', section: 'showroom',
    zh: '第一，铁件重量轻，安装简单，劳动强度低。',
    en: [
      'First, the steel components are significantly lighter, which simplifies installation and substantially reduces the physical workload.',
      'First, the steel components are lighter, making installation easier and reducing the workload.',
      'First, it uses lighter steel parts, so installation is easier.',
    ],
  },
  {
    id: 's05', section: 'showroom',
    zh: '我们拉片体系的方通布置是“内二外三”，而螺杆体系使用双钢管焊接而成的背楞，一般为“内四外五”。',
    en: [
      'In our flat tie system, the square tubes are arranged in a “two inside, three outside” configuration, whereas the tie rod system typically uses walers made from welded double steel tubes in a “four inside, five outside” configuration.',
      'Our system uses two internal and three external square tubes, while the tie rod system normally uses four internal and five external walers made from double steel tubes.',
      'Our system uses fewer steel support tubes: two inside and three outside, compared with four inside and five outside.',
    ],
  },
  {
    id: 's06', section: 'showroom',
    zh: '仅方通与背楞的重量差距，就使拉片体系比螺杆体系轻约15吨；这些钢材原本需要由工人不断安装、拆除并传递到30层，劳动强度的差别非常明显。',
    en: [
      'The difference between the square tubes and the walers alone makes the flat tie system approximately 15 tons lighter; otherwise, that steel would have to be repeatedly installed, removed and manually carried up 30 floors, creating a clearly heavier workload.',
      'Our system is about 15 tons lighter, and this steel would otherwise need to be installed, removed and carried up 30 floors by hand.',
      'Our system is about 15 tons lighter, which greatly reduces manual work on a 30-storey project.',
    ],
  },
  {
    id: 's07', section: 'showroom',
    zh: '第二，调校方便，成型质量好。',
    en: [
      'Second, the system requires much less adjustment and delivers a consistently higher-quality concrete finish.',
      'Second, it is easier to adjust and provides better concrete finish quality.',
      'Second, adjustment is easier and the concrete finish is better.',
    ],
  },
  {
    id: 's08', section: 'showroom',
    zh: '螺杆体系通过拧紧螺母来加固墙体，每个螺母的松紧程度并不一致，这会导致墙厚不一致，影响后期成型质量。',
    en: [
      'In the tie rod system, walls are reinforced by tightening nuts, and variations in tightness from one nut to another can produce inconsistent wall thickness and compromise the final concrete finish.',
      'The tie rod system relies on tightening nuts, and uneven tightening can lead to inconsistent wall thickness and affect the final quality.',
      'Unevenly tightened nuts can cause uneven wall thickness and affect concrete quality.',
    ],
  },
  {
    id: 's09', section: 'showroom',
    zh: '我们的拉片长度根据墙厚定制，当拉片与铝模板通过销钉连接紧固之后，墙厚也随之固定。',
    en: [
      'Our flat ties are custom-manufactured to match the specified wall thickness, so once the ties and aluminum panels are securely locked together with pins, the wall thickness is fixed.',
      'Our flat ties are made to match the wall thickness, and locking the ties and panels with pins fixes the wall thickness.',
      'The flat ties match the wall thickness, so the pins lock everything at the correct thickness.',
    ],
  },
  {
    id: 's10', section: 'showroom',
    zh: '这减少了大量调校工作，也使后期成型质量更容易控制。',
    en: [
      'This eliminates a substantial amount of adjustment work and makes the quality of the finished concrete considerably easier to control.',
      'This reduces adjustment work and makes the final concrete quality easier to control.',
      'This means less adjustment and more consistent concrete quality.',
    ],
  },
  {
    id: 's11', section: 'showroom',
    zh: '第三，无需堵洞，无渗水隐患。',
    en: [
      'Third, there is no need to patch tie-rod holes, and the associated risk of water seepage is eliminated.',
      'Third, no hole patching is required, and there is no leakage risk from tie-rod holes.',
      'Third, there are no tie-rod holes to patch and no related leakage risk.',
    ],
  },
  {
    id: 's12', section: 'showroom',
    zh: '螺杆体系拆模后会在墙上留下大量螺杆孔，这些孔需要后期专门封堵，如果没有堵好就会有渗水隐患。',
    en: [
      'After formwork removal, the tie rod system leaves numerous holes in the wall that must subsequently be sealed, and inadequate patching can create a risk of water leakage.',
      'The tie rod system leaves many holes after formwork removal, and poor patching can lead to water leakage.',
      'Tie-rod holes must be patched after removal, or water may leak through them.',
    ],
  },
  {
    id: 's13', section: 'showroom',
    zh: '拉片体系拆模后，拉片本身存留在墙身内部，不会留下孔洞，既降低了渗水风险，也节省了堵洞成本。',
    en: [
      'With the flat tie system, the ties remain embedded within the wall after formwork removal, leaving no holes, reducing the risk of seepage and eliminating the cost of patching.',
      'Our flat ties remain inside the wall, so no holes are left, reducing leakage risk and saving patching costs.',
      'The ties stay in the wall, leaving no holes and no patching work.',
    ],
  },
  {
    id: 's14', section: 'showroom',
    zh: '第四，适用于超层高项目。',
    en: [
      'Fourth, the system is particularly well suited to projects with exceptionally high floor-to-floor heights.',
      'Fourth, it is suitable for projects with exceptionally high floor-to-floor heights.',
      'Fourth, it works well on projects with very high floors.',
    ],
  },
  {
    id: 's15', section: 'showroom',
    zh: '当建筑层高越高、墙厚越厚时，螺杆的套管越容易破损，导致螺杆无法顺利拆除，后期需要切割，浪费大量人力物力。',
    en: [
      'As floor heights and wall thicknesses increase, tie rod sleeves become more susceptible to damage, preventing smooth rod removal and requiring subsequent cutting, which consumes considerable labor and materials.',
      'With higher floors and thicker walls, tie rod sleeves are more likely to break, leaving rods stuck and requiring extra cutting work.',
      'Higher floors and thicker walls can damage the sleeves and leave rods stuck, which means more cutting work.',
    ],
  },
  {
    id: 's16', section: 'showroom',
    zh: '一次性拉片没有这个问题，因为拉片本来就要留在墙内，无论墙多厚都不会影响拉片体系的拆模。',
    en: [
      'Single-use flat ties avoid this problem entirely because they are designed to remain inside the wall, so wall thickness does not interfere with formwork removal.',
      'Our single-use flat ties remain in the wall, so wall thickness does not affect formwork removal.',
      'The ties stay in the wall, so wall thickness does not affect removal.',
    ],
  },
  {
    id: 's17', section: 'showroom',
    zh: '去年，我司珠海横琴万象世界项目的标准层层高为4.9米。',
    en: [
      'Last year, our MixC World project in Hengqin, Zhuhai, had a standard floor-to-floor height of 4.9 meters.',
      'At our MixC World project in Hengqin, Zhuhai, the standard floor height was 4.9 meters.',
      'The standard floors at this Zhuhai project were 4.9 meters high.',
    ],
  },
  {
    id: 's18', section: 'showroom',
    zh: '该项目实现全国首个铝模超层高全拉片体系“55标准”，评分96%，广受客户好评。',
    en: [
      'The project achieved China’s first full flat tie aluminum formwork system for exceptionally high story heights under the “55 standard,” earning a score of 96% and widespread praise from the client.',
      'It was China’s first full flat tie system of its kind under the “55 standard,” with a score of 96% and high praise from the client.',
      'It met the “55 standard,” scored 96% and was highly praised by the client.',
    ],
  },
  {
    id: 's19', section: 'showroom',
    zh: '我集团生产概况就介绍到这里，接下来我们将参观配套教育体系。',
    en: [
      'That concludes this overview of our group’s production; next, we will visit our supporting education and training system.',
      'That concludes the production overview, and next we will visit our education and training facilities.',
      'Next, we will visit our training facilities.',
    ],
  },
  {
    id: 's20', section: 'basement',
    zh: '在我们前方看到的是晟通研发的第一代地下室项目。',
    en: [
      'Ahead of you is the first-generation basement formwork project independently developed by SNTO.',
      'Ahead of you is SNTO’s first-generation basement formwork system.',
      'This is SNTO’s first-generation basement system.',
    ],
  },
  {
    id: 's21', section: 'basement',
    zh: '地下室铝模是行业难题，晟通经过五年探索，推出了第一代“铝行者”地下室体系。',
    en: [
      'Aluminum formwork for basements has long been an industry challenge, and after five years of exploration, SNTO launched its first-generation “Xingzhe” basement system.',
      'Basement aluminum formwork is technically challenging, so SNTO spent five years developing the first-generation “Xingzhe” system.',
      'After five years of development, SNTO launched the “Xingzhe” basement system.',
    ],
  },
  {
    id: 's22', section: 'basement',
    zh: '第一，标准化设计，少规格，高周转。',
    en: [
      'First, its standardized design minimizes the number of panel specifications while maximizing reuse.',
      'First, the standardized design uses fewer specifications and allows high reuse.',
      'First, fewer panel types make the system easier to reuse.',
    ],
  },
  {
    id: 's23', section: 'basement',
    zh: '铝行者地下室体系只有86种规格，墙、柱、梁、板模板通用，逻辑简单，安装安全高效，周转率高。',
    en: [
      'The Xingzhe basement system uses only 86 specifications, with interchangeable panels for walls, columns, beams and slabs, creating a straightforward system that supports safe, efficient installation and a high reuse rate.',
      'It has only 86 specifications, and the same panels can be used for walls, columns, beams and slabs, making installation simple, safe and efficient.',
      'Only 86 panel specifications are needed, and walls, columns, beams and slabs can share panels.',
    ],
  },
  {
    id: 's24', section: 'basement',
    zh: '第二，盘扣单顶安全、高效、便捷，它将传统盘扣支撑与铝模独立支撑结合在一起。',
    en: [
      'Second, the ringlock single-prop support system is safe, efficient and convenient, combining conventional ringlock support with independent aluminum formwork props.',
      'Second, the ringlock single-prop system combines traditional ringlock support with independent aluminum formwork props.',
      'Second, this support system combines ringlock support with individual aluminum props.',
    ],
  },
  {
    id: 's25', section: 'basement',
    zh: '该体系采用两道水平杆，整体稳定性好，降低了垮塌风险。',
    en: [
      'By incorporating two horizontal ledgers, the system achieves excellent overall stability and reduces the risk of structural collapse.',
      'Two horizontal ledgers improve overall stability and reduce the risk of collapse.',
      'Two horizontal bars make the structure more stable.',
    ],
  },
  {
    id: 's26', section: 'basement',
    zh: '第三，拉片体系无孔洞、防渗水，全面采用带有止水片结构的止水拉片，能有效阻挡压力水。',
    en: [
      'Third, the hole-free flat tie system helps prevent seepage through the comprehensive use of water-stop flat ties fitted with water-stop plates, effectively resisting pressurized water.',
      'Third, water-stop flat ties with water-stop plates leave no holes and help block pressurized water.',
      'Third, special water-stop ties leave no holes and help prevent water seepage.',
    ],
  },
  {
    id: 's27', section: 'basement',
    zh: '合理的拉片布局和加固设计，可将垂直度和平整度偏差控制在5毫米以内。',
    en: [
      'Through a carefully engineered tie layout and reinforcement design, deviations in verticality and surface flatness can be controlled within five millimeters.',
      'The tie layout and reinforcement design keep verticality and flatness deviations within 5 millimeters.',
      'The design keeps verticality and flatness within 5 millimeters.',
    ],
  },
  {
    id: 's28', section: 'peri',
    zh: '这是从德国派利引进的两套模板体系：轻质聚合物模板系统和派利铝模板体系，目前应用于拉丁美洲、非洲和中东等地区的重复性经济适用房项目。',
    en: [
      'These two formwork systems were introduced from PERI of Germany—the lightweight polymer formwork system and the PERI aluminum formwork system—and are currently used for standardized affordable housing projects with repeated layouts across Latin America, Africa and the Middle East.',
      'These are PERI’s lightweight polymer and aluminum formwork systems, used in standardized affordable housing projects in Latin America, Africa and the Middle East.',
      'These two PERI systems are used for affordable housing in Latin America, Africa and the Middle East.',
    ],
  },
  {
    id: 's29', section: 'peri',
    zh: '为了持续研发和改进，我们一直与全球同行业优秀伙伴合作，目前正在研究第三代模板系统：第一代是螺杆，第二代是拉片。',
    en: [
      'To sustain research and continuous improvement, we collaborate with leading partners across the global industry and are now developing a third-generation formwork system, following the first-generation tie rod system and the second-generation flat tie system.',
      'We work with leading global partners to keep improving, and we are developing a third-generation system after the tie rod and flat tie generations.',
      'We are now developing the third generation, after tie rods and flat ties.',
    ],
  },
  {
    id: 's30', section: 'peri',
    zh: '晟通以追求卓越、开放包容、精诚合作的心态，与世界知名模架企业加强合作共研，整合资源、打造优势，致力于推动模架行业发展与社会进步。',
    en: [
      'With a commitment to excellence, openness and sincere collaboration, SNTO works closely with world-renowned formwork and scaffolding companies on joint research, integrating resources and complementary strengths to advance both the industry and society.',
      'SNTO works openly with leading global formwork companies, combining resources and strengths to support industry development.',
      'SNTO works with leading global partners to improve formwork technology.',
    ],
  },
  {
    id: 's31', section: 'cfree',
    zh: '2020年，为打造安装更高效的铝模体系，我们CEO提出了无C槽体系的设计理念，历经四年研发，无C槽体系应运而生。',
    en: [
      'In 2020, with the aim of creating a more efficient aluminum formwork system, our CEO proposed the C-channel-free concept, which became a reality after four years of dedicated research and development.',
      'Our CEO proposed the C-channel-free system in 2020 to improve installation efficiency, and it was developed over four years.',
      'We began developing this system in 2020 and completed it after four years.',
    ],
  },
  {
    id: 's32', section: 'cfree',
    zh: '第一，成型质量卓越，杜绝了C槽外翻的质量顽疾。',
    en: [
      'First, it delivers outstanding forming quality by eliminating the persistent defect of C-channel flaring.',
      'First, it improves concrete finish quality and prevents C-channel flaring.',
      'First, it prevents C-channel flaring and improves quality.',
    ],
  },
  {
    id: 's33', section: 'cfree',
    zh: '混凝土成型面的垂直度和平整度稳定在4毫米以内，开间尺寸也能得到有效控制。',
    en: [
      'The verticality and flatness of the finished concrete surface remain consistently within four millimeters, while bay dimensions are also effectively controlled.',
      'It keeps concrete verticality and flatness within 4 millimeters and controls bay dimensions.',
      'Concrete flatness and verticality stay within 4 millimeters.',
    ],
  },
  {
    id: 's34', section: 'cfree',
    zh: '第二，安装效率实现突破，改变了传统楼面铝梁需要多人操作的方法，合模过程顺畅，避免了安装卡顿。',
    en: [
      'Second, it represents a breakthrough in installation efficiency by replacing the traditional method requiring several workers to handle slab beams, allowing panels to close smoothly without jamming.',
      'Second, fewer workers are needed for slab beams, and the panels close smoothly without jamming.',
      'Second, installation is faster, smoother and needs fewer workers.',
    ],
  },
  {
    id: 's35', section: 'cfree',
    zh: '施工效率突破40平方米／工，即每个工日可完成40平方米以上。',
    en: [
      'Construction productivity now exceeds 40 square meters per worker-day, meaning that one worker can complete more than 40 square meters in a single working day.',
      'Installation efficiency exceeds 40 square meters per worker per day.',
      'One worker can install more than 40 square meters per day.',
    ],
  },
  {
    id: 's36', section: 'cfree',
    zh: '第三，施工安全稳定，首创简支梁承力体系，替代传统悬挑支承模式，模板系统抗变形能力提升30%。',
    en: [
      'Third, it provides safer and more stable construction through an original simply supported beam system that replaces conventional cantilever support and increases the formwork system’s deformation resistance by 30 percent.',
      'Third, our simply supported beam system replaces cantilever support, improving stability and increasing deformation resistance by 30 percent.',
      'Third, the new beam system improves safety and increases deformation resistance by 30 percent.',
    ],
  },
  {
    id: 's37', section: 'cfree',
    zh: '通过专用模板实现楼面模板的自平衡安装，降低了工人长期在高空托举模板的风险。',
    en: [
      'Specially designed panels enable self-balancing installation of slab formwork, reducing the risks associated with workers holding panels overhead for prolonged periods.',
      'Special panels allow self-balancing slab installation and reduce the risk of workers holding panels overhead.',
      'The panels can balance themselves, so workers do not need to hold them overhead for long.',
    ],
  },
  {
    id: 's38', section: 'cfree',
    zh: '整个铝模车间的介绍就到这里，接下来请随我一同上车前往展厅参观，各位贵宾这边请。',
    en: [
      'That concludes our tour of the aluminum formwork workshop; please now follow me to the shuttle for our visit to the exhibition hall. This way, please.',
      'That concludes the workshop tour, and please follow me to the shuttle to the exhibition hall.',
      'Please follow me to the shuttle. This way, please.',
    ],
  },
]

export const vocabulary: VocabularyCard[] = [
  { id: 'v01', zh: '铝模板', en: 'aluminum formwork', group: '基础术语' },
  { id: 'v02', zh: '木模', en: 'timber formwork', group: '基础术语' },
  { id: 'v03', zh: '竹模', en: 'bamboo formwork', group: '基础术语' },
  { id: 'v04', zh: '钢模', en: 'steel formwork', group: '基础术语' },
  { id: 'v05', zh: '塑模', en: 'plastic formwork', group: '基础术语' },
  { id: 'v06', zh: '拉片体系', en: 'flat tie system', group: '体系与部件' },
  { id: 'v07', zh: '螺杆体系', en: 'tie rod system', group: '体系与部件' },
  { id: 'v08', zh: '方通', en: 'square tubes', group: '体系与部件' },
  { id: 'v09', zh: '背楞', en: 'walers', group: '体系与部件' },
  { id: 'v10', zh: '双钢管焊接背楞', en: 'walers made from welded double steel tubes', group: '体系与部件' },
  { id: 'v11', zh: '销钉', en: 'pins', group: '体系与部件' },
  { id: 'v12', zh: '一次性拉片', en: 'single-use flat ties', group: '体系与部件' },
  { id: 'v13', zh: '拆模', en: 'formwork removal', group: '施工与质量' },
  { id: 'v14', zh: '成型质量', en: 'concrete finish quality', group: '施工与质量' },
  { id: 'v15', zh: '墙厚', en: 'wall thickness', group: '施工与质量' },
  { id: 'v16', zh: '螺杆孔', en: 'tie-rod holes', group: '施工与质量' },
  { id: 'v17', zh: '堵洞', en: 'hole patching', group: '施工与质量' },
  { id: 'v18', zh: '渗水隐患', en: 'risk of water leakage', group: '施工与质量' },
  { id: 'v19', zh: '层高', en: 'floor-to-floor height', group: '施工与质量' },
  { id: 'v20', zh: '超层高项目', en: 'projects with exceptionally high floor-to-floor heights', group: '施工与质量' },
  { id: 'v21', zh: '标准层', en: 'standard floor', group: '施工与质量' },
  { id: 'v22', zh: '地下室体系', en: 'basement formwork system', group: '地下室' },
  { id: 'v23', zh: '少规格，高周转', en: 'fewer specifications and a high reuse rate', group: '地下室' },
  { id: 'v24', zh: '盘扣单顶', en: 'ringlock single-prop support system', group: '地下室' },
  { id: 'v25', zh: '水平杆', en: 'horizontal ledgers', group: '地下室' },
  { id: 'v26', zh: '止水拉片', en: 'water-stop flat ties', group: '地下室' },
  { id: 'v27', zh: '止水片', en: 'water-stop plates', group: '地下室' },
  { id: 'v28', zh: '压力水', en: 'pressurized water', group: '地下室' },
  { id: 'v29', zh: '垂直度和平整度', en: 'verticality and flatness', group: '施工与质量' },
  { id: 'v30', zh: '轻质聚合物模板', en: 'lightweight polymer formwork', group: 'PERI' },
  { id: 'v31', zh: '经济适用房', en: 'affordable housing', group: 'PERI' },
  { id: 'v32', zh: '无C槽体系', en: 'C-channel-free system', group: '无C槽' },
  { id: 'v33', zh: 'C槽外翻', en: 'C-channel flaring', group: '无C槽' },
  { id: 'v34', zh: '开间尺寸', en: 'bay dimensions', group: '无C槽' },
  { id: 'v35', zh: '合模', en: 'panel closing', group: '无C槽' },
  { id: 'v36', zh: '简支梁承力体系', en: 'simply supported beam system', group: '无C槽' },
  { id: 'v37', zh: '悬挑支承模式', en: 'cantilever support system', group: '无C槽' },
  { id: 'v38', zh: '抗变形能力', en: 'deformation resistance', group: '无C槽' },
  { id: 'v39', zh: '自平衡安装', en: 'self-balancing installation', group: '无C槽' },
  { id: 'v40', zh: '工日', en: 'worker-day', group: '施工与质量' },
]
