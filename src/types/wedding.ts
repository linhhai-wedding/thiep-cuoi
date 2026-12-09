export interface ParentSide {
  father: string;
  mother: string;
  address: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface GiftAccount {
  role: string;
  name: string;
  bankId: string;
  bankName: string;
  accountNumber: string;
  qrImageUrl?: string;
}

export interface WeddingConfig {
  couple: {
    bride: string;
    groom: string;
    brideShort: string;
    groomShort: string;
  };
  parents: {
    brideSide: ParentSide;
    groomSide: ParentSide;
  };
  ceremony: {
    title: string;
    /** ISO 8601 datetime with timezone offset, e.g. '2027-01-17T11:00:00+07:00' */
    solarDateISO: string;
    displayTime: string;
    receptionTime: string;
    lunarDateText: string;
  };
  venue: {
    name: string;
    address: string;
    note?: string;
    googleMapsUrl: string;
    lat: number;
    lng: number;
  };
  media: {
    /** Leave empty string '' if music is not yet supplied */
    musicUrl: string;
    musicTitle: string;
    heroPhoto: string;
    heroPhotoAlt: string;
    galleryPhotos: GalleryPhoto[];
  };
  gifts: {
    enabled: boolean;
    title: string;
    subtitle: string;
    accounts: GiftAccount[];
  };
  invitation: {
    coverTitle: string;
    coverSubtitle: string;
    genericGreeting: string;
    greetingSubtext: string;
    storyQuote: string;
    footerMessage: string;
  };
}
