import { pricing, yenFrom, type ServiceId } from "@/config/pricing";
import { commonFaqs as c } from "./common";
import type { ServiceContent } from "./types";

const r = pricing.roofWall;
const f = pricing.factory;

const solar: ServiceContent = {
  id: "solar",
  slug: "solar",
  name: "太陽光設備点検",
  short: "太陽光",
  icon: "solar",
  cardText: "パネルの温度異常や状態を確認",
  summary: "赤外線画像・可視光画像等を用いて、パネルの温度異常や状態確認を効率的に支援。",
  cta: "太陽光点検の料金を見る",
  heroImage: {
    src: "/images/drone-solar-panel-inspection.svg",
    alt: "太陽光パネルを点検するドローンのイメージイラスト",
  },
  metaDescription: `太陽光発電設備を、ドローンの赤外線・可視光撮影で点検。ホットスポット候補や汚れ・破損などの状態把握を支援し、位置を整理した報告書にまとめます。設備容量別の料金は${yenFrom(
    pricing.solar.tiers[0].from!,
  )}。東京・神奈川・埼玉・千葉・群馬・栃木・茨城で対応、見積無料。`,
  h1: "太陽光パネルのドローン点検・赤外線点検",
  heroLead:
    "広い太陽光発電所のパネルを、ドローンの赤外線・可視光撮影で効率よく確認します。温度異常の候補や汚れ・破損を画像で整理し、報告書にまとめます。",
  problemsTitle: "こんなお悩みはありませんか",
  problems: [
    "発電量が下がっている気がするが、原因の見当がつかない",
    "広い敷地を人が歩いて確認するのは時間がかかる",
    "パネルのホットスポットを確認したい",
    "点検費用の目安を、依頼前に知りたい",
    "草刈りや清掃のタイミングを判断する材料がほしい",
  ],
  explainTitle: "ドローンによる太陽光パネル点検とは",
  explain: [
    "ドローンに搭載した赤外線カメラと可視光カメラでパネルを上空から撮影し、温度の異常や外観の状態を確認する方法です。パネル1枚ずつを人が歩いて確認する方法に比べ、広い範囲を短時間で確認しやすい点が特長です。",
    "赤外線画像では、周囲より温度が高くなっている箇所（ホットスポット候補）を見つけやすくなります。可視光画像と合わせて見ることで、汚れ・破損・鳥の糞などの外観上の要因も整理できます。",
    "撮影した画像は、パネルの位置が分かるように整理して報告書にまとめます。異常が疑われる箇所をまとめて把握できるため、その後の詳細確認や保守の判断材料として活用できます。",
  ],
  checksTitle: "何を確認できるか",
  checksLead: "画像から確認できるのは「異常の候補」です。原因の特定や修理の要否は、必要に応じて電気的な測定等で確認します。",
  checks: [
    { label: "ホットスポット候補", text: "周囲より温度が高いセルやストリングの位置を、赤外線画像で確認します。" },
    { label: "温度異常", text: "パネルやストリング単位の温度差を確認し、異常が疑われる範囲を整理します。" },
    { label: "汚れ・鳥糞等", text: "可視光画像で、汚れ・落ち葉・鳥の糞など発電に影響しうる付着物を確認します。" },
    { label: "破損・外観", text: "ガラスの割れや変色、フレームの状態など、外観上の異常を確認します。" },
    { label: "位置の整理", text: "異常候補の位置を、設備の配置に合わせて整理します。" },
  ],
  comparison: [
    { item: "作業時間", conventional: "敷地を歩いて確認するため、規模が大きいほど時間がかかる", drone: "広い範囲を上空から短時間で撮影" },
    { item: "高所・足場の悪い場所", conventional: "傾斜地や架台上での作業が必要になる場合がある", drone: "人が立ち入りにくい場所も上空から確認" },
    { item: "異常の位置把握", conventional: "手作業での記録が中心", drone: "画像と位置を紐づけて整理" },
    { item: "記録・経年比較", conventional: "記録方法により差が出やすい", drone: "同条件で撮影し、写真として保存・比較" },
    { item: "費用", conventional: "人員・日数に応じて増える", drone: "規模に応じた明朗な料金（現場条件により異なります）" },
  ],
  comparisonNote: "現場の条件（敷地の形状、設備構成、気象条件など）により、効果や費用は異なります。",
  reportTitle: "報告書でお渡しする内容",
  reportLead: "撮影するだけでなく、状態が分かるように整理してお渡しします。",
  reportPoints: ["設備概要と撮影日・撮影条件", "全体図と撮影範囲", "赤外線画像・可視光画像（番号付き）", "ホットスポット候補・異常候補の位置と所見", "清掃・草刈り等の判断材料となるコメント"],
  priceNotes: [
    "表示は設備容量ごとの基本料金の目安です。",
    "設備の配置・敷地条件・撮影可能な時間帯により、正式料金は変わります。",
    "1MW以上の大規模設備は個別にお見積りします。",
  ],
  faqs: [
    {
      q: "太陽光パネルの赤外線点検では何が分かりますか？",
      a: "周囲より温度が高くなっている箇所（ホットスポット候補）や、ストリング単位の温度の違いが分かります。ただし、画像で分かるのは異常の「候補」です。原因の特定や故障の有無は、必要に応じて電気的な測定などで確認します。",
    },
    {
      q: "天候や時間帯の条件はありますか？",
      a: "赤外線での確認には、日射が十分にある晴れた日が適しています。雲や強風の日は、日程を調整することがあります。",
    },
    {
      q: "ホットスポットは必ず見つかりますか？",
      a: "異常がない設備では何も見つからないこともありますし、ホットスポットがあっても条件によっては画像に現れにくい場合もあります。「故障を必ず発見する」といった保証はできませんが、確認できた内容は報告書で整理します。",
    },
    { q: "点検にはどのくらい時間がかかりますか？", a: "設備の規模や配置、天候により異なります。撮影そのものは広範囲を短時間で行えるケースが多く、具体的な日数は、お見積り時にご案内します。" },
    c.periodic,
    c.area,
    c.free,
  ],
  guides: ["solar-panel-hot-spot", "solar-inspection-method", "solar-output-drop-causes", "solar-inspection-cost", "solar-infrared-inspection-conditions", "solar-panel-crack-check", "solar-inspection-frequency", "solar-after-storm-snow-check", "solar-panel-dirt-bird-check", "solar-grass-shade-check", "solar-cable-wiring-check", "solar-pcs-inverter-check", "solar-mounting-frame-rust-check", "solar-monitoring-data-check", "solar-lightning-damage-check", "solar-fence-security-check", "solar-panel-aging-degradation-check", "solar-insurance-claim-check", "solar-sale-transfer-inspection", "solar-warranty-expiry-inspection", "solar-drone-vs-visual-inspection", "solar-junction-box-check", "solar-foundation-concrete-check", "solar-site-drainage-erosion-check", "solar-small-animal-damage-check", "solar-before-typhoon-check", "solar-boundary-fence-outside-check", "solar-neighbor-shadow-check", "solar-pcs-placement-check", "solar-signboard-plate-check", "solar-mounting-bolt-loosening-check", "solar-panel-frame-corrosion-check", "solar-panel-array-misalignment-check", "solar-weed-shading-check", "solar-panel-edge-water-stain-check", "solar-access-road-gate-check", "solar-hail-damage-check", "solar-panel-row-gap-wind-check", "solar-cable-tray-check", "solar-equipment-area-check", "solar-panel-connector-area-check"],
  extraSections: [
    {
      id: "conditions",
      title: "点検に適した時期と条件",
      blocks: [
        { type: "p", text: "赤外線カメラでパネルの温度差を見るには、日射が十分にあることが前提になります。そのため、晴れた日の日中に撮影するのが基本です。" },
        {
          type: "ul",
          items: [
            "日射が十分にある晴れた日が適しています（曇りや薄曇りでは温度差が出にくくなります）。",
            "風が強い日は、機体の安定性と安全確保のため飛行を見合わせることがあります。",
            "草や影がパネルにかかっていると、温度や画像に影響します。事前の清掃・草刈りの状況も確認します。",
            "定期的に同じ条件で撮影すると、前回との比較がしやすくなります。",
          ],
        },
      ],
    },
  ],
};

