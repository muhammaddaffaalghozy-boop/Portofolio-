/**
 * DATA KONFIGURASI PORTOFOLIO
 * Edit bagian di bawah ini untuk mengubah nama, link, sosmed, dan proyek
 * tanpa perlu menyentuh file index.html, style.css, atau script.js.
 *
 * Bagian yang datanya dikosongkan ("" atau []) akan otomatis disembunyikan.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Muhammad Daffa Al-ghozy",
    // Untuk tampilan 2 baris di kartu ID:
    displayNameLines: ["Muhammad Daffa", "Al-ghozy"],
    username: "@mr.alghozy",
    role: "Entrepreneur",
    // Letakkan foto profil kamu di folder assets/profile.jpg
    // Jika file belum ada, otomatis menampilkan monogram placeholder.
    photo: "./assets/profile.jpg",
    photoAlt: "Foto profil Muhammad Daffa Al-ghozy",
    initials: "DA",
    barcodeText: "MR-ALGHOZY-2026"
  },

  // Tombol kontak utama (WhatsApp). Kosongkan number ("") untuk menyembunyikan.
  whatsapp: {
    label: "Hubungi Saya",
    subtitle: "WhatsApp Direct",
    number: "6287759325820",
    defaultMessage: "Halo Daffa, saya melihat portofolio @mr.alghozy dan ingin terhubung."
  },

  // Statistik media sosial (maksimal 4 kolom).
  // Tambahkan item baru jika nanti punya TikTok, YouTube, Threads, dll.
  socials: [
    {
      platform: "Instagram",
      count: "182",
      unit: "pengikut",
      url: "https://www.instagram.com/mr.alghozy?dmpr=bTVlcnZsb3J6dmFl",
      icon: "instagram"
    }
    // Contoh jika ingin menambah nanti:
    // {
    //   platform: "TikTok",
    //   count: "1.2K",
    //   unit: "pengikut",
    //   url: "https://www.tiktok.com/@username",
    //   icon: "tiktok"
    // }
  ],

  // Grid 2x2 proyek / layanan utama.
  // Ganti judul, deskripsi, dan URL sesuai proyek aslimu.
  // Pilihan icon bawaan: "prism", "rings", "orb", "diamond"
  projects: [
    {
      title: "Ventures",
      subtitle: "Eksplorasi & pembangunan usaha",
      url: "https://wa.me/6287759325820?text=Halo%20Daffa%2C%20saya%20tertarik%20membahas%20peluang%20bisnis%20%2F%20ventures.",
      icon: "prism",
      badge: "01"
    },
    {
      title: "Brand Collab",
      subtitle: "Kemitraan & promosi strategis",
      url: "https://wa.me/6287759325820?text=Halo%20Daffa%2C%20saya%20ingin%20mengajukan%20kolaborasi%20brand.",
      icon: "rings",
      badge: "02"
    },
    {
      title: "Konsultasi",
      subtitle: "Diskusi ide & strategi bisnis",
      url: "https://wa.me/6287759325820?text=Halo%20Daffa%2C%20saya%20ingin%20berdiskusi%20mengenai%20ide%20bisnis.",
      icon: "orb",
      badge: "03"
    },
    {
      title: "Katalog Layanan",
      subtitle: "Daftar penawaran & produk aktif",
      url: "https://wa.me/6287759325820?text=Halo%20Daffa%2C%20boleh%20minta%20info%20katalog%20produk%20atau%20layanan%20saat%20ini%3F",
      icon: "diamond",
      badge: "04"
    }
  ],

  // Baris lebar untuk link website lain.
  // Dikosongkan ([]) karena belum ada website lain — otomatis disembunyikan.
  websites: [
    // Contoh:
    // {
    //   title: "My Website",
    //   subtitle: "Profil lengkap & studi kasus",
    //   url: "https://domainkamu.com",
    //   icon: "www"
    // }
  ],

  footer: {
    name: "Muhammad Daffa Al-ghozy",
    startYear: 2026
  }
};
