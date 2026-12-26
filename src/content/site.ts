export type Lang = "id" | "en";

// Contact. Add the WhatsApp number (international format, digits only, e.g. "62812xxxxxxx")
// to switch every "chat" button from email to WhatsApp.
export const EMAIL = "adtract.indonesia@gmail.com";
export const WHATSAPP = "";

const contactMsg = (lang: Lang) =>
  lang === "id" ? "Halo Adtract, saya tertarik dengan paket website." : "Hello Adtract, I'm interested in a website plan.";

/** WhatsApp link, or null until WHATSAPP is filled in. */
export function whatsappHref(lang: Lang): string | null {
  return WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(contactMsg(lang))}` : null;
}

export function emailHref(lang: Lang): string {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(contactMsg(lang))}`;
}

export function contactHref(lang: Lang): string {
  return whatsappHref(lang) ?? emailHref(lang);
}

export type Plan = {
  name: string;
  tagline: string;
  price: string | null; // null = quote
  priceNote?: string;
  lead?: string; // "Everything in X, plus"
  features: string[];
  cta: string;
  highlight?: boolean;
};

/** Currency follows where the visitor is (set by the edge worker), not which language they read. */
export type Cur = "idr" | "usd";
export const defaultCur = (lang: Lang): Cur => (lang === "id" ? "idr" : "usd");

/** Plan prices live in the copy as %zero% %starter% %growth% %pro% and are filled in per currency. */
export const PRICES: Record<Cur, Record<"zero" | "starter" | "growth" | "pro", string>> = {
  idr: { zero: "Rp0", starter: "Rp250.000", growth: "Rp350.000", pro: "Rp600.000" },
  usd: { zero: "$0", starter: "$29", growth: "$49", pro: "$99" },
};

export function localize<T>(value: T, prices: Record<string, string>): T {
  if (typeof value === "string") return value.replace(/%(\w+)%/g, (m, k) => prices[k] ?? m) as T;
  if (Array.isArray(value)) return value.map((v) => localize(v, prices)) as T;
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, prices)])) as T;
  return value;
}

export type Cost = { build: number; monthly: number; renewal: number; adtract: number };

// Illustrative figures for the "usual way" comparison (shown with an "illustration" label).
// ID: from vendor pages (build about Rp1-1.95M incl. first-year domain+hosting, maintenance about
// Rp150-500k/month, yearly renewal about Rp1.5M). USD: low end of a freelancer-built 1-5 page site, AI-assisted (2026 estimates from vendor and agency blogs).
export const cost: Record<Cur, Cost> = {
  idr: { build: 5_000_000, monthly: 300_000, renewal: 1_400_000, adtract: 250_000 },
  usd: { build: 1500, monthly: 50, renewal: 100, adtract: 29 },
};

export function money(cur: Cur, n: number): string {
  return cur === "idr"
    ? "Rp" + n.toLocaleString("id-ID")
    : "$" + n.toLocaleString("en-US");
}

/** Cumulative cost of the usual way after m months (m <= 24). */
export function oldCost(c: Cost, m: number): number {
  return c.build + c.monthly * m + (m > 12 ? c.renewal : 0);
}

export function tpl(str: string, vars: Record<string, string>): string {
  return str.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}

export type ChatItem = { k: "step" | "me" | "us"; t: string };