const construction: ServiceContent = {
  id: "construction",
  slug: "construction",
  name: "建設現場撮影・点検",
  short: "建設現場",
  icon: "construction",
  cardText: "進捗記録・発注者報告用の定期撮影",
  summary: "定期的な空撮により、工程進捗・発注者報告・工事前後比較・竣工記録などに利用。",
  cta: "定期撮影の料金を見る",
  heroImage: {
    src: "/images/drone-construction-site-survey.svg",
    alt: "建設現場を上空から撮影するドローンのイメージイラスト",
  },
  metaDescription: `建設現場・工事現場のドローン撮影。同一地点・同一高度・同一方向からの定点撮影で、工程進捗の記録、発注者への報告、工事前後の比較、竣工記録に活用できます。単発${yenFrom(
    pricing.construction.types[0].from!,
  )}、定期撮影にも対応。撮影データは日付ごとに整理してお渡し。東京・神奈川・埼玉・千葉・群馬・栃木・茨城で対応、見積無料。`,
  h1: "建設現場のドローン撮影・定点撮影",
  heroLead:
    "工程の進捗や工事前後の変化を、同じ位置・高度・向きから定期的に撮影して記録します。発注者への報告や竣工記録に使える、比較しやすい写真・動画をお届けします。",
  problemsTitle: "こんな場面でお使いいただけます",
  problems: [
    "発注者への進捗報告用に、現場全体の写真がほしい",
    "地上からは見えにくい工事全体の様子を記録したい",
    "着工前・工事中・竣工後の変化を比較できる形で残したい",
    "現場の状況を、離れた関係者にも共有したい",
    "撮影のたびに構図が変わってしまい、比較しづらい",
  ],
  explainTitle: "工程管理のための記録撮影",
  explain: [
    "施設診断技研の建設現場撮影は、工程や状態を正確に記録することを目的としています。",
    "同一地点・同一高度・同一方向から繰り返し撮影することで、「前回からどこが進んだか」が一目で分かる写真を残せます。日付ごとに整理してお渡しするため、報告資料や竣工記録にそのままご利用いただけます。",
    "撮影頻度は、単発から月1回、月2回以上、工期全体での定期撮影まで、現場の状況に合わせてご相談いただけます。",
  ],
  checksTitle: "撮影・記録できること",
  checks: [
    { label: "工程の進捗", text: "同じ構図で定期撮影し、工程ごとの進み具合を比較しやすい形で記録します。" },
    { label: "発注者への報告", text: "現場全景の写真を、報告資料に使いやすい形でお渡しします。" },
    { label: "工事前後の比較", text: "着工前・工事中・竣工後を同条件で撮影し、変化を記録します。" },
    { label: "竣工記録", text: "完成した建物・施設の全景を、記録として保存します。" },
    { label: "定点の記録", text: "撮影位置・高度・方向を記録し、次回も同じ条件で再現します。" },
  ],
  comparison: [
    { item: "撮影範囲", conventional: "地上や仮設足場からでは、全体が見えにくい", drone: "上空から現場全体を一度に撮影" },
    { item: "撮影の手間", conventional: "撮影者が移動して複数地点から撮る必要がある", drone: "決めた地点で定点撮影" },
    { item: "比較しやすさ", conventional: "撮影のたびに構図が変わりやすい", drone: "同一地点・同一高度・同一方向で再現" },
    { item: "安全", conventional: "高所での撮影作業が発生する場合がある", drone: "高所に人が上がる必要が少ない" },
    { item: "記録・共有", conventional: "写真の整理に手間がかかる", drone: "日付ごとに整理して納品" },
  ],
  comparisonNote: "現場の状況（周辺環境、工事の進行、立入の可否など）により、撮影方法や費用は異なります。",
  reportTitle: "お渡しするもの",
  reportLead: "撮影データを、日付ごとに整理してお渡しします。",
  reportPoints: ["撮影日・撮影位置・高度の記録", "定点撮影の写真（日付順）", "必要に応じた動画データ", "前回との比較資料（ご要望に応じて）"],
  priceNotes: [
    `単発撮影は ${yenFrom(pricing.construction.types[0].from!)}、定期撮影は ${yenFrom(
      pricing.construction.types[1].from!,
    )}／回 が目安です。`,
    `定期料金は、${pricing.construction.regularMinVisits}回以上のご依頼を想定した1回あたりの金額です。`,
    "現場の規模・撮影範囲・撮影回数により、正式料金は変わります。",
  ],
  faqs: [
    { q: "建設現場のドローン撮影の費用はどのくらいですか？", a: `単発撮影で ${yenFrom(pricing.construction.types[0].from!)}、定期撮影で ${yenFrom(pricing.construction.types[1].from!)}／回が目安です。現場の規模や撮影範囲、回数により変わります。` },
    { q: "定点撮影とは何ですか？", a: "同じ位置・同じ高度・同じ向きから繰り返し撮影する方法です。構図がそろうため、工程の進み具合や工事前後の変化を比較しやすくなります。" },
    { q: "工事中でも撮影できますか？", a: "はい。ただし、クレーンの稼働状況や作業員の配置など、安全を確保できる条件で撮影します。現場責任者の方と事前に調整します。" },
    { q: "撮影した写真は報告資料に使えますか？", a: "はい、発注者への報告や社内資料にご利用いただけます。使用範囲については、お見積り時にご確認ください。" },
    c.periodic,
    c.noFly,
    c.data,
  ],
  guides: ["construction-drone-fixed-point-shooting", "completion-photo-drone-aerial", "construction-drone-progress-report-sharing", "construction-drone-safety-patrol", "construction-drone-pre-start-site-survey", "construction-drone-completion-pre-check", "construction-drone-scaffold-check", "construction-drone-neighbor-explanation-photos", "construction-drone-completion-photo-presentation", "construction-drone-material-yard-check", "construction-drone-neighbor-complaint-record", "construction-drone-demolition-before-survey", "construction-drone-sheet-netting-check", "construction-drone-excavation-progress-record", "construction-drone-roof-work-pre-survey", "construction-drone-access-road-check", "construction-drone-aerial-panorama-record", "construction-drone-site-boundary-record", "construction-drone-site-cleanliness-record", "construction-drone-stockpile-record", "construction-drone-temporary-fence-record", "construction-drone-slope-record", "construction-drone-retaining-wall-record"],
  extraSections: [
    {
      id: "fixed-point",
      title: "定点撮影のやり方",
      lead: "比較しやすい記録にするために、毎回次の条件をそろえます。",
      blocks: [
        {
          type: "ul",
          items: [
            "同一地点：離着陸地点と撮影位置を記録し、毎回同じ場所から撮影します。",
            "同一高度：撮影高度をそろえて、見え方が変わらないようにします。",
            "同一方向：カメラの向きと画角をそろえます。",
            "同じ時間帯：影の向きによる見え方の違いをできるだけ減らします（天候により変わります）。",
          ],
        },
      ],
    },
  ],
};

