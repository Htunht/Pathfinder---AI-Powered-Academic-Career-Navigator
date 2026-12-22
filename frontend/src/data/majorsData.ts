import type { ComponentType } from "react";
import { Home, HardHat, Zap, Cpu, Settings, Bot } from "lucide-react";

export interface MajorQAItem {
  question: string;
  answer: string;
  source?: string;
}

export interface MajorCutoffItem {
  academicYear: string;
  university: string;
  cutoffMark: number;
  isOfficial: boolean;
  note: string | null;
}

export interface EnrichedMajorData {
  id: number;
  majorCode: string;
  name: string;
  myanmarName: string;
  category: "Infrastructure" | "Architecture" | "Tech & Electronics" | "Process & Energy";
  cutoffMark: number;
  cutoffHistory: MajorCutoffItem[];
  difficulty: number;
  duration: string;
  description: string;
  intake?: string;
  theoryPractical?: string;
  laptopWhen?: string;
  laptopSpec?: string;
  extraTools?: string;
  grade12Focus?: string[];
  bestFor?: string;
  misconceptions?: string[];
  courses: string[];
  hardSubjects?: string[];
  software?: string[];
  studyTips?: string;
  jobs: string[];
  startingSalary?: string;
  internship?: string;
  abroadCountries?: string[];
  relatedMajors?: string[];
  futureTrend?: string;
  topSkills: string[];
  seniorTips: string;
  careerRoadmap: string[];
  activitiesPhotos: string[];
  dataSourceNote?: string;
  qa?: MajorQAItem[];
  icon: ComponentType<{ className?: string }>;
}

const TU_HMAWBI = "နည်းပညာတက္ကသိုလ်(မှော်ဘီ)";

