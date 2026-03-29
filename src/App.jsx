import {
  Download,
  Cpu,
  BatteryFull,
  Wifi,
  CreditCard,
  Printer,
  Camera,
  Shield,
  Weight,
  Zap,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Building2,
  ScanBarcode,
  NfcIcon,
  CheckCircle2,
} from "lucide-react";

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Navbar />
      <Hero />
      <Features />
      <Specs />
      <PaymentSupport />
      <Certifications />
      <DownloadSection />
      <Contact />
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="/"
            className="flex items-center rounded-lg bg-gradient-to-br from-primary to-accent px-3 py-1.5 shadow-sm ring-1 ring-primary/20 transition hover:opacity-95"
            aria-label="SCPOS"
          >
            <span className="text-sm font-extrabold tracking-wide text-white sm:text-base">
              SCPOS
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-primary transition-colors">
              คุณสมบัติ
            </a>
            <a href="#specs" className="hover:text-primary transition-colors">
              สเปค
            </a>
            <a href="#certifications" className="hover:text-primary transition-colors">
              มาตรฐาน
            </a>
            <a href="#download" className="hover:text-primary transition-colors">
              ดาวน์โหลด
            </a>
            <a href="#contact" className="hover:text-primary transition-colors">
              ติดต่อเรา
            </a>
          </div>
          <a
            href="/assets/D1_POS_Catalog.pdf"
            download
            className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">ดาวน์โหลด Catalog</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Android 14 | All-in-One Payment
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              <span className="block tracking-tight">
                <span className="text-primary">D</span>
                <span className="text-gray-900">1</span>
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                ขุมพลังการชำระเงิน
              </span>
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-600 mt-2">
                ครบวงจรในเครื่องเดียว
              </span>
            </h1>
            <p className="text-lg text-gray-500 mb-8 max-w-lg mx-auto lg:mx-0">
              เครื่องรูดบัตรและรับชำระเงินอัจฉริยะ ประสิทธิภาพสูง
              รองรับการชำระเงินที่หลากหลาย ทั้งบัตรแม่เหล็ก ชิปการ์ด และ NFC
              ในเครื่องเดียว
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#contact"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-xl text-base font-semibold transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
              >
                สนใจสั่งซื้อ
              </a>
              <a
                href="/assets/D1_POS_Catalog.pdf"
                download
                className="border-2 border-gray-300 hover:border-primary text-gray-700 hover:text-primary px-8 py-3.5 rounded-xl text-base font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                ดาวน์โหลด Catalog
              </a>
            </div>
          </div>
          <div className="relative flex justify-center lg:justify-end w-full">
            <figure className="group relative w-full max-w-xl lg:max-w-2xl">
              <div
                className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-slate-200/80 via-primary/10 to-accent/15 blur-xl sm:-inset-4"
                aria-hidden
              />
              <div className="overflow-hidden rounded-2xl bg-slate-950 shadow-[0_28px_60px_-18px_rgba(15,23,42,0.55)] ring-1 ring-slate-900/20 sm:rounded-[1.75rem]">
                <img
                  src="/assets/d1-product-studio.png"
                  alt="เครื่อง D1 มุมมองด้านหน้าและด้านหลัง พร้อมเครื่องพิมพ์ในตัว"
                  width={1600}
                  height={900}
                  decoding="async"
                  fetchPriority="high"
                  className="h-auto w-full object-contain object-center transition duration-500 ease-out motion-safe:group-hover:scale-[1.015]"
                />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-2 text-center sm:mt-5 lg:justify-end lg:text-right">
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">
                  Android 14
                </span>
                <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
                  All-in-One Payment
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-12 animate-bounce">
        <a href="#features">
          <ChevronDown className="w-8 h-8 text-gray-400" />
        </a>
      </div>
    </section>
  );
}

