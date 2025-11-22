'use client';

import { useState } from 'react';

export default function Home() {
  const [activeSection, setActiveSection] = useState('principles');

  const laws = {
    principles: {
      title: 'المبادئ الأساسية للديناميكا الحرارية',
      icon: '📚',
      content: [
        {
          name: 'القانون الصفري للديناميكا الحرارية',
          formula: 'إذا كان A = B و B = C، فإن A = C',
          description: 'إذا كان جسمان في توازن حراري مع جسم ثالث، فإنهما في توازن حراري مع بعضهما البعض',
          applications: ['قياس درجة الحرارة', 'الترمومترات', 'أنظمة التحكم الحراري']
        },
        {
          name: 'القانون الأول للديناميكا الحرارية',
          formula: 'ΔU = Q - W',
          description: 'الطاقة لا تفنى ولا تستحدث من العدم، بل تتحول من شكل لآخر',
          details: [
            'ΔU: التغير في الطاقة الداخلية',
            'Q: الحرارة المضافة للنظام',
            'W: الشغل المبذول بواسطة النظام'
          ],
          applications: ['جميع المحركات الحرارية', 'الثلاجات', 'المكيفات']
        },
        {
          name: 'القانون الثاني للديناميكا الحرارية',
          formula: 'ΔS ≥ 0',
          description: 'الإنتروبيا (العشوائية) في نظام معزول تزداد دائماً أو تبقى ثابتة',
          details: [
            'لا يمكن للحرارة أن تنتقل تلقائياً من جسم بارد إلى جسم ساخن',
            'لا يمكن تحويل كل الحرارة إلى شغل في محرك حراري',
            'كفاءة أي محرك حراري أقل من 100%'
          ],
          applications: ['حساب الكفاءة القصوى', 'اتجاه العمليات الطبيعية']
        },
        {
          name: 'القانون الثالث للديناميكا الحرارية',
          formula: 'S → 0 عندما T → 0 K',
          description: 'عند الصفر المطلق (0 كلفن)، تصل إنتروبيا البلورة المثالية إلى الصفر',
          applications: ['دراسة المواد عند درجات حرارة منخفضة جداً']
        }
      ]
    },
    cycles: {
      title: 'الدورات الحرارية',
      icon: '🔄',
      content: [
        {
          name: 'دورة كارنو (Carnot Cycle)',
          formula: 'η = 1 - (Tc/Th)',
          description: 'الدورة المثالية الأكثر كفاءة بين خزانين حراريين',
          stages: [
            '1. تمدد متساوي الحرارة (Isothermal Expansion)',
            '2. تمدد متساوي الإنتروبيا (Adiabatic Expansion)',
            '3. انضغاط متساوي الحرارة (Isothermal Compression)',
            '4. انضغاط متساوي الإنتروبيا (Adiabatic Compression)'
          ],
          details: [
            'η: الكفاءة',
            'Tc: درجة حرارة المصدر البارد (K)',
            'Th: درجة حرارة المصدر الساخن (K)'
          ],
          applications: ['المرجع النظري لجميع المحركات', 'حساب الكفاءة القصوى الممكنة']
        },
        {
          name: 'دورة أوتو (Otto Cycle)',
          formula: 'η = 1 - (1/r^(γ-1))',
          description: 'الدورة المستخدمة في محركات البنزين',
          stages: [
            '1. سحب الوقود والهواء',
            '2. انضغاط متساوي الإنتروبيا',
            '3. احتراق عند حجم ثابت',
            '4. تمدد متساوي الإنتروبيا (شوط القدرة)',
            '5. طرد العادم'
          ],
          details: [
            'r: نسبة الانضغاط',
            'γ: نسبة السعات الحرارية (Cp/Cv)',
            'نسبة انضغاط نموذجية: 8-12'
          ],
          applications: ['محركات السيارات', 'المولدات الصغيرة']
        },
        {
          name: 'دورة ديزل (Diesel Cycle)',
          formula: 'η = 1 - (1/r^(γ-1)) × [(rc^γ - 1)/(γ(rc - 1))]',
          description: 'الدورة المستخدمة في محركات الديزل',
          stages: [
            '1. سحب الهواء فقط',
            '2. انضغاط عالي للهواء',
            '3. حقن الوقود واحتراق عند ضغط ثابت',
            '4. تمدد وشوط القدرة',
            '5. طرد العادم'
          ],
          details: [
            'r: نسبة الانضغاط (أعلى من أوتو: 14-25)',
            'rc: نسبة القطع (cut-off ratio)',
            'كفاءة أعلى من محرك أوتو'
          ],
          applications: ['الشاحنات', 'الحافلات', 'المعدات الثقيلة', 'السفن']
        },
        {
          name: 'دورة رانكين (Rankine Cycle)',
          formula: 'η = (Wout - Win) / Qin',
          description: 'الدورة المستخدمة في محطات توليد الطاقة البخارية',
          stages: [
            '1. ضخ الماء (رفع الضغط)',
            '2. تسخين الماء في الغلاية',
            '3. تمدد البخار في التوربين (توليد الطاقة)',
            '4. تكثيف البخار في المكثف'
          ],
          details: [
            'Wout: الشغل الناتج من التوربين',
            'Win: الشغل المبذول في المضخة',
            'Qin: الحرارة المضافة في الغلاية'
          ],
          applications: ['محطات الطاقة الحرارية', 'المحطات النووية', 'المحطات الحرارية الأرضية']
        },
        {
          name: 'دورة برايتون (Brayton Cycle)',
          formula: 'η = 1 - (1/(rp^((γ-1)/γ)))',
          description: 'الدورة المستخدمة في التوربينات الغازية',
          stages: [
            '1. انضغاط الهواء',
            '2. إضافة حرارة عند ضغط ثابت (الاحتراق)',
            '3. تمدد في التوربين',
            '4. تبريد عند ضغط ثابت'
          ],
          details: [
            'rp: نسبة الضغط',
            'تستخدم في محركات الطائرات',
            'يمكن تحسينها بإضافة مبادلات حرارية'
          ],
          applications: ['محركات الطائرات', 'التوربينات الغازية', 'محطات الطاقة']
        },
        {
          name: 'دورة التبريد (Refrigeration Cycle)',
          formula: 'COP = Qc / W = Qc / (Qh - Qc)',
          description: 'دورة عكسية لنقل الحرارة من مكان بارد إلى ساخن',
          stages: [
            '1. انضغاط المبرد (الضاغط)',
            '2. تكثيف وطرد حرارة (المكثف)',
            '3. تمدد خانق (صمام التمدد)',
            '4. تبخر وامتصاص حرارة (المبخر)'
          ],
          details: [
            'COP: معامل الأداء (Coefficient of Performance)',
            'Qc: الحرارة الممتصة من المكان البارد',
            'W: الشغل المبذول',
            'Qh: الحرارة المطرودة للمكان الساخن'
          ],
          applications: ['الثلاجات', 'المكيفات', 'المجمدات', 'المضخات الحرارية']
        }
      ]
    },
    components: {
      title: 'مكونات الآلات الحرارية',
      icon: '⚙️',
      content: [
        {
          name: 'المحركات الحرارية (Heat Engines)',
          description: 'تحول الطاقة الحرارية إلى شغل ميكانيكي',
          formula: 'η = W/Qh = 1 - (Qc/Qh)',
          types: [
            'محركات الاحتراق الداخلي (أوتو، ديزل)',
            'المحركات البخارية (رانكين)',
            'التوربينات الغازية (برايتون)'
          ]
        },
        {
          name: 'الضواغط (Compressors)',
          description: 'تزيد ضغط الغاز بتطبيق شغل',
          formula: 'W = ∫P dV',
          types: [
            'ضواغط ترددية (Reciprocating)',
            'ضواغط دورانية (Rotary)',
            'ضواغط طاردة مركزية (Centrifugal)',
            'ضواغط محورية (Axial)'
          ]
        },
        {
          name: 'التوربينات (Turbines)',
          description: 'تحول طاقة السائل أو الغاز المتحرك إلى شغل',
          formula: 'W = ṁ(h1 - h2)',
          types: [
            'توربينات بخارية',
            'توربينات غازية',
            'توربينات مائية',
            'توربينات رياح'
          ],
          details: [
            'ṁ: معدل تدفق الكتلة',
            'h1, h2: الإنثالبي عند الدخول والخروج'
          ]
        },
        {
          name: 'المبادلات الحرارية (Heat Exchangers)',
          description: 'تنقل الحرارة بين سائلين دون اختلاطهما',
          formula: 'Q = U × A × LMTD',
          types: [
            'مبادلات أنبوبية قشرية (Shell and Tube)',
            'مبادلات صفائحية (Plate)',
            'مبادلات تدفق متقاطع (Cross-flow)'
          ],
          details: [
            'U: معامل انتقال الحرارة الكلي',
            'A: مساحة السطح',
            'LMTD: متوسط فرق درجة الحرارة اللوغاريتمي'
          ]
        },
        {
          name: 'المضخات (Pumps)',
          description: 'تنقل السوائل وترفع ضغطها',
          formula: 'W = ṁ × (P2 - P1) / ρ',
          types: [
            'مضخات طاردة مركزية',
            'مضخات ترددية',
            'مضخات دورانية'
          ]
        },
        {
          name: 'الغلايات (Boilers)',
          description: 'تحول الماء إلى بخار بإضافة حرارة',
          types: [
            'غلايات أنبوب الماء (Water Tube)',
            'غلايات أنبوب النار (Fire Tube)',
            'غلايات فلاش (Flash)'
          ]
        },
        {
          name: 'المكثفات (Condensers)',
          description: 'تحول البخار إلى سائل بإزالة الحرارة',
          formula: 'Q = ṁ × hfg',
          details: [
            'hfg: حرارة التبخر الكامنة'
          ]
        }
      ]
    },
    formulas: {
      title: 'المعادلات والعلاقات المهمة',
      icon: '📐',
      content: [
        {
          category: 'معادلات الحالة',
          formulas: [
            {
              name: 'قانون الغاز المثالي',
              formula: 'PV = nRT = mRT/M',
              variables: 'P: ضغط، V: حجم، n: عدد المولات، R: ثابت الغازات، T: درجة الحرارة، m: كتلة، M: كتلة مولية'
            },
            {
              name: 'معادلة الطاقة الداخلية',
              formula: 'U = m × cv × T',
              variables: 'cv: السعة الحرارية عند حجم ثابت'
            },
            {
              name: 'معادلة الإنثالبي',
              formula: 'H = U + PV = m × cp × T',
              variables: 'cp: السعة الحرارية عند ضغط ثابت'
            }
          ]
        },
        {
          category: 'العمليات الحرارية',
          formulas: [
            {
              name: 'عملية متساوية الحرارة (Isothermal)',
              formula: 'PV = constant, W = nRT ln(V2/V1)',
              description: 'درجة الحرارة ثابتة'
            },
            {
              name: 'عملية متساوية الحجم (Isochoric)',
              formula: 'P/T = constant, W = 0, Q = m × cv × ΔT',
              description: 'الحجم ثابت'
            },
            {
              name: 'عملية متساوية الضغط (Isobaric)',
              formula: 'V/T = constant, Q = m × cp × ΔT',
              description: 'الضغط ثابت'
            },
            {
              name: 'عملية متساوية الإنتروبيا (Adiabatic)',
              formula: 'PV^γ = constant, TV^(γ-1) = constant',
              description: 'لا يوجد تبادل حراري (Q = 0)'
            },
            {
              name: 'عملية بوليتروبية (Polytropic)',
              formula: 'PV^n = constant',
              description: 'n: مؤشر بوليتروبي (بين 0 و γ)'
            }
          ]
        },
        {
          category: 'الكفاءة والأداء',
          formulas: [
            {
              name: 'كفاءة المحرك الحراري',
              formula: 'η = W/Qh = 1 - Qc/Qh = 1 - Tc/Th (كارنو)',
              description: 'W: الشغل الناتج، Qh: حرارة دخول، Qc: حرارة خروج'
            },
            {
              name: 'معامل أداء التبريد',
              formula: 'COP_R = Qc/W = Tc/(Th - Tc)',
              description: 'للثلاجات والمكيفات'
            },
            {
              name: 'معامل أداء المضخة الحرارية',
              formula: 'COP_HP = Qh/W = Th/(Th - Tc)',
              description: 'للتدفئة'
            },
            {
              name: 'الكفاءة الحجمية',
              formula: 'ηv = V_actual / V_theoretical',
              description: 'للضواغط والمحركات'
            },
            {
              name: 'الكفاءة الميكانيكية',
              formula: 'ηm = W_out / W_in',
              description: 'تأخذ بعين الاعتبار الفقد بالاحتكاك'
            }
          ]
        },
        {
          category: 'انتقال الحرارة',
          formulas: [
            {
              name: 'التوصيل الحراري',
              formula: 'Q = -kA(dT/dx)',
              variables: 'k: الموصلية الحرارية'
            },
            {
              name: 'الحمل الحراري',
              formula: 'Q = hA(Ts - T∞)',
              variables: 'h: معامل الحمل الحراري'
            },
            {
              name: 'الإشعاع الحراري',
              formula: 'Q = εσA(T1^4 - T2^4)',
              variables: 'ε: الانبعاثية، σ: ثابت ستيفان-بولتزمان'
            }
          ]
        }
      ]
    },
    properties: {
      title: 'الخصائص الحرارية المهمة',
      icon: '🌡️',
      content: [
        {
          property: 'درجة الحرارة (Temperature)',
          symbol: 'T',
          units: 'كلفن (K)، سيلسيوس (°C)',
          description: 'مقياس للطاقة الحركية المتوسطة للجزيئات',
          conversions: [
            'K = °C + 273.15',
            '°C = (°F - 32) × 5/9',
            '°F = °C × 9/5 + 32'
          ]
        },
        {
          property: 'الضغط (Pressure)',
          symbol: 'P',
          units: 'باسكال (Pa)، بار (bar)، جو (atm)',
          description: 'القوة المؤثرة على وحدة المساحة',
          conversions: [
            '1 atm = 101325 Pa = 1.01325 bar',
            '1 bar = 100000 Pa',
            '1 psi = 6894.76 Pa'
          ]
        },
        {
          property: 'الحجم النوعي (Specific Volume)',
          symbol: 'v',
          units: 'm³/kg',
          description: 'حجم وحدة الكتلة',
          relation: 'v = 1/ρ (مقلوب الكثافة)'
        },
        {
          property: 'الطاقة الداخلية (Internal Energy)',
          symbol: 'U أو u',
          units: 'جول (J) أو J/kg',
          description: 'الطاقة الكلية المخزنة في النظام',
          note: 'تشمل الطاقة الحركية والكامنة للجزيئات'
        },
        {
          property: 'الإنثالبي (Enthalpy)',
          symbol: 'H أو h',
          units: 'جول (J) أو J/kg',
          formula: 'H = U + PV',
          description: 'مجموع الطاقة الداخلية وطاقة التدفق',
          use: 'مفيد في العمليات عند ضغط ثابت'
        },
        {
          property: 'الإنتروبيا (Entropy)',
          symbol: 'S أو s',
          units: 'J/K أو J/(kg·K)',
          description: 'مقياس للعشوائية أو الفوضى في النظام',
          formula: 'ΔS = Q/T (للعملية العكوسية)',
          importance: 'تحدد اتجاه العمليات الطبيعية'
        },
        {
          property: 'السعة الحرارية النوعية',
          symbols: 'cp (ضغط ثابت)، cv (حجم ثابت)',
          units: 'J/(kg·K)',
          description: 'الحرارة اللازمة لرفع درجة حرارة 1 كجم بمقدار 1 كلفن',
          relation: 'γ = cp/cv',
          values: [
            'للهواء: cp ≈ 1005 J/(kg·K)، cv ≈ 718 J/(kg·K)، γ ≈ 1.4',
            'للماء: cp ≈ 4186 J/(kg·K)'
          ]
        },
        {
          property: 'الجودة (Quality)',
          symbol: 'x',
          range: '0 ≤ x ≤ 1',
          description: 'نسبة كتلة البخار إلى الكتلة الكلية في خليط سائل-بخار',
          note: 'x = 0 (سائل مشبع)، x = 1 (بخار مشبع)'
        }
      ]
    },
    applications: {
      title: 'التطبيقات العملية',
      icon: '🏭',
      content: [
        {
          application: 'محطات توليد الطاقة',
          description: 'توليد الكهرباء من مصادر الطاقة المختلفة',
          types: [
            {
              name: 'محطات حرارية تقليدية',
              cycle: 'دورة رانكين',
              fuel: 'فحم، غاز طبيعي، نفط',
              efficiency: '35-45%'
            },
            {
              name: 'محطات نووية',
              cycle: 'دورة رانكين',
              fuel: 'يورانيوم، بلوتونيوم',
              efficiency: '33-37%'
            },
            {
              name: 'محطات دورة مركبة',
              cycle: 'برايتون + رانكين',
              efficiency: '50-60%'
            },
            {
              name: 'محطات حرارية أرضية',
              cycle: 'دورة رانكين عضوية',
              source: 'حرارة باطن الأرض'
            }
          ]
        },
        {
          application: 'محركات السيارات',
          types: [
            {
              name: 'محركات البنزين',
              cycle: 'دورة أوتو',
              compression_ratio: '8:1 إلى 12:1',
              efficiency: '20-30%',
              features: 'خفيفة، سريعة، أقل ضوضاء'
            },
            {
              name: 'محركات الديزل',
              cycle: 'دورة ديزل',
              compression_ratio: '14:1 إلى 25:1',
              efficiency: '30-45%',
              features: 'كفاءة أعلى، عزم أكبر، أكثر متانة'
            },
            {
              name: 'المحركات الهجينة',
              description: 'تجمع بين محرك احتراق داخلي ومحرك كهربائي',
              efficiency: '40-50%'
            }
          ]
        },
        {
          application: 'أنظمة التبريد والتكييف',
          description: 'نقل الحرارة من مكان لآخر',
          systems: [
            {
              name: 'الثلاجات المنزلية',
              refrigerant: 'R-134a، R-600a',
              cop: '2-3',
              temp_range: '-18°C إلى 4°C'
            },
            {
              name: 'مكيفات الهواء',
              types: 'شباك، سبليت، مركزي',
              cop: '2.5-4',
              temp_range: '18°C إلى 28°C'
            },
            {
              name: 'التبريد الصناعي',
              applications: 'تخزين الأغذية، التصنيع، المختبرات',
              temp_range: '-50°C إلى +10°C'
            },
            {
              name: 'المضخات الحرارية',
              use: 'تدفئة وتبريد',
              cop: '3-5',
              advantage: 'كفاءة عالية في المناخ المعتدل'
            }
          ]
        },
        {
          application: 'الطيران والفضاء',
          engines: [
            {
              name: 'المحركات النفاثة',
              cycle: 'دورة برايتون',
              types: 'توربوفان، توربوجيت، توربوبروب',
              use: 'الطائرات التجارية والعسكرية'
            },
            {
              name: 'محركات الصواريخ',
              types: 'وقود صلب، وقود سائل',
              use: 'إطلاق الأقمار الصناعية، الصواريخ'
            }
          ]
        },
        {
          application: 'الصناعات',
          uses: [
            {
              sector: 'صناعة البتروكيماويات',
              processes: 'التقطير، التكسير، البلمرة',
              equipment: 'أفران، مفاعلات، أبراج تقطير'
            },
            {
              sector: 'صناعة الأسمنت',
              process: 'الأفران الدوارة',
              temp: 'حتى 1450°C'
            },
            {
              sector: 'صناعة الحديد والصلب',
              equipment: 'أفران الصهر، أفران القوس الكهربائي',
              temp: 'حتى 1600°C'
            },
            {
              sector: 'صناعة الورق',
              uses: 'التجفيف، التبخير',
              steam: 'بخار منخفض الضغط'
            }
          ]
        },
        {
          application: 'تحلية المياه',
          methods: [
            {
              name: 'التقطير متعدد المراحل (MSF)',
              principle: 'تبخير وتكثيف متكرر',
              energy: 'كثيفة الاستهلاك'
            },
            {
              name: 'الضغط البخاري (MVC)',
              principle: 'ضغط البخار لرفع درجة حرارته',
              efficiency: 'أعلى من MSF'
            }
          ]
        }
      ]
    },
    glossary: {
      title: 'المصطلحات الأساسية',
      icon: '📖',
      content: [
        {
          term: 'النظام (System)',
          definition: 'جزء من الكون نريد دراسته، محاط بحدود حقيقية أو وهمية',
          types: [
            'نظام مفتوح: يسمح بانتقال الكتلة والطاقة',
            'نظام مغلق: يسمح بانتقال الطاقة فقط',
            'نظام معزول: لا يسمح بانتقال الكتلة أو الطاقة'
          ]
        },
        {
          term: 'الحالة (State)',
          definition: 'مجموعة الخصائص التي تصف النظام في لحظة معينة',
          properties: 'ضغط، درجة حرارة، حجم، طاقة داخلية، إلخ'
        },
        {
          term: 'العملية (Process)',
          definition: 'التغير الذي يحدث للنظام من حالة لأخرى',
          types: 'متساوية الحرارة، متساوية الضغط، متساوية الحجم، متساوية الإنتروبيا'
        },
        {
          term: 'الدورة (Cycle)',
          definition: 'سلسلة من العمليات يعود بعدها النظام لحالته الأولية',
          note: 'ΔU = 0 و ΔH = 0 للدورة الكاملة'
        },
        {
          term: 'التوازن الحراري (Thermal Equilibrium)',
          definition: 'حالة يكون فيها النظام متجانساً ولا توجد تغيرات مع الزمن',
          conditions: 'نفس درجة الحرارة، نفس الضغط'
        },
        {
          term: 'العملية العكوسية (Reversible Process)',
          definition: 'عملية يمكن عكسها دون ترك أي أثر في النظام أو المحيط',
          note: 'عملية مثالية، لا توجد في الواقع'
        },
        {
          term: 'العملية اللاعكوسية (Irreversible Process)',
          definition: 'عملية لا يمكن عكسها تماماً',
          causes: 'الاحتكاك، اختلاف درجة الحرارة، التمدد المفاجئ'
        },
        {
          term: 'الشغل (Work)',
          definition: 'انتقال الطاقة نتيجة فرق في القوة أو الضغط',
          formula: 'W = ∫P dV (للغازات)',
          note: 'موجب عندما يبذله النظام'
        },
        {
          term: 'الحرارة (Heat)',
          definition: 'انتقال الطاقة نتيجة فرق في درجة الحرارة',
          methods: 'التوصيل، الحمل، الإشعاع',
          note: 'موجبة عندما تدخل للنظام'
        },
        {
          term: 'التشبع (Saturation)',
          definition: 'حالة التوازن بين السائل والبخار عند درجة حرارة وضغط معينين',
          terms: [
            'سائل مشبع: على وشك التبخر',
            'بخار مشبع: على وشك التكثف',
            'سائل مضغوط: درجة حرارة أقل من التشبع',
            'بخار محمص: درجة حرارة أعلى من التشبع'
          ]
        },
        {
          term: 'الكفاءة (Efficiency)',
          definition: 'نسبة الخرج المفيد إلى الدخل',
          note: 'دائماً أقل من 100% في الأنظمة الحقيقية'
        },
        {
          term: 'معامل الأداء COP',
          definition: 'نسبة الحرارة المنقولة إلى الشغل المبذول',
          note: 'يمكن أن يكون أكبر من 1 في أنظمة التبريد'
        },
        {
          term: 'نسبة الانضغاط (Compression Ratio)',
          symbol: 'r',
          formula: 'r = V_max / V_min',
          importance: 'تحدد كفاءة المحرك'
        },
        {
          term: 'الخنق (Throttling)',
          definition: 'تمدد مفاجئ عبر صمام أو فتحة ضيقة',
          property: 'الإنثالبي ثابت (h1 = h2)',
          use: 'في أنظمة التبريد'
        },
        {
          term: 'التجدد (Regeneration)',
          definition: 'استخدام الحرارة المهدرة لتسخين مائع العمل',
          benefit: 'زيادة الكفاءة'
        },
        {
          term: 'التسخين المسبق (Preheating)',
          definition: 'تسخين مائع العمل قبل دخوله الغلاية',
          benefit: 'تقليل استهلاك الوقود'
        }
      ]
    }
  };

  const sections = [
    { id: 'principles', name: 'المبادئ الأساسية', icon: '📚' },
    { id: 'cycles', name: 'الدورات الحرارية', icon: '🔄' },
    { id: 'components', name: 'المكونات', icon: '⚙️' },
    { id: 'formulas', name: 'المعادلات', icon: '📐' },
    { id: 'properties', name: 'الخصائص', icon: '🌡️' },
    { id: 'applications', name: 'التطبيقات', icon: '🏭' },
    { id: 'glossary', name: 'المصطلحات', icon: '📖' }
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Header */}
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        padding: '20px',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{
            margin: 0,
            fontSize: '2rem',
            color: '#2d3748',
            textAlign: 'center',
            fontWeight: 'bold'
          }}>
            🔥 قوانين الآلات الحرارية 🔥
          </h1>
          <p style={{
            margin: '10px 0 0 0',
            textAlign: 'center',
            color: '#718096',
            fontSize: '1.1rem'
          }}>
            ملخص شامل ومنظم لجميع القوانين والمعادلات والتطبيقات
          </p>
        </div>
      </header>

      {/* Navigation */}
      <nav style={{
        background: 'white',
        padding: '15px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: '86px',
        zIndex: 999
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              style={{
                padding: '10px 20px',
                background: activeSection === section.id ? '#667eea' : '#f7fafc',
                color: activeSection === section.id ? 'white' : '#2d3748',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: activeSection === section.id ? 'bold' : 'normal',
                transition: 'all 0.3s ease',
                boxShadow: activeSection === section.id ? '0 4px 8px rgba(102, 126, 234, 0.3)' : 'none'
              }}
            >
              {section.icon} {section.name}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main style={{
        maxWidth: '1200px',
        margin: '30px auto',
        padding: '0 20px 40px'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '30px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            fontSize: '1.8rem',
            color: '#2d3748',
            marginBottom: '25px',
            borderBottom: '3px solid #667eea',
            paddingBottom: '10px'
          }}>
            {laws[activeSection].icon} {laws[activeSection].title}
          </h2>

          {/* Principles Section */}
          {activeSection === 'principles' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              {laws.principles.content.map((law, idx) => (
                <div key={idx} style={{
                  background: 'linear-gradient(to right, #f7fafc, #edf2f7)',
                  padding: '20px',
                  borderRadius: '10px',
                  borderRight: '5px solid #667eea'
                }}>
                  <h3 style={{ color: '#2d3748', marginTop: 0, fontSize: '1.3rem' }}>
                    {idx + 1}. {law.name}
                  </h3>
                  {law.formula && (
                    <div style={{
                      background: '#2d3748',
                      color: '#ffd700',
                      padding: '12px',
                      borderRadius: '6px',
                      fontFamily: 'monospace',
                      fontSize: '1.1rem',
                      margin: '10px 0',
                      textAlign: 'center',
                      fontWeight: 'bold'
                    }}>
                      {law.formula}
                    </div>
                  )}
                  <p style={{ color: '#4a5568', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {law.description}
                  </p>
                  {law.details && (
                    <ul style={{ color: '#718096', lineHeight: '1.8' }}>
                      {law.details.map((detail, i) => <li key={i}>{detail}</li>)}
                    </ul>
                  )}
                  {law.applications && (
                    <div style={{ marginTop: '10px' }}>
                      <strong style={{ color: '#667eea' }}>التطبيقات:</strong>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                        {law.applications.map((app, i) => (
                          <span key={i} style={{
                            background: '#667eea',
                            color: 'white',
                            padding: '5px 12px',
                            borderRadius: '15px',
                            fontSize: '0.9rem'
                          }}>
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Cycles Section */}
          {activeSection === 'cycles' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              {laws.cycles.content.map((cycle, idx) => (
                <div key={idx} style={{
                  background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
                  padding: '20px',
                  borderRadius: '10px',
                  border: '2px solid #667eea'
                }}>
                  <h3 style={{ color: '#2d3748', marginTop: 0, fontSize: '1.3rem' }}>
                    {cycle.name}
                  </h3>
                  <div style={{
                    background: '#2d3748',
                    color: '#ffd700',
                    padding: '12px',
                    borderRadius: '6px',
                    fontFamily: 'monospace',
                    fontSize: '1rem',
                    margin: '10px 0',
                    textAlign: 'center',
                    fontWeight: 'bold'
                  }}>
                    {cycle.formula}
                  </div>
                  <p style={{ color: '#4a5568', fontSize: '1.05rem', lineHeight: '1.6', background: '#fff', padding: '10px', borderRadius: '5px' }}>
                    <strong>الوصف:</strong> {cycle.description}
                  </p>
                  {cycle.stages && (
                    <div style={{ marginTop: '15px' }}>
                      <strong style={{ color: '#667eea', fontSize: '1.1rem' }}>مراحل الدورة:</strong>
                      <ol style={{ color: '#4a5568', lineHeight: '1.8', marginTop: '8px' }}>
                        {cycle.stages.map((stage, i) => (
                          <li key={i} style={{ marginBottom: '5px' }}>{stage}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {cycle.details && (
                    <div style={{ marginTop: '15px', background: '#fff', padding: '12px', borderRadius: '5px' }}>
                      <strong style={{ color: '#667eea' }}>تفاصيل مهمة:</strong>
                      <ul style={{ color: '#4a5568', lineHeight: '1.8', marginTop: '8px' }}>
                        {cycle.details.map((detail, i) => <li key={i}>{detail}</li>)}
                      </ul>
                    </div>
                  )}
                  {cycle.applications && (
                    <div style={{ marginTop: '15px' }}>
                      <strong style={{ color: '#667eea' }}>التطبيقات العملية:</strong>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                        {cycle.applications.map((app, i) => (
                          <span key={i} style={{
                            background: '#764ba2',
                            color: 'white',
                            padding: '6px 14px',
                            borderRadius: '15px',
                            fontSize: '0.9rem'
                          }}>
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Components Section */}
          {activeSection === 'components' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              {laws.components.content.map((component, idx) => (
                <div key={idx} style={{
                  background: 'linear-gradient(to bottom, #ffffff, #f7fafc)',
                  padding: '20px',
                  borderRadius: '10px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  border: '2px solid #e2e8f0'
                }}>
                  <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>
                    {component.name}
                  </h3>
                  <p style={{ color: '#4a5568', fontSize: '1rem', lineHeight: '1.6' }}>
                    {component.description}
                  </p>
                  {component.formula && (
                    <div style={{
                      background: '#2d3748',
                      color: '#ffd700',
                      padding: '10px',
                      borderRadius: '6px',
                      fontFamily: 'monospace',
                      fontSize: '1rem',
                      margin: '10px 0',
                      textAlign: 'center'
                    }}>
                      {component.formula}
                    </div>
                  )}
                  {component.types && (
                    <div style={{ marginTop: '12px' }}>
                      <strong style={{ color: '#2d3748' }}>الأنواع:</strong>
                      <ul style={{ color: '#718096', lineHeight: '1.7', marginTop: '5px' }}>
                        {component.types.map((type, i) => <li key={i}>{type}</li>)}
                      </ul>
                    </div>
                  )}
                  {component.details && (
                    <div style={{ marginTop: '10px', fontSize: '0.95rem', color: '#718096' }}>
                      {component.details.map((detail, i) => <div key={i}>• {detail}</div>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Formulas Section */}
          {activeSection === 'formulas' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              {laws.formulas.content.map((category, idx) => (
                <div key={idx} style={{
                  background: 'linear-gradient(to right, #ffffff, #f7fafc)',
                  padding: '20px',
                  borderRadius: '10px',
                  border: '2px solid #667eea'
                }}>
                  <h3 style={{
                    color: '#667eea',
                    marginTop: 0,
                    fontSize: '1.4rem',
                    borderBottom: '2px solid #e2e8f0',
                    paddingBottom: '10px'
                  }}>
                    {category.category}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
                    {category.formulas.map((formula, i) => (
                      <div key={i} style={{
                        background: '#f7fafc',
                        padding: '15px',
                        borderRadius: '8px',
                        borderRight: '4px solid #764ba2'
                      }}>
                        <h4 style={{ color: '#2d3748', marginTop: 0, fontSize: '1.1rem' }}>
                          {formula.name}
                        </h4>
                        <div style={{
                          background: '#2d3748',
                          color: '#ffd700',
                          padding: '10px',
                          borderRadius: '6px',
                          fontFamily: 'monospace',
                          fontSize: '1rem',
                          margin: '8px 0',
                          textAlign: 'center',
                          fontWeight: 'bold'
                        }}>
                          {formula.formula}
                        </div>
                        {formula.description && (
                          <p style={{ color: '#4a5568', margin: '8px 0', fontSize: '0.95rem' }}>
                            <strong>الوصف:</strong> {formula.description}
                          </p>
                        )}
                        {formula.variables && (
                          <p style={{ color: '#718096', margin: '8px 0', fontSize: '0.9rem' }}>
                            <strong>المتغيرات:</strong> {formula.variables}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Properties Section */}
          {activeSection === 'properties' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {laws.properties.content.map((prop, idx) => (
                <div key={idx} style={{
                  background: 'linear-gradient(135deg, #ffffff 0%, #f7fafc 100%)',
                  padding: '18px',
                  borderRadius: '10px',
                  boxShadow: '0 3px 8px rgba(0,0,0,0.1)',
                  border: '2px solid #e2e8f0'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap' }}>
                    <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.3rem' }}>
                      {prop.property}
                    </h3>
                    {prop.symbol && (
                      <span style={{
                        background: '#667eea',
                        color: 'white',
                        padding: '5px 15px',
                        borderRadius: '15px',
                        fontFamily: 'monospace',
                        fontSize: '1.1rem',
                        fontWeight: 'bold'
                      }}>
                        {prop.symbol || prop.symbols}
                      </span>
                    )}
                  </div>
                  {prop.units && (
                    <p style={{ color: '#718096', margin: '8px 0', fontSize: '0.95rem' }}>
                      <strong>الوحدات:</strong> {prop.units}
                    </p>
                  )}
                  {prop.range && (
                    <p style={{ color: '#718096', margin: '8px 0', fontSize: '0.95rem' }}>
                      <strong>المدى:</strong> {prop.range}
                    </p>
                  )}
                  <p style={{ color: '#4a5568', fontSize: '1rem', lineHeight: '1.6', margin: '10px 0' }}>
                    {prop.description}
                  </p>
                  {prop.formula && (
                    <div style={{
                      background: '#2d3748',
                      color: '#ffd700',
                      padding: '10px',
                      borderRadius: '6px',
                      fontFamily: 'monospace',
                      fontSize: '1rem',
                      margin: '10px 0',
                      textAlign: 'center'
                    }}>
                      {prop.formula}
                    </div>
                  )}
                  {prop.relation && (
                    <p style={{ color: '#4a5568', margin: '8px 0' }}>
                      <strong>العلاقة:</strong> {prop.relation}
                    </p>
                  )}
                  {prop.note && (
                    <p style={{
                      background: '#fff3cd',
                      padding: '10px',
                      borderRadius: '5px',
                      color: '#856404',
                      margin: '10px 0',
                      fontSize: '0.95rem'
                    }}>
                      <strong>ملاحظة:</strong> {prop.note}
                    </p>
                  )}
                  {prop.use && (
                    <p style={{ color: '#4a5568', margin: '8px 0' }}>
                      <strong>الاستخدام:</strong> {prop.use}
                    </p>
                  )}
                  {prop.importance && (
                    <p style={{ color: '#4a5568', margin: '8px 0' }}>
                      <strong>الأهمية:</strong> {prop.importance}
                    </p>
                  )}
                  {prop.conversions && (
                    <div style={{ marginTop: '10px' }}>
                      <strong style={{ color: '#667eea' }}>التحويلات:</strong>
                      <ul style={{ color: '#4a5568', lineHeight: '1.7', marginTop: '5px' }}>
                        {prop.conversions.map((conv, i) => <li key={i}>{conv}</li>)}
                      </ul>
                    </div>
                  )}
                  {prop.values && (
                    <div style={{ marginTop: '10px' }}>
                      <strong style={{ color: '#667eea' }}>قيم نموذجية:</strong>
                      <ul style={{ color: '#4a5568', lineHeight: '1.7', marginTop: '5px' }}>
                        {prop.values.map((val, i) => <li key={i}>{val}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Applications Section */}
          {activeSection === 'applications' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              {laws.applications.content.map((app, idx) => (
                <div key={idx} style={{
                  background: 'linear-gradient(to bottom, #ffffff, #f7fafc)',
                  padding: '22px',
                  borderRadius: '12px',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                  border: '2px solid #667eea'
                }}>
                  <h3 style={{
                    color: '#667eea',
                    marginTop: 0,
                    fontSize: '1.5rem',
                    borderBottom: '2px solid #e2e8f0',
                    paddingBottom: '10px'
                  }}>
                    {app.application}
                  </h3>
                  <p style={{ color: '#4a5568', fontSize: '1.05rem', lineHeight: '1.6', margin: '12px 0' }}>
                    {app.description}
                  </p>
                  {app.types && (
                    <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {app.types.map((type, i) => (
                        <div key={i} style={{
                          background: '#f7fafc',
                          padding: '15px',
                          borderRadius: '8px',
                          borderRight: '4px solid #764ba2'
                        }}>
                          <h4 style={{ color: '#2d3748', marginTop: 0, fontSize: '1.1rem' }}>
                            {type.name}
                          </h4>
                          {Object.entries(type).filter(([key]) => key !== 'name').map(([key, value], j) => (
                            <p key={j} style={{ color: '#4a5568', margin: '5px 0', fontSize: '0.95rem' }}>
                              <strong style={{ color: '#667eea' }}>{key}:</strong> {value}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                  {app.systems && (
                    <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {app.systems.map((system, i) => (
                        <div key={i} style={{
                          background: '#edf2f7',
                          padding: '15px',
                          borderRadius: '8px',
                          borderRight: '4px solid #667eea'
                        }}>
                          <h4 style={{ color: '#2d3748', marginTop: 0, fontSize: '1.1rem' }}>
                            {system.name}
                          </h4>
                          {Object.entries(system).filter(([key]) => key !== 'name').map(([key, value], j) => (
                            <p key={j} style={{ color: '#4a5568', margin: '5px 0', fontSize: '0.95rem' }}>
                              <strong style={{ color: '#667eea' }}>{key}:</strong> {value}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                  {app.engines && (
                    <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {app.engines.map((engine, i) => (
                        <div key={i} style={{
                          background: '#f7fafc',
                          padding: '15px',
                          borderRadius: '8px',
                          border: '2px solid #e2e8f0'
                        }}>
                          <h4 style={{ color: '#667eea', marginTop: 0 }}>{engine.name}</h4>
                          {Object.entries(engine).filter(([key]) => key !== 'name').map(([key, value], j) => (
                            <p key={j} style={{ color: '#4a5568', margin: '5px 0', fontSize: '0.95rem' }}>
                              <strong>{key}:</strong> {value}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                  {app.uses && (
                    <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {app.uses.map((use, i) => (
                        <div key={i} style={{
                          background: '#f7fafc',
                          padding: '15px',
                          borderRadius: '8px',
                          borderRight: '4px solid #764ba2'
                        }}>
                          <h4 style={{ color: '#2d3748', marginTop: 0 }}>{use.sector}</h4>
                          {Object.entries(use).filter(([key]) => key !== 'sector').map(([key, value], j) => (
                            <p key={j} style={{ color: '#4a5568', margin: '5px 0', fontSize: '0.95rem' }}>
                              <strong style={{ color: '#667eea' }}>{key}:</strong> {value}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                  {app.methods && (
                    <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {app.methods.map((method, i) => (
                        <div key={i} style={{
                          background: '#edf2f7',
                          padding: '15px',
                          borderRadius: '8px',
                          border: '2px solid #cbd5e0'
                        }}>
                          <h4 style={{ color: '#667eea', marginTop: 0 }}>{method.name}</h4>
                          {Object.entries(method).filter(([key]) => key !== 'name').map(([key, value], j) => (
                            <p key={j} style={{ color: '#4a5568', margin: '5px 0', fontSize: '0.95rem' }}>
                              <strong>{key}:</strong> {value}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Glossary Section */}
          {activeSection === 'glossary' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {laws.glossary.content.map((item, idx) => (
                <div key={idx} style={{
                  background: 'linear-gradient(to right, #ffffff, #f7fafc)',
                  padding: '18px',
                  borderRadius: '10px',
                  boxShadow: '0 3px 8px rgba(0,0,0,0.08)',
                  borderRight: '5px solid #667eea'
                }}>
                  <h3 style={{ color: '#667eea', marginTop: 0, fontSize: '1.2rem' }}>
                    {item.term}
                  </h3>
                  <p style={{ color: '#4a5568', fontSize: '1rem', lineHeight: '1.6', margin: '10px 0' }}>
                    {item.definition}
                  </p>
                  {item.symbol && (
                    <p style={{ color: '#718096', margin: '8px 0' }}>
                      <strong>الرمز:</strong> {item.symbol}
                    </p>
                  )}
                  {item.formula && (
                    <div style={{
                      background: '#2d3748',
                      color: '#ffd700',
                      padding: '10px',
                      borderRadius: '6px',
                      fontFamily: 'monospace',
                      fontSize: '1rem',
                      margin: '10px 0',
                      textAlign: 'center'
                    }}>
                      {item.formula}
                    </div>
                  )}
                  {item.types && (
                    <div style={{ marginTop: '10px' }}>
                      <strong style={{ color: '#2d3748' }}>الأنواع:</strong>
                      <ul style={{ color: '#4a5568', lineHeight: '1.7', marginTop: '5px' }}>
                        {item.types.map((type, i) => <li key={i}>{type}</li>)}
                      </ul>
                    </div>
                  )}
                  {item.properties && (
                    <p style={{ color: '#4a5568', margin: '8px 0' }}>
                      <strong>الخصائص:</strong> {item.properties}
                    </p>
                  )}
                  {item.note && (
                    <p style={{
                      background: '#e6fffa',
                      padding: '10px',
                      borderRadius: '5px',
                      color: '#234e52',
                      margin: '10px 0',
                      fontSize: '0.95rem'
                    }}>
                      <strong>ملاحظة:</strong> {item.note}
                    </p>
                  )}
                  {item.conditions && (
                    <p style={{ color: '#4a5568', margin: '8px 0' }}>
                      <strong>الشروط:</strong> {item.conditions}
                    </p>
                  )}
                  {item.causes && (
                    <p style={{ color: '#4a5568', margin: '8px 0' }}>
                      <strong>الأسباب:</strong> {item.causes}
                    </p>
                  )}
                  {item.methods && (
                    <p style={{ color: '#4a5568', margin: '8px 0' }}>
                      <strong>الطرق:</strong> {item.methods}
                    </p>
                  )}
                  {item.terms && (
                    <div style={{ marginTop: '10px' }}>
                      <strong style={{ color: '#2d3748' }}>مصطلحات ذات صلة:</strong>
                      <ul style={{ color: '#4a5568', lineHeight: '1.7', marginTop: '5px' }}>
                        {item.terms.map((term, i) => <li key={i}>{term}</li>)}
                      </ul>
                    </div>
                  )}
                  {item.importance && (
                    <p style={{ color: '#4a5568', margin: '8px 0' }}>
                      <strong>الأهمية:</strong> {item.importance}
                    </p>
                  )}
                  {item.property && (
                    <p style={{ color: '#4a5568', margin: '8px 0' }}>
                      <strong>الخاصية:</strong> {item.property}
                    </p>
                  )}
                  {item.use && (
                    <p style={{ color: '#4a5568', margin: '8px 0' }}>
                      <strong>الاستخدام:</strong> {item.use}
                    </p>
                  )}
                  {item.benefit && (
                    <p style={{ color: '#16a34a', margin: '8px 0' }}>
                      <strong>الفائدة:</strong> {item.benefit}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '20px',
        textAlign: 'center',
        color: '#718096'
      }}>
        <p style={{ margin: 0 }}>
          🔥 ملخص شامل لقوانين الآلات الحرارية 🔥
        </p>
        <p style={{ margin: '5px 0 0 0', fontSize: '0.9rem' }}>
          جميع القوانين والمعادلات والتطبيقات في مكان واحد
        </p>
      </footer>
    </div>
  );
}