export const MAJORS_DATA: EnrichedMajorData[] = [
  {
    id: 3,
    majorCode: "CE",
    name: "Civil Engineering",
    myanmarName: "မြို့ပြအင်ဂျင်နီယာ",
    category: "Infrastructure",
    cutoffMark: 279,
    cutoffHistory: [
      {
        academicYear: "2025-2026",
        university: TU_HMAWBI,
        cutoffMark: 279,
        isOfficial: true,
        note: "တရားဝင် ဝင်ခွင့်အနိမ့်ဆုံးရမှတ် (EMCP)",
      },
      {
        academicYear: "2024-2025",
        university: TU_HMAWBI,
        cutoffMark: 280,
        isOfficial: false,
        note: "ဂျူနီယာ အင်တာဗျူး မှတ်စုအရ ခန့်မှန်း ၂၈၀–၂၉၀ (အမြင့်ဆုံး ~၃၄၇)",
      },
    ],
    difficulty: 4.5,
    duration: "၅ နှစ်",
    description:
      "လမ်း၊ တံတား၊ လေဆိပ်၊ အဆောက်အဦ (RC/Structure) နှင့် ရေ/ပတ်ဝန်းကျင်ဆိုင်ရာ (Hydraulic/Hydrology) အခြေခံအဆောက်အအုံများကို ဒီဇိုင်းဆွဲခြင်း၊ တည်ဆောက်ခြင်းနှင့် ထိန်းသိမ်းခြင်းတို့ကို လေ့လာရသည့် မေဂျာခွဲ ၁၄ ခုခန့်ရှိသော ကျယ်ပြန့်သည့် ပညာရပ်ဖြစ်သည်။",
    intake: "~၁၀၀–၁၂၀ ဦး/နှစ်",
    theoryPractical: "Theory ပိုများ (Practical တစ်လ ၂–၃ ကြိမ်)",
    laptopWhen: "Third / Fourth Year (AutoCAD ဆွဲချိန်)",
    laptopSpec: "Gaming Laptop (GPU အနည်းဆုံး 8GB / RTX graphic ပါရန်)၊ ခန့်မှန်း ကျပ်သိန်း ၄၀–၅၀ ဝန်းကျင်",
    extraTools: "Survey ပစ္စည်းများ ကျောင်းမှ ထုတ်ပေးသည် (soft copy ဖတ်ရန် လိုလျှင် Tablet/iPad သုံးနိုင်)",
    grade12Focus: ["Physics", "Mathematics", "Drawing (ပုံဆွဲ/ပုံဖတ်)"],
    bestFor:
      "နေပူဒဏ်နှင့် ပင်ပန်းဒဏ် ခံနိုင်သူ၊ အဆောက်အဦနှင့် လမ်းတံတား တည်ဆောက်မှုကို ဝါသနာပါသူ၊ ပြင်ပလက်တွေ့ Survey နှင့် Site ပိုင်းကို စိတ်ဝင်စားသူများ။",
    misconceptions: [
      "ပုံမှန် အိမ်ဆောက်တာ/ပန်းရန်ခေါင်းဆောင် လုပ်ရတာသက်သက် မဟုတ်ပါ — Civil ထဲမှာ Transportation, Structure, Hydraulic/Hydrology စတဲ့ မေဂျာခွဲ ၁၄ ခုခန့် ရှိပါတယ်။",
      "နေရိပ်ထဲ အေးအေးဆေးဆေး ထိုင်လုပ်ရတဲ့ ပုံစံမဟုတ်ဘဲ Site နဲ့ Survey ပြင်ပကွင်းဆင်းမှုတွေ ရှိပါတယ်။",
    ],
    courses: [
      "Building Materials & Construction (BMC)",
      "Drawing & Engineering Graphics",
      "Mechanics & Structural Analysis",
      "Reinforced Concrete (RC) Design",
      "Fluid Mechanics, Hydraulic & Hydrology",
      "Transportation (လမ်း၊ တံတား၊ ရထား၊ လေဆိပ်)",
      "Geotechnical (Geo) & Surveying",
      "Estimate (ကုန်ကျစရိတ် တွက်ချက်မှု)",
    ],
    hardSubjects: [
      "Mechanics (Second Year / Sem 3)",
      "RC Design (Fourth Year — ပုစ္ဆာ ၁ ပုဒ် A4 ၆ မျက်နှာခန့်)",
      "Estimate (Fifth Year — စာမေးပွဲချိန် ၄ နာရီ)",
      "Survey (Level, Theodolite တိုင်းတာခြင်း)",
      "Drawing (အစပိုင်းတွင် Front/Back view မြင်ရန်)",
    ],
    software: ["AutoCAD (2D/3D)", "SketchUp", "Revit", "ETABS (Final Year)"],
    studyTips:
      "စာမေးပွဲနီးမှ ကပ်မလုပ်ဘဲ တစ်နေ့စာ တစ်နေ့ ပုံမှန်လုပ်ပါ။ တွက်စာ (RC/Estimate) အတွက် လက်ရေးမြန်မြန် ရေးနိုင်အောင် လေ့ကျင့်ထားပြီး Drawing ကို YouTube မှ ကြိုတင်လေ့ကျင့်ထားပါ။",
    jobs: [
      "မြို့ပြအင်ဂျင်နီယာ / Site Engineer",
      "Transportation Engineer (လမ်း၊ တံတား၊ လေဆိပ်)",
      "Structural Engineer (Master ဖြင့် အထူးပြုနိုင်)",
      "Geotechnical Engineer / Surveyor",
      "အစိုးရဌာနနှင့် ဆောက်လုပ်ရေး ကုမ္ပဏီကြီးများ",
    ],
    startingSalary: "ကျပ် ၅ သိန်းနှင့်အထက် (Fresh Graduate — အင်တာဗျူး ခန့်မှန်း)",
    internship: "Final Year (5th Year 2nd Sem) တရားဝင်ခေါ်လေ့ရှိ — ကိုယ်တိုင်ချိတ်လျှင် 4th Year မှ စဆင်းနိုင်",
    abroadCountries: ["စင်ကာပူ", "ဂျပန်"],
    relatedMajors: ["ARCHI (ဘာသာရပ်ပိုင်း အနီးစပ်ဆုံး)", "EP (လုပ်ငန်းခွင်ချိတ်ဆက်မှု)"],
    futureTrend:
      "၂၀၃၀ ဝန်းကျင်တွင် AI ဖြင့် 3D Design ဆွဲခြင်းနှင့် ကြံ့ခိုင်မှု စစ်ဆေးခြင်းများ ပိုမိုမြန်ဆန်စိတ်ချရလာနိုင်သည်။",
    topSkills: [
      "Drawing ဖတ်/ဆွဲနိုင်စွမ်း",
      "AutoCAD & Revit",
      "Structural & RC Analysis",
      "Leadership & Team Communication",
    ],
    seniorTips:
      "သင်ခန်းစာတွေကို နားမလည်ဘဲ မကျော်ချပါနဲ့။ ပုစ္ဆာတစ်ပုဒ် ၆–၇ မျက်နှာ တွက်ရတတ်လို့ လက်ရေးမြန်အောင် လေ့ကျင့်ထားပါ။ ဘွဲ့ရပြီးရင်လည်း လုပ်ငန်းခွင်မှာ စဉ်ဆက်မပြတ် ဆက်သင်ယူပြီး အခက်အခဲတွေကို လက်မလျှော့ပါနဲ့။",
    careerRoadmap: [
      "Year 1: Drawing & Building Construction Material",
      "Year 2: BMC, Geo & Mechanics (Sem 3)",
      "Year 3: Fluid Mechanics & Survey Camp",
      "Year 4: Structure, RC Design, Hydrology & Transportation",
      "Year 5: Estimate, Final Year Thesis & Internship",
    ],
    activitiesPhotos: [],
    dataSourceNote: "TU (မှော်ဘီ) Civil Senior & Junior အင်တာဗျူး မှတ်စုများ",
    qa: [
      {
        question: "Civil မေဂျာမှာ အဓိက ဘာအပိုင်းကြီးတွေ သင်ရလဲ?",
        answer:
          "အဓိက ၃ ပိုင်းရှိပါတယ် — (၁) Transportation (ကားလမ်း၊ ရထားလမ်း၊ လေဆိပ်)၊ (၂) အဆောက်အဦပိုင်း (RC & Structure) နဲ့ (၃) ရေ/ပတ်ဝန်းကျင်ပိုင်း (Hydraulic & Hydrology)။",
        source: "Civil Senior",
      },
      {
        question: "Field Trip နဲ့ Survey Camp ဘယ်လိုသွားရလဲ?",
        answer:
          "1st Year မှာ သန်လျင် ပိုင်တိုင် (Pile) စက်ရုံ၊ 2nd Year မှာ ရေသန့်/ရေပိုင်းနေရာ (၂) ခု သွားရပြီး 3rd Year မှာ ၁၀ ရက်ခန့် Survey Camp ဝင်ရတတ်ပါတယ်။",
        source: "Civil Senior",
      },
      {
        question: "Survey တိုင်းတာခြင်းက ခက်သလား?",
        answer:
          "Level, Theodolite စတာတွေ တိုင်းရလို့ ခက်ပါတယ်။ ကျောင်းမှာ အခြေခံသာ သင်ရတာဖြစ်လို့ Surveyor အဖြစ် လုပ်ချင်ရင် ကျောင်းပြီးမှ သီးသန့်သင်တန်း ထပ်တက်ဖို့ လိုပါတယ်။",
        source: "Civil Senior",
      },
      {
        question: "BE ဘွဲ့ပြီးရင် Master တက်ဖို့ လိုသလား?",
        answer:
          "Site / Transportation ပိုင်းဆို BE ဘွဲ့နဲ့တင် လုပ်နိုင်ပါတယ်။ Structure သို့မဟုတ် Geotechnical ကို အထူးပြု (specialize) လုပ်ချင်မှ Master ဆက်တက်ကြပါတယ်။",
        source: "Civil Senior",
      },
      {
        question: "Civil မှာ AI ကို ဘယ်လိုသုံးကြလဲ?",
        answer:
          "လက်ရှိတော့ သုံးတာနည်းပါတယ်။ 2nd Year အထိ ပုံကို လက်နဲ့ဆွဲရပြီး Drawing ဖတ်တာကို AI ခိုင်းလို့ အဆင်မပြေသေးပါဘူး။ 2030 လောက်မှာတော့ 3D design နဲ့ checking မှာ အသုံးဝင်လာနိုင်ပါတယ်။",
        source: "Civil Senior & Junior",
      },
      {
        question: "Laptop ဘယ်အချိန်ဝယ်သင့်ပြီး ဘာ Spec ဖြစ်သင့်လဲ?",
        answer:
          "1st Year မှာ မလိုအပ်ပါဘူး။ 3rd/4th Year (AutoCAD ဆွဲချိန်) မှ Gaming Laptop (GPU အနည်းဆုံး 8GB / RTX) ဝယ်တာ အကောင်းဆုံးပါ။",
        source: "Civil Senior & Junior",
      },
    ],
    icon: HardHat,
  },
  {
    id: 1,
    majorCode: "ARCHI",
    name: "Architecture",
    myanmarName: "ဗိသုကာပညာ",
    category: "Architecture",
    cutoffMark: 275,
    cutoffHistory: [
      {
        academicYear: "2025-2026",
        university: TU_HMAWBI,
        cutoffMark: 275,
        isOfficial: true,
        note: "တရားဝင် ဝင်ခွင့်အနိမ့်ဆုံးရမှတ် (EMCP)",
      },
    ],
    difficulty: 4.8,
    duration: "၅ နှစ်",
    description:
      "လူတွေ ဝင်နေရုံသက်သက်မဟုတ်ဘဲ သက်သောင့်သက်သာ (comfort)၊ လုပ်ဆောင်ချက်ပြေလည်မှု (function) နှင့် ခံစားချက်အနှစ်သာရ ပေးစွမ်းနိုင်မည့် အဆောက်အဦနှင့် မြို့ပြပတ်ဝန်းကျင်များကို ဖန်တီးဒီဇိုင်းဆွဲသည့် ပညာရပ်ဖြစ်သည်။",
    intake: "~၂၅–၃၀ ဦး/နှစ် (မနှစ်က ၃၀ ဦး)",
    theoryPractical: "Design Studio, Jury & Model လက်တွေ့များ",
    laptopWhen: "First Year (သို့) Second Year (Project စချိန်)",
    laptopSpec: "Gaming Laptop (RAM များများ — MSI, Asus, Lenovo)၊ ခန့်မှန်း ကျပ်သိန်း ၃၀–၄၀ (MacBook အဆင်မပြေ)",
    extraTools: "ဌာနမှ ရောင်းပေးသည့် Drawing Tools (Triangle ruler, T-square, ခဲတံ၊ ကော်ပတ်စားပြား၊ tape၊ ထောက်ချွန်)",
    grade12Focus: ["English", "Mathematics", "Chemistry", "Physics"],
    bestFor:
      "အရှုံးမပေးဘဲ ပင်ပန်းဒဏ်ခံနိုင်သူ၊ Jury ဝေဖန်ချက်တွေကနေ ဒီဇိုင်းပိုကောင်းအောင် ပြင်ဆင်နိုင်စိတ်ရှိသူ၊ တီထွင်ဖန်တီးမှုနှင့် အလှအပအမြင် နှစ်သက်သူများ။",
    misconceptions: [
      "ပုံဆွဲတတ်ရုံနဲ့ Archi တက်နိုင်တယ်ဆိုတာ မမှန်ပါ — Design concept, Structure, ရာသီဥတု (Climate), Materials/Estimate, မြို့ပြဥပဒေ (Law) နဲ့ Time management အားလုံး လိုအပ်ပါတယ်။",
    ],
    courses: [
      "Hand Sketching & Proportion (Golden Ratio, Tone, Geometry)",
      "Design Studio (တစ်လ project ၁ ခု & Jury)",
      "ESBD (Environmental Science & Building Technology)",
      "BECM (Building Economics & Construction Management)",
      "AMC (Architectural Material & Construction)",
      "Civil ဆက်စပ် (Mechanics, Timber, Survey, Structure, RC)",
      "Law (YCDC Law & National Building Code)",
      "Urban Planning, Landscape & Lighting (EP မှ သင်)",
      "History (အရှေ့/အနောက် ဗိသုကာသမိုင်း) & Theory",
    ],
    hardSubjects: [
      "Civil နှင့် ဆက်စပ်သည့် တွက်ချက်မှုဘာသာရပ်များ (Mechanics, Structure, RC)",
      "Jury နီးချိန် Time management နှင့် Design Concept စဉ်းစားခြင်း",
    ],
    software: ["AutoCAD", "SketchUp", "D5 Render", "Lumion"],
    studyTips:
      "Step-by-step သွားပါ — (၁) Research & Design စဉ်းစား (၂) Plan ဆွဲပြီး ဆရာမစစ်ဆေးချက်ယူ (၃) 3D ထောင်ပြ (၄) Feedback အတိုင်း ပြင်ဆင်ပါ။ ရှေ့ပိုင်းမှာ အချိန်ဆွဲရင် Jury နီးတဲ့တစ်ပတ် မအိပ်မနေ ရုန်းရတတ်ပါတယ်။",
    jobs: [
      "Drafter (စတင်အဆင့်)",
      "Junior Architect → Senior Architect",
      "Licensed Architect (ဘွဲ့ရပြီး အတွေ့အကြုံပြည့်မှ ဖြေဆို)",
      "Interior Designer / Landscape Architect",
      "Urban Planner",
    ],
    internship: "များသောအားဖြင့် Final Year (5th Year အပြီး) — အချို့ဂျူနီယာများ အစောဆင်းနိုင်",
    abroadCountries: ["စင်ကာပူ", "ဂျပန်", "ဩစတြေးလျ", "အီတလီ", "ဆွစ်ဇာလန်"],
    relatedMajors: ["Civil Engineering (အနီးစပ်ဆုံး)", "EP (Lighting ဘာသာဆက်စပ်)"],
    futureTrend:
      "၂၀၃၀ ဝန်းကျင်တွင် Neo-futurism စတိုင် ပိုမိုလွှမ်းမိုးလာနိုင်ပြီး Contemporary, Modern, Minimalist စတိုင်များ ဆက်လက်ခေတ်စားမည်။ AI ကို Research နဲ့ Rendering မှာ သုံးကြသော်လည်း Floor Plan ကို AI တိုက်ရိုက်ထုတ်ခိုင်းလို့ အဆင်မပြေသေး။",
    topSkills: [
      "Time Management & Creativity",
      "AutoCAD & SketchUp",
      "D5 / Lumion Rendering",
      "Design Presentation & Jury Resilience",
    ],
    seniorTips:
      "ကျောင်းမှာ free budget နဲ့ စိတ်ကြိုက်ဆွဲခွင့်ရပေမယ့် လုပ်ငန်းခွင်မှာ client နဲ့ budget ကန့်သတ်ချက်ရှိပါတယ်။ Jury မှာ ဝေဖန်ခံရရင် စိတ်ဓာတ်မကျဘဲ ဒီဇိုင်းပိုကောင်းလာဖို့ ပြင်ဆင်နိုင်တဲ့စိတ်ထား မွေးထားပါ။",
    careerRoadmap: [
      "Year 1: Hand Sketching, Proportion & Small Models",
      "Year 2: Design Studio Projects, History & Materials",
      "Year 3: Structure (with Civil), AMC, ESBD & Lighting",
      "Year 4: Law (YCDC/NBC), BECM & Larger Studio Projects",
      "Year 5: Urban / Landscape Group Project, Thesis & Internship",
    ],
    activitiesPhotos: [],
    dataSourceNote: "TU (မှော်ဘီ) Architecture Senior အင်တာဗျူး မှတ်စု",
    qa: [
      {
        question: "တစ်နှစ်ကို Project နဲ့ Model ဘယ်နှစ်ခု လုပ်ရလဲ?",
        answer:
          "တစ်နှစ်လျှင် project ၄ ခု လုပ်ရလေ့ရှိပြီး အဲ့ဒီထဲက ဆရာမသတ်မှတ်တဲ့ project ၁ ခုကို ကိုယ်ပိုင် Model ချိုးပြီး တင်ပြရပါတယ်။",
        source: "Archi Senior",
      },
      {
        question: "First Year ကတည်းက Laptop ဝယ်ရမလား?",
        answer:
          "1st Year ကတည်းက computer course စသင်လို့ ဝယ်ထားရင် အဆင်ပြေဆုံးပါ (2nd Year မှာ project စလုပ်)။ မဝယ်နိုင်သေးရင် ဌာန computer room က desktop တွေနဲ့ စသုံးလို့ရပါတယ်။",
        source: "Archi Senior",
      },
      {
        question: "Archi မှာ AI ကို ဘယ်နေရာတွေမှာ သုံးလဲ?",
        answer:
          "Research (အချက်အလက်ရှာ) နဲ့ Rendering (Gemini စသည်ဖြင့် prompt ပေးပြီး ပုံစံထုတ်) မှာ သုံးကြပါတယ်။ Floor Plan ကိုတော့ AI နဲ့ တိုက်ရိုက်ဆွဲခိုင်းလို့ အဆင်မပြေပါဘူး။",
        source: "Archi Senior",
      },
      {
        question: "Individual လုပ်ရတာများလား၊ Group Project များလား?",
        answer:
          "ကျောင်းမှာ project အများစုက Individual ပါ (1st Year model အသေးနဲ့ 5th Year urban/landscape တွေမှာ Group ရှိပါတယ်)။ လုပ်ငန်းခွင်မှာတော့ project အရွယ်အစားအပေါ် မူတည်ပါတယ်။",
        source: "Archi Senior",
      },
      {
        question: "Licensed Architect လိုင်စင် ဘယ်တော့ရနိုင်လဲ?",
        answer:
          "ကျောင်းတက်နေစဉ် လျှောက်လို့မရပါဘူး။ Drafter → Junior → Senior Architect အဆင့်ဆင့်တက်ပြီး ဘွဲ့ရလုပ်ငန်းအတွေ့အကြုံ ပြည့်မီမှ စာမေးပွဲဖြေ လျှောက်ထားနိုင်ပါတယ်။",
        source: "Archi Senior",
      },
    ],
    icon: Home,
  },
  {
    id: 7,
    majorCode: "CEIT",
    name: "Computer Engineering & Information Technology",
    myanmarName: "ကွန်ပျူတာအင်ဂျင်နီယာနှင့် သတင်းအချက်အလက်နည်းပညာ",
    category: "Tech & Electronics",
    cutoffMark: 269,
    cutoffHistory: [
      {
        academicYear: "2025-2026",
        university: TU_HMAWBI,
        cutoffMark: 269,
        isOfficial: true,
        note: "တရားဝင် ဝင်ခွင့်အနိမ့်ဆုံးရမှတ် (EMCP)",
      },
    ],
    difficulty: 4.8,
    duration: "၅ နှစ်",
    description:
      "ကွန်ပျူတာ ဟာ့ဒ်ဝဲလ်၊ ဆော့ဖ်ဝဲလ်စနစ်များနှင့် သတင်းအချက်အလက်နည်းပညာရပ်များကို ပေါင်းစပ်လေ့လာသည့် မေဂျာဖြစ်သည်။ Software Engineering, Databases, Networking, Cybersecurity, AI နှင့် Web/App Development တို့ကို သင်ယူရသည်။",
    laptopWhen: "Second / Third Year မှစ၍ အထောက်အကူပြု (Budget အလိုက် ၁–၂ နှစ်အတွင်း)",
    grade12Focus: ["Mathematics", "Physics", "English"],
    courses: [
      "Programming (Python / C++)",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Operating Systems & Computer Architecture",
      "Computer Networks & Cybersecurity",
      "Software Engineering & Web Development",
    ],
    software: ["VS Code", "Git & GitHub", "Python / C++ / TypeScript", "SQL / PostgreSQL"],
    studyTips:
      "ကျောင်းမှာ ၅ နှစ်သင်သမျှက အခြေခံ (Basic) ဖြစ်တဲ့အတွက် ကိုယ်ပိုင် mini project တွေ၊ GitHub portfolio နဲ့ AI textbook တွေကို ကိုယ်တိုင်ဖတ်ပြီး လက်တွေ့လုပ်ကြည့်ပါ။",
    jobs: [
      "Software Engineer / Full-Stack Developer",
      "AI / ML Engineer & Data Engineer",
      "Network / Cloud Engineer",
      "Database Administrator (DBA)",
      "Cybersecurity Analyst / IT Consultant",
    ],
    relatedMajors: ["EC (Electronics)", "MC (Mechatronics)"],
    futureTrend:
      "၂၀၃၀ ဝန်းကျင်တွင် AI ဖြင့် Computer လုပ်ငန်းအများစု လုပ်နိုင်လာမည်ဖြစ်ပြီး Data သည် အရေးကြီးဆုံး Asset ဖြစ်လာမည်။ AI Engineering, ML Engineering နှင့် Model အသုံးချမှု နယ်ပယ်များ ပိုမိုကြီးထွားလာမည် (အထွေထွေ IT Senior မှတ်စု)။",
    topSkills: [
      "Data Structures & Algorithms",
      "Web / Software Development",
      "Data & AI Tooling",
      "Git / Communication & PR Skills",
    ],
    seniorTips:
      "ပရိုဂရမ်းမင်းကို စာအုပ်ထဲကတင်မကဘဲ လက်တွေ့ project တွေ ရေးကြည့်ပါ။ AI ကို Productivity အတွက် မဖြစ်မနေ သုံးတတ်အောင်လုပ်ပြီး Communication / Social skill ကိုလည်း မျှတအောင် တည်ဆောက်ပါ။",
    careerRoadmap: [
      "Year 1: Introduction to Programming (Python/C++)",
      "Year 2: Data Structures & OOP",
      "Year 3: Operating Systems & Computer Networks",
      "Year 4: Software Engineering, AI & Cybersecurity",
      "Year 5: Final Year Capstone Project",
    ],
    activitiesPhotos: [],
    dataSourceNote: "အထွေထွေ IT အင်တာဗျူး မှတ်စုနှင့် သင်ရိုးအကျဉ်း (TU မှော်ဘီ CEIT အင်တာဗျူး အသေးစိတ် ထပ်မံဖြည့်စွက်ရန်)",
    icon: Cpu,
  },
  {
    id: 6,
    majorCode: "EC",
    name: "Electronic Engineering",
    myanmarName: "အီလက်ထရောနစ်အင်ဂျင်နီယာ",
    category: "Tech & Electronics",
    cutoffMark: 256,
    cutoffHistory: [
      {
        academicYear: "2025-2026",
        university: TU_HMAWBI,
        cutoffMark: 256,
        isOfficial: true,
        note: "တရားဝင် ဝင်ခွင့်အနိမ့်ဆုံးရမှတ် (EMCP)",
      },
      {
        academicYear: "2024-2025",
        university: TU_HMAWBI,
        cutoffMark: 245,
        isOfficial: false,
        note: "ဂျူနီယာ အင်တာဗျူး မှတ်စုအရ ခန့်မှန်း ၂၄၀–၂၅၀ ဝန်းကျင်",
      },
    ],
    difficulty: 4.7,
    duration: "၅ နှစ်",
    description:
      "Control ပိုင်း၊ Sensor, Circuit Analysis, Semiconductor, Microchips, Embedded Systems (Microcontroller/Arduino) နှင့် EV system များကို အဓိက လေ့လာသင်ယူရသည့် မေဂျာဖြစ်သည်။ Programming / Coding အခြေခံလည်း ပါဝင်သည်။",
    intake: "~၆၀–၈၂ ဦး/နှစ်",
    theoryPractical: "Theory ပိုများ (Assignment / Practical ရှိ၊ အပြင်လေ့လာမှုလို)",
    laptopWhen: "Second Year (First Sem — Multisim စသင်ချိန်)",
    laptopSpec: "Gaming Laptop (CPU/RAM မြင့်မြင့် — Arduino, C program, IT software များ run နိုင်ရန်)",
    extraTools: "Multimeter ကို ဌာနမှ ထောက်ပံ့၊ Project အတွက် jumper wire, resistor, capacitor, 9V/12V battery, sensor များ ဝယ်ရ",
    grade12Focus: ["Physics (Ch 12 Magnetic, Diode, Electricity)", "Mathematics (Integration, Differentiation)"],
    bestFor:
      "ကွန်ပျူတာ/ဖုန်း chip ပြားများနှင့် ဆားကစ်ပစ္စည်းများကို စိတ်ဝင်စားသူ၊ စက်ပစ္စည်းများကို ဖွင့်ဖောက်စူးစမ်း ကလိရတာ နှစ်သက်သူများ။",
    misconceptions: [
      "TV / Air-con ပြင်ရတဲ့ မေဂျာသက်သက် မဟုတ်ပါ — Programming, HDL, Microcontroller, Control နဲ့ EV system တွေ ပါဝင်ပါတယ်။",
      "EP မေဂျာနဲ့ မတူပါ — အိမ်တွင်းမီးကြိုးသွယ်တန်းခြင်း (house wiring) ထက် circuit, chip နဲ့ control ပိုင်းကို အဓိကထားပါတယ်။",
    ],
    courses: [
      "Circuit Analysis & Diode / Analog Electronics",
      "Digital Electronics & HDL (Hardware Description Language)",
      "Microprocessors / Microcontrollers (8085/8086/8051)",
      "Arduino & Embedded Systems",
      "Control Systems & Sensors",
      "IT / Programming အခြေခံ (3rd Year 1st Sem)",
      "EP ဆက်စပ်ဘာသာ (3rd Year 2nd Sem)",
    ],
    hardSubjects: [
      "HDL (Hardware Description Language — 0/1 binary)",
      "Digital / Analog Electronics (0/1 တွက်ချက်မှုများ)",
    ],
    software: ["Multisim", "MATLAB", "Arduino IDE", "C Programming"],
    studyTips:
      "တစ်နေ့စာ တစ်နေ့ self-study လုပ်ပါ — မလုပ်နိုင်ရင်တောင် စာသင် ၂ လပြီးချိန် (စာမပုံခင်) စလုပ်ပါ။ 1st Year မှာ Theory အခြေခံပိုင်နိုင်အောင်လုပ်ပြီး Practical လုပ်ချိန် Safety သတိထားပါ။",
    jobs: [
      "Electronics / Hardware Design Engineer",
      "Embedded Systems Developer",
      "စက်ရုံ / ကုမ္ပဏီ Circuit စစ်ဆေးရေး (Job Fair / စီနီယာချိတ်ဆက်မှု)",
      "IT နယ်ပယ် / ဘဏ် IT ပိုင်း (ကူးပြောင်းရန် လွယ်ကူ)",
      "ကွန်ပျူတာ/ဖုန်း ပြုပြင်ရေး သို့မဟုတ် ကျောင်းဆရာ/ဆရာမ",
    ],
    startingSalary: "ကျပ် ၁၀ သိန်းခန့် (ကျွမ်းကျင်မှုအပေါ် မူတည် — ဂျူနီယာ ခန့်မှန်း)",
    internship: "Final Year (အများအားဖြင့် ဌာနမှ ပြင်ပဆင်းခွင့်ပြု) — Portfolio ကို 2nd Year မှ စပြင်သင့်",
    abroadCountries: ["စင်ကာပူ", "ထိုင်း", "နိုင်ငံတကာ Networking / Tech နိုင်ငံများ"],
    relatedMajors: ["IT / CEIT (ကူးပြောင်းရန် လွယ်ကူ)", "EP (3rd Year တွဲသင်)"],
    futureTrend:
      "၂၀၃၀ တွင် EC သည် IT နှင့် အလွန်နီးစပ်သွားမည်ဖြစ်ပြီး Circuit, Robotics နှင့် MCU (Microcontroller Unit) နယ်ပယ်များ ဆက်လက်ဖွံ့ဖြိုးမည်။",
    topSkills: [
      "Multisim & Circuit Design",
      "Arduino / Embedded Coding",
      "Safety Awareness (Practical)",
      "Communication Skill (50/50 Life Balance)",
    ],
    seniorTips:
      "1st Year ကတည်းက CPU/RAM နိမ့်တဲ့ laptop စောဝယ်မိတတ်တာကို သတိထားပါ (2nd Year မှ ဝယ်တာအကောင်းဆုံး)။ နိုင်ငံခြားထွက်ရန် ရည်ရွယ်သူတွေအတွက် အခွင့်အလမ်းကောင်းတဲ့ မေဂျာဖြစ်ပါတယ်။",
    careerRoadmap: [
      "Year 1: Minor Subjects & Electrical Basics",
      "Year 2: Circuit Analysis, Multisim, Analog/Digital & First Project",
      "Year 3: Arduino, IT (Sem 1) & EP (Sem 2) Joint Courses",
      "Year 4: Microcontrollers, Signal/Control & Field Trips",
      "Year 5: Circuit/Software Capstone Thesis & Internship",
    ],
    activitiesPhotos: [],
    dataSourceNote: "TU (မှော်ဘီ) EC Senior & Junior အင်တာဗျူး မှတ်စုများ",
    qa: [
      {
        question: "EC မှာ ဘယ်ဘာသာရပ်တွေ အခက်ခဲဆုံးလဲ?",
        answer:
          "Senior ဘက်မှာ HDL (Hardware Description Language) နဲ့ Junior ဘက်မှာ Digital / Analog (0 နဲ့ 1 binary တွက်ချက်မှု) တို့က ရှုပ်ထွေးပြီး ခက်ခဲတတ်ပါတယ်။",
        source: "EC Senior & Junior",
      },
      {
        question: "EC ကနေ IT ဘက် ကူးပြောင်းလို့ ရသလား?",
        answer:
          "ရပါတယ်။ 2nd Year ကတည်းက Arduino နဲ့ software အခြေခံ သင်ရသလို 3rd Year မှာလည်း IT ဆရာတွေနဲ့ တွဲသင်ရလို့ ကြိုးစားရင် IT နယ်ပယ်ဘက် ကူးဖို့ လွယ်ကူပါတယ်။",
        source: "EC Senior & Junior",
      },
      {
        question: "Fresher တွေ အများဆုံး လုပ်မိတတ်တဲ့ အမှားတွေက?",
        answer:
          "(၁) Practical လုပ်ချိန် Safety မဂရုစိုက်မိတာ၊ (၂) မတိုင်ပင်ဘဲ 1st Year မှာ spec နိမ့် laptop စောဝယ်မိတာ၊ (၃) 1st Year ကတည်းက theory အခြေခံ မခိုင်အောင်ထားမိတာ။",
        source: "EC Junior",
      },
      {
        question: "Field Trip ဘယ်နေရာတွေ သွားရသလဲ?",
        answer:
          "1st Year မှာ လေယာဉ်နဲ့ဆိုင်တဲ့ ကျောင်း၊ 4th Year မှာ ဓာတ်မြေဩဇာစက်ရုံနဲ့ ဆက်သွယ်ရေး/ထုတ်လွှင့်ရေးဌာန (MRTV/MTP) တွေ သွားရပါတယ်။",
        source: "EC Senior",
      },
    ],
    icon: Cpu,
  },
  {
    id: 5,
    majorCode: "EP",
    name: "Electrical Power Engineering",
    myanmarName: "လျှပ်စစ်စွမ်းအား အင်ဂျင်နီယာ",
    category: "Process & Energy",
    cutoffMark: 254,
    cutoffHistory: [
      {
        academicYear: "2025-2026",
        university: TU_HMAWBI,
        cutoffMark: 254,
        isOfficial: true,
        note: "တရားဝင် ဝင်ခွင့်အနိမ့်ဆုံးရမှတ် (EMCP)",
      },
    ],
    difficulty: 4.6,
    duration: "၅ နှစ်",
    description:
      "လျှပ်စစ်စွမ်းအင် ထုတ်လုပ်ခြင်း၊ ပို့လွှတ်ခြင်း၊ ဖြန့်ဖြူးခြင်း၊ ဓာတ်အားပေးစနစ် ဘေးကင်းလုံခြုံရေးနှင့် ပြန်လည်ပြည့်ဖြိုးမြဲစွမ်းအင် (Renewable Energy) တို့ကို အဓိက လေ့လာရသည့် အင်ဂျင်နီယာ မေဂျာဖြစ်သည်။",
    grade12Focus: ["Physics", "Mathematics"],
    courses: [
      "Electrical Machines",
      "Power System Analysis",
      "High Voltage Engineering",
      "Power Electronics",
      "Power System Protection & Safety",
    ],
    software: ["AutoCAD Electrical", "MATLAB / Simulink", "PLC Basics"],
    jobs: [
      "Power Grid Engineer (ဓာတ်အားလိုင်း အင်ဂျင်နီယာ)",
      "Electrical Design Engineer",
      "Plant / Maintenance Engineer",
      "Renewable Energy Consultant (Solar / Hydro)",
    ],
    relatedMajors: ["EC (3rd Year တွဲသင်)", "MC (Electric/Control)", "CE (Building Lighting/MEP)"],
    topSkills: [
      "Power Grid Analysis",
      "Electrical Safety Protocol",
      "Power Electronics",
      "Renewable Energy",
    ],
    seniorTips:
      "High voltage စနစ်တွေနဲ့ အလုပ်လုပ်ရမှာဖြစ်လို့ Safety protocol တွေကို စနစ်တကျ သင်ယူထားပါ။ လျှပ်စစ်ဓာတ်အားပေးစက်ရုံ လေ့လာရေးခရီးစဉ်တွေကို မလွတ်တမ်းလိုက်ပါ။",
    careerRoadmap: [
      "Year 1: Electrical Fundamentals",
      "Year 2: AC/DC Machines & Power Systems",
      "Year 3: High Voltage Engineering",
      "Year 4: Renewable Power Integration",
      "Year 5: Power Transmission Thesis",
    ],
    activitiesPhotos: [],
    dataSourceNote: "သင်ရိုးအကျဉ်း (TU မှော်ဘီ EP Senior/Junior အင်တာဗျူး အသေးစိတ် ထပ်မံဖြည့်စွက်ရန်)",
    icon: Zap,
  },
  {
    id: 8,
    majorCode: "ME",
    name: "Mechanical Engineering",
    myanmarName: "စက်မှုအင်ဂျင်နီယာ",
    category: "Infrastructure",
    cutoffMark: 246,
    cutoffHistory: [
      {
        academicYear: "2025-2026",
        university: TU_HMAWBI,
        cutoffMark: 246,
        isOfficial: true,
        note: "တရားဝင် ဝင်ခွင့်အနိမ့်ဆုံးရမှတ် (EMCP)",
      },
      {
        academicYear: "2024-2025",
        university: TU_HMAWBI,
        cutoffMark: 241,
        isOfficial: false,
        note: "ဂျူနီယာ အင်တာဗျူး မှတ်စုအရ ယခင်နှစ်များ ၂၄၀–၂၄၁ ခန့်",
      },
    ],
    difficulty: 4.7,
    duration: "၅ နှစ်",
    description:
      "စက်ပစ္စည်းများ၏ အလုပ်လုပ်ပုံ၊ Material အသုံးချမှု၊ Thermodynamics, Fluid Mechanics နှင့် Machine Design တို့ကို အဓိက လေ့လာရပြီး Construction, ရေကြောင်း၊ လေကြောင်း၊ ကုန်းကြောင်းနှင့် စက်မှုလုပ်ငန်းအားလုံးတွင် အသုံးချနိုင်သည့် ကျယ်ပြန့်သည့် မေဂျာဖြစ်သည်။",
    intake: "~၄၀–၅၀ ဦး/နှစ်",
    theoryPractical: "Theory 70% / Practical 30%",
    laptopWhen: "Fourth / Fifth Year (Thesis ချိန် — သင်တန်းတက်လိုပါက 1st Year)",
    laptopSpec: "Gaming Laptop (Core i7 12th Gen, RAM 16GB မဖြစ်မနေ — 8GB မဝယ်သင့်, NVMe SSD 512GB)",
    extraTools: "Calculator နှင့် Drawing tools အစုံအလင် (Vernier caliper စသည် 1st Year lab မှာ သင်)",
    grade12Focus: ["Physics (အဓိက)", "Chemistry (Material ပိုင်း)"],
    bestFor:
      "စက်ယန္တရားများ အလုပ်လုပ်ပုံ၊ Material အသုံးချမှု၊ Fluid, Kinematics နှင့် Mechanics တို့ကို စိတ်ဝင်စားသူများ။",
    misconceptions: [
      "Workshop မှာ စက်ပြင်စားရတဲ့ အဆင့်လောက်ပဲ မဟုတ်ပါ — Construction, ရေကြောင်း၊ လေကြောင်း (အင်ဂျင်စစ်ဆေးရေး) နဲ့ Industrial ကဏ္ဍအားလုံးမှာ လုပ်ကိုင်နိုင်ပါတယ်။",
    ],
    courses: [
      "Workshop & Engineering Drawing",
      "Mechanics & Strength of Materials",
      "Thermodynamics (Mechanical ရဲ့ အသက်သွေးကြော)",
      "Fluid Mechanics",
      "Theory of Machine & Machine Design",
      "Material Science",
    ],
    hardSubjects: [
      "Thermodynamics (နားလည်ရခက်သည်ထက် စာများလွန်းသဖြင့် စာပိတတ်)",
    ],
    software: ["AutoCAD (အခြေခံ)", "SolidWorks", "ANSYS", "Fusion 360"],
    studyTips:
      "အဓိက တစ်ချက်တည်းမှာ 'ကျောင်းမှန်မှန်တက်ခြင်း' ပါ။ 3rd Year လောက်ကစပြီး Drawing နဲ့ CAD skill တွေ စုဆောင်းထားပါ။ 'အချိန်တန်ရင် အောင်သွားမှာပါ' ဆိုတဲ့ အယူအဆမှားကို ရှောင်ပါ။",
    jobs: [
      "Mechanical / Design Engineer",
      "Aerospace / Automotive / Marine Engineer",
      "HVAC Engineer (လေအေးပေးစနစ်)",
      "Construction Site / Plant Maintenance Engineer",
      "Senior / Project Engineer → Management",
    ],
    startingSalary: "ကျပ် ၈–၉ သိန်းခန့် (Fresh Graduate — ဂျူနီယာ ခန့်မှန်း)",
    internship: "Second Year မှစ၍ AutoCAD / Drawing အခြေခံ စတင်ပြင်ဆင်ထားသင့်",
    abroadCountries: ["ဂျပန် (ဂျပန်စာ)", "အင်္ဂလိပ်စာ skill ကောင်းသည့် နိုင်ငံများ"],
    relatedMajors: ["Archi (AutoCAD)", "Civil (Material/Construction)", "EP / EC (စနစ်သစ် တွဲသင်)"],
    futureTrend:
      "၂၀၃၀ တွင် EV/မော်တော်ယာဉ်နှင့် အင်ဂျင်နည်းပညာများ (ဥပမာ Tesla) ပိုမိုမြန်ဆန်တိုးတက်လာပြီး စက်မှုထုတ်လုပ်မှု (Production) အဆင့်မြင့်တက်လာမည်။",
    topSkills: [
      "AutoCAD & SolidWorks / ANSYS",
      "Thermodynamics & Fluid",
      "Social / Communication & Leadership",
      "Problem Solving & Critical Thinking",
    ],
    seniorTips:
      "ကျောင်းမှန်မှန်တက်၊ စာသေချာလုပ်ပြီး Club တွေမှာလည်း ပျော်ပျော်ရွှင်ရွှင် ပါဝင်ပါ။ နားမလည်တဲ့ စာကိုတောင် စိတ်ဝင်စားနေရင် ME နဲ့ ကိုက်ညီပါတယ် — အလုပ်အကိုင်နယ်ပယ် အရမ်းကျယ်ပြန့်တဲ့ မေဂျာပါ။",
    careerRoadmap: [
      "Year 1: Workshop, Physics/Chemistry Lab & Engineering Graphics",
      "Year 2: Mechanics, Thermodynamics & Start AutoCAD",
      "Year 3: Fluid Mechanics, Theory of Machine & CAD Practice",
      "Year 4: Machine Design, HVAC & Control Systems",
      "Year 5: Thesis (e.g. Aerospace / Material / Design) & Internship",
    ],
    activitiesPhotos: [],
    dataSourceNote: "TU (မှော်ဘီ) Mechanical Junior အင်တာဗျူး မှတ်စု",
    qa: [
      {
        question: "ME မှာ အခက်ခဲဆုံး ဘာသာရပ်က ဘာလဲ?",
        answer:
          "Thermodynamics ပါ။ နားလည်ရခက်တာထက် စာများလွန်းလို့ စာပိတတ်တဲ့ ဘာသာရပ်ဖြစ်ပါတယ်။",
        source: "ME Junior",
      },
      {
        question: "Laptop ဝယ်မယ်ဆိုရင် ဘာ Spec ဖြစ်သင့်လဲ?",
        answer:
          "Gaming Laptop (Core i7 12th Gen, RAM 16GB — 8GB မဝယ်သင့်ပါ, NVMe SSD 512GB) အကြံပြုပါတယ်။ 4th/5th Year Thesis ချိန်မှ မဖြစ်မနေလိုပါတယ်။",
        source: "ME Junior",
      },
      {
        question: "Thesis မှာ ဘယ်လို Topic တွေ လုပ်လို့ရလဲ?",
        answer:
          "နယ်ပယ်များလို့ မိမိစိတ်ဝင်စားရာ ရွေးနိုင်ပါတယ်။ ဥပမာ — Aerospace ပိုင်း (ဒီဇိုင်း၊ လုပ်ဆောင်ပုံ သို့မဟုတ် material ရွေးချယ်မှု)။",
        source: "ME Junior",
      },
      {
        question: "စတင်လစာနဲ့ ၃–၅ နှစ်အတွင်း တိုးတက်မှုက ဘယ်လိုလဲ?",
        answer:
          "Fresh graduate အနေနဲ့ ကျပ် ၈–၉ သိန်းခန့် ရနိုင်မယ်လို့ ခန့်မှန်းရပြီး ၃–၅ နှစ်အတွင်း Site/Design → Senior/Project Engineer → Management အထိ တက်လှမ်းနိုင်ပါတယ်။",
        source: "ME Junior",
      },
    ],
    icon: Settings,
  },
  {
    id: 9,
    majorCode: "MC",
    name: "Mechatronics Engineering",
    myanmarName: "မက္ကာထရိုနစ်အင်ဂျင်နီယာ",
    category: "Tech & Electronics",
    cutoffMark: 240,
    cutoffHistory: [
      {
        academicYear: "2025-2026",
        university: TU_HMAWBI,
        cutoffMark: 240,
        isOfficial: true,
        note: "တရားဝင် ဝင်ခွင့်အနိမ့်ဆုံးရမှတ် (EMCP) — အမြင့်ဆုံး ~၃၆၃",
      },
    ],
    difficulty: 4.8,
    duration: "၅ နှစ်",
    description:
      "Robotics, PLC (Programmable Logic Controller), Control စနစ်များနှင့် Coding (C++/Python) တို့ကို ပေါင်းစပ်လေ့လာရသည့် အလိုအလျောက်စက်ရုပ်နည်းပညာ မေဂျာဖြစ်သည်။",
    intake: "~၅၀ ဦး/နှစ်",
    theoryPractical: "Theory 70% / Practical 30%",
    laptopWhen: "Third Year",
    laptopSpec: "Gaming Laptop (RAM 16GB, CPU Gen 10/11, RTX 3050 graphic card ခန့်)",
    extraTools: "ကြိုဝယ်ရန် မလို — ပြုလုပ်မည့် Project အပေါ် မူတည်၍သာ ဝယ်ယူရ",
    grade12Focus: ["Mathematics", "Physics (Ch 9 & Ch 10)"],
    bestFor:
      "AI နှင့် Robotics နယ်ပယ်ကို စိတ်ဝင်စားသူ၊ စက်ရုပ်နှင့် အလိုအလျောက်စက်မှု ထိန်းချုပ်ရေးကို ဝါသနာပါသူများ။",
    misconceptions: [
      "EC မေဂျာနဲ့ ရောထွေးတတ်ကြပါတယ် — MC က Robotics, PLC နဲ့ စက် Control ပိုင်းကို အဓိကထားပါတယ်။",
    ],
    courses: [
      "Robotics & Automation",
      "PLC (Control ပိုင်း)",
      "Digital Systems",
      "Coding (C++ / Python)",
      "Sensors & Actuators",
      "EMC & Control Systems",
    ],
    hardSubjects: [
      "PLC (Control ပိုင်း — သေချာလေ့လာမှ နားလည်)",
      "EMC ပိုင်း",
    ],
    software: ["Python", "C++", "PLC Software"],
    studyTips:
      "YouTube မှာ တင်ထားတဲ့ သင်ခန်းစာတွေကို ရှာဖွေလေ့လာပါက ပိုနားလည်လွယ်ပါတယ်။ 1st Year စာတွေကို သေချာကြည့်ထားပြီး ကျောင်း club/activity တွေမှာလည်း ပါဝင်ပါ။",
    jobs: [
      "Automation / PLC Control Engineer",
      "Robotics Specialist",
      "စက်ရုံကြီးများရှိ စက်ကိရိယာ ထိန်းချုပ်ရေး အင်ဂျင်နီယာ",
      "Instrumentation & Control Engineer",
    ],
    startingSalary: "Internship ~ကျပ် ၆.၅ သိန်း၊ ဘွဲ့ရပြီး ~ကျပ် ၈ သိန်း (ဂျူနီယာ ပြောကြားချက်)",
    internship: "Third Year First Sem မှ စတင်ပြင်ဆင်သင့်",
    abroadCountries: ["PLC နှင့် Robotics demand ရှိသော စက်မှုနိုင်ငံများ"],
    relatedMajors: ["EP (Electric)", "EC (Electronics)", "ME (Mechanical)"],
    futureTrend:
      "၂၀၃၀ တွင် စက်မှုလုပ်ငန်းများ ပိုမိုတွင်ကျယ်လာသဖြင့် Robotics နှင့် Control ပိုင်း လိုအပ်ချက် အလွန်မြင့်မားလာမည်။",
    topSkills: [
      "Python & C++",
      "PLC Programming & Control",
      "Robotics & Sensors",
      "Management (စီမံခန့်ခွဲနိုင်စွမ်း)",
    ],
    seniorTips:
      "မေဂျာမဝင်ခင် Python နဲ့ အင်္ဂလိပ်စာကို ကြိုလေ့လာထားပါ။ ကျောင်းက project အသေးလေးတွေကို ကိုယ်တိုင်လုပ်ကြည့်ရင် ဒီမေဂျာနဲ့ ကိုက်ညီမှု ရှိမရှိ တန်းသိနိုင်ပါတယ်။",
    careerRoadmap: [
      "Year 1: Basic Electronics, Math/Physics & Mechanical Basics",
      "Year 2: Digital Systems & Coding (C++)",
      "Year 3: PLC, Control, Sensors & Prep Internship",
      "Year 4: Robotics & Industrial Automation",
      "Year 5: PLC / Control Final Year Project",
    ],
    activitiesPhotos: [],
    dataSourceNote: "TU (မှော်ဘီ) MC Junior အင်တာဗျူး မှတ်စု",
    qa: [
      {
        question: "MC ကနေ ဘယ်နယ်ပယ်တွေကို ကူးပြောင်းလို့ရလဲ?",
        answer:
          "EP (Electric), EC နဲ့ Mechanical နယ်ပယ်တွေကို ကူးပြောင်းလုပ်ကိုင်နိုင်ပါတယ်။",
        source: "MC Junior",
      },
      {
        question: "Final Year Project တွေမှာ ဘာတွေ လုပ်ကြလဲ?",
        answer:
          "အများစုက PLC project တွေနဲ့ စက် Control ပိုင်း project တွေကို လုပ်ဆောင်ကြပါတယ်။",
        source: "MC Junior",
      },
      {
        question: "လစာအခြေအနေ ဘယ်လောက် ရှိသလဲ?",
        answer:
          "စီနီယာတွေ Internship မှာ ကျပ် ၆ သိန်းခွဲခန့်၊ ဘွဲ့ရပြီးစ ကျပ် ၈ သိန်းခန့် ရကြပြီး အတွေ့အကြုံရလာတာနဲ့အမျှ ပိုမိုမြင့်မားလာနိုင်ပါတယ်။",
        source: "MC Junior",
      },
      {
        question: "Laptop ဘယ်အချိန်ဝယ်ပြီး ဘာ Spec သင့်တော်လဲ?",
        answer:
          "3rd Year လောက်မှ စလိုပါတယ်။ RAM 16GB, CPU Gen 10/11 နဲ့ RTX 3050 graphic card ပါတဲ့ Gaming Laptop ဆို အဆင်ပြေပါတယ်။",
        source: "MC Junior",
      },
    ],
    icon: Bot,
  },
];

export const MAJORS_BY_CODE: Record<string, EnrichedMajorData> = Object.fromEntries(
  MAJORS_DATA.map((m) => [m.majorCode.toUpperCase(), m])
);

export function findEnrichedMajor(majorCode?: string, name?: string): EnrichedMajorData | undefined {
  if (majorCode) {
    const exact = MAJORS_BY_CODE[majorCode.toUpperCase()];
    if (exact) return exact;
  }
  const n = (name || "").toLowerCase();
  if (n.includes("archi")) return MAJORS_BY_CODE.ARCHI;
  if (n.includes("civil")) return MAJORS_BY_CODE.CE;
  if (n.includes("ceit") || n.includes("computer") || /\bit\b/.test(n)) return MAJORS_BY_CODE.CEIT;
  if (n.includes("electronic")) return MAJORS_BY_CODE.EC;
  if (n.includes("power")) return MAJORS_BY_CODE.EP;
  if (n.includes("mechatronic")) return MAJORS_BY_CODE.MC;
  if (n.includes("mechanic")) return MAJORS_BY_CODE.ME;
  return undefined;
}
