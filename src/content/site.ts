/**
 * All public copy lives in this file. Replace every [placeholder] before launch.
 * whatsappNumber is digits only, with the country code and no plus sign.
 */

import laundryFloor from "@/asset/foto_laundry_swaca.jpeg";
import laundryFront from "@/asset/foto_laundry_tampak_depan_swaca.jpeg";
import laundryInterior from "@/asset/foto_laundry_tampak_dalam_atas_swaca.jpeg";
import laundryEntrance from "@/asset/foto_laundry_tampak_samping_swaca.jpeg";

export type PageId = "beranda" | "layanan" | "tentang" | "kontak";

export type IconName =
  | "bag"
  | "shirt"
  | "bolt"
  | "truck"
  | "pin"
  | "clock"
  | "chat"
  | "check"
  | "cafe"
  | "gym";

export type NavItem = {
  label: string;
  href: string;
};

export type WhatsAppCta = {
  kind: "whatsapp";
  id: string;
  label: string;
  message: string;
};

export type InternalCta = {
  kind: "internal";
  id: string;
  label: string;
  href: string;
};

export type Cta = WhatsAppCta | InternalCta;

export type PageSeo = {
  id: PageId;
  path: "/" | "/layanan" | "/tentang" | "/kontak";
  title: string;
  description: string;
};

export type Address = {
  streetAddress: string;
  display: string;
  areaLabel: string;
};

export type PriceLine = {
  id: string;
  name: string;
  priceLabel: string;
};

export type ServiceHighlight = {
  id: string;
  icon: IconName;
  title: string;
  description: string;
  cta: Cta;
};

export type ServiceGroup = {
  id: "satuan" | "express";
  icon: IconName;
  title: string;
  description: string;
  lines: PriceLine[];
  cta: WhatsAppCta;
};

export type Step = {
  index: string;
  title: string;
  description: string;
};

export type Highlight = {
  icon: IconName;
  title: string;
  description: string;
};

export type Note = {
  title: string;
  body: string;
};

export type Value = {
  index: string;
  title: string;
  description: string;
};

export type PhotoSlot = {
  id: string;
  caption: string;
  alt: string;
  src?: string;
};

export type SiteContent = {
  business: {
    name: string;
    legalName: string;
    tagline: string;
    description: string;
    url: string;
    locale: "id-ID";
    logoAlt: string;
  };
  contact: {
    whatsappNumber: string;
    whatsappDisplay: string;
    instagramUrl: string;
  };
  address: Address;
  map: {
    latitude: number;
    longitude: number;
    zoom: number;
  };
  hours: {
    summary: string;
    rows: string[];
  };
  pickup: {
    title: string;
    freeNote: string;
    schedule: string;
    paidNote: string;
    fees: PriceLine[];
    billingNote: string;
  };
  nav: NavItem[];
  chrome: {
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  ctas: {
    header: WhatsAppCta;
    floating: WhatsAppCta;
    footerWhatsapp: WhatsAppCta;
  };
  footer: {
    copyright: string;
    menuTitle: string;
    addressTitle: string;
    followTitle: string;
    instagramLabel: string;
  };
  seo: {
    ogImage: string;
    pages: PageSeo[];
  };
  home: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: WhatsAppCta;
    secondaryCta: InternalCta;
    heroPhoto: PhotoSlot;
    services: {
      eyebrow: string;
      title: string;
      items: ServiceHighlight[];
    };
    steps: {
      eyebrow: string;
      title: string;
      items: Step[];
    };
    whyUs: {
      eyebrow: string;
      title: string;
      items: Highlight[];
    };
    pricePreview: {
      eyebrow: string;
      title: string;
      lines: PriceLine[];
      detailCta: InternalCta;
      areaTitle: string;
      areaMapCta: InternalCta;
    };
    closing: {
      title: string;
      subtitle: string;
      cta: WhatsAppCta;
    };
  };
  layanan: {
    eyebrow: string;
    title: string;
    intro: string;
    groups: ServiceGroup[];
    notesTitle: string;
    notes: Note[];
    closing: {
      title: string;
      subtitle: string;
      cta: WhatsAppCta;
    };
  };
  tentang: {
    eyebrow: string;
    title: string;
    story: string;
    belief: string;
    portrait: PhotoSlot;
    valuesTitle: string;
    values: Value[];
    segmentsTitle: string;
    segments: string[];
    galleryTitle: string;
    gallery: PhotoSlot[];
  };
  kontak: {
    eyebrow: string;
    title: string;
    intro: string;
    addressLabel: string;
    addressIcon: IconName;
    hoursLabel: string;
    hoursIcon: IconName;
    whatsappLabel: string;
    whatsappIcon: IconName;
    whatsappCta: WhatsAppCta;
    pickupCta: WhatsAppCta;
    mapCaption: string;
    areaTitle: string;
  };
};