export type Copy = {
  htmlLang: string;
  nav: { plans: string; how: string; studio: string; work: string; contact: string };
  navTagline: string;
  hero: {
    h1: [string, string, string];
    sub: string;
    wallNote: string;
    ctaPrimary: string;
    ctaSecondary: string;
    badgeTop: string;
    badgeBig: string;
    badgeBottom: string;
  };
  problem: {
    title: string;
    lead: string;
    statement: string[];
    solution: string;
    ledger: {
      toggleOld: string;
      toggleNew: string;
      oldTitle: string;
      newTitle: string;
      build: string;
      buildSub: string;
      maintenance: string;
      maintenanceSub: string;
      renewalNote: string;
      included: string;
      domainHosting: string;
      care: string;
      total12: string;
      diff: string;
      caption: string;
    };
    chart: { title: string; old: string; now: string; months: string; total: string; caption: string; alt: string };
    story: {
      title: string;
      colA: string;
      colB: string;
      rows: { when: string; a: string; b: string }[];
      caption: string;
    };
    split: {
      total: string;
      colA: string;
      colB: string;
      rows: { label: string; a: string; b: string }[];
      caption: string;
    };
  };
  how: {
    title: string;
    sendLabel: string;
    getLabel: string;
    steps: { title: string; text: string; send: string; get: string }[];
    chat: ChatItem[];
    chatTitle: string;
  };
  finder: {
    pre: string;
    words: string[];
    end: string;
    sub: string;
    query: string;
    pins: { label: string; img: number }[];
    you: string;
    note: string;
    sample: string;
    lit: string;
  };
  plans: {
    title: string;
    sub: string;
    perMonth: string;
    note: string;
    items: Plan[];
    matrix: { header: string; rows: { label: string; v: string[] }[] };
    selector: {
      title: string;
      questions: { q: string; options: { label: string; tier: number }[] }[];
      result: string;
      retake: string;
    };
  };
  included: { title: string; sub: string; items: { title: string; desc: string }[] };
  notIncluded: { title: string; sub: string; items: { title: string; note: string }[]; foot: string };
  faq: {
    title: string;
    all: string;
    items: { cat: string; q: string; a: string }[];
  };
  studio: {
    title: [string, string];
    sub: string;
    services: { title: string; desc: string }[];
    cta: string;
  };
  contact: { title: [string, string]; text: string; whatsapp: string; email: string };
  footer: string;
  footerInfo: { desc: string; status: string; navTitle: string; contactTitle: string; langTitle: string };
};

