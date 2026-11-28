import { Template } from '../types/template';
import { WeddingInformation } from '../types/order';

export async function downloadWishCard(
  senderName: string,
  message: string,
  information: Partial<WeddingInformation>,
  template?: Template
): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Không thể tạo ảnh lời chúc trên trình duyệt này.');

  const graduation = template?.category === 'graduation';
  const isOfficially = template?.slug === 'officially-graduated';
  const background = graduation
    ? isOfficially ? '#5B0E1D' : template?.slug === 'the-ivy-honors' ? '#0F1E36' : '#5F656A'
    : '#FAF6F0';
  const accent = graduation
    ? template?.slug === 'the-ivy-honors' ? '#EAB308' : '#D4F637'
    : '#C59B27';
  const foreground = graduation ? '#F8FAFC' : '#6E0D25';

  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = accent;
  context.lineWidth = 8;
  context.strokeRect(44, 44, 992, 992);

  context.textAlign = 'center';
  context.fillStyle = accent;
  context.font = '700 32px Arial';
  context.fillText('OART MOMENT · BY OART CREATIVE', 540, 150);
  context.fillStyle = foreground;
  context.font = '600 72px Georgia';
  context.fillText(graduation ? 'A NOTE FOR YOU' : 'LỜI CHÚC THÂN THƯƠNG', 540, 330, 930);
  context.fillStyle = accent;
  context.font = '700 46px Arial';
  context.fillText(senderName.slice(0, 50), 540, 475, 900);

  context.fillStyle = foreground;
  context.font = '38px Georgia';
  const words = message.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  words.forEach((word) => {
    const candidate = line ? `${line} ${word}` : word;
    if (context.measureText(candidate).width > 800 && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });
  if (line) lines.push(line);
  lines.slice(0, 6).forEach((text, index) => {
    context.fillText(text, 540, 590 + index * 58, 850);
  });

  const hostName = information.graduateName || [information.groomName, information.brideName].filter(Boolean).join(' & ');
  context.fillStyle = accent;
  context.font = '600 30px Arial';
  context.fillText(hostName || 'Lưu giữ trọn khoảnh khắc', 540, 925, 900);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => {
      if (result) resolve(result);
      else reject(new Error('Không thể xuất ảnh lời chúc PNG.'));
    }, 'image/png');
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const safeSenderName = senderName.trim().replace(/[<>:"/\\|?*\u0000-\u001f]/g, '-').replace(/\s+/g, '-').toLowerCase() || 'khach';
  link.download = `oart-moment-loi-chuc-${safeSenderName}-1080x1080.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
