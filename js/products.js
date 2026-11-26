/* =========================================================
   GoGo Matcha – سجل المنتجات
   ---------------------------------------------------------
   أضف منتجاً جديداً داخل المصفوفة أدناه، وسيظهر تلقائياً
   في صفحة التصنيف الخاصة به وفي صفحة تفاصيله المستقلة.
   لا حاجة لتعديل أي ملفات أخرى.

   الحقول المتاحة:
   id            : معرّف فريد بالإنجليزية (بدون مسافات) يُستخدم في الرابط
   category      : "ready-drinks" أو "matcha-powder"
   name          : اسم المنتج
   price         : السعر (نص)
   image         : مسار الصورة داخل مجلد assets/products/ (اتركه فارغاً إن لم تتوفر الصورة بعد)
   gallery       : مصفوفة مسارات صور إضافية تظهر في صفحة التفاصيل (اختياري)
   description   : وصف مختصر
   ingredients   : المكونات (نص أو مصفوفة)
   contents      : حجم الكوب للمشروبات الجاهزة، والكمية لبودرة الماتشا (نص أو مصفوفة)
   extraDetails  : أي تفاصيل إضافية (نص أو مصفوفة)
   boxContents   : محتويات البوكس (نص أو مصفوفة) تظهر في صفحة التفاصيل
   tag           : نص شارة صغيرة على البطاقة وصفحة التفاصيل (مثال: "جديد")

   مثال للبنية (غير مُفعّل، لا يحتوي على بيانات حقيقية):
   {
     id: "example-id",
     category: "ready-drinks",
     name: "…",
     price: "…",
     image: "assets/products/example.jpg",
     description: "…",
     ingredients: ["…", "…"],
     contents: "…",
     extraDetails: "…"
   }
   ========================================================= */

window.GOGO_PRODUCTS = [
  {
    id: 'matcha-banana',
    category: 'ready-drinks',
    name: 'ماتشا البنانا',
    price: '15 sr',
    image: 'assets/products/matcha-banana.jpg',
    ingredients: 'ماتشا 4غ + حليب الموز + فوم بنكهة الموز + سيرب',
    contents: '500 مل'
  },
  {
    id: 'matcha-vanilla',
    category: 'ready-drinks',
    name: 'ماتشا الفانيلا',
    price: '20 sr',
    image: 'assets/products/matcha-vanilla.jpg',
    ingredients: 'ماتشا 4غ + سيرب الفانيلا + حليب + فوم بنكهة الفانيلا',
    contents: '500 مل'
  },
  {
    id: 'matcha-salted-caramel',
    category: 'ready-drinks',
    name: 'سولتد كراميل',
    price: '19 sr',
    image: 'assets/products/matcha-salted-caramel.jpg',
    ingredients: 'ماتشا 4غ + سيرب + حليب + فوم + سي سولت',
    contents: '500 مل'
  },
  {
    id: 'matcha-strawberry',
    category: 'ready-drinks',
    name: 'ستروبري ماتشا',
    price: '20 sr',
    image: 'assets/products/matcha-strawberry.jpg',
    ingredients: 'ماتشا 4غ + سيرب + حليب + فوم بنكهة الفراولة',
    contents: '500 مل'
  },
  {
    id: 'matcha-caramel',
    category: 'ready-drinks',
    name: 'ماتشا الكراميل',
    price: '19 sr',
    image: 'assets/products/matcha-caramel.jpg',
    ingredients: 'ماتشا 4غ + سيرب + حليب + فوم + كراميل',
    contents: '500 مل'
  },
  {
    id: 'matcha-celebration',
    category: 'ready-drinks',
    name: 'ماتشا الاحتفال',
    price: '25 sr',
    image: 'assets/products/matcha-celebration.jpg',
    ingredients: 'ماتشا بنكهة المختارة + فوم + ورد أو فراشة + كورة حفلات + ملصقات + شمعة',
    contents: '500 مل'
  },
  {
    id: 'matcha-celebration-powder',
    category: 'matcha-powder',
    name: 'ماتشا احتفالية',
    price: '60 sr',
    image: 'assets/products/matcha-box.jpg',
    description: 'بودرة ماتشا احتفالية لكل لحظة تستحق أن تُشارَك. نكهة ناعمة تُحوّل الكوب إلى طقس صغير من الهدوء والفرح، تحمل روح المناسبة في كل رشفة.',
    contents: '30 غ',
    boxContents: ['ماتشا ٣٠غ', 'ملصقات', 'ورد أو فراشة', 'بالون النجمة']
  },
  {
    id: 'matcha-barista',
    category: 'matcha-powder',
    name: 'ماتشا باريستا',
    price: '60 sr',
    image: 'assets/products/matcha-box.jpg',
    description: 'ماتشا باريستا لتحضير مشروبات المقاهي بنكهة ماتشا ناعمة متوازنة، لكل كوب يُحضّر بإتقان.',
    contents: '30 غ',
    boxContents: ['ماتشا ٣٠غ', 'ملصقات', 'ورد أو فراشة', 'بالون النجمة']
  },
  {
    id: 'matcha-gatherings-box',
    category: 'ready-drinks',
    name: 'بوكس ماتشا الجمعات',
    price: '75 sr',
    image: 'assets/products/matcha-gatherings-box.jpg',
    boxContents: ['لتر ماتشا', 'فوم', 'زينة', 'أكواب', 'مصاص', 'ملصقات']
  },
  {
    id: 'tiramisu-latte',
    category: 'ready-drinks',
    name: 'تراميسو لاتيه',
    price: '20 sr',
    image: 'assets/products/tiramisu-latte.jpg',
    ingredients: 'حليب + سبريسو + كاكاو + كريمة خفق + قرفة',
    contents: '500 مل',
    tag: 'جديد'
  },
  {
    id: 'matcha-salted-vanilla',
    category: 'ready-drinks',
    name: 'ماتشا سولتد فانيلا',
    price: '20 sr',
    image: 'assets/products/matcha-salted-vanilla.jpg',
    ingredients: 'سيرب الفانيلا + حليب + فوم بنكهة الفانيلا + سي سولت',
    contents: '500 مل'
  },
  {
    id: 'matcha-organic',
    category: 'matcha-powder',
    name: 'ماتشا عضوية',
    price: '60 sr',
    image: 'assets/products/matcha-organic.jpg',
    gallery: ['assets/products/matcha-organic.jpg', 'assets/products/matcha-organic-box.jpg'],
    contents: '30 غ',
    boxContents: ['ماتشا ٣٠غ', 'ملصقات', 'ورد أو فراشة', 'بالون النجمة']
  }
];