const id: Copy = {
  htmlLang: "id",
  nav: { plans: "Paket", how: "Cara kerja", studio: "Studio", work: "Karya", contact: "Kontak" },
  navTagline: "AI-First Creative Solutions",
  hero: {
    h1: ["Website", "profesional.", "Tanpa biaya pembuatan."],
    sub: "Satu biaya bulanan, semua sudah termasuk. Dirancang khusus untuk brand-mu.",
    wallNote: "12 contoh, 12 gaya berbeda. Tiap website dirancang untuk satu bisnis.",
    ctaPrimary: "Lihat paket",
    ctaSecondary: "Chat dengan kami",
    badgeTop: "Biaya pembuatan",
    badgeBig: "%zero%",
    badgeBottom: "Mulai %starter% / bulan",
  },
  problem: {
    title: "Biasanya website itu ribet.",
    lead: "Desain yang mirip website lain, bayar di depan, tagihan tiap tahun, perawatan ditagih terpisah. Kami rancang dan gabung semuanya jadi satu.",
    statement: [
      "Bayar mahal di depan.",
      "Tagihan domain dan hosting tiap tahun.",
      "Perawatan ditagih terpisah.",
    ],
    solution: "Satu biaya bulanan untuk semuanya.",
    ledger: {
      toggleOld: "Cara biasa",
      toggleNew: "Di Adtract",
      oldTitle: "Tagihan website biasa",
      newTitle: "Tagihan di Adtract",
      build: "Biaya pembuatan",
      buildSub: "sudah termasuk domain dan hosting tahun pertama",
      maintenance: "Perawatan",
      maintenanceSub: "12 bulan × {monthly}",
      renewalNote: "Tahun ke-2: perpanjangan domain dan hosting sekitar {renewal} lagi.",
      included: "termasuk",
      domainHosting: "Domain dan hosting",
      care: "Perawatan dan edit rutin",
      total12: "Total 12 bulan",
      diff: "Selisih di tahun pertama: {diff}",
      caption: "Ilustrasi dari kisaran harga umum di pasar. Harga vendor berbeda-beda.",
    },
    chart: {
      title: "Biaya kumulatif selama 24 bulan",
      old: "Cara biasa",
      now: "Adtract",
      months: "bulan",
      total: "Total 24 bulan",
      caption: "Ilustrasi dari kisaran harga umum di pasar, dengan paket Starter sebagai pembanding.",
      alt: "Grafik garis biaya kumulatif 24 bulan. Cara biasa berakhir di {old}, Adtract berakhir di {now}.",
    },
    story: {
      title: "Dua usaha, dua cara bayar.",
      colA: "Usaha A, cara biasa",
      colB: "Usaha B, Adtract",
      rows: [
        { when: "Hari pertama", a: "Bayar biaya pembuatan {build}", b: "Bayar %zero%" },
        { when: "Tiap bulan", a: "Perawatan {monthly}", b: "{adtract}, semuanya termasuk" },
        { when: "Tahun ke-2", a: "Perpanjangan domain dan hosting {renewal}", b: "Tidak ada tagihan tambahan" },
        { when: "Total 24 bulan", a: "{oldTotal}", b: "{newTotal}" },
      ],
      caption: "Ilustrasi dari kisaran harga umum di pasar, dengan paket Starter sebagai pembanding.",
    },
    split: {
      total: "Total 12 bulan",
      colA: "Website biasa",
      colB: "Adtract",
      rows: [
        { label: "Desain", a: "Template yang sama dipakai banyak bisnis lain", b: "Dirancang khusus untuk brand-mu" },
        { label: "Biaya", a: "Bayar {build} di depan", b: "%zero% di depan, {adtract} per bulan" },
        { label: "Domain dan hosting", a: "Diperpanjang dan ditagih sendiri, {renewal} per tahun", b: "Sudah termasuk" },
        { label: "Perawatan", a: "Ditagih terpisah, sekitar {monthly} per bulan", b: "Sudah termasuk" },
      ],
      caption: "Angka cara biasa adalah ilustrasi dari kisaran harga umum di pasar, dengan paket Starter sebagai pembanding.",
    },
  },
  how: {
    title: "Cara kerjanya.",
    sendLabel: "Kamu kirim",
    getLabel: "Kamu terima",
    steps: [
      {
        title: "Kirim brief",
        text: "Ceritakan bisnismu dan apa yang kamu mau dari website.",
        send: "Logo, foto, info bisnis, dan contoh website yang kamu suka.",
        get: "Konfirmasi paket, arah visual untuk brand-mu, dan daftar halaman.",
      },
      {
        title: "Kami rancang dan luncurkan",
        text: "Kami merancang websitemu khusus untuk brand-mu, dari tata letak sampai warna. Urusan teknis kami yang pegang.",
        send: "Cek hasilnya dan beri tahu kalau ada yang ingin diubah.",
        get: "Website live di domainmu, lengkap dengan SSL dan analytics.",
      },
      {
        title: "Kami rawat",
        text: "Keamanan, pembaruan, dan edit rutin ditangani setiap bulan.",
        send: "Permintaan edit lewat WhatsApp atau email, sesuai jatah paketmu.",
        get: "Website tetap aman, cepat, dan selalu mutakhir.",
      },
    ],
    chatTitle: "Adtract",
    chat: [
      { k: "step", t: "Langkah 1: Kirim brief" },
      { k: "me", t: "Halo, saya mau bikin website untuk usaha saya." },
      { k: "us", t: "Halo! Boleh ceritakan usahamu? Lalu kirim logo, foto, dan info yang ingin ditampilkan." },
      { k: "me", t: "Ini logo dan daftar produknya ya." },
      { k: "step", t: "Langkah 2: Kami rancang dan luncurkan" },
      { k: "us", t: "Terima kasih, kami rancang sekarang. Nanti kamu tinggal cek hasilnya." },
      { k: "us", t: "Website kamu sudah live di domainmu." },
      { k: "step", t: "Langkah 3: Kami rawat" },
      { k: "me", t: "Tolong ganti jam buka jadi 09.00–18.00." },
      { k: "us", t: "Siap, sudah kami ubah." },
    ],
  },
  finder: {
    pre: "Pelangganmu sedang mencari",
    words: ["kafe", "klinik", "bengkel", "toko bangunan", "firma hukum", "laundry", "apotek", "sekolah musik"],
    end: "Sudah ketemu kamu?",
    sub: "Jam 9 malam, orang mengetik apa yang ia butuhkan di ponselnya. Yang punya website muncul sebagai pilihan, apa pun jenis usahanya.",
    query: "kafe enak di bandung",
    pins: [{ label: "Kafe", img: 7 }, { label: "Klinik", img: 5 }, { label: "Firma hukum", img: 2 }, { label: "Bengkel", img: 12 }, { label: "Toko", img: 11 }, { label: "Gym", img: 4 }, { label: "Sekolah", img: 8 }, { label: "Properti", img: 10 }],
    you: "Usahamu?",
    note: "Ini hanya contoh. Usaha apa pun bisa jadi pilihan pertama.",
    sample: "Contoh tampilan, bukan klien nyata.",
    lit: "Punya website",
  },
  plans: {
    title: "Pilih paketmu.",
    sub: "Semua paket tanpa biaya pembuatan.",
    perMonth: "/ bulan",
    note: "Kontrak minimal 12 bulan. Domain reguler (.com, .net, .web.id) sudah termasuk.",
    items: [
      {
        name: "Starter",
        tagline: "Tampil online dan terlihat profesional.",
        price: "%starter%",
        features: [
          "Sampai 5 halaman",
          "Dirancang khusus untuk brand-mu, responsif di semua layar",
          "Form kontak atau tombol WhatsApp, Google Maps",
          "SEO dasar dan analytics",
          "1 edit kecil per bulan",
        ],
        cta: "Pilih Starter",
      },
      {
        name: "Growth",
        tagline: "Website yang mendatangkan enquiry.",
        price: "%growth%",
        lead: "Semua di Starter, ditambah",
        features: [
          "Sampai 8 halaman",
          "Pesan dari form masuk ke WhatsApp atau email",
          "Setup Google Business Profile",
          "Laporan bulanan singkat",
          "2 edit kecil per bulan",
        ],
        cta: "Pilih Growth",
        highlight: true,
      },
      {
        name: "Pro",
        tagline: "Terus tumbuh bersama bisnismu.",
        price: "%pro%",
        lead: "Semua di Growth, ditambah",
        features: [
          "Sampai 12 halaman dan 2 bahasa",
          "Seksi blog atau berita",
          "Enquiry tercatat otomatis di spreadsheet",
          "Refresh desain satu halaman tiap kuartal",
          "Review call tiap kuartal, kontak khusus",
          "4 edit kecil per bulan",
        ],
        cta: "Pilih Pro",
      },
      {
        name: "Enterprise",
        tagline: "Dirancang untuk organisasimu.",
        price: null,
        priceNote: "Sesuai kebutuhan",
        features: [
          "Fitur dan integrasi sesuai kebutuhan organisasi",
          "CMS atau backend sendiri",
          "Integrasi CRM, pembayaran, booking",
          "E-commerce dan multi-situs",
          "SLA dan manajer khusus",
        ],
        cta: "Minta penawaran",
      },
    ],
    matrix: {
      header: "Perbandingan paket",
      rows: [
        { label: "Halaman", v: ["5", "8", "12", "Sesuai kebutuhan"] },
        { label: "Bahasa", v: ["1", "1", "2", "Sesuai kebutuhan"] },
        { label: "Edit kecil per bulan", v: ["1", "2", "4", "Sesuai kebutuhan"] },
        { label: "Pesan form ke WhatsApp atau email", v: ["no", "yes", "yes", "yes"] },
        { label: "Setup Google Business Profile", v: ["no", "yes", "yes", "yes"] },
        { label: "Laporan bulanan", v: ["no", "Singkat", "Ringkasan + saran", "Khusus"] },
        { label: "Blog atau berita", v: ["no", "no", "yes", "CMS"] },
        { label: "Enquiry tercatat di spreadsheet", v: ["no", "no", "yes", "Integrasi CRM"] },
        { label: "Refresh desain tiap kuartal", v: ["no", "no", "yes", "yes"] },
        { label: "Review call", v: ["no", "no", "Tiap kuartal", "Tiap bulan"] },
        { label: "Kontak khusus", v: ["no", "no", "yes", "Manajer khusus"] },
        { label: "Integrasi, e-commerce, SLA", v: ["no", "no", "no", "yes"] },
      ],
    },
    selector: {
      title: "Bingung pilih yang mana? Jawab tiga pertanyaan.",
      questions: [
        {
          q: "Website ini untuk apa?",
          options: [
            { label: "Profil usaha supaya terlihat kredibel", tier: 0 },
            { label: "Mendapat pelanggan baru", tier: 1 },
            { label: "Terus tumbuh dengan konten", tier: 2 },
            { label: "Kebutuhan organisasi besar atau khusus", tier: 3 },
          ],
        },
        {
          q: "Berapa halaman yang kamu butuhkan?",
          options: [
            { label: "Sampai 5", tier: 0 },
            { label: "Sampai 8", tier: 1 },
            { label: "Sampai 12", tier: 2 },
            { label: "Lebih dari 12", tier: 3 },
          ],
        },
        {
          q: "Perlu dua bahasa atau blog?",
          options: [
            { label: "Tidak perlu", tier: 0 },
            { label: "Ya, perlu", tier: 2 },
          ],
        },
      ],
      result: "Rekomendasi kami",
      retake: "Ulangi",
    },
  },
  included: {
    title: "Termasuk di setiap paket.",
    sub: "Semua urusan teknis sudah beres, kamu tidak perlu beli terpisah.",
    items: [
      { title: "Domain", desc: "Domain reguler (.com, .net, atau .web.id) atas namamu." },
      { title: "Hosting global", desc: "Lewat CDN Cloudflare, cepat dibuka dari mana saja." },
      { title: "SSL", desc: "Koneksi aman (HTTPS), diperbarui otomatis." },
      { title: "Perlindungan dasar", desc: "Pelindung DDoS dan bot." },
      { title: "Monitoring uptime", desc: "Kami yang memantau." },
      { title: "Riwayat versi", desc: "Salah ubah? Kembali ke versi sebelumnya." },
      { title: "Email forwarding", desc: "info@domainmu diteruskan ke inbox yang kamu pakai." },
      { title: "Pembaruan keamanan", desc: "Dipasang tanpa kamu urus." },
    ],
  },
  notIncluded: {
    title: "Yang di luar paket.",
    sub: "Supaya jelas dari awal, tanpa kejutan di tagihan.",
    items: [
      { title: "Desain ulang total", note: "Dikerjakan sebagai proyek terpisah." },
      { title: "Halaman atau seksi di atas batas paket", note: "Bisa ditambah lewat penawaran." },
      { title: "Fitur khusus: booking, e-commerce, integrasi", note: "Masuk Enterprise atau penawaran khusus." },
      { title: "Naskah panjang, fotografi, video", note: "Kamu kirim materinya, atau kami tawarkan terpisah." },
      { title: "Iklan berbayar dan kampanye SEO", note: "Bukan bagian dari langganan." },
      { title: "Mailbox bisnis penuh dan domain premium", note: "Ditagih sesuai biaya aslinya." },
    ],
    foot: "Butuh salah satunya? Kami kirim penawaran lebih dulu.",
  },
  faq: {
    title: "Pertanyaan umum.",
    all: "Semua",
    items: [
      {
        cat: "Paket",
        q: "Apa maksud tanpa biaya pembuatan?",
        a: "Kamu tidak membayar biaya pembuatan website. Yang ada hanya biaya langganan bulanan, dan di dalamnya sudah ada domain, hosting, keamanan, dan perawatan.",
      },
      {
        cat: "Paket",
        q: "Apakah ada biaya tersembunyi?",
        a: "Tidak ada. Biaya baru muncul kalau kamu meminta sesuatu di luar paket, dan kami kirim penawarannya lebih dulu.",
      },
      {
        cat: "Paket",
        q: "Bagaimana kalau butuh lebih dari isi paket?",
        a: "Edit tambahan, halaman tambahan, dan fitur khusus bisa ditambah. Kami kirim penawarannya lebih dulu, tanpa kejutan di tagihan.",
      },
      {
        cat: "Edit",
        q: "Apa yang termasuk edit kecil?",
        a: "Mengganti teks, gambar, jam buka, kontak, atau tautan yang sudah ada. Halaman atau seksi baru, fitur baru, dan penulisan ulang naskah di luar edit kecil. Jatah edit tidak terakumulasi ke bulan berikutnya.",
      },
      {
        cat: "Edit",
        q: "Bagaimana cara minta edit?",
        a: "Kirim lewat WhatsApp atau email. Permintaan masuk antrean sesuai paketmu.",
      },
      {
        cat: "Paket",
        q: "Apakah websiteku akan mirip dengan klien lain?",
        a: "Tidak. Setiap website dirancang untuk satu bisnis, mulai dari tata letak, warna, sampai tipografi. Contoh di halaman ini semuanya berbeda karena memang dirancang berbeda.",
      },
      {
        cat: "Kontrak",
        q: "Berapa lama kontraknya?",
        a: "Minimal 12 bulan. Kami jelaskan syarat lengkapnya sebelum kamu menandatangani apa pun.",
      },
    ],
  },
  studio: {
    title: ["Butuh lebih", "dari website?"],
    sub: "Studio kami juga mengerjakan brand, konten visual, dan produk digital yang lebih khusus.",
    services: [
      { title: "Brand design", desc: "Logo, warna, dan gaya visual yang konsisten di semua tempat." },
      { title: "Grafis & motion", desc: "Konten untuk media sosial dan iklan, dalam format yang pas di tiap platform." },
      { title: "UI/UX", desc: "Alur dan tampilan aplikasi yang mudah dipakai, dari sketsa sampai prototipe." },
      { title: "Web khusus", desc: "Website atau aplikasi di luar paket, dibuat sesuai kebutuhan bisnismu." },
    ],
    cta: "Tanya soal ini",
  },
  contact: {
    title: ["Mulai bisnismu", "online."],
    text: "Ceritakan bisnismu, kami kirimkan paket yang paling pas.",
    whatsapp: "WhatsApp",
    email: "Email",
  },
  footer: "© 2026 Adtract. Hak cipta dilindungi.",
  footerInfo: {
    desc: "Website profesional untuk bisnis kecil. Satu biaya bulanan, tanpa biaya pembuatan.",
    status: "Menerima proyek baru",
    navTitle: "Jelajahi",
    contactTitle: "Hubungi kami",
    langTitle: "Bahasa",
  },
};

