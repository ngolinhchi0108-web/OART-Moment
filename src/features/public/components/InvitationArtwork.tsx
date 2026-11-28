import React from 'react';
import { Template } from '../../../types/template';
import { WeddingInformation } from '../../../types/order';

interface InvitationArtworkProps {
  template: Template;
  information?: Partial<WeddingInformation>;
  portraitUrl?: string;
  guestName?: string;
  className?: string;
  aspectRatio?: string;
}

function safeHttpUrl(value?: string): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export const InvitationArtwork: React.FC<InvitationArtworkProps> = ({
  template,
  information = {},
  portraitUrl,
  guestName,
  className = '',
  aspectRatio = '9 / 16',
}) => {
  const isGraduation = template.category === 'graduation';
  const guestNameText = guestName ? `Gửi ${guestName}` : '';
  const portrait = portraitUrl || information.albumPhotos?.[0] || template.thumbnailUrl;
  const mapUrl = safeHttpUrl(information.googleMapUrl);
  const messengerUrl = safeHttpUrl(information.messengerUrl);
  const contactUrl = messengerUrl || (information.customerPhone ? `tel:${information.customerPhone}` : undefined);

  if (isGraduation) {
    const isOfficially = template.slug === 'officially-graduated';
    const isIvy = template.slug === 'the-ivy-honors';
    const background = isOfficially ? '#5B0E1D' : isIvy ? '#0F1E36' : '#777A7B';
    const accent = isIvy ? '#EAB308' : '#D4F637';
    const heading = isOfficially ? 'OFFICIALLY' : isIvy ? 'THE IVY' : 'MORE THAN';
    const secondLine = isOfficially ? 'Graduated' : isIvy ? 'HONORS' : 'READY';

    return (
      <article
        className={`relative aspect-[9/16] w-full overflow-hidden p-5 text-white shadow-xl ${className}`}
        style={{ aspectRatio, backgroundColor: background, backgroundImage: !isOfficially && !isIvy ? 'radial-gradient(#555 1px, transparent 1px)' : undefined, backgroundSize: '8px 8px' }}
      >
        <div className="absolute -right-10 top-20 h-32 w-32 rotate-12 rounded-full opacity-90" style={{ backgroundColor: accent }} />
        <div className="relative flex h-full flex-col">
          <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/75">OART MOMENT · CLASS OF 2026</div>
          <h2 className="mt-8 font-serif text-4xl font-black leading-[0.9] tracking-tight">
            {heading}<br />
            <span style={{ color: accent }}>{secondLine}</span>
          </h2>
          {guestNameText && <span className="mt-3 w-fit rotate-[-3deg] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#061E34]" style={{ backgroundColor: accent }}>{guestNameText}</span>}
          <div className="mt-6 min-h-0 flex-1 overflow-hidden border-2 border-white/75 bg-white/10">
            <img src={portrait} alt={information.graduateName || 'Ảnh tân cử nhân'} className="h-full w-full object-cover" />
          </div>
          <div className="mt-4 border-t pt-3" style={{ borderColor: `${accent}99` }}>
            <p className="font-serif text-xl font-bold">{information.graduateName || 'Tên Tân Cử Nhân'}</p>
            <p className="mt-1 text-[10px] uppercase tracking-wider text-white/80">{information.university || 'Tên trường đại học'}{information.major ? ` · ${information.major}` : ''}</p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-[9px]">
              <span><b className="block" style={{ color: accent }}>THỜI GIAN</b>{information.weddingDate || 'Ngày'} {information.weddingTime || '· giờ'}</span>
              <span><b className="block" style={{ color: accent }}>ĐỊA ĐIỂM</b>{information.venueName || 'Địa điểm'}</span>
              {contactUrl ? (
                <a href={contactUrl} className="underline" target={messengerUrl ? '_blank' : undefined} rel={messengerUrl ? 'noreferrer' : undefined}><b className="block" style={{ color: accent }}>LIÊN HỆ</b>Messenger · {information.customerPhone || 'Số điện thoại'}</a>
              ) : (
                <span><b className="block" style={{ color: accent }}>LIÊN HỆ</b>Messenger · Số điện thoại</span>
              )}
            </div>
            {mapUrl && <a href={mapUrl} target="_blank" rel="noreferrer" className="mt-2 w-fit rounded-full px-3 py-1 text-[9px] font-bold text-[#061E34]" style={{ backgroundColor: accent }}>Mở Google Maps chỉ đường</a>}
            <p className="mt-3 line-clamp-2 text-[10px] italic text-white/80">{information.invitationMessage || 'Một chặng đường khép lại, một hành trình mới bắt đầu. Hẹn bạn trong ngày vui của mình!'}</p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className={`relative aspect-[9/16] w-full overflow-hidden bg-[#FAF6F0] p-5 text-[#3B2024] shadow-xl ${className}`} style={{ aspectRatio }}>
      <div className="absolute inset-3 border border-[#C59B27]/70" />
      <div className="relative flex h-full flex-col items-center text-center">
        <span className="mt-3 text-[9px] uppercase tracking-[0.3em] text-[#6E0D25]">OART MOMENT · TRÂN TRỌNG KÍNH MỜI</span>
        <h2 className="mt-8 font-serif text-3xl font-semibold text-[#6E0D25]">{information.groomName || 'Chú Rể'}</h2>
        <span className="font-serif text-2xl text-[#C59B27]">&amp;</span>
        <h2 className="font-serif text-3xl font-semibold text-[#6E0D25]">{information.brideName || 'Cô Dâu'}</h2>
        <div className="my-5 min-h-0 w-full flex-1 overflow-hidden rounded-t-full border-4 border-[#C59B27]/70 bg-[#6E0D25]/10">
          <img src={portrait} alt="Ảnh cưới" className="h-full w-full object-cover" />
        </div>
        {guestNameText && <p className="text-[10px] italic text-[#6E0D25]">{guestNameText}</p>}
        <p className="font-serif text-base font-semibold">{information.weddingDate || 'Ngày cưới'} · {information.weddingTime || '18:00'}</p>
        <p className="mt-2 text-[10px] text-[#6E0D25]">{information.venueName || 'Địa điểm tổ chức'}</p>
        <p className="mt-1 line-clamp-2 text-[9px] text-[#493C37]">{information.venueAddress || 'Địa chỉ'}</p>
        {mapUrl && <a href={mapUrl} target="_blank" rel="noreferrer" className="mt-3 rounded-full bg-[#6E0D25] px-4 py-2 text-[10px] font-semibold text-white">Chỉ đường</a>}
        <p className="mb-3 mt-4 text-[9px] uppercase tracking-[0.25em] text-[#9A7922]">Với tất cả yêu thương</p>
      </div>
    </article>
  );
};
