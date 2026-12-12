import type { WeddingConfig } from '../types/wedding';

export type WeddingSide = 'nha-trai' | 'nha-gai';

/**
 * Detects which side's invitation to display from the URL path, query, or hash:
 * - `/nha-gai` or `/nha-gai/` (or `?side=nha-gai` / `#/nha-gai`) -> 'nha-gai'
 * - `/nha-trai` or `/nha-trai/` or `/` (default) -> 'nha-trai'
 */
export function getActiveWeddingSide(): WeddingSide {
  if (typeof window === 'undefined') return 'nha-trai';

  const { pathname, search, hash } = window.location;
  const params = new URLSearchParams(search);
  const sideParam = params.get('side')?.toLowerCase().trim();

  if (
    sideParam === 'nha-gai' ||
    /\/nha-gai(\/|$)/i.test(pathname) ||
    hash.toLowerCase().includes('nha-gai')
  ) {
    return 'nha-gai';
  }

  return 'nha-trai';
}

const sharedParents = {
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
};

const brideAccount = {
  role: 'Nhà Gái — Cô Dâu',
  name: 'NGUYEN THUY LINH',
  bankId: '970414',
  bankName: 'MBV',
  accountNumber: '0961988940',
  qrImageUrl: '',
};

const groomAccount = {
  role: 'Nhà Trai — Chú Rể',
  name: 'NGO NGOC HAI',
  bankId: 'TPB',
  bankName: 'TP Bank',
  accountNumber: '04221734201',
  qrImageUrl: '',
};

/**
 * Cấu hình thiệp NHÀ TRAI (`/nha-trai/` và mặc định `/`)
 */
export const nhaTraiConfig: WeddingConfig = {
  couple: {
    bride: 'Nguyễn Thùy Linh',
    groom: 'Ngô Ngọc Hải',
    brideShort: 'Nguyễn Linh',
    groomShort: 'Ngọc Hải',
  },
  parents: sharedParents,
  ceremony: {
    title: 'LỄ THÀNH HÔN',
    solarDateISO: '2027-01-03T11:00:00+07:00',
    displayTime: '10:00 — Chủ Nhật',
    receptionTime: 'Đón khách: 10:00 • Khai tiệc: 11:00',
    lunarDateText: 'Tức ngày 26 tháng 11 năm Bính Ngọ',
  },
  venue: {
    name: 'Trung tâm tổ chức sự kiện và tiệc cưới Viktor Legends Hotel',
    address:
      '39A đường Hữu Nghị, phường Móng Cái 1 (trước đây thuộc phường Hòa Lạc), Móng Cái, Quảng Ninh',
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
    accounts: [groomAccount, brideAccount],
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

/**
 * Cấu hình thiệp NHÀ GÁI (`/nha-gai/`)
 * Dùng bộ ảnh từ D:\abc (đã tối ưu vào public/assets/photos/nha-gai/).
 * Cập nhật lại ngày giờ, địa điểm & toạ độ Nhà Gái ở các trường đánh dấu [PENDING].
 */
export const nhaGaiConfig: WeddingConfig = {
  couple: {
    bride: 'Nguyễn Thùy Linh',
    groom: 'Ngô Ngọc Hải',
    brideShort: 'Nguyễn Linh',
    groomShort: 'Ngọc Hải',
  },
  parents: sharedParents,
  ceremony: {
    title: 'LỄ VU QUY',
    // [PENDING] Cập nhật đúng ngày giờ tiệc Nhà Gái (định dạng ISO +07:00)
    solarDateISO: '2027-01-01T10:30:00+07:00',
    displayTime: '16:00 — Thứ Sáu',
    receptionTime: 'Đón khách: 16:00 • Khai tiệc: 16:30',
    lunarDateText: 'Tức ngày 24 tháng 11 năm Bính Ngọ',
  },
  venue: {
    name: 'Tư Gia Nhà Gái',
    address: 'Trường Sơn, Lục Nam, Bắc Giang',
    note: '',
    googleMapsUrl: 'https://maps.app.goo.gl/GZWgoHdQtaUKJj6P8?g_st=ic',
    lat: 21.236897,
    lng: 106.574913,
  },
  media: {
    musicUrl: 'assets/audio/Beautiful In White.mp3',
    musicTitle: 'Beautiful In White',
    heroPhoto: 'assets/photos/nha-gai/nha-gai-01.jpg',
    heroPhotoAlt: 'Ảnh cưới Nhà Gái — Nguyễn Linh & Ngọc Hải',
    galleryPhotos: [
      { src: 'assets/photos/nha-gai/nha-gai-01.jpg', alt: 'Ảnh cưới Nhà Gái 01' },
      { src: 'assets/photos/nha-gai/nha-gai-02.jpg', alt: 'Ảnh cưới Nhà Gái 02' },
      { src: 'assets/photos/nha-gai/nha-gai-03.jpg', alt: 'Ảnh cưới Nhà Gái 03' },
      { src: 'assets/photos/nha-gai/nha-gai-04.jpg', alt: 'Ảnh cưới Nhà Gái 04' },
      { src: 'assets/photos/nha-gai/nha-gai-05.jpg', alt: 'Ảnh cưới Nhà Gái 05' },
    ],
  },
  gifts: {
    enabled: true,
    title: 'Hộp Quà Mừng Hạnh Phúc',
    subtitle:
      'Sự hiện diện của Quý khách là món quà quý giá nhất đối với chúng tôi. Nếu ở xa không thể tham dự, Quý khách có thể gửi lời chúc và tấm lòng qua thông tin bên dưới.',
    accounts: [brideAccount, groomAccount],
  },
  invitation: {
    coverTitle: 'Thiệp Mời Cưới',
    coverSubtitle: 'Save The Date',
    genericGreeting: 'TRÂN TRỌNG KÍNH MỜI: QUÝ KHÁCH',
    greetingSubtext:
      'Đến dự buổi tiệc rượu chung vui cùng gia đình Nhà Gái chúng tôi nhân ngày vu quy của hai con.',
    storyQuote:
      '“Trăm năm tình viên mãn, bạc đầu nghĩa phu thê — Hạnh phúc nhất là có bạn chứng kiến ngày chúng mình về chung một nhà.”',
    footerMessage: 'Sự hiện diện của Quý khách là niềm vinh hạnh cho gia đình Nhà Gái!',
  },
};

export const activeSide: WeddingSide = getActiveWeddingSide();
export const weddingConfig: WeddingConfig =
  activeSide === 'nha-gai' ? nhaGaiConfig : nhaTraiConfig;
