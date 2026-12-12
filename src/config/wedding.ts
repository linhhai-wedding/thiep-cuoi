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
    bride: 'Nguyễn Thùy Linh',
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
      mother: 'Bà Nguyễn Thị Thư',
      address: 'Móng Cái, Quảng Ninh',
    },
  },
  ceremony: {
    title: 'LỄ THÀNH HÔN',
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
    lat: 21.5222066,
    lng: 107.9649658,
  },
  media: {
    musicUrl: 'assets/audio/Beautiful In White.mp3',
    musicTitle: 'Beautiful In White',
    heroPhoto: 'assets/photos/TOM08759.jpg',
    heroPhotoAlt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải',
    galleryPhotos: [
      { src: 'assets/photos/TOM07040.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 01' },
      { src: 'assets/photos/TOM07084.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 02' },
      { src: 'assets/photos/TOM07181.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 03' },
      { src: 'assets/photos/TOM07195.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 04' },
      { src: 'assets/photos/TOM07224.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 05' },
      { src: 'assets/photos/TOM07229.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 06' },
      { src: 'assets/photos/TOM07251.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 07' },
      { src: 'assets/photos/TOM07262.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 08' },
      { src: 'assets/photos/TOM07272.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 09' },
      { src: 'assets/photos/TOM07539.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 10' },
      { src: 'assets/photos/TOM07625.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 11' },
      { src: 'assets/photos/TOM07639.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 12' },
      { src: 'assets/photos/TOM07642.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 13' },
      { src: 'assets/photos/TOM07713.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 14' },
      { src: 'assets/photos/TOM07739.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 15' },
      { src: 'assets/photos/TOM08032.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 16' },
      { src: 'assets/photos/TOM08188.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 17' },
      { src: 'assets/photos/TOM08208.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 18' },
      { src: 'assets/photos/TOM08232.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 19' },
      { src: 'assets/photos/TOM08256.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 20' },
      { src: 'assets/photos/TOM08312.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 21' },
      { src: 'assets/photos/TOM08353.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 22' },
      { src: 'assets/photos/TOM08500.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 23' },
      { src: 'assets/photos/TOM08597.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 24' },
      { src: 'assets/photos/TOM08689.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 25' },
      { src: 'assets/photos/TOM08716.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 26' },
      { src: 'assets/photos/TOM08759.jpg', alt: 'Ảnh cưới Nguyễn Linh & Ngọc Hải 27' },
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
        name: 'NGUYEN THUY LINH',
        bankId: '970414',
        bankName: 'MBV',
        accountNumber: '0961988940',
        qrImageUrl: '',
      },
      {
        role: 'Nhà Trai — Chú Rể',
        name: 'NGO NGOC HAI',
        bankId: 'TPB',
        bankName: 'TP Bank',
        accountNumber: '04221734201',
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
