import React from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useOrder } from '../../../mocks/orderStore';
import { useTemplates, resolveTemplateForOrder } from '../../../mocks/templateStore';
import { InvitationArtwork } from '../components/InvitationArtwork';

export const InvitationPage: React.FC = () => {
  const { orderId = '' } = useParams<{ orderId: string }>();
  const [searchParams] = useSearchParams();
  const order = useOrder(orderId);
  const templates = useTemplates();
  const template = order && resolveTemplateForOrder(order.templateId, order.templateName, templates);
  const guestName = searchParams.get('guest') || undefined;
  const mapUrl = order?.weddingInfo?.googleMapUrl;
  const safeMapUrl = mapUrl && /^https?:\/\//i.test(mapUrl) ? mapUrl : undefined;

  if (!order) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#061E34] p-6 text-center text-white">
        <div>
          <h1 className="font-serif text-2xl font-bold">Thiệp đang được tải</h1>
          <p className="mt-2 text-sm text-white/70">Kiểm tra mã thiệp hoặc thử tải lại sau khi đồng bộ đơn hàng.</p>
        </div>
      </main>
    );
  }

  if (!template || order.orderStatus !== 'completed') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#061E34] p-6 text-center text-white">
        <div>
          <h1 className="font-serif text-2xl font-bold">Thiệp chưa sẵn sàng</h1>
          <p className="mt-2 text-sm text-white/70">Đơn hàng này chưa được hoàn thiện.</p>
          <Link to="/dashboard" className="mt-5 inline-flex rounded-full bg-[#D4F637] px-5 py-3 font-semibold text-[#061E34]">Vào Thiệp Của Tôi</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#061E34] px-4 py-8 text-white">
      <div className="mx-auto max-w-sm">
        <img src="/oart-logo-light.png" alt="OART MOMENT by Oart Creative" className="mx-auto mb-5 h-10 w-auto" />
        <InvitationArtwork
          template={template}
          information={order.weddingInfo}
          portraitUrl={order.weddingInfo?.albumPhotos?.[0]}
          guestName={guestName}
        />
        <div className="mt-4 text-center">
          <h1 className="font-serif text-xl font-bold">{order.weddingInfo?.graduateName || order.customerName}</h1>
          <p className="mt-1 text-sm text-white/70">{order.weddingInfo?.university || order.weddingInfo?.venueName}</p>
          {safeMapUrl && (
            <a href={safeMapUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex rounded-full bg-[#D4F637] px-5 py-3 font-semibold text-[#061E34]">
              Mở Google Maps chỉ đường
            </a>
          )}
        </div>
      </div>
    </main>
  );
};