const roofWall: ServiceContent = {
  id: "roof-wall",
  slug: "roof-wall",
  name: "屋根・外壁点検",
  short: "屋根・外壁",
  icon: "roof",
  cardText: "ひび割れ・剥離候補など劣化状況の把握",
  summary: "人が確認しづらい高所をドローンで撮影し、ひび割れ・破損・剥離候補・劣化状況等の状態把握を支援。",
  cta: "屋根・外壁点検の料金を見る",
  heroImage: {
    src: "/images/drone-roof-wall-inspection.svg",
    alt: "建物の外壁と屋根を点検するドローンのイメージイラスト",
  },
  metaDescription: `ドローンによる外壁調査・屋根点検。足場を組まずに、可視光撮影と赤外線調査で、ひび割れや剥離候補など劣化状況の把握を支援し、報告書にまとめます。屋根の可視光点検は${r.visiblePerSqm}円/㎡（最低${yenFrom(
    r.visibleSimple,
  )}）、赤外線外壁調査は${r.infraredPerSqm}円/㎡。東京・神奈川・埼玉・千葉・群馬・栃木・茨城で対応、見積無料。`,
  h1: "ドローン外壁調査・屋根点検（赤外線調査対応）",
  heroLead:
    "足場を組まずに、ドローンで外壁と屋根の状態を確認します。可視光撮影に加え、赤外線カメラによる外壁調査にも対応。費用の目安は60秒で確認できます。",
  problemsTitle: "こんなお悩みはありませんか",
  problems: [
    "外壁や屋根の状態を確認したいが、足場を組むと費用が大きい",
    "高層・大面積で、目視や打診では時間がかかる",
    "ひび割れや剥離の兆候を、早めに把握したい",
    "外壁調査の費用の目安を、依頼前に知りたい",
    "点検結果を写真付きの報告書で残したい",
  ],
  explainTitle: "ドローンによる外壁調査・屋根点検とは",
  explain: [
    "ドローンで建物の屋根や外壁を撮影し、ひび割れ・破損・劣化の状態を確認する方法です。人が近づきにくい高所や広い面積を、足場や高所作業車を使わずに確認できる場合があります。",
    "可視光カメラによる撮影では、ひび割れ・欠け・汚れ・塗装の劣化などを画像で確認します。さらに赤外線カメラを使うと、外壁タイルやモルタルの浮き・剥離が疑われる箇所を、表面の温度の違いから見つけられる場合があります。",
    "撮影した画像は、撮影位置が分かるように整理し、異常候補の箇所にコメントを付けて報告書にまとめます。",
  ],
  checksTitle: "何を確認できるか",
  checksLead: "画像から確認できるのは、劣化や異常の「候補」です。詳細な診断や補修の要否の判断は、必要に応じて専門家の確認を併用します。",
  checks: [
    { label: "ひび割れ", text: "外壁や屋根のひび割れを、可視光画像で確認します。" },
    { label: "破損・欠け", text: "タイルやパネル、屋根材の欠け・ズレ・破損などを確認します。" },
    { label: "剥離候補", text: "赤外線画像で、浮き・剥離が疑われる箇所を温度の違いから確認します。" },
    { label: "劣化状況", text: "塗装の劣化、錆、汚れ、シーリングの状態など、全体の傾向を把握します。" },
    { label: "雨樋・付帯部", text: "屋根まわりの雨樋や付帯設備の状態も、可視光で確認します。" },
  ],
  comparison: [
    { item: "足場", conventional: "設置・解体が必要になる場合が多い", drone: "足場なしで撮影できる場合がある" },
    { item: "高所作業", conventional: "高所作業車やロープ作業が必要な場合がある", drone: "人が高所に上がる作業を減らせる" },
    { item: "作業時間", conventional: "面積が広いほど時間がかかる", drone: "広い範囲を短時間で撮影" },
    { item: "広範囲の確認", conventional: "部分ごとの確認になりやすい", drone: "建物全体を俯瞰して把握" },
    { item: "画像記録", conventional: "記録の取り方に差が出やすい", drone: "撮影位置と写真番号で整理して保存" },
    { item: "経年比較", conventional: "前回と同じ条件で撮るのが難しい", drone: "同条件で撮影して比較しやすい" },
    { item: "費用", conventional: "足場・人員が必要な場合は大きくなりやすい", drone: "条件によっては費用を抑えられる可能性（現場により異なります）" },
  ],
  comparisonNote: "建物の形状や周辺環境、調査目的によっては、打診調査や目視確認と併用が必要な場合があります。",
  reportTitle: "報告書でお渡しする内容",
  reportLead: "撮影して終わりではなく、状態が分かるよう整理してお渡しします。",
  reportPoints: ["施設概要・撮影日・撮影条件", "撮影位置図・写真番号", "可視光画像・赤外線画像", "異常候補箇所とコメント", "全体の所見"],
  priceNotes: [
    `屋根の可視光点検は ${r.visiblePerSqm}円/㎡（最低料金 ${yenFrom(r.visibleSimple)}）が目安です。`,
    `赤外線外壁調査は ${r.infraredPerSqm}円/㎡（最低料金 ${yenFrom(r.infraredMinimum)}）が目安です。`,
    "5,000㎡以上の建物は個別にお見積りします。",
    "建物の高さ・形状・周辺環境・撮影条件により、正式料金は変わります。",
  ],
  faqs: [
    { q: "ドローンによる外壁調査の費用はどのくらいですか？", a: `赤外線外壁調査は ${r.infraredPerSqm}円/㎡（最低料金 ${yenFrom(r.infraredMinimum)}）、屋根の可視光点検は ${r.visiblePerSqm}円/㎡（最低料金 ${yenFrom(r.visibleSimple)}）が目安です。建物の規模や条件により変わりますので、60秒見積で目安をご確認ください。` },
    { q: "赤外線調査では何が分かりますか？", a: "外壁タイルやモルタルの浮き・剥離が疑われる箇所を、表面の温度の違いから確認できる場合があります。ただし、天候・時間帯・建物の仕上げ材などの条件に左右されます。" },
    { q: "ドローンだけで外壁調査は完結しますか？", a: "建物の状況や調査の目的により異なります。ドローンの撮影に加えて、打診や目視による確認が必要になる場合もあります。ご相談の際に、最適な方法をご提案します。" },
    { q: "雨や風の日でも調査できますか？", a: "雨天・強風の日は安全のため飛行を見合わせます。また、赤外線調査は天候や気温・日射の条件が結果に影響するため、適した日程を調整します。" },
    c.legal,
    c.noFly,
    c.report,
  ],
  guides: ["drone-exterior-wall-inspection", "drone-exterior-wall-inspection-cost", "infrared-exterior-wall-inspection", "drone-vs-scaffold-inspection", "typhoon-roof-damage-check", "mansion-large-scale-repair-survey", "rooftop-waterproofing-inspection", "drone-inspection-permission-preparation", "exterior-wall-tile-delamination", "drone-inspection-report-contents", "drone-roof-inspection-cost", "large-scale-repair-one-year-inspection", "drone-inspection-limits", "drone-inspection-company-selection", "exterior-wall-crack-inspection", "exterior-wall-percussion-inspection-cost", "large-scale-repair-drone-uses", "infrared-exterior-wall-inspection-conditions", "periodic-inspection-exterior-wall-10years", "drone-inspection-request-flow", "drone-inspection-quote-how-to-read", "exterior-wall-sealing-deterioration", "exterior-wall-efflorescence-rust-stain", "rooftop-equipment-drone-check", "kanri-kumiai-survey-explanation", "exterior-wall-sealing-drone-check", "exterior-wall-rain-leak-cause-survey", "parapet-coping-inspection", "exterior-wall-chalking-paint-check", "eaves-soffit-inspection", "drone-inspection-weather-conditions", "exterior-wall-balcony-check", "concrete-spalling-exterior-check", "exterior-wall-window-sash-leak-check", "exterior-wall-paint-peeling-blister-check", "roof-ridge-board-check", "exterior-wall-moss-algae-check", "exterior-wall-expansion-joint-check", "exterior-wall-pipe-penetration-check", "roof-gutter-check", "roof-valley-flashing-check", "roof-chimney-antenna-check", "exterior-wall-attachment-check", "roof-snow-guard-check", "exterior-wall-signboard-check", "rooftop-handrail-fall-prevention-check", "exterior-wall-downpipe-drain-check", "roof-roof-drain-check", "roof-tile-displacement-check", "exterior-wall-mortar-crack-check", "rooftop-waterproof-upstand-check", "rooftop-equipment-base-check", "exterior-wall-ac-outdoor-unit-bracket-check", "exterior-wall-metal-siding-check", "exterior-wall-sealing-recaulking-timing", "exterior-wall-rain-streak-stain-check", "roof-dormer-flashing-check", "rooftop-drain-clog-check", "exterior-wall-recladding-timing", "roof-skylight-flashing-check", "exterior-wall-corner-edge-check", "exterior-wall-canopy-entrance-check", "exterior-wall-ground-level-moisture-check", "roof-vent-pipe-flashing-check", "exterior-wall-bird-nest-droppings-check", "roof-metal-rust-check", "exterior-wall-wood-siding-check", "exterior-wall-vent-hood-check", "roof-fascia-bargeboard-check", "exterior-wall-block-fence-check", "roof-moss-algae-check", "roof-solar-water-heater-check", "exterior-wall-sill-drip-check", "roof-asphalt-shingle-curl-check", "exterior-wall-lighting-fixture-check", "roof-gable-verge-check", "exterior-wall-balcony-underside-check", "roof-antenna-mount-check", "exterior-wall-window-sealant-check", "exterior-wall-flashing-check", "exterior-wall-meter-box-check", "roof-gutter-hanger-check", "exterior-wall-vent-cap-check"],
  extraSections: [
    {
      id: "visible-infrared",
      title: "可視光と赤外線の違い",
      lead: "目的に応じて使い分けます。外壁の浮き・剥離候補の確認には、赤外線が有効な場合があります。",
      blocks: [
        {
          type: "table",
          head: ["", "可視光撮影", "赤外線撮影"],
          rows: [
            ["確認できること", "ひび割れ・欠け・汚れ・塗装劣化・破損", "浮き・剥離が疑われる箇所（表面温度の違い）"],
            ["向いている対象", "屋根・外壁全般の外観確認", "タイル張り・モルタル仕上げなどの外壁"],
            ["条件", "明るさと視界があればよい", "天候・気温・日射・仕上げ材の影響を受ける"],
            ["料金の目安", `${r.visiblePerSqm}円/㎡（最低 ${yenFrom(r.visibleSimple)}）`, `${r.infraredPerSqm}円/㎡（最低 ${yenFrom(r.infraredMinimum)}）`],
          ],
        },
      ],
    },
    {
      id: "conditions",
      title: "調査条件・天候条件",
      blocks: [
        {
          type: "ul",
          items: [
            "雨天・強風・濃霧の日は、安全のため飛行を見合わせます。",
            "赤外線調査は、外壁表面の温度差が出やすい条件（天候・時間帯・日射）で実施します。",
            "建物の周囲に、機体の離着陸や飛行に必要なスペースが必要です。",
            "周辺の人や車両の安全を確保するため、立入管理をお願いする場合があります。",
            "調査対象の面や形状によっては、ドローンだけでは確認が難しい箇所が残る場合があります。",
          ],
        },
      ],
    },
    {
      id: "methods",
      title: "従来の調査方法との使い分け",
      lead: "打診・足場・高所作業車による調査と、ドローンによる調査は、目的や建物に合わせて使い分けます。",
      blocks: [
        {
          type: "table",
          head: ["方法", "特徴", "留意点"],
          rows: [
            ["打診調査", "外壁を叩いて音で浮きを確認する。精度の高い確認方法の一つ", "全面を行うと、足場等が必要で時間と費用がかかる"],
            ["足場を組んだ調査", "近接して確認できる", "設置・解体の費用と期間が必要"],
            ["高所作業車・ロープ作業", "足場より短期間で近接確認できる場合がある", "作業員の安全確保が必要。届く範囲に限りがある"],
            ["ドローン（可視光）", "広い面を短時間で外観確認", "近接の打診はできない"],
            ["ドローン（赤外線）", "浮き・剥離の疑いがある箇所を広い範囲で絞り込める", "条件により結果が左右される"],
          ],
        },
        { type: "note", text: "どの方法が最適かは、建物の高さ・仕上げ材・調査の目的により異なります。ご相談いただければ、状況に合わせてご提案します。" },
      ],
    },
  ],
};

