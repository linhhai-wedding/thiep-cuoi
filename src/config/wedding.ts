import type { WeddingConfig } from '../types/wedding';

/**
 * SINGLE SOURCE OF TRUTH FOR WEDDING CONTENT
 * ---------------------------------------------------------------------------
 * Replace all `[PENDING]` values below when Group 1 (Event Info) and
 * Group 2 (Photos, Music, VietQR Bank Info) are finalized.
 * Relative asset paths (e.g. 'assets/photos/...') are resolved automatically
 * against Vite's BASE_URL via `resolveAssetUrl()`.
 */
export const weddingConfig: WeddingConfig = {
  couple: {
    bride: 'Nguyễn Thị Thùy Linh',
    groom: 'Ngô Ngọc Hải',
    brideShort: 'Nguyễn Linh',
    groomShort: 'Ngọc Hải',
  },
  parents: {
    brideSide: {
      father: 'Ông Nguyễn Văn Nhu',
      mother: 'Bà Thân Thị Tiền',
      address: 'Trường Sơn, Lục Nam, Bắc Giang',
    },
    groomSide: {
      father: '',
      mother: 'Bà Nguyễn thị Thư',
      address: 'Móng Cái, Quảng Ninh',
    },
  },
  ceremony: {
    title: 'LỄ THÀNH HÔN',
    // Keep ISO future date for realistic countdown preview; update with real date/time
    solarDateISO: '2027-01-03T11:00:00+07:00',
    displayTime: '10:30 — Chủ Nhật',
    receptionTime: 'Đón khách: 10:00 • Khai tiệc: 11:00',
    lunarDateText: 'Tức ngày 26 tháng 11 năm Bính Ngọ',
  },
  venue: {
    name: 'Trung tâm tổ chức sự kiện và tiệc cưới Viktor Legends Hotel',
    address: '39A đường Hữu Nghị, phường Móng Cái 1 (trước đây thuộc phường Hòa Lạc), Móng Cái, Quảng Ninh',
    note: '',
    googleMapsUrl: 'https://maps.app.goo.gl/PehUqUiLrrBEahqA6',
    lat: 0,
    lng: 0,
  },
  media: {
    // [PENDING] Put your mp3 file in public/assets/audio/bgm.mp3 and set 'assets/audio/bgm.mp3'
    musicUrl: '',
    musicTitle: '[PENDING] Beautiful In White (Instrumental)',
    heroPhoto: 'assets/photos/hero-placeholder.svg',
    heroPhotoAlt: 'Ảnh cưới Cô Dâu & Chú Rể [PENDING]',
    galleryPhotos: [
      {
        src: 'assets/photos/gallery-01.svg',
        alt: 'Ảnh cưới 01 [PENDING]',
        caption: 'Khoảnh khắc đầu tiên [PENDING]',
      },
      {
        src: 'assets/photos/gallery-02.svg',
        alt: 'Ảnh cưới 02 [PENDING]',
        caption: 'Cùng nhau đi qua năm tháng [PENDING]',
      },
      {
        src: 'assets/photos/gallery-03.svg',
        alt: 'Ảnh cưới 03 [PENDING]',
        caption: 'Lời hứa trăm năm [PENDING]',
      },
      {
        src: 'assets/photos/gallery-04.svg',
        alt: 'Ảnh cưới 04 [PENDING]',
        caption: 'Ánh nắng chiều thu [PENDING]',
      },
      {
        src: 'assets/photos/gallery-05.svg',
        alt: 'Ảnh cưới 05 [PENDING]',
        caption: 'Tay trong tay [PENDING]',
      },
      {
        src: 'assets/photos/gallery-06.svg',
        alt: 'Ảnh cưới 06 [PENDING]',
        caption: 'Ngày chung đôi [PENDING]',
      },
    ],
  },
  gifts: {
    enabled: true,
    title: 'Hộp Quà Mừng Hạnh Phúc',
    subtitle:
      'Sự hiện diện của Quý khách là món quà quý giá nhất đối với chúng tôi. Nếu ở xa không thể tham dự, Quý khách có thể gửi lời chúc và tấm lòng qua thông tin bên dưới.',
    accounts: [
      {
        role: 'Nhà Gái — Cô Dâu',
        name: 'NGUYEN THI THUY LINH',
        bankId: 'bbb',
        bankName: '[PENDING] bbb',
        accountNumber: 'bbb',
        // Optional static QR fallback in public/assets/qr/bride-qr.png
        qrImageUrl: '',
      },
      {
        role: 'Nhà Trai — Chú Rể',
        name: 'NGO NGOC HAI',
        bankId: 'bbb',
        bankName: '[PENDING] bbb',
        accountNumber: 'bbb',
        qrImageUrl: '',
      },
    ],
  },
  invitation: {
    coverTitle: 'Thiệp Mời Cưới',
    coverSubtitle: 'Save The Date',
    genericGreeting: 'TRÂN TRỌNG KÍNH MỜI: QUÝ KHÁCH',
    greetingSubtext:
      'Đến dự buổi tiệc rượu chung vui cùng gia đình chúng tôi nhân ngày thành hôn của hai con.',
    storyQuote:
      '“Trăm năm tình viên mãn, bạc đầu nghĩa phu thê — Hạnh phúc nhất là có bạn chứng kiến ngày chúng mình về chung một nhà.”',
    footerMessage: 'Sự hiện diện của Quý khách là niềm vinh hạnh cho gia đình chúng tôi!',
  },
};
