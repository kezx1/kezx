// منيو لاتيه وركس - ذا موف. لتغيير سعر أو صنف عدّل السطر هنا فقط.
// id, التصنيف, عربي, إنجليزي, الوصف, السعرات, السعر, الصورة
const CATS = [
  ['hot', 'المشروبات الساخنة', 'Hot'],
  ['cold', 'المشروبات الباردة', 'Cold'],
  ['fresh', 'مشروبات منعشة', 'Refreshing'],
  ['cake', 'الكيك والحلى', 'Cakes'],
  ['brunch', 'البرنش', 'Brunch'],
  ['party', 'منيو الجمعات', 'Gatherings']
];
const MENU = [
  ['latte', 'hot', 'لاتيه حار', 'Hot latte', 'دبل شوت من الإسبريسو مع 220 مل من الحليب الساخن', 0, 18, 'latte'],
  ['capp', 'hot', 'كابتشينو', 'Cappuccino', 'دبل شوت من الإسبريسو مع 180 مل من الحليب الساخن، برغوة أعلى من غيره', 0, 17, 'latte'],
  ['flat', 'hot', 'فلات وايت', 'Flat white', 'دبل إسبريسو مع 180 مل من الحليب الساخن برغوة خفيفة', 0, 17, 'flat'],
  ['cortado', 'hot', 'كورتادو', 'Cortado', 'دبل إسبريسو مع 100 مل من الحليب الساخن برغوة خفيفة', 0, 16, 'cortado'],
  ['espresso', 'hot', 'إسبريسو', 'Espresso', 'دبل إسبريسو من اختيارك من المحاصيل المتوفرة', 0, 14, 'espresso'],
  ['americano', 'hot', 'أمريكانو حار', 'Hot americano', '', 0, 14, 'americano'],
  ['spanish', 'hot', 'سبانيش لاتيه حار', 'Hot Spanish latte', 'دبل شوت مع 220 مل من الحليب ووصفتنا الخاصة، موزون ومعتدل الحلاوة', 320, 20, 'spanish'],
  ['v60', 'hot', 'قهوة مقطرة حارة', 'Hot drip coffee', '', 0, 18, 'v60'],
  ['works', 'hot', 'لاتيه وركس', 'Latte Works', 'المشروب اللي يحمل اسمنا', 350, 22, 'latte'],
  ['alfredo', 'cold', 'إسبريسو ألفريدو', 'Espresso Alfredo', 'دبل إسبريسو مبخرة مع الثلج لقوام كريمي وبارد ومنعش، بدون سكر وبدون حليب', 2, 16, 'alfredo'],
  ['icedv60', 'cold', 'قهوة مقطرة باردة', 'Iced drip coffee', '', 0, 18, 'icedv60'],
  ['icedam', 'cold', 'أمريكانو بارد', 'Iced americano', '', 0, 15, 'icedam'],
  ['icedspanish', 'cold', 'سبانيش لاتيه بارد', 'Iced Spanish latte', '', 320, 20, 'icedlatte'],
  ['icedlatte', 'cold', 'لاتيه بارد', 'Iced latte', '', 0, 18, 'icedlatte'],
  ['water', 'cold', 'ماء', 'Water', '', 0, 1, '#dbe6e4,#f4f8f7'],
  ['soda', 'cold', 'مياه غازية', 'Sparkling water', '', 0, 6, '#c3d6d3,#ffffff'],
  ['mstraw', 'fresh', 'ستروبيري ماتشا لاتيه', 'Strawberry matcha latte', 'ماتشا ميابي اليابانية بدرجة سيريمونيال، مع الحليب المحلّى وطبقة من فوم الفراولة الكريمي', 0, 26, '#8fa65a,#f0a9ae'],
  ['mcaramel', 'fresh', 'سولتد كراميل ماتشا لاتيه', 'Salted caramel matcha latte', 'ماتشا ميابي اليابانية بدرجة سيريمونيال، مع الحليب المحلّى وطبقة من فوم الكراميل المملّح', 0, 26, '#8fa65a,#dba062'],
  ['mvanilla', 'fresh', 'فانيلا ماتشا لاتيه', 'Vanilla matcha latte', 'ماتشا ميابي اليابانية بدرجة سيريمونيال، مع الحليب المحلّى وطبقة من فوم الفانيلا الكريمي', 0, 26, '#8fa65a,#f7ecce'],
  ['tea', 'fresh', 'آيس تي', 'Iced hibiscus tea', 'شاي الكركديه المثلج، يحضّر بجهاز النايترو مع مكعبات الثلج', 0, 17, 'tea'],
  ['shake', 'fresh', 'كوكنت بيري ميلك شيك', 'Coconut berry milkshake', 'ميلك شيك جوز الهند والفانيليا مع التوت', 450, 23, 'shake'],
  ['oj', 'fresh', 'عصير البرتقال', 'Orange juice', '', 0, 17, 'oj'],
  ['pecan', 'cake', 'بيكان تشيزكيك', 'Pecan cheesecake', '', 268, 26, 'pecan'],
  ['choco', 'cake', 'تشوكو كرنش', 'Choco crunch', '', 320, 29, 'choco'],
  ['dolce', 'cake', 'دولتشي بودينغ', 'Dolce pudding', 'طبقات من الشوكولاتة والكراميل والكريمة، مغطاة بالبسكوت والبيكان وتقدم مع صوص الشوكولاتة الساخنة', 320, 29, 'dolce'],
  ['coco', 'cake', 'كوكنت بيري', 'Coconut berry', '', 354, 29, 'coco'],
  ['blue', 'cake', 'بلوبيري تشيزكيك، حجم كبير', 'Whole blueberry cheesecake', '', 0, 210, 'blue'],
  ['sig', 'cake', 'سجنتشر بودينغ', 'Signature pudding', 'مزيج من الطبقات الغنية يجمع بين القوام الكريمي والطبقات المقرمشة', 420, 29, 'sig'],
  ['milky', 'cake', 'ميلكي فرنش توست', 'Milky French toast', '', 340, 28, 'milky'],
  ['berries', 'cake', 'سويت بيريز آند كريم فرنش توست', 'Sweet berries & cream French toast', '', 487, 28, 'berries'],
  ['cococake', 'cake', 'كوكنت بيري كيك', 'Coconut berry cake', '', 0, 29, 'cococake'],
  ['cookie', 'cake', 'دبل تشوكلت كوكيز', 'Double chocolate cookie', '', 280, 14, 'cookie'],
  ['hazel', 'cake', 'بودينغ الشوكولاته والبندق', 'Chocolate hazelnut pudding', 'بودينغ شوكولاتة ناعم بنكهة البندق المحمّص، مع طبقة من الكريمة ولمسة أخيرة من البندق', 0, 29, 'hazel'],
  ['marble', 'cake', 'ماربل كوكيز', 'Marble cookie', 'كوكيز الشوكولاته والحليب المحموس', 0, 14, 'marble'],
  ['haloumi', 'brunch', 'ساندوتش حلوم', 'Halloumi sandwich', '', 792, 22, 'haloumi'],
  ['extra', 'brunch', 'بيض إكسترا أوردينري', 'Extraordinary eggs', 'بيض عيون مع كباب خضار مقلي وصلصة الأعشاب، على خبز السوردو', 584, 29, 'extra'],
  ['falafel', 'brunch', 'فلافل هيفن', 'Falafel heaven', 'فلافل مع باذنجان مقلي وسلطة وصلصة الطحينة وصلصة خاصة على خبز البريوش، مع رقائق البطاطس', 743, 29, 'falafel'],
  ['truffle', 'brunch', 'بيض مخفوق مع الكمأة والمشروم', 'Truffle scrambled eggs', 'بيض مخفوق مع صوص الترفل الكريمي ومشروم مكرمل على خبز السوردو', 718, 29, 'truffle'],
  ['bene', 'brunch', 'بيض بندكت', 'Eggs Benedict', 'مع مزيج كريمي من الأفوكادو على خبز البريوش، ويقدم مع رقائق البطاطس', 633, 28, 'bene'],
  ['club', 'brunch', 'كلوب ساندويتش لشخصين', 'Club sandwich for two', 'بيض عيون ولحم بقري مقدد مع الأفوكادو والصلصة الخاصة في خبز البريوش، مع رقائق البطاطس', 661, 32, 'club'],
  ['scr', 'brunch', 'ساندوتش بيض مخفوق', 'Scrambled egg sandwich', '', 409, 15, 'scr'],
  ['bacon', 'brunch', 'بيض مخفوق مع البيكن', 'Scrambled eggs with bacon', '', 470, 22, 'bacon'],
  ['box', 'brunch', 'بوكس الإفطار من لاتيه وركس', 'Breakfast box', '12 سلايدر: 3 فلافل، 3 حلوم، 3 بيض مخفوق، 3 بيض مخفوق وبيكن بالعسل', 0, 79, 'box'],
  ['pecanl', 'party', 'بيكان تشيزكيك، حجم كبير', 'Whole pecan cheesecake', '', 0, 210, 'pecanl'],
  ['chocol', 'party', 'تشوكو كرنش، حجم كبير', 'Whole choco crunch', '', 0, 229, 'chocol'],
  ['karkl', 'party', 'خزان كركديه', 'Hibiscus tank', 'خزان الكركديه 2 لتر', 0, 59, 'karkl'],
  ['tray', 'party', 'صينية سجنتشر بودينغ', 'Signature pudding tray', 'تكفي 3 إلى 4 أشخاص', 0, 79, 'tray'],
  ['coffeel', 'party', 'خزان قهوة اليوم', 'Coffee of the day tank', 'خزان قهوة اليوم 2 لتر', 0, 89, 'coffeel']
].map(([id, cat, ar, en, d, k, p, img]) => ({ id, cat, ar, en, d, k, p, img }));
const ITEM = Object.fromEntries(MENU.map(m => [m.id, m]));
const LINKS = {
  wa: '966594388628',
  insta: 'https://www.instagram.com/latteworks/',
  snap: 'https://www.snapchat.com/add/latteworks.sa/',
  map: 'https://goo.gl/maps/PrV8QigMpprhgE6o8',
  old: 'https://latteworks-themove.yallaqrcodes.com/'
};
// الأصناف بدون صورة ترسم ككوب من فوق بألوان المشروب
function pic(m) {
  if (m.img[0] !== '#') return `<img src="img/${m.img}.jpg" alt="${m.ar}" loading="lazy" width="960" height="440">`;
  const [a, b] = m.img.split(','), g = 'g' + m.id;
  return `<svg class="drawn" viewBox="0 0 960 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${m.ar}">
  <defs><radialGradient id="${g}" cx=".42" cy=".36"><stop offset="0" stop-color="${b}"/><stop offset=".62" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></radialGradient></defs>
  <rect width="960" height="440" fill="#eadfd4"/><ellipse cx="575" cy="300" rx="250" ry="120" fill="#cdb9a8" transform="rotate(-18 575 300)"/>
  <circle cx="470" cy="225" r="186" fill="#f7f3ea"/><circle cx="470" cy="225" r="168" fill="${a}"/><circle cx="470" cy="225" r="162" fill="url(#${g})"/>
  <path d="M350 250c40-90 110 20 130-60s90-40 70 20-110 30-70 90 110-10 90-60" fill="none" stroke="${a}" stroke-width="13" stroke-linecap="round" opacity=".75"/>
  <path d="M345 140a150 150 0 0 1 90-62" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7"/></svg>`;
}