const satuanMessage = "Halo, saya mau pesan laundry satuan";
const expressMessage = "Halo, saya mau pesan laundry express";

export const site = {
  business: {
    name: "SWACA",
    legalName: "SWACA Clean & Care",
    tagline: "CLEAN & CARE",
    description: "Laundry cucian, handuk, dan perlengkapan operasional untuk hospitality dan bisnis.",
    url: "https://www.swacacleancare.com/",
    locale: "id-ID",
    logoAlt: "Logo SWACA Clean & Care",
  },
  contact: {
    whatsappNumber: "6285284118281",
    whatsappDisplay: "+62 852-8411-8281",
    instagramUrl: "https://instagram.com/",
  },
  address: {
    streetAddress: "Jl. Jungle Land No.90",
    display: "Jl. Jungle Land No.90, Karang Tengah, Kec. Babakan Madang, Kabupaten Bogor, Jawa Barat 16810",
    areaLabel: "Sentul City, Bogor",
  },
  map: {
    latitude: -6.5784814,
    longitude: 106.8914168,
    zoom: 16,
  },
  hours: {
    summary: "Buka 08:00 - 17:00 WIB",
    rows: ["Senin sampai Sabtu: [jam]", "Minggu: [jam / tutup]"],
  },
  pickup: {
    title: "Biaya antar jemput",
    freeNote: "Penjemputan dan pengantaran gratis untuk berat minimum 10 kg, maksimal radius 7 km.",
    schedule: "Jadwal antar jemput: setiap hari, pukul 13:00 - 17:00 WIB.",
    paidNote: "Berat di bawah 10 kg dikenakan biaya antar jemput.",
    fees: [
      { id: "pickup-5", name: "Radius 5 km", priceLabel: "Rp5.000" },
      { id: "pickup-above-5", name: "Radius di atas 5 km", priceLabel: "Rp10.000" },
      { id: "pickup-above-10", name: "Radius di atas 10 km", priceLabel: "Rp15.000" },
    ],
    billingNote: "Biaya ditambahkan ke tagihan laundry.",
  },
  nav: [
    { label: "Beranda", href: "/" },
    { label: "Layanan & Harga", href: "/layanan" },
    { label: "Tentang Kami", href: "/tentang" },
    { label: "Kontak", href: "/kontak" },
  ],
  chrome: {
    openMenuLabel: "Buka menu",
    closeMenuLabel: "Tutup menu",
  },
  ctas: {
    header: {
      kind: "whatsapp",
      id: "header",
      label: "Pesan via WhatsApp",
      message: "Halo, saya mau pesan laundry",
    },
    floating: {
      kind: "whatsapp",
      id: "floating",
      label: "Pesan via WhatsApp",
      message: "Halo, saya mau tanya layanan laundry SWACA",
    },
    footerWhatsapp: {
      kind: "whatsapp",
      id: "footer-whatsapp",
      label: "WhatsApp",
      message: "Halo, saya mau tanya layanan laundry SWACA",
    },
  },
  footer: {
    copyright: "© 2026 SWACA Clean & Care. Semua hak dilindungi.",
    menuTitle: "Menu",
    addressTitle: "Alamat",
    followTitle: "Ikuti kami",
    instagramLabel: "Instagram",
  },
  seo: {
    ogImage: "/og.jpg",
    pages: [
      {
        id: "beranda",
        path: "/",
        title: "SWACA Clean & Care | Laundry Hospitality Sentul City",
        description:
          "Solusi laundry untuk kebutuhan hospitality dan bisnis di Sentul City, Bogor. Cucian, handuk, dan perlengkapan operasional.",
      },
      {
        id: "layanan",
        path: "/layanan",
        title: "Layanan & Harga | SWACA Clean & Care",
        description:
          "Daftar harga laundry cucian, handuk, selimut, sofa, dan bed cover. Express tersedia dengan biaya tambahan 100%.",
      },
      {
        id: "tentang",
        path: "/tentang",
        title: "Tentang Kami | SWACA Clean & Care",
        description:
          "SWACA Clean & Care adalah laundry di Sentul City, Bogor, untuk villa, hotel, gym, spa, restoran, serta event dan wedding organizer.",
      },
      {
        id: "kontak",
        path: "/kontak",
        title: "Kontak & Area Layanan | SWACA Clean & Care",
        description:
          "Hubungi SWACA di Sentul City, Kabupaten Bogor. Lihat jam buka, alamat, dan area antar jemput.",
      },
    ],
  },
  home: {
    eyebrow: "Sentul City · Kabupaten Bogor",
    title: "SWACA Laundry — Clean & Care",
    subtitle:
      "Solusi laundry untuk kebutuhan hospitality dan bisnis Anda. Membantu menjaga cucian, handuk, dan perlengkapan operasional tetap bersih serta siap digunakan.",
    primaryCta: {
      kind: "whatsapp",
      id: "hero",
      label: "Pesan via WhatsApp",
      message: "Halo, saya mau pesan laundry",
    },
    secondaryCta: {
      kind: "internal",
      id: "hero-prices",
      label: "Lihat daftar harga",
      href: "/layanan",
    },
    heroPhoto: {
      id: "hero-laundry",
      caption: "Mesin cuci dan pengering SWACA",
      alt: "Tampak depan mesin cuci dan pengering SWACA Clean & Care",
      src: laundryFront.src,
    },
    services: {
      eyebrow: "LAYANAN KAMI",
      title: "Layanan laundry untuk linen, kafe, dan gym",
      items: [
        {
          id: "linen",
          icon: "bag",
          title: "Linen & perlengkapan tidur",
          description: "Seprei, sarung bantal, sarung guling, dan duvet untuk villa, hotel, dan penginapan.",
          cta: {
            kind: "whatsapp",
            id: "service-linen",
            label: "Pesan linen",
            message: "Halo, saya mau pesan laundry linen",
          },
        },
        {
          id: "kafe",
          icon: "cafe",
          title: "Kafe",
          description: "Napkin, apron, lap, dan perlengkapan tekstil lain untuk kafe serta restoran.",
          cta: {
            kind: "whatsapp",
            id: "service-kafe",
            label: "Pesan untuk kafe",
            message: "Halo, saya mau pesan laundry untuk kafe",
          },
        },
        {
          id: "gym",
          icon: "gym",
          title: "Gym",
          description: "Handuk untuk gym dan fitness center. Dihitung per kilogram, sama seperti handuk lainnya.",
          cta: {
            kind: "whatsapp",
            id: "service-gym",
            label: "Pesan untuk gym",
            message: "Halo, saya mau pesan laundry untuk gym",
          },
        },
        {
          id: "satuan",
          icon: "shirt",
          title: "Handuk, selimut, dan bed cover",
          description: "Handuk, selimut, dan sofa cover dihitung per kilogram. Bed cover dihitung per potong.",
          cta: {
            kind: "whatsapp",
            id: "service-satuan",
            label: "Pesan satuan",
            message: satuanMessage,
          },
        },
        {
          id: "express",
          icon: "bolt",
          title: "Express",
          description: "Layanan tambahan dengan biaya 100% dari harga layanan reguler.",
          cta: {
            kind: "whatsapp",
            id: "service-express",
            label: "Pesan express",
            message: expressMessage,
          },
        },
        {
          id: "antar-jemput",
          icon: "truck",
          title: "Antar Jemput",
          description: "Gratis untuk berat minimum 10 kg dalam radius 7 km. Setiap hari, pukul 13:00 - 17:00.",
          cta: {
            kind: "internal",
            id: "service-antar-jemput",
            label: "Cek area layanan",
            href: "/kontak",
          },
        },
      ],
    },
    steps: {
      eyebrow: "CARA PESAN",
      title: "Tiga langkah, cucian siap digunakan",
      items: [
        {
          index: "1",
          title: "Chat WhatsApp",
          description: "Pilih layanan dan kirim kebutuhan cucian atau perlengkapan lewat WhatsApp.",
        },
        {
          index: "2",
          title: "Kami jemput",
          description: "Kurir datang setiap hari pukul 13:00 - 17:00. Perlengkapan dicatat per kilogram atau per potong.",
        },
        {
          index: "3",
          title: "Siap digunakan",
          description: "Cucian, handuk, dan perlengkapan kembali bersih serta siap dipakai.",
        },
      ],
    },
    whyUs: {
      eyebrow: "KENAPA MEMILIH KAMI",
      title: "Siap mendukung operasional Anda",
      items: [
        {
          icon: "check",
          title: "Dicuci terpisah",
          description: "Cucian setiap pelanggan tidak dicampur.",
        },
        {
          icon: "check",
          title: "Harga jelas",
          description: "Daftar harga terbuka, tanpa biaya tersembunyi.",
        },
        {
          icon: "check",
          title: "Tepat waktu",
          description: "Jadwal jemput dan antar dikonfirmasi lewat WhatsApp.",
        },
        {
          icon: "check",
          title: "Siap digunakan",
          description: "Cucian, handuk, dan perlengkapan kembali bersih serta siap dipakai.",
        },
      ],
    },
    pricePreview: {
      eyebrow: "HARGA MULAI DARI",
      title: "Harga terjangkau, hasil maksimal",
      lines: [
        { id: "preview-seprei", name: "Seprei / linen", priceLabel: "Rp8.000/kg" },
        { id: "preview-selimut", name: "Selimut tebal", priceLabel: "Rp10.000/kg" },
        { id: "preview-bed-cover", name: "Bed cover kecil", priceLabel: "Rp25.000/pcs" },
      ],
      detailCta: {
        kind: "internal",
        id: "home-price-list",
        label: "Lihat daftar harga lengkap",
        href: "/layanan",
      },
      areaTitle: "Antar jemput",
      areaMapCta: {
        kind: "internal",
        id: "home-area-map",
        label: "Lihat biaya antar jemput",
        href: "/kontak",
      },
    },
    closing: {
      title: "Butuh partner laundry untuk bisnis Anda?",
      subtitle: "Ceritakan kebutuhan cucian atau perlengkapan operasional Anda lewat WhatsApp.",
      cta: {
        kind: "whatsapp",
        id: "home-closing",
        label: "Pesan via WhatsApp",
        message: "Halo, saya mau pesan laundry",
      },
    },
  },
  layanan: {
    eyebrow: "LAYANAN & HARGA",
    title: "Harga jelas untuk cucian dan perlengkapan operasional",
    intro: "Pilih layanan, lalu tekan tombol Pesan. WhatsApp akan terbuka dengan pesan yang sudah terisi.",
    groups: [
      {
        id: "satuan",
        icon: "shirt",
        title: "Satuan",
        description: "Semua item dihitung per kilogram, kecuali bed cover yang dihitung per potong.",
        lines: [
          { id: "satuan-seprei", name: "Seprei / linen", priceLabel: "Rp8.000/kg" },
          { id: "satuan-sarung-bantal", name: "Sarung bantal", priceLabel: "Rp8.000/kg" },
          { id: "satuan-sarung-guling", name: "Sarung guling", priceLabel: "Rp8.000/kg" },
          { id: "satuan-duvet", name: "Duvet", priceLabel: "Rp8.000/kg" },
          { id: "satuan-selimut-tebal", name: "Selimut tebal", priceLabel: "Rp10.000/kg" },
          { id: "satuan-selimut-tipis", name: "Selimut tipis", priceLabel: "Rp8.000/kg" },
          { id: "satuan-handuk-mandi", name: "Handuk mandi", priceLabel: "Rp8.000/kg" },
          { id: "satuan-handuk-kolam", name: "Handuk kolam", priceLabel: "Rp8.000/kg" },
          { id: "satuan-handuk-muka", name: "Handuk muka", priceLabel: "Rp8.000/kg" },
          { id: "satuan-sofa-cover", name: "Sofa cover", priceLabel: "Rp8.000/kg" },
          { id: "satuan-sarung-bantal-sofa", name: "Sarung bantal sofa", priceLabel: "Rp8.000/kg" },
          { id: "satuan-bed-cover-kecil", name: "Bed cover kecil", priceLabel: "Rp25.000/pcs" },
          { id: "satuan-bed-cover-sedang", name: "Bed cover sedang", priceLabel: "Rp35.000/pcs" },
          { id: "satuan-bed-cover-besar", name: "Bed cover besar", priceLabel: "Rp45.000/pcs" },
        ],
        cta: {
          kind: "whatsapp",
          id: "layanan-satuan",
          label: "Pesan satuan",
          message: satuanMessage,
        },
      },
      {
        id: "express",
        icon: "bolt",
        title: "Express",
        description: "Tersedia sebagai layanan tambahan, sesuai keterangan pada nota.",
        lines: [{ id: "express-surcharge", name: "Biaya tambahan", priceLabel: "+100% harga reguler" }],
        cta: {
          kind: "whatsapp",
          id: "layanan-express",
          label: "Pesan express",
          message: expressMessage,
        },
      },
    ],
    notesTitle: "Yang perlu Anda tahu",
    notes: [
      {
        title: "Perhitungan",
        body: "Pesanan dicatat per kilogram atau per potong, total dikirim lewat WhatsApp.",
      },
      {
        title: "Pembayaran",
        body: "Tunai, transfer, dan QRIS",
      },
    ],
    closing: {
      title: "Belum yakin pilih yang mana?",
      subtitle: "Ceritakan kebutuhan cucian Anda, kami bantu pilihkan layanan yang paling pas.",
      cta: {
        kind: "whatsapp",
        id: "layanan-closing",
        label: "Tanya via WhatsApp",
        message: "Halo, saya belum yakin pilih layanan laundry yang mana. Bisa dibantu?",
      },
    },
  },
  tentang: {
    eyebrow: "TENTANG KAMI",
    title: "Partner laundry untuk hospitality dan bisnis di Sentul City",
    story:
      "SWACA Clean & Care merupakan layanan laundry yang berlokasi di kawasan Sentul City, Kabupaten Bogor. SWACA melayani kebutuhan cucian dan perawatan berbagai perlengkapan berbahan tekstil, seperti sprei, duvet, selimut, handuk, serta perlengkapan lainnya.",
    belief:
      "SWACA adalah partner laundry bagi segmen hospitality dan bisnis komersial. Sasaran layanan meliputi villa, hotel, gym dan fitness center, spa dan massage, restaurant, serta event organizer dan wedding organizer.",
    portrait: {
      id: "mesin-depan",
      caption: "Mesin cuci dan pengering SWACA",
      alt: "Mesin cuci dan pengering SWACA Clean & Care",
      src: laundryFront.src,
    },
    valuesTitle: "Nilai yang kami pegang",
    values: [
      {
        index: "01",
        title: "Teliti",
        description: "Setiap perlengkapan dicek sebelum dicuci.",
      },
      {
        index: "02",
        title: "Jujur",
        description: "Jumlah dan harga dikirim terbuka sebelum Anda membayar.",
      },
      {
        index: "03",
        title: "Tepat waktu",
        description: "Jadwal jemput dan antar kami tepati, atau kami kabari lebih dulu.",
      },
      {
        index: "04",
        title: "Ramah",
        description: "Pertanyaan apa pun dijawab cepat lewat WhatsApp.",
      },
    ],
    segmentsTitle: "Segmen pelanggan yang dilayani",
    segments: [
      "Villa & Homestay",
      "Hotel",
      "Gym & Fitness Center",
      "Spa & Massage",
      "Restaurant",
      "Event Organizer (EO) & Wedding Organizer (WO)",
    ],
    galleryTitle: "Tempat kami",
    gallery: [
      {
        id: "mesin-depan",
        caption: "Mesin cuci dan pengering",
        alt: "Tampak depan mesin cuci dan pengering SWACA",
        src: laundryFront.src,
      },
      {
        id: "area-cuci",
        caption: "Area cuci",
        alt: "Area cuci SWACA dengan mesin dan keranjang cucian",
        src: laundryFloor.src,
      },
      {
        id: "pintu-masuk",
        caption: "Pintu masuk outlet",
        alt: "Pintu masuk outlet SWACA Clean & Care",
        src: laundryEntrance.src,
      },
      {
        id: "area-dalam",
        caption: "Area dalam outlet",
        alt: "Tampak dalam outlet SWACA dengan mesin cuci, pengering, dan keranjang cucian",
        src: laundryInterior.src,
      },
    ],
  },
  kontak: {
    eyebrow: "KONTAK & AREA LAYANAN",
    title: "Kami jemput cucian dan perlengkapan di area berikut",
    intro: "Hubungi kami lewat WhatsApp atau datang langsung ke tempat kami.",
    addressLabel: "Alamat",
    addressIcon: "pin",
    hoursLabel: "Jam buka",
    hoursIcon: "clock",
    whatsappLabel: "WhatsApp",
    whatsappIcon: "chat",
    whatsappCta: {
      kind: "whatsapp",
      id: "kontak-whatsapp",
      label: "WhatsApp",
      message: "Halo, saya mau tanya layanan laundry SWACA",
    },
    pickupCta: {
      kind: "whatsapp",
      id: "kontak-pickup",
      label: "Minta dijemput",
      message: "Halo, saya mau minta cucian dijemput",
    },
    mapCaption: "Peta lokasi SWACA Clean & Care",
    areaTitle: "Area antar jemput",
  },
} satisfies SiteContent;
