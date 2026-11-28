import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../../../components/common/Icon';
import { useAuth } from '../../../mocks/authStore';
import { createOrder } from '../../../mocks/orderStore';
import { Template } from '../../../types/template';
import { WeddingInformation } from '../../../types/order';
import { formatCurrency } from '../../../utils/formatters';
import { STANDARD_INVITATION_PRICE } from '../../../utils/constants';
import { fileToCompressedDataUrl } from '../../../services/storageService';
import { InvitationArtwork } from './InvitationArtwork';

const GRADUATION_SONGS = ['Piano thanh xuân', 'Ngày mai bắt đầu', 'Khúc khải hoàn'];

interface GraduationOrderFormProps {
  template: Template;
}

export const GraduationOrderForm: React.FC<GraduationOrderFormProps> = ({ template }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [graduateName, setGraduateName] = useState('');
  const [university, setUniversity] = useState('');
  const [major, setMajor] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('10:00');
  const [venueName, setVenueName] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [googleMapUrl, setGoogleMapUrl] = useState('');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [messengerUrl, setMessengerUrl] = useState('');
  const [invitationMessage, setInvitationMessage] = useState('');
  const [musicTitle, setMusicTitle] = useState(GRADUATION_SONGS[0]);
  const [guestNamesInput, setGuestNamesInput] = useState('');
  const [pricingPlan, setPricingPlan] = useState<'standard' | 'personalized'>('standard');
  const [portrait, setPortrait] = useState<File | null>(null);
  const [portraitPreview, setPortraitPreview] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const guestNames = useMemo(
    () => guestNamesInput.split(/[\n,;]+/).map((name) => name.trim()).filter(Boolean),
    [guestNamesInput]
  );
  const total = pricingPlan === 'personalized'
    ? 2_000 * guestNames.length
    : STANDARD_INVITATION_PRICE;

  const previewInfo: Partial<WeddingInformation> = {
    graduateName,
    university,
    major,
    weddingDate: eventDate,
    weddingTime: eventTime,
    venueName,
    venueAddress,
    googleMapUrl,
    customerPhone,
    messengerUrl,
    invitationMessage,
  };

  const handlePortrait = (file?: File) => {
    if (portraitPreview) URL.revokeObjectURL(portraitPreview);
    setPortrait(file || null);
    setPortraitPreview(file ? URL.createObjectURL(file) : '');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage('');
    if (!graduateName.trim() || !university.trim() || !eventDate || !venueName.trim() || !venueAddress.trim()) {
      setErrorMessage('Vui lòng nhập tên tân cử nhân, trường, thời gian và địa điểm.');
      return;
    }
    if (!customerEmail.trim() || !customerPhone.trim()) {
      setErrorMessage('Vui lòng nhập email và số điện thoại liên hệ của bạn.');
      return;
    }
    if (!portrait) {
      setErrorMessage('Vui lòng tải lên ít nhất một ảnh nhân vật.');
      return;
    }
    if (pricingPlan === 'personalized' && guestNames.length === 0) {
      setErrorMessage('Nhập tên ít nhất một khách mời để tính gói cá nhân hóa.');
      return;
    }

    setIsSubmitting(true);
    try {
      const portraitDataUrl = await fileToCompressedDataUrl(portrait);
      if (!portraitDataUrl) {
        throw new Error('Không thể xử lý ảnh đã chọn.');
      }

      const information: WeddingInformation = {
        groomName: '',
        brideName: '',
        graduateName: graduateName.trim(),
        university: university.trim(),
        major: major.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        weddingDate: eventDate,
        weddingTime: eventTime,
        venueName: venueName.trim(),
        venueAddress: venueAddress.trim(),
        googleMapUrl: googleMapUrl.trim() || undefined,
        messengerUrl: messengerUrl.trim() || undefined,
        invitationMessage: invitationMessage.trim(),
        musicTitle,
        guestNames,
        albumPhotos: [portraitDataUrl],
        albumPhotoCount: 1,
      };

      const order = createOrder({
        userId: user?.id,
        templateId: template.id,
        templateName: `${graduateName.trim()} · ${template.name}`,
        templateThumbnail: template.thumbnailUrl,
        category: 'basic',
        eventType: 'graduation',
        pricingPlan,
        guestCount: guestNames.length,
        price: total,
        weddingInfo: information,
      });
      navigate(`/thanh-toan/${order.id}?template=${encodeURIComponent(template.slug)}`);
    } catch (error) {
      console.error('Failed to prepare graduation invitation:', error);
      setErrorMessage(error instanceof Error ? error.message : 'Không thể tạo đơn hàng. Vui lòng thử lại.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-4 py-8 text-[#061E34]">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-3xl bg-[#061E34] p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4F637]">Thiệp tốt nghiệp · Bước 2</p>
            <h1 className="mt-2 font-serif text-3xl font-bold">{template.name}</h1>
            <p className="mt-2 text-sm text-white/75">Điền thông tin lễ tốt nghiệp để cá nhân hóa phôi thiệp.</p>
          </div>

          {errorMessage && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{errorMessage}</p>}

          <section className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2">
            <h2 className="sm:col-span-2 font-semibold">Thông tin Tân Cử Nhân</h2>
            <label className="grid gap-1 text-sm">Tên Tân Cử Nhân *
              <input required value={graduateName} onChange={(e) => setGraduateName(e.target.value)} className="rounded-xl border border-slate-300 p-3" />
            </label>
            <label className="grid gap-1 text-sm">Trường đại học *
              <input required value={university} onChange={(e) => setUniversity(e.target.value)} className="rounded-xl border border-slate-300 p-3" />
            </label>
            <label className="grid gap-1 text-sm">Ngành học
              <input value={major} onChange={(e) => setMajor(e.target.value)} className="rounded-xl border border-slate-300 p-3" />
            </label>
            <label className="grid gap-1 text-sm">Nhạc nền
              <select value={musicTitle} onChange={(e) => setMusicTitle(e.target.value)} className="rounded-xl border border-slate-300 p-3">
                {GRADUATION_SONGS.map((song) => <option key={song}>{song}</option>)}
              </select>
            </label>
            <label className="grid gap-1 text-sm">Ngày tổ chức *
              <input required type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="rounded-xl border border-slate-300 p-3" />
            </label>
            <label className="grid gap-1 text-sm">Thời gian *
              <input required type="time" value={eventTime} onChange={(e) => setEventTime(e.target.value)} className="rounded-xl border border-slate-300 p-3" />
            </label>
            <label className="grid gap-1 text-sm sm:col-span-2">Địa điểm *
              <input required value={venueName} onChange={(e) => setVenueName(e.target.value)} className="rounded-xl border border-slate-300 p-3" />
            </label>
            <label className="grid gap-1 text-sm sm:col-span-2">Địa chỉ *
              <input required value={venueAddress} onChange={(e) => setVenueAddress(e.target.value)} className="rounded-xl border border-slate-300 p-3" />
            </label>
            <label className="grid gap-1 text-sm sm:col-span-2">Link Google Maps
              <input type="text" inputMode="url" autoComplete="url" value={googleMapUrl} onChange={(e) => setGoogleMapUrl(e.target.value)} placeholder="Dán link Google Maps; có thể sửa hoặc xóa bất cứ lúc nào" className="rounded-xl border border-slate-300 p-3" />
              {/^https?:\/\//i.test(googleMapUrl) && <a href={googleMapUrl} target="_blank" rel="noreferrer" className="w-fit text-xs text-blue-700 underline">Xem thử nút chỉ đường</a>}
            </label>
          </section>

          <section className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2">
            <h2 className="sm:col-span-2 font-semibold">Liên hệ & lời nhắn</h2>
            <label className="grid gap-1 text-sm">Email nhận thiệp *
              <input required type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} className="rounded-xl border border-slate-300 p-3" />
            </label>
            <label className="grid gap-1 text-sm">Số điện thoại *
              <input required type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className="rounded-xl border border-slate-300 p-3" />
            </label>
            <label className="grid gap-1 text-sm sm:col-span-2">Link liên hệ Messenger
              <input type="text" inputMode="url" value={messengerUrl} onChange={(e) => setMessengerUrl(e.target.value)} placeholder="https://m.me/..." className="rounded-xl border border-slate-300 p-3" />
            </label>
            <label className="grid gap-1 text-sm sm:col-span-2">Lời nhắn thanh xuân
              <textarea rows={3} value={invitationMessage} onChange={(e) => setInvitationMessage(e.target.value)} className="rounded-xl border border-slate-300 p-3" />
            </label>
          </section>

          <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold">Ảnh nhân vật & khách mời</h2>
            <label className="grid gap-1 text-sm">Ảnh Tân Cử Nhân *
              <input required type="file" accept="image/*" onChange={(e) => {
                const file = e.target.files?.[0];
                handlePortrait(file);
              }} className="rounded-xl border border-slate-300 p-3" />
            </label>
            <label className="grid gap-1 text-sm">Tên khách mời (mỗi dòng một tên)
              <textarea rows={4} value={guestNamesInput} onChange={(e) => setGuestNamesInput(e.target.value)} placeholder="Nguyễn An&#10;Trần Bình" className="rounded-xl border border-slate-300 p-3" />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={() => setPricingPlan('standard')} className={`rounded-xl border p-4 text-left ${pricingPlan === 'standard' ? 'border-[#061E34] bg-slate-50 ring-2 ring-[#D4F637]' : 'border-slate-200'}`}>
                <b>Thiệp dùng chung</b><span className="mt-1 block">69.000đ</span>
              </button>
              <button type="button" onClick={() => setPricingPlan('personalized')} className={`rounded-xl border p-4 text-left ${pricingPlan === 'personalized' ? 'border-[#061E34] bg-slate-50 ring-2 ring-[#D4F637]' : 'border-slate-200'}`}>
                <b>Cá nhân hóa tên khách</b><span className="mt-1 block">2.000đ × {guestNames.length} khách</span>
              </button>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-3">
              <span className="text-sm">Tổng thanh toán</span><strong>{formatCurrency(total)}</strong>
            </div>
          </section>

          <button type="submit" disabled={isSubmitting} className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#D4F637] font-semibold text-[#061E34] hover:brightness-95 disabled:opacity-60">
            <Icon name="payment" />{isSubmitting ? 'Đang tạo đơn...' : 'Tiếp tục thanh toán'}
          </button>
        </form>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <InvitationArtwork template={template} information={previewInfo} portraitUrl={portraitPreview || undefined} guestName={guestNames[0]} />
          <p className="mt-2 text-center text-xs text-slate-500">Bản xem trước cập nhật trực tiếp khi bạn chỉnh thông tin.</p>
        </aside>
      </div>
    </div>
  );
};