const en: Copy = {
  htmlLang: "en",
  nav: { plans: "Plans", how: "How it works", studio: "Studio", work: "Work", contact: "Contact" },
  navTagline: "AI-First Creative Solutions",
  hero: {
    h1: ["Professional", "websites.", "No upfront cost."],
    sub: "One monthly fee, everything included. Designed for your brand.",
    wallNote: "12 examples, 12 different styles. Each website is designed for one business.",
    ctaPrimary: "See plans",
    ctaSecondary: "Talk to us",
    badgeTop: "Upfront cost",
    badgeBig: "%zero%",
    badgeBottom: "From %starter% / month",
  },
  problem: {
    title: "Websites are usually a hassle.",
    lead: "Pay upfront, pay every year, pay again for maintenance. We fold it all into one.",
    statement: [
      "A big payment upfront.",
      "Domain and hosting bills every year.",
      "Maintenance billed separately.",
    ],
    solution: "One monthly fee for everything.",
    ledger: {
      toggleOld: "The usual way",
      toggleNew: "With Adtract",
      oldTitle: "A typical website bill",
      newTitle: "Your Adtract bill",
      build: "Build fee",
      buildSub: "includes the first year of domain and hosting",
      maintenance: "Maintenance",
      maintenanceSub: "12 months × {monthly}",
      renewalNote: "Year 2: domain and hosting renewal of about {renewal} more.",
      included: "included",
      domainHosting: "Domain and hosting",
      care: "Maintenance and routine edits",
      total12: "12-month total",
      diff: "Difference in year one: {diff}",
      caption: "Illustration based on typical market ranges. Vendor prices vary.",
    },
    chart: {
      title: "Cumulative cost over 24 months",
      old: "The usual way",
      now: "Adtract",
      months: "months",
      total: "24-month total",
      caption: "Illustration based on typical market ranges, compared with the Starter plan.",
      alt: "Line chart of cumulative cost over 24 months. The usual way ends at {old}, Adtract ends at {now}.",
    },
    story: {
      title: "Two businesses, two ways to pay.",
      colA: "Business A, the usual way",
      colB: "Business B, Adtract",
      rows: [
        { when: "Day one", a: "Pays a build fee of {build}", b: "Pays %zero%" },
        { when: "Every month", a: "Maintenance {monthly}", b: "{adtract}, everything included" },
        { when: "Year 2", a: "Domain and hosting renewal {renewal}", b: "No extra bill" },
        { when: "24-month total", a: "{oldTotal}", b: "{newTotal}" },
      ],
      caption: "Illustration based on typical market ranges, compared with the Starter plan.",
    },
    split: {
      total: "12-month total",
      colA: "A typical website",
      colB: "Adtract",
      rows: [
        { label: "Design", a: "The same template used by many other businesses", b: "Designed specifically for your brand" },
        { label: "Cost", a: "Pay {build} upfront", b: "%zero% upfront, {adtract} a month" },
        { label: "Domain and hosting", a: "Renewed and billed by you, {renewal} a year", b: "Included" },
        { label: "Maintenance", a: "Billed separately, around {monthly} a month", b: "Included" },
      ],
      caption: "The usual-way figures are an illustration based on typical market ranges, compared with the Starter plan.",
    },
  },
  how: {
    title: "How it works.",
    sendLabel: "You send",
    getLabel: "You get",
    steps: [
      {
        title: "Send your brief",
        text: "Tell us about your business and what you want from the website.",
        send: "Logo, photos, business info and a few sites you like.",
        get: "Plan confirmation, a visual direction for your brand, and the list of pages.",
      },
      {
        title: "We design and launch",
        text: "We design your website specifically for your brand, from layout to colour. We handle the technical side.",
        send: "Review the result and tell us what to change.",
        get: "Your site live on your domain, with SSL and analytics.",
      },
      {
        title: "We look after it",
        text: "Security, updates and routine edits are handled every month.",
        send: "Edit requests by WhatsApp or email, within your plan's allowance.",
        get: "A site that stays secure, fast and up to date.",
      },
    ],
    chatTitle: "Adtract",
    chat: [
      { k: "step", t: "Step 1: Send your brief" },
      { k: "me", t: "Hi, I'd like a website for my business." },
      { k: "us", t: "Hi! Tell us about your business, then send your logo, photos and the info you want on the site." },
      { k: "me", t: "Here's my logo and product list." },
      { k: "step", t: "Step 2: We design and launch" },
      { k: "us", t: "Thanks, we'll start designing now. You just review the result." },
      { k: "us", t: "Your website is live on your domain." },
      { k: "step", t: "Step 3: We look after it" },
      { k: "me", t: "Please change the opening hours to 9am–6pm." },
      { k: "us", t: "Done, it's updated." },
    ],
  },
  finder: {
    pre: "Your customers are searching for",
    words: ["a café", "a clinic", "a garage", "a hardware store", "a law firm", "a laundry", "a pharmacy", "a music school"],
    end: "Can they find you?",
    sub: "At 9 pm people type what they need into their phone. The businesses with a website show up as the choice, whatever the kind of business.",
    query: "good café in bandung",
    pins: [{ label: "Café", img: 7 }, { label: "Clinic", img: 5 }, { label: "Law firm", img: 2 }, { label: "Garage", img: 12 }, { label: "Shop", img: 11 }, { label: "Gym", img: 4 }, { label: "School", img: 8 }, { label: "Property", img: 10 }],
    you: "Your business?",
    note: "These are only examples. Any business can be the first choice.",
    sample: "Sample design, not a real client.",
    lit: "Has a website",
  },
  plans: {
    title: "Choose your plan.",
    sub: "No build fee on any plan.",
    perMonth: "/ month",
    note: "12-month minimum term. A regular domain (.com, .net) is included.",
    items: [
      {
        name: "Starter",
        tagline: "Get online and look professional.",
        price: "%starter%",
        features: [
          "Up to 5 pages",
          "Designed specifically for your brand, responsive on every screen",
          "Contact form or WhatsApp button, Google Maps",
          "Basic SEO and analytics",
          "1 small edit per month",
        ],
        cta: "Choose Starter",
      },
      {
        name: "Growth",
        tagline: "A website that brings in enquiries.",
        price: "%growth%",
        lead: "Everything in Starter, plus",
        features: [
          "Up to 8 pages",
          "Form messages sent to WhatsApp or email",
          "Google Business Profile setup",
          "Short monthly report",
          "2 small edits per month",
        ],
        cta: "Choose Growth",
        highlight: true,
      },
      {
        name: "Pro",
        tagline: "A website that keeps growing with you.",
        price: "%pro%",
        lead: "Everything in Growth, plus",
        features: [
          "Up to 12 pages and 2 languages",
          "Blog or news section",
          "Enquiries logged to a spreadsheet",
          "Quarterly design refresh of one page",
          "Quarterly review call, named contact",
          "4 small edits per month",
        ],
        cta: "Choose Pro",
      },
      {
        name: "Enterprise",
        tagline: "Built around your organisation.",
        price: null,
        priceNote: "Custom quote",
        features: [
          "Fully bespoke design",
          "CMS or custom backend",
          "CRM, payment and booking integrations",
          "E-commerce and multi-site",
          "SLA and a dedicated manager",
        ],
        cta: "Request a quote",
      },
    ],
    matrix: {
      header: "Plan comparison",
      rows: [
        { label: "Pages", v: ["5", "8", "12", "As scoped"] },
        { label: "Languages", v: ["1", "1", "2", "As scoped"] },
        { label: "Small edits per month", v: ["1", "2", "4", "As scoped"] },
        { label: "Form messages to WhatsApp or email", v: ["no", "yes", "yes", "yes"] },
        { label: "Google Business Profile setup", v: ["no", "yes", "yes", "yes"] },
        { label: "Monthly report", v: ["no", "Short", "Summary + advice", "Custom"] },
        { label: "Blog or news section", v: ["no", "no", "yes", "CMS"] },
        { label: "Enquiries logged to a spreadsheet", v: ["no", "no", "yes", "CRM integration"] },
        { label: "Quarterly design refresh", v: ["no", "no", "yes", "yes"] },
        { label: "Review call", v: ["no", "no", "Quarterly", "Monthly"] },
        { label: "Named contact", v: ["no", "no", "yes", "Dedicated manager"] },
        { label: "Integrations, e-commerce, SLA", v: ["no", "no", "no", "yes"] },
      ],
    },
    selector: {
      title: "Not sure which one? Answer three questions.",
      questions: [
        {
          q: "What is the website for?",
          options: [
            { label: "A business profile that looks credible", tier: 0 },
            { label: "Winning new customers", tier: 1 },
            { label: "Growing with content", tier: 2 },
            { label: "A large or specialised organisation", tier: 3 },
          ],
        },
        {
          q: "How many pages do you need?",
          options: [
            { label: "Up to 5", tier: 0 },
            { label: "Up to 8", tier: 1 },
            { label: "Up to 12", tier: 2 },
            { label: "More than 12", tier: 3 },
          ],
        },
        {
          q: "Do you need two languages or a blog?",
          options: [
            { label: "No", tier: 0 },
            { label: "Yes", tier: 2 },
          ],
        },
      ],
      result: "Our recommendation",
      retake: "Start over",
    },
  },
  included: {
    title: "Included in every plan.",
    sub: "The technical side is sorted, so you don't buy anything separately.",
    items: [
      { title: "Domain", desc: "A regular domain (.com or .net) in your name." },
      { title: "Global hosting", desc: "On the Cloudflare CDN, fast from anywhere." },
      { title: "SSL", desc: "Secure connection (HTTPS), renewed automatically." },
      { title: "Basic protection", desc: "DDoS and bot protection." },
      { title: "Uptime monitoring", desc: "We keep watch." },
      { title: "Version history", desc: "Made a mistake? Roll back to an earlier version." },
      { title: "Email forwarding", desc: "info@yourdomain forwarded to the inbox you use." },
      { title: "Security updates", desc: "Applied without you lifting a finger." },
    ],
  },
  notIncluded: {
    title: "What's outside the plan.",
    sub: "So it's clear from the start, with no surprises on your bill.",
    items: [
      { title: "A complete redesign", note: "Done as a separate project." },
      { title: "Pages or sections beyond your plan's limit", note: "Can be added by quote." },
      { title: "Custom features: booking, e-commerce, integrations", note: "Enterprise, or a custom quote." },
      { title: "Long-form copy, photography, video", note: "You send the material, or we quote it separately." },
      { title: "Paid ads and SEO campaigns", note: "Not part of the subscription." },
      { title: "Full business mailboxes and premium domains", note: "Billed at their actual cost." },
    ],
    foot: "Need one of these? We send a quote first.",
  },
  faq: {
    title: "Common questions.",
    all: "All",
    items: [
      {
        cat: "Plans",
        q: "What does no upfront cost mean?",
        a: "You don't pay a build fee. You pay only a monthly subscription, and it already covers your domain, hosting, security and maintenance.",
      },
      {
        cat: "Plans",
        q: "Are there hidden costs?",
        a: "None. Costs only appear if you ask for something outside your plan, and we send a quote first.",
      },
      {
        cat: "Plans",
        q: "What if I need more than my plan includes?",
        a: "Extra edits, extra pages and custom features can be added. We send a quote first, so there are no surprises on your bill.",
      },
      {
        cat: "Edits",
        q: "What counts as a small edit?",
        a: "Changing existing text, an image, opening hours, contact details or a link. New pages or sections, new features and rewriting copy are outside a small edit. Unused edits don't roll over.",
      },
      {
        cat: "Edits",
        q: "How do I request an edit?",
        a: "Send it by WhatsApp or email. Requests join the queue for your plan.",
      },
      {
        cat: "Plans",
        q: "Will my website look like other clients' websites?",
        a: "No. Every website is designed for one business, from layout and colour to typography. The examples on this page all look different because each was designed differently.",
      },
      {
        cat: "Contract",
        q: "How long is the contract?",
        a: "12 months minimum. We explain the full terms before you sign anything.",
      },
    ],
  },
  studio: {
    title: ["Need more", "than a website?"],
    sub: "Our studio also handles brand, visual content and more specific digital products.",
    services: [
      { title: "Brand design", desc: "A logo, colours and visual style that stay consistent everywhere." },
      { title: "Graphics & motion", desc: "Content for social media and ads, in the right format for each platform." },
      { title: "UI/UX", desc: "App flows and screens that are easy to use, from sketch to prototype." },
      { title: "Custom web", desc: "A website or app beyond the plans, built around what your business needs." },
    ],
    cta: "Ask about this",
  },
  contact: {
    title: ["Get your business", "online."],
    text: "Tell us about your business and we'll recommend the right plan.",
    whatsapp: "WhatsApp",
    email: "Email",
  },
  footer: "© 2026 Adtract. All rights reserved.",
  footerInfo: {
    desc: "Professional websites for small businesses. One monthly fee, nothing upfront.",
    status: "Taking on new projects",
    navTitle: "Explore",
    contactTitle: "Get in touch",
    langTitle: "Language",
  },
};

export const copy: Record<Lang, Copy> = { id, en };