const factory: ServiceContent = {
  id: "factory-warehouse",
  slug: "factory-warehouse",
  name: "工場・倉庫点検",
  short: "工場・倉庫",
  icon: "factory",
  cardText: "大型屋根・高所設備を効率よく確認",
  summary: "大型屋根や高所設備等を効率的に撮影。屋根・外壁・太陽光・施設全景を、将来的には一括確認できる設計。",
  cta: "工場・倉庫点検の料金を見る",
  heroImage: {
    src: "/images/drone-factory-warehouse-inspection.svg",
    alt: "工場・倉庫の大きな屋根を点検するドローンのイメージイラスト",
  },
  metaDescription: `工場・物流倉庫・大型施設の屋根や外壁、高所設備をドローンで点検。広い屋根も、人が歩き回る前に空から安全に確認できます。可視光の屋根点検は${yenFrom(
    f.visibleRoof,
  )}、赤外線等を含む詳細点検にも対応。東京・神奈川・埼玉・千葉・群馬・栃木・茨城で対応、見積無料。`,
  h1: "工場・倉庫の屋根・設備のドローン点検",
  heroLead:
    "広い施設を、人が歩き回る前に空から確認。大型屋根、外壁、高所設備を、足場を組まずに撮影し、状態を報告書にまとめます。",
  problemsTitle: "こんなお悩みはありませんか",
  problems: [
    "工場や倉庫の大きな屋根を、安全に点検したい",
    "屋根に上がる作業は危険で、できれば避けたい",
    "雨漏りや屋根材の劣化の兆候を、早めに確認したい",
    "稼働を止めずに点検できるか知りたい",
    "屋根・外壁・太陽光などをまとめて把握したい",
  ],
  explainTitle: "工場・倉庫の点検に、ドローンが向いている理由",
  explain: [
    "工場や物流倉庫は屋根の面積が大きく、折板屋根・スレート屋根・陸屋根など形状もさまざまです。人が屋根に上がって確認する方法は、時間がかかるうえ、踏み抜きや転落のリスクがあります。",
    "ドローンなら、屋根全体を上空から短時間で撮影でき、屋根材の浮きや錆、ボルトの状態、雨樋のつまり、設備まわりの異常などを画像で確認できます。外壁や高所に設置された設備も、同じ撮影の中で確認できる場合があります。",
    "施設の使い方に合わせ、稼働中でも実施できるかどうかを事前に確認します。撮影した画像は報告書にまとめ、点検記録として保存できます。",
  ],
  checksTitle: "点検できる箇所",
  checks: [
    { label: "屋根", text: "折板・スレート・陸屋根などの屋根材の浮き、錆、ズレ、破損、ボルトまわりの状態を確認します。" },
    { label: "外壁", text: "外壁のひび割れ、汚れ、塗装劣化、シーリングの状態を確認します。" },
    { label: "雨樋", text: "雨樋の詰まり、外れ、変形などを確認します。" },
    { label: "高所設備", text: "屋上の空調設備、配管、アンテナなど、高所に設置された設備の外観を確認します。" },
    { label: "太陽光設備", text: "屋根上の太陽光パネルを、赤外線・可視光で確認します（別途、設備容量に応じた料金）。" },
    { label: "施設全景", text: "施設全体の状況を、俯瞰の写真として記録します。" },
  ],
  comparison: [
    { item: "屋根への立ち入り", conventional: "人が屋根に上がる必要がある", drone: "屋根に上がらず確認できる場合がある" },
    { item: "安全性", conventional: "踏み抜き・転落のリスクがある", drone: "高所での作業を減らせる" },
    { item: "作業時間", conventional: "面積が広いほど時間がかかる", drone: "大きな屋根も短時間で撮影" },
    { item: "全体把握", conventional: "部分的な確認になりやすい", drone: "施設全体を俯瞰して確認" },
    { item: "稼働への影響", conventional: "足場・作業エリアの確保が必要", drone: "稼働中に実施できる場合がある（施設の条件による）" },
    { item: "記録", conventional: "写真の撮り方に差が出る", drone: "写真番号と位置で整理して保存" },
    { item: "費用", conventional: "足場・高所作業車が必要な場合は大きくなる", drone: "条件によっては抑えられる可能性（現場により異なります）" },
  ],
  comparisonNote: "施設の構造や周辺環境、稼働状況により、実施方法や費用は異なります。",
  reportTitle: "報告書でお渡しする内容",
  reportLead: "屋根全体の状態を、位置が分かる形で整理してお渡しします。",
  reportPoints: ["施設概要・撮影日・撮影条件", "屋根の全体図と撮影位置", "写真番号つきの画像", "異常候補箇所とコメント", "（赤外線を含む場合）温度画像と所見"],
  priceNotes: [
    `可視光の屋根点検は ${pricing.roofWall.visiblePerSqm}円/㎡（最低料金 ${yenFrom(f.visibleRoof)}）が目安です。`,
    `赤外線等を含む詳細点検は ${pricing.roofWall.infraredPerSqm}円/㎡（最低料金 ${yenFrom(f.detailed)}）が目安です。`,
    "10,000㎡以上の大型施設は個別にお見積りします。",
    "施設の規模・形状・立地・稼働状況により、正式料金は変わります。",
  ],
  faqs: [
    { q: "工場の屋根点検は、どんな方法で行いますか？", a: "ドローンで屋根全体を上空から撮影し、屋根材の浮き・錆・破損、ボルトまわり、雨樋、屋上設備などを画像で確認します。屋根に人が上がらずに確認できる場合があります。" },
    { q: "工場が稼働している間でも点検できますか？", a: "施設の条件により異なります。飛行範囲の下に人が入らないよう配慮し、立入管理を行ったうえで、稼働中でも実施できる場合があります。事前にご相談ください。" },
    { q: "点検にどのくらいの期間がかかりますか？", a: "撮影そのものは、屋根の面積や形状にもよりますが、広い範囲を短時間で撮影できるケースが多くあります。ご依頼から報告書提出までの具体的な日数は、お見積り時にお伝えします。" },
    { q: "倉庫の屋根の劣化はドローンで分かりますか？", a: "屋根材の浮き、錆、ズレ、破損、ボルトまわりの状態、雨樋の異常などは、画像から確認できる場合があります。雨漏りの原因特定など、詳細な診断が必要な場合は、専門家による確認と併用します。" },
    { q: "屋根の上の太陽光パネルも一緒に点検できますか？", a: "はい、屋根上の太陽光設備も赤外線・可視光で確認できます。設備容量に応じた料金が別途必要になります。" },
    c.rain,
    c.noFly,
  ],
  guides: ["factory-roof-inspection", "factory-roof-inspection-cost", "typhoon-roof-damage-check", "factory-warehouse-roof-leak-cause", "factory-exterior-wall-inspection", "rooftop-solar-install-roof-check", "factory-folded-roof-rust-check", "factory-steel-frame-rust-check", "factory-skylight-roof-check", "factory-roof-ventilator-check", "factory-slate-roof-crack-check", "factory-roof-gutter-drain-check", "factory-snow-roof-check", "factory-folded-roof-bolt-check", "factory-wall-siding-rust-check", "factory-roof-heat-insulation-check", "factory-wall-louver-vent-check", "factory-membrane-roof-check", "factory-roof-lightning-protection-check", "factory-roof-walkway-check", "factory-roof-inspection-frequency", "factory-roof-condensation-drip-check", "factory-canopy-eaves-check", "factory-roof-edge-parapet-check", "factory-wall-panel-joint-check", "factory-exterior-wall-repaint-timing", "factory-exhaust-duct-roof-check", "factory-roof-hatch-opening-check", "factory-wall-window-opening-check", "factory-roof-skylight-panel-check", "factory-wall-shutter-surround-check", "factory-roof-rainwater-pooling-check", "factory-roof-dust-accumulation-check", "factory-roof-ridge-check", "factory-roof-handrail-check", "factory-outdoor-tank-check", "factory-exterior-stairs-check"],
  extraSections: [
    {
      id: "comprehensive",
      title: "今後の展開：施設総合ドローン点検",
      blocks: [
        { type: "p", text: "屋根・外壁・太陽光設備・施設全景を、一度の撮影でまとめて確認する「施設総合ドローン点検」としての提供を検討しています（提供開始時期は未定です）。" },
        { type: "p", text: "現在は、上記の点検をご要望に合わせて組み合わせた内容でご相談いただけます。まずは60秒見積で、ご希望の点検の目安をご確認ください。" },
      ],
    },
  ],
};

export const services: Record<ServiceId, ServiceContent> = {
  solar,
  construction,
  "roof-wall": roofWall,
  "factory-warehouse": factory,
};

export const serviceList: ServiceContent[] = [solar, construction, roofWall, factory];

export function getService(slug: string): ServiceContent | undefined {
  return serviceList.find((s) => s.slug === slug);
}
