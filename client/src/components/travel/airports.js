// Airport list for the FIAUS Travel flight search autocomplete.
// Core markets first (Saudi Arabia, Bangladesh, India, Pakistan,
// Philippines, Gulf), then major world hubs. `aliases` lets people type
// the way they actually speak: "chittagong", "calcutta", "bombay", "ksa"…
export const AIRPORTS = [
  // Saudi Arabia
  { code: 'DMM', city: 'Dammam', cityAr: 'الدمام', country: 'Saudi Arabia', name: 'King Fahd International', aliases: 'ksa khobar jubail eastern province' },
  { code: 'RUH', city: 'Riyadh', cityAr: 'الرياض', country: 'Saudi Arabia', name: 'King Khalid International', aliases: 'ksa' },
  { code: 'JED', city: 'Jeddah', cityAr: 'جدة', country: 'Saudi Arabia', name: 'King Abdulaziz International', aliases: 'jedda ksa makkah mecca' },
  { code: 'MED', city: 'Madinah', cityAr: 'المدينة المنورة', country: 'Saudi Arabia', name: 'Prince Mohammad bin Abdulaziz', aliases: 'medina madina ksa' },
  { code: 'AHB', city: 'Abha', cityAr: 'أبها', country: 'Saudi Arabia', name: 'Abha International', aliases: 'ksa' },
  { code: 'TIF', city: 'Taif', cityAr: 'الطائف', country: 'Saudi Arabia', name: 'Taif International', aliases: 'ksa' },
  { code: 'ELQ', city: 'Qassim', cityAr: 'القصيم', country: 'Saudi Arabia', name: 'Prince Naif bin Abdulaziz', aliases: 'buraidah ksa' },
  { code: 'GIZ', city: 'Jizan', cityAr: 'جازان', country: 'Saudi Arabia', name: 'King Abdullah bin Abdulaziz', aliases: 'jazan ksa' },
  { code: 'HAS', city: "Ha'il", cityAr: 'حائل', country: 'Saudi Arabia', name: "Ha'il Regional", aliases: 'hail ksa' },
  { code: 'TUU', city: 'Tabuk', cityAr: 'تبوك', country: 'Saudi Arabia', name: 'Prince Sultan bin Abdulaziz', aliases: 'ksa' },
  { code: 'YNB', city: 'Yanbu', cityAr: 'ينبع', country: 'Saudi Arabia', name: 'Prince Abdul Mohsin bin Abdulaziz', aliases: 'ksa' },
  { code: 'HOF', city: 'Al-Ahsa', cityAr: 'الأحساء', country: 'Saudi Arabia', name: 'Al-Ahsa International', aliases: 'hofuf ksa' },
  // Bangladesh
  { code: 'DAC', city: 'Dhaka', cityAr: 'دكا', country: 'Bangladesh', name: 'Hazrat Shahjalal International', aliases: 'bd' },
  { code: 'CGP', city: 'Chattogram', cityAr: 'شيتاغونغ', country: 'Bangladesh', name: 'Shah Amanat International', aliases: 'chittagong bd' },
  { code: 'ZYL', city: 'Sylhet', cityAr: 'سيلهيت', country: 'Bangladesh', name: 'Osmani International', aliases: 'bd' },
  { code: 'CXB', city: "Cox's Bazar", cityAr: 'كوكس بازار', country: 'Bangladesh', name: "Cox's Bazar Airport", aliases: 'cox bazar bd' },
  { code: 'BZL', city: 'Barishal', cityAr: 'باريشال', country: 'Bangladesh', name: 'Barishal Airport', aliases: 'barisal bd' },
  { code: 'RJH', city: 'Rajshahi', cityAr: 'راجشاهي', country: 'Bangladesh', name: 'Shah Makhdum Airport', aliases: 'bd' },
  { code: 'JSR', city: 'Jashore', cityAr: 'جيسور', country: 'Bangladesh', name: 'Jashore Airport', aliases: 'jessore bd' },
  { code: 'SPD', city: 'Saidpur', cityAr: 'سيدبور', country: 'Bangladesh', name: 'Saidpur Airport', aliases: 'bd rangpur' },
  // India
  { code: 'DEL', city: 'Delhi', cityAr: 'دلهي', country: 'India', name: 'Indira Gandhi International', aliases: 'new delhi' },
  { code: 'BOM', city: 'Mumbai', cityAr: 'مومباي', country: 'India', name: 'Chhatrapati Shivaji Maharaj International', aliases: 'bombay' },
  { code: 'HYD', city: 'Hyderabad', cityAr: 'حيدر آباد', country: 'India', name: 'Rajiv Gandhi International', aliases: '' },
  { code: 'MAA', city: 'Chennai', cityAr: 'تشيناي', country: 'India', name: 'Chennai International', aliases: 'madras' },
  { code: 'BLR', city: 'Bengaluru', cityAr: 'بنغالورو', country: 'India', name: 'Kempegowda International', aliases: 'bangalore' },
  { code: 'CCU', city: 'Kolkata', cityAr: 'كولكاتا', country: 'India', name: 'Netaji Subhas Chandra Bose International', aliases: 'calcutta' },
  { code: 'COK', city: 'Kochi', cityAr: 'كوتشي', country: 'India', name: 'Cochin International', aliases: 'cochin kerala' },
  { code: 'CCJ', city: 'Kozhikode', cityAr: 'كاليكوت', country: 'India', name: 'Calicut International', aliases: 'calicut kerala' },
  { code: 'TRV', city: 'Thiruvananthapuram', cityAr: 'تريفاندروم', country: 'India', name: 'Trivandrum International', aliases: 'trivandrum kerala' },
  { code: 'AMD', city: 'Ahmedabad', cityAr: 'أحمد آباد', country: 'India', name: 'Sardar Vallabhbhai Patel International', aliases: 'gujarat' },
  { code: 'PNQ', city: 'Pune', cityAr: 'بوني', country: 'India', name: 'Pune Airport', aliases: '' },
  { code: 'GOI', city: 'Goa', cityAr: 'غوا', country: 'India', name: 'Goa International (Dabolim)', aliases: '' },
  { code: 'LKO', city: 'Lucknow', cityAr: 'لكناو', country: 'India', name: 'Chaudhary Charan Singh International', aliases: '' },
  { code: 'PAT', city: 'Patna', cityAr: 'باتنا', country: 'India', name: 'Jay Prakash Narayan Airport', aliases: 'bihar' },
  // Pakistan
  { code: 'KHI', city: 'Karachi', cityAr: 'كراتشي', country: 'Pakistan', name: 'Jinnah International', aliases: '' },
  { code: 'LHE', city: 'Lahore', cityAr: 'لاهور', country: 'Pakistan', name: 'Allama Iqbal International', aliases: '' },
  { code: 'ISB', city: 'Islamabad', cityAr: 'إسلام آباد', country: 'Pakistan', name: 'Islamabad International', aliases: '' },
  { code: 'PEW', city: 'Peshawar', cityAr: 'بيشاور', country: 'Pakistan', name: 'Bacha Khan International', aliases: '' },
  { code: 'SKT', city: 'Sialkot', cityAr: 'سيالكوت', country: 'Pakistan', name: 'Sialkot International', aliases: '' },
  { code: 'MUX', city: 'Multan', cityAr: 'ملتان', country: 'Pakistan', name: 'Multan International', aliases: '' },
  { code: 'UET', city: 'Quetta', cityAr: 'كويتا', country: 'Pakistan', name: 'Quetta International', aliases: '' },
  // Philippines
  { code: 'MNL', city: 'Manila', cityAr: 'مانيلا', country: 'Philippines', name: 'Ninoy Aquino International', aliases: '' },
  { code: 'CEB', city: 'Cebu', cityAr: 'سيبو', country: 'Philippines', name: 'Mactan–Cebu International', aliases: '' },
  { code: 'DVO', city: 'Davao', cityAr: 'دافاو', country: 'Philippines', name: 'Francisco Bangoy International', aliases: '' },
  { code: 'CRK', city: 'Clark', cityAr: 'كلارك', country: 'Philippines', name: 'Clark International', aliases: 'angeles' },
  { code: 'ILO', city: 'Iloilo', cityAr: 'إيلويلو', country: 'Philippines', name: 'Iloilo International', aliases: '' },
  // Gulf
  { code: 'DXB', city: 'Dubai', cityAr: 'دبي', country: 'UAE', name: 'Dubai International', aliases: 'emirates' },
  { code: 'AUH', city: 'Abu Dhabi', cityAr: 'أبوظبي', country: 'UAE', name: 'Zayed International', aliases: 'emirates' },
  { code: 'SHJ', city: 'Sharjah', cityAr: 'الشارقة', country: 'UAE', name: 'Sharjah International', aliases: 'emirates' },
  { code: 'DOH', city: 'Doha', cityAr: 'الدوحة', country: 'Qatar', name: 'Hamad International', aliases: '' },
  { code: 'KWI', city: 'Kuwait City', cityAr: 'مدينة الكويت', country: 'Kuwait', name: 'Kuwait International', aliases: '' },
  { code: 'MCT', city: 'Muscat', cityAr: 'مسقط', country: 'Oman', name: 'Muscat International', aliases: '' },
  { code: 'BAH', city: 'Bahrain', cityAr: 'البحرين', country: 'Bahrain', name: 'Bahrain International', aliases: 'manama' },
  // Asia / wider world
  { code: 'KTM', city: 'Kathmandu', cityAr: 'كاتماندو', country: 'Nepal', name: 'Tribhuvan International', aliases: '' },
  { code: 'CMB', city: 'Colombo', cityAr: 'كولومبو', country: 'Sri Lanka', name: 'Bandaranaike International', aliases: '' },
  { code: 'MLE', city: 'Malé', cityAr: 'ماليه', country: 'Maldives', name: 'Velana International', aliases: 'male' },
  { code: 'KUL', city: 'Kuala Lumpur', cityAr: 'كوالالمبور', country: 'Malaysia', name: 'Kuala Lumpur International', aliases: 'kl' },
  { code: 'SIN', city: 'Singapore', cityAr: 'سنغافورة', country: 'Singapore', name: 'Changi Airport', aliases: '' },
  { code: 'BKK', city: 'Bangkok', cityAr: 'بانكوك', country: 'Thailand', name: 'Suvarnabhumi Airport', aliases: '' },
  { code: 'HKG', city: 'Hong Kong', cityAr: 'هونغ كونغ', country: 'Hong Kong', name: 'Hong Kong International', aliases: '' },
  { code: 'ICN', city: 'Seoul', cityAr: 'سيول', country: 'South Korea', name: 'Incheon International', aliases: 'korea' },
  { code: 'NRT', city: 'Tokyo', cityAr: 'طوكيو', country: 'Japan', name: 'Narita International', aliases: '' },
  { code: 'CAI', city: 'Cairo', cityAr: 'القاهرة', country: 'Egypt', name: 'Cairo International', aliases: '' },
  { code: 'IST', city: 'Istanbul', cityAr: 'إسطنبول', country: 'Türkiye', name: 'Istanbul Airport', aliases: 'turkey' },
  { code: 'LHR', city: 'London', cityAr: 'لندن', country: 'United Kingdom', name: 'Heathrow Airport', aliases: 'uk england' },
  { code: 'CDG', city: 'Paris', cityAr: 'باريس', country: 'France', name: 'Charles de Gaulle Airport', aliases: '' },
  { code: 'FRA', city: 'Frankfurt', cityAr: 'فرانكفورت', country: 'Germany', name: 'Frankfurt Airport', aliases: '' },
  { code: 'AMS', city: 'Amsterdam', cityAr: 'أمستردام', country: 'Netherlands', name: 'Schiphol Airport', aliases: 'holland' },
  { code: 'JFK', city: 'New York', cityAr: 'نيويورك', country: 'USA', name: 'John F. Kennedy International', aliases: 'america' },
  { code: 'LAX', city: 'Los Angeles', cityAr: 'لوس أنجلوس', country: 'USA', name: 'Los Angeles International', aliases: 'america' },
  { code: 'YYZ', city: 'Toronto', cityAr: 'تورونتو', country: 'Canada', name: 'Toronto Pearson International', aliases: '' },
  { code: 'SYD', city: 'Sydney', cityAr: 'سيدني', country: 'Australia', name: 'Sydney Kingsford Smith', aliases: '' },
];

export const airportByCode = (code) => AIRPORTS.find((a) => a.code === code);

const norm = (s) =>
  String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

// Ranked type-to-search: exact code > city/code prefix > country > name/alias.
export function searchAirports(query, limit = 8) {
  const q = norm(query);
  if (!q) return AIRPORTS.slice(0, limit);
  const scored = [];
  for (const a of AIRPORTS) {
    const code = a.code.toLowerCase();
    const city = norm(a.city);
    const country = norm(a.country);
    const hay = `${city} ${country} ${norm(a.name)} ${a.aliases} ${a.cityAr}`;
    let score = -1;
    if (code === q) score = 0;
    else if (code.startsWith(q) || city.startsWith(q)) score = 1;
    else if (country.startsWith(q) || city.includes(q)) score = 2;
    else if (hay.includes(q) || a.cityAr.includes(query.trim())) score = 3;
    if (score >= 0) scored.push({ a, score });
  }
  return scored
    .sort((x, y) => x.score - y.score || AIRPORTS.indexOf(x.a) - AIRPORTS.indexOf(y.a))
    .slice(0, limit)
    .map((s) => s.a);
}