const featureItems = [
  {
    icon: Cpu,
    title: "8 Core CPU 2.0GHz",
    desc: "ขุมพลัง 8 Core พร้อม RAM 4GB ประมวลผลรวดเร็ว บนระบบปฏิบัติการ Android 14 ล่าสุด",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: BatteryFull,
    title: "แบตเตอรี่ 10+ ชั่วโมง",
    desc: "ความจุ 2600mAh ใช้งานต่อเนื่องกว่า 10 ชั่วโมง พร้อมรองรับ Wi-Fi 5G และ 4G ทุกเครือข่าย",
    color: "from-green-500 to-emerald-600",
  },
  {
    icon: CreditCard,
    title: "รับชำระเงินครบทุกรูปแบบ",
    desc: "รองรับบัตรแม่เหล็ก (MSR) เสียบชิป (IC) และแตะจ่าย (NFC) ในเครื่องเดียว",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Printer,
    title: "พิมพ์ใบเสร็จรวดเร็ว",
    desc: "เครื่องพิมพ์ความร้อนในตัว ความเร็ว 100 มม./วินาที ไม่ต้องพึ่งอุปกรณ์เสริม",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: Camera,
    title: "กล้อง 5MP สแกน QR & Barcode",
    desc: "ใช้เซนเซอร์ CCD คุณภาพสูง รองรับการสแกนทั้งแบบ 1 มิติ และ 2 มิติ",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: Weight,
    title: "ดีไซน์กะทัดรัด 420 กรัม",
    desc: "ขนาด 19 × 8.5 × 6.5 ซม. น้ำหนักเบา พกพาสะดวก เหมาะกับการใช้งานหน้าร้าน",
    color: "from-rose-500 to-rose-600",
  },
];

