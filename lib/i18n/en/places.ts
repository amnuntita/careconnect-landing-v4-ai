// English names for places the Thai service-area pages already list.
// No areas are added. Sukhumvit is a road through districts listed below
// (Khlong Toei, Watthana, Phra Khanong), not a separate zone.

export const EN_PROVINCE_NAME: Record<string, string> = {
  กรุงเทพมหานคร: "Bangkok",
  นนทบุรี: "Nonthaburi",
  ปทุมธานี: "Pathum Thani",
  นครปฐม: "Nakhon Pathom",
  สมุทรปราการ: "Samut Prakan",
  ราชบุรี: "Ratchaburi",
  นครนายก: "Nakhon Nayok",
  ชลบุรี: "Chonburi",
  พระนครศรีอยุธยา: "Phra Nakhon Si Ayutthaya",
  ฉะเชิงเทรา: "Chachoengsao",
  ขอนแก่น: "Khon Kaen",
  สมุทรสาคร: "Samut Sakhon",
  สระบุรี: "Saraburi",
  ปราจีนบุรี: "Prachin Buri",
  มหาสารคาม: "Maha Sarakham",
  สมุทรสงคราม: "Samut Songkhram",
  นครราชสีมา: "Nakhon Ratchasima",
  ลพบุรี: "Lopburi",
  เชียงใหม่: "Chiang Mai",
  นครศรีธรรมราช: "Nakhon Si Thammarat",
  ชัยภูมิ: "Chaiyaphum",
  ลำพูน: "Lamphun",
};

// Short labels used by the booking form (the submitted value stays Thai).
export const EN_PROVINCE_LABEL: Record<string, string> = {
  "กทม.": "Bangkok",
  นนทบุรี: "Nonthaburi",
  ปทุมธานี: "Pathum Thani",
  นครปฐม: "Nakhon Pathom",
  สมุทรปราการ: "Samut Prakan",
  ราชบุรี: "Ratchaburi",
  นครนายก: "Nakhon Nayok",
  ชลบุรี: "Chonburi",
  อยุธยา: "Ayutthaya",
  ฉะเชิงเทรา: "Chachoengsao",
  ขอนแก่น: "Khon Kaen",
  สมุทรสาคร: "Samut Sakhon",
  สระบุรี: "Saraburi",
  ปราจีนบุรี: "Prachin Buri",
  มหาสารคาม: "Maha Sarakham",
  สมุทรสงคราม: "Samut Songkhram",
  นครราชสีมา: "Nakhon Ratchasima",
  ลพบุรี: "Lopburi",
  เชียงใหม่: "Chiang Mai",
  นครศรีธรรมราช: "Nakhon Si Thammarat",
  ชัยภูมิ: "Chaiyaphum",
  ลำพูน: "Lamphun",
  จังหวัดอื่น: "Another province",
};

export const EN_BANGKOK_DISTRICT_ZONES: { zone: string; districts: string[] }[] = [
  {
    zone: "Inner Bangkok",
    districts: [
      "Khlong San",
      "Khlong Toei",
      "Chatuchak",
      "Din Daeng",
      "Dusit",
      "Thon Buri",
      "Bangkok Noi",
      "Bangkok Yai",
      "Bang Kho Laem",
      "Bang Sue",
      "Bang Rak",
      "Pathum Wan",
      "Pom Prap Sattru Phai",
      "Phaya Thai",
      "Phra Nakhon",
      "Yan Nawa",
      "Ratchathewi",
      "Watthana",
      "Samphanthawong",
      "Sathon",
      "Huai Khwang",
    ],
  },
  {
    zone: "Middle Bangkok",
    districts: [
      "Khan Na Yao",
      "Chom Thong",
      "Thung Khru",
      "Bang Kapi",
      "Bang Na",
      "Bang Phlat",
      "Bang Khen",
      "Bang Khae",
      "Bueng Kum",
      "Prawet",
      "Phra Khanong",
      "Phasi Charoen",
      "Rat Burana",
      "Lat Phrao",
      "Wang Thonglang",
      "Suan Luang",
      "Saphan Sung",
      "Sai Mai",
    ],
  },
  {
    zone: "Outer Bangkok",
    districts: [
      "Khlong Sam Wa",
      "Don Mueang",
      "Taling Chan",
      "Thawi Watthana",
      "Bang Khun Thian",
      "Bang Bon",
      "Min Buri",
      "Lat Krabang",
      "Nong Chok",
      "Nong Khaem",
      "Lak Si",
    ],
  },
];

export const EN_ADDRESS =
  "32 Rewadee Road, Talat Khwan Subdistrict, Mueang Nonthaburi District, Nonthaburi 11000";

const districtCount = new Set(EN_BANGKOK_DISTRICT_ZONES.flatMap((z) => z.districts)).size;
if (districtCount !== 50) {
  throw new Error(`EN_BANGKOK_DISTRICT_ZONES must list 50 districts, got ${districtCount}.`);
}
