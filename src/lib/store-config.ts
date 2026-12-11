import type { OrderStatusKey } from "./types";

export interface DeliveryZoneConfig {
  id: string;
  title: string;
  fee: number;
  eta: string;
  coverage: string;
  note: string;
  isPickup?: boolean;
  isRural?: boolean;
}

export interface OrderStatusDefinition {
  key: OrderStatusKey;
  label: string;
  description: string;
  step: number;
}

export const STORE_CONFIG = {
  brandName: "LELLI KELLY",
  brandSubtitle: "MONGOLIA",
  foundedYear: 1992,
  heroEyebrow: "EVERY LITTLE STEP DESERVES TO SPARKLE.",
  heroHeadline: "LITTLE FEET. BIG DREAMS.",
  heroSublineMn: "Бяцхан алхам бүрт өөрийн гэсэн гялалзсан стиль.",
  phone: "77001075",
  email: "brandmanager@mbfashion.mn",
  storeLocation: {
    name: "Lelli Kelly Mongolia Boutique",
    address: "Shangri-La Mall, 2 давхар",
    city: "Улаанбаатар хот, Сүхбаатар дүүрэг",
    note: "Охид, хөвгүүдийн Lelli Kelly, Bull Boys, Froddo болон Limited Edition with Swarovski албан ёсны дэлгүүр.",
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100087930933511",
    instagram: "https://www.instagram.com/lellikelly_mongolia/",
    youtube: "https://www.youtube.com/@LelliKellyOfficialChannel",
    website: "https://lellikellyshop.mn/",
  },
  deliveryZones: [
    {
      id: "ub-all",
      title: "Улаанбаатар хотын хүргэлт (бүх бүс)",
      fee: 7000,
      eta: "Захиалга баталгаажсанаас хойш 2–3 хоногт хүргэнэ",
      coverage: "Улаанбаатар хотын бүх дүүрэг, бүх бүсэд нэгдсэн тарифтай",
      note: "Хүргэлтийн төлбөр 7,000₮ (хүргэлтийн ажилтанд төлөх эсвэл захиалгын хамт тооцогдоно). Утасны дугаараа нээлттэй байлгана уу.",
    },
    {
      id: "rural-transport",
      title: "Орон нутгийн унаанд хүлээлгэн өгөх",
      fee: 7000,
      eta: "Баталгаажсанаас хойш 2–3 хоногт орон нутгийн унаанд тавьж өгнө",
      coverage: "21 аймгийн тээврийн унаанд хүргэж хүлээлгэн өгнө",
      note: "Улаанбаатар дотор унаанд хүргэх хөлс 7,000₮. Орон нутгийн тээврийн зардал тусдаа тооцогдоно.",
      isRural: true,
    },
    {
      id: "store-pickup",
      title: "Shangri-La Mall (2 давхар) дэлгүүрээс очиж авах",
      fee: 0,
      eta: "Захиалга баталгаажиж бэлэн болмогц утсаар мэдэгдэнэ",
      coverage: "Shangri-La Mall, 2-р давхар — Lelli Kelly албан ёсны дэлгүүр",
      note: "Хүргэлтийн төлбөргүй · Дэлгүүр дээр хэмжээгээ шалгаж хүлээн авах боломжтой.",
      isPickup: true,
    },
  ] as DeliveryZoneConfig[],
  returnPolicy: {
    summary:
      "Худалдан авсан бараа бүтээгдэхүүнд төлбөрийн буцаалт хийх боломжгүй тул та сонголт болон хэмжээгээ нягталж захиална уу.",
    rules: [
      "Худалдан авсан бараа бүтээгдэхүүнд төлбөрийн буцаалт хийх боломжгүй.",
      "Захиалгын зөрүүтэй барааг хүлээн авснаас хойш 24 цагийн дотор мэдэгдэж буцаах эрхтэй.",
      "Хямдралгүй үндсэн үнээр авсан бараанд зөвхөн размерийн солилт 24 цагийн дотор хийгдэнэ (24 цагаас хэтэрсэн тохиолдолд боломжгүй).",
      "Хямдралтай бараанд буцаалт болон размерийн солилт хийх боломжгүй.",
    ],
    exchangeConditions: [
      "Бараа нь хэрэглээгүй, гэмтээгээгүй, бохирдуулаагүй, сав баглаа боодол ба дагалдах хэрэгсэл бүрэн, дахин худалдаалах боломжтой анхны байдлаа хангасан байх.",
      "Онлайнаар захиалсан барааг солих тохиолдолд дэлгүүрт өөрийн биеэр ирж хүлээлгэн өгөх ба хүргэлтийн төлбөрийг буцаан олгохгүй.",
      "Худалдан авагчийн буруутай ашиглалтаас шалтгаалан чанар байдал алдагдсан тохиолдолд солих боломжгүй.",
      "НӨАТ-ын баримт (eBarimt) уншуулаагүй байх.",
    ],
  },
  orderStatuses: [
    {
      key: "pending_payment",
      label: "Баталгаажуулалт хүлээгдэж байна",
      description: "Захиалга бүртгэгдлээ · Төлбөр болон хэмжээний үлдэгдэл баталгаажуулалт хүлээгдэж байна",
      step: 1,
    },
    {
      key: "payment_verified",
      label: "Захиалга баталгаажсан",
      description: "Төлбөр баталгаажсан · Shangri-La Mall салбар руу дамжуулагдлаа",
      step: 2,
    },
    {
      key: "packing",
      label: "Бэлтгэж савлаж байна",
      description: "Сонгосон хэмжээ, загварыг шалган савлаж байна",
      step: 3,
    },
    {
      key: "out_for_delivery",
      label: "Хүргэлтэд гарсан",
      description: "Хүргэлтийн ажилтан эсвэл орон нутгийн унаа руу гарлаа (2–3 хоногт)",
      step: 4,
    },
    {
      key: "delivered",
      label: "Хүргэгдсэн",
      description: "Захиалга амжилттай хүлээлгэн өглөө",
      step: 5,
    },
    {
      key: "cancelled",
      label: "Цуцлагдсан",
      description: "Захиалга цуцлагдсан",
      step: 0,
    },
  ] as OrderStatusDefinition[],
};

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function calculateDeliveryFee(zoneId: string): number {
  const zone = STORE_CONFIG.deliveryZones.find((z) => z.id === zoneId);
  if (!zone) return 7000;
  return zone.fee;
}