function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            ฟีเจอร์เด่น
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            ประสิทธิภาพระดับเรือธง ครบเครื่องเรื่องการรับชำระและงานขาย
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureItems.map((f, i) => (
            <div
              key={i}
              className="group p-8 rounded-2xl border border-gray-100 hover:border-primary/20 bg-white hover:bg-blue-50/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
              >
                <f.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {f.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const specRows = [
  { label: "ระบบปฏิบัติการ", value: "Android 14" },
  { label: "โปรเซสเซอร์", value: "8 Core, 2.0GHz" },
  { label: "หน่วยความจำ (RAM)", value: "4 GB" },
  { label: "หน้าจอ", value: "5.5\" HD IPS Touchscreen" },
  { label: "แบตเตอรี่", value: "2600mAh (ใช้งานต่อเนื่อง 10+ ชั่วโมง)" },
  { label: "เครื่องพิมพ์", value: "Thermal Printer 100 มม./วินาที" },
  { label: "กล้อง", value: "5MP CCD (สแกน 1D & 2D Barcode)" },
  { label: "การเชื่อมต่อ", value: "Wi-Fi 5G, 4G LTE ทุกเครือข่าย, Bluetooth" },
  { label: "การอ่านบัตร", value: "MSR (แม่เหล็ก), IC Chip, NFC (Contactless)" },
  { label: "ขนาด", value: "19 × 8.5 × 6.5 ซม." },
  { label: "น้ำหนัก", value: "420 กรัม" },
];

function Specs() {
  return (
    <section id="specs" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            สเปคเครื่อง
          </h2>
          <p className="text-lg text-gray-500">
            รายละเอียดข้อมูลจำเพาะทางเทคนิค
          </p>
        </div>
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
          {specRows.map((row, i) => (
            <div
              key={i}
              className={`flex flex-col sm:flex-row sm:items-center px-6 py-4 ${
                i % 2 === 0 ? "bg-white" : "bg-gray-50"
              } ${i !== specRows.length - 1 ? "border-b border-gray-100" : ""}`}
            >
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide sm:w-1/3 mb-1 sm:mb-0">
                {row.label}
              </span>
              <span className="text-base font-medium text-gray-900 sm:w-2/3">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PaymentSupport() {
  const networks = [
    { name: "UnionPay", color: "#e21836" },
    { name: "payWave", color: "#1a1f71" },
    { name: "PayPass", color: "#ff5f00" },
    { name: "JCB", color: "#0e4c96" },
    { name: "American ExpressPay", color: "#006fcf" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            เครือข่ายบัตรที่รองรับ
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            รองรับเครือข่ายบัตรชำระเงินชั้นนำทั่วโลก
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          {networks.map((n, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-gray-50 hover:bg-white border border-gray-200 hover:border-primary/30 rounded-xl px-6 py-4 transition-all hover:shadow-lg"
            >
              <CreditCard className="w-8 h-8" style={{ color: n.color }} />
              <span className="font-semibold text-gray-800">{n.name}</span>
            </div>
          ))}
        </div>
        <div className="mt-16 grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {[
            {
              icon: CreditCard,
              title: "บัตรแม่เหล็ก (MSR)",
              desc: "รูดบัตรแบบดั้งเดิม",
            },
            {
              icon: ScanBarcode,
              title: "ชิปการ์ด (IC)",
              desc: "เสียบชิปปลอดภัยสูง",
            },
            {
              icon: NfcIcon,
              title: "Contactless (NFC)",
              desc: "แตะจ่ายรวดเร็ว",
            },
          ].map((item, i) => (
            <div key={i} className="text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const certs = [
    {
      category: "ด้านการชำระเงิน",
      items: ["PCI PTS 6.x", "EMV L1&L2", "EMV Contactless L1"],
    },
    {
      category: "เครือข่ายบัตร",
      items: ["UnionPay", "payWave", "PayPass", "JCB", "American ExpressPay"],
    },
    {
      category: "มาตรฐานทั่วไป",
      items: ["ISO7816", "CE", "RoHS", "TQM"],
    },
  ];

  return (
    <section
      id="certifications"
      className="py-20 lg:py-28 bg-gradient-to-br from-gray-900 to-gray-800 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Shield className="w-12 h-12 text-accent mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            ใบรับรองมาตรฐานความปลอดภัยระดับสากล
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            ผ่านการรับรองมาตรฐานด้านความปลอดภัยและคุณภาพระดับโลก
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {certs.map((group, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6"
            >
              <h3 className="font-bold text-accent mb-4">{group.category}</h3>
              <ul className="space-y-3">
                {group.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DownloadSection() {
  return (
    <section id="download" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          ดาวน์โหลด Catalog
        </h2>
        <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto">
          ดาวน์โหลดเอกสารรายละเอียดสินค้า D1 ฉบับเต็ม
          เพื่อศึกษาข้อมูลเพิ่มเติม
        </p>
        <a
          href="/assets/D1_POS_Catalog.pdf"
          download
          className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-accent hover:from-primary-dark hover:to-accent-dark text-white px-10 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 hover:scale-105"
        >
          <Download className="w-6 h-6" />
          ดาวน์โหลด D1 Catalog (PDF)
        </a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            ติดต่อเรา
          </h2>
          <p className="text-lg text-gray-500">
            สนใจสินค้าหรือต้องการข้อมูลเพิ่มเติม ติดต่อได้เลย
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-8">
              <Building2 className="w-8 h-8 text-primary" />
              <div>
                <h3 className="font-bold text-xl text-gray-900">
                  บริษัท เท็ค เมิร์ช จำกัด (สำนักงานใหญ่)
                </h3>
                <p className="text-sm text-gray-500">Tech Merch Co., LTD.</p>
              </div>
            </div>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">ที่อยู่</p>
                  <p className="text-gray-500">
                    50 โพธิ์แก้ว3 แยก 16 คลองจั่น บางกะปิ กทม 10240
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    50 Phokaew 3 Yaek 16 Klongchan Bangkapi Bangkok 10240
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    เลขประจำตัวผู้เสียภาษี
                  </p>
                  <p className="text-gray-500 font-mono">0105559100420</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-4 flex justify-center">
          <span className="inline-flex items-center rounded-lg bg-gradient-to-br from-primary to-accent px-3 py-1.5 text-sm font-extrabold tracking-wide text-white ring-1 ring-white/10">
            SCPOS
          </span>
        </div>
        <p className="text-sm mb-2">
          Tech Merch Co., LTD. | Tax ID: 0105559100420
        </p>
        <p className="text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Tech Merch Co., LTD. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}

export default App;
