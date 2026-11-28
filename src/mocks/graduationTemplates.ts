import { Template } from '../types/template';

const graduationArtwork = (
  background: string,
  accent: string,
  title: string,
  subtitle: string,
  sticker: string
) => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="900" height="1600" viewBox="0 0 900 1600">
    <rect width="900" height="1600" fill="${background}"/>
    <path d="M0 0h900v210H0z" fill="${accent}" opacity=".18"/>
    <circle cx="720" cy="275" r="155" fill="${sticker}" opacity=".85"/>
    <path d="M65 465h770v730H65z" fill="#F8FAFC" opacity=".12" stroke="#F8FAFC" stroke-opacity=".55" stroke-width="4"/>
    <path d="M92 495h716v660H92z" fill="#F8FAFC" opacity=".16"/>
    <path d="M110 1255h680" stroke="${sticker}" stroke-width="7"/>
    <text x="72" y="130" fill="#F8FAFC" font-family="Arial,sans-serif" font-size="28" letter-spacing="8">OART MOMENT · CLASS OF 2026</text>
    <text x="72" y="330" fill="#F8FAFC" font-family="Georgia,serif" font-size="78" font-weight="700">${title}</text>
    <text x="75" y="405" fill="${sticker}" font-family="Georgia,serif" font-size="42">${subtitle}</text>
    <text x="450" y="850" fill="#F8FAFC" opacity=".78" font-family="Arial,sans-serif" font-size="35" text-anchor="middle" letter-spacing="7">YOUR PORTRAIT HERE</text>
    <text x="75" y="1350" fill="#F8FAFC" font-family="Georgia,serif" font-size="42">A new chapter begins.</text>
    <text x="75" y="1420" fill="#F8FAFC" opacity=".8" font-family="Arial,sans-serif" font-size="26">${sticker}</text>
    <text x="75" y="1510" fill="#F8FAFC" opacity=".7" font-family="Arial,sans-serif" font-size="22" letter-spacing="5">BY OART CREATIVE</text>
  </svg>
`)}`;

const now = '2026-11-28T00:00:00.000Z';

export const MOCK_GRADUATION_TEMPLATES: Template[] = [
  {
    id: 'oart-grad-officially-graduated',
    slug: 'officially-graduated',
    name: 'Officially Graduated',
    title: 'OFFICIALLY Graduated',
    category: 'graduation',
    style: 'Editorial collage · Plum',
    description: 'Bố cục tạp chí cắt dán trên nền đỏ mận, khung chân dung nổi bật và thông tin lễ tốt nghiệp.',
    price: 69000,
    thumbnailUrl: graduationArtwork('#5B0E1D', '#F8FAFC', 'OFFICIALLY', 'Graduated', 'CLASS OF 2026 · UNIVERSITY · 10:00 AM'),
    previewUrl: '/mau-thiep/officially-graduated',
    status: 'published',
    createdAt: now,
    updatedAt: now,
    rating: 5,
    reviewCount: 1,
    isPinned: true,
    isActive: true,
    features: ['Khung ảnh nhân vật', 'Thời gian và địa điểm', 'Liên hệ điện thoại & Messenger'],
  },
  {
    id: 'oart-grad-more-than-ready',
    slug: 'more-than-ready',
    name: 'More Than Ready',
    title: 'MORE THAN READY',
    category: 'graduation',
    style: 'Paper collage · Lime & blue',
    description: 'Giấy báo xám nhám, sticker vàng chanh và xanh dương cùng bố cục ba cột thông tin.',
    price: 69000,
    thumbnailUrl: graduationArtwork('#777A7B', '#D4F637', 'MORE THAN', 'READY', 'TIME · ADDRESS · MESSENGER'),
    previewUrl: '/mau-thiep/more-than-ready',
    status: 'published',
    createdAt: now,
    updatedAt: now,
    rating: 5,
    reviewCount: 1,
    isActive: true,
    features: ['Tag tên tân cử nhân', 'Thời gian · Địa chỉ · Messenger', 'Lời nhắn thanh xuân'],
  },
  {
    id: 'oart-grad-ivy-honors',
    slug: 'the-ivy-honors',
    name: 'The Ivy Honors',
    title: 'THE IVY HONORS',
    category: 'graduation',
    style: 'Academic editorial · Navy & gold',
    description: 'Thiệp kỷ yếu học thuật xanh than, điểm nhấn vàng đồng và kiểu chữ serif trang trọng.',
    price: 69000,
    thumbnailUrl: graduationArtwork('#0F1E36', '#EAB308', 'THE IVY', 'HONORS', 'CLASS OF 2026 · HONORS · ALUMNI'),
    previewUrl: '/mau-thiep/the-ivy-honors',
    status: 'published',
    createdAt: now,
    updatedAt: now,
    rating: 5,
    reviewCount: 1,
    isActive: true,
    features: ['Phong cách học thuật', 'Bố cục xanh than & vàng đồng', 'Thông tin lễ tốt nghiệp cá nhân hóa'],
  },
];
