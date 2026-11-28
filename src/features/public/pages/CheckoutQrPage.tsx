import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams, useSearchParams, useLocation, Navigate } from 'react-router-dom';
import { Icon } from '../../../components/common/Icon';
import { formatCurrency } from '../../../utils/formatters';
import { STANDARD_INVITATION_PRICE } from '../../../utils/constants';
import { usePaymentSettings } from '../../../mocks/paymentSettingsStore';
import { customerSubmitPaymentConfirmation, simulateAutoDesigner, useOrder } from '../../../mocks/orderStore';
import { useAuth } from '../../../mocks/authStore';
import { trackBeginCheckout, trackPurchase } from '../../../services/analytics';

const BIDV_BANK_NAME = 'BIDV - PGD Trần Phú';
const BIDV_ACCOUNT_NUMBER = '8990960180';
const BIDV_ACCOUNT_HOLDER = 'NGO LINH CHI';

export const CheckoutQrPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isLoading } = useAuth();
  const { orderId: routeOrderId } = useParams<{ orderId: string }>();
  const [searchParams] = useSearchParams();
  const templateSlug = searchParams.get('template') || 'minh-anh-tuan-kiet';

  const orderId = routeOrderId || 'NCT01';
  const order = useOrder(orderId);

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [demoError, setDemoError] = useState('');

  const paymentSettings = usePaymentSettings();

  const amount = order?.price || STANDARD_INVITATION_PRICE;
  const customerTitle = order?.weddingInfo
    ? order.eventType === 'graduation'
      ? order.weddingInfo.graduateName || order.customerName
      : `${order.weddingInfo.groomName} & ${order.weddingInfo.brideName}`
    : (order?.customerName || 'Đơn đặt thiệp cưới');

  // If order is already pending confirmation or paid
  useEffect(() => {
    if (order?.paymentStatus === 'pending_confirmation') {
      setIsSubmitted(true);
    }
    if (order?.paymentStatus === 'paid' && !order.isDemoGenerated) {
      trackPurchase({
        id: order.id,
        price: order.price || amount,
        templateName: order.templateName,
        templateId: order.templateId || templateSlug,
        customerName: order.customerName,
      });
    }
  }, [order?.paymentStatus, order?.id, order?.price, amount, order?.templateName, order?.templateId, templateSlug, order?.customerName]);

  // Track begin_checkout when QR checkout is viewed
  useEffect(() => {
    if (order) {
      trackBeginCheckout({
        id: order.id,
        price: order.price || amount,
        templateName: order.templateName,
        templateId: order.templateId || templateSlug,
        customerName: order.customerName,
      });
    }
  }, [order?.id, order?.price, amount, order?.templateName, order?.templateId, templateSlug, order?.customerName]);

  const handleCopy = (text: string, field: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const handleCustomerSubmitPayment = () => {
    // IMPORTANT BUSINESS LOGIC:
    // Customer clicking "Tôi đã hoàn tất chuyển khoản" MUST NOT mark the order as paid!
    // Instead, sets paymentStatus to 'pending_confirmation' and keeps orderStatus as 'pending_payment'.
    customerSubmitPaymentConfirmation(orderId, {
      note: `Khách hàng đã chuyển khoản ${formatCurrency(amount)} qua ngân hàng BIDV`,
      proof: 'chuyen_khoan_receipt.jpg',
    });
    setIsSubmitted(true);
    trackPurchase({
      id: orderId,
      price: amount,
      templateName: order?.templateName,
      templateId: order?.templateId || templateSlug,
      customerName: order?.customerName,
    });
  };

  const handleDemoGeneration = () => {
    setDemoError('');
    try {
      simulateAutoDesigner(orderId);
      navigate('/dashboard');
    } catch (error) {
      setDemoError(error instanceof Error ? error.message : 'Không thể chạy mô phỏng tạo thiệp.');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-burgundy-wine border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-text-muted font-medium">Đang kiểm tra thông tin đăng nhập...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to={`/dang-nhap?redirect=${encodeURIComponent(location.pathname + location.search)}`}
        replace
      />
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-8 w-full flex flex-col gap-5">
      {/* Back button */}
      <div>
        <Link
          to="/mau-thiep"
          className="inline-flex items-center gap-1 text-xs text-text-muted hover:text-deep-espresso"
        >
          <Icon name="arrow_back" className="text-[16px]" />
          <span>Quay lại Bộ sưu tập mẫu thiệp</span>
        </Link>
      </div>

      {/* STATE 1: ORDER IS APPROVED BY ADMIN (PAID) */}
      {order?.paymentStatus === 'paid' ? (
        <div className="bg-surface-card rounded-2xl p-6 shadow-xl border border-emerald-300 flex flex-col items-center gap-5 text-center animate-in fade-in zoom-in-95">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border-2 border-emerald-400 flex items-center justify-center shadow-xs">
            <Icon name="check_circle" className="text-[36px]" />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-label-caps text-[11px] px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-300 font-bold tracking-wider mx-auto">
              {order.isDemoGenerated ? 'Bản demo · chưa xác nhận BIDV' : 'Đã thanh toán thành công'}
            </span>
            <h1 className="font-serif text-2xl font-bold text-deep-espresso mt-2">
              {order.isDemoGenerated ? 'Thiệp mô phỏng đã sẵn sàng' : 'Thanh toán đã được xác nhận! 🎉'}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-emerald-800">
              {order.isDemoGenerated
                ? 'Đây là kết quả kiểm thử, không phải xác nhận giao dịch ngân hàng.'
                : 'Giao dịch của bạn đã được xác nhận.'}
            </p>
          </div>

          <div className="w-full bg-surface-subtle/70 p-4 rounded-xl border border-border-delicate text-xs text-left flex flex-col gap-2">
            <div className="flex justify-between">
              <span className="text-text-muted">Mã đơn hàng:</span>
              <span className="font-mono font-bold text-deep-espresso">#{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">{order.eventType === 'graduation' ? 'Tân cử nhân:' : 'Cặp đôi:'}</span>
              <span className="font-medium text-deep-espresso">{customerTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Mẫu thiệp:</span>
              <span className="font-medium text-deep-espresso">{order.templateName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">{order.isDemoGenerated ? 'Giá trị mô phỏng:' : 'Số tiền đã thanh toán:'}</span>
              <span className="font-serif font-bold text-emerald-700">{formatCurrency(order.price)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Tiến trình hiện tại:</span>
              <span className="font-semibold text-burgundy-wine">{order.isDemoGenerated ? 'Bản demo đã hoàn tất' : 'Đã nhận thông tin • Sẵn sàng thiết kế'}</span>
            </div>
            <div className="pt-2 border-t border-border-delicate text-[11px] text-text-muted leading-relaxed">
              Thông tin của bạn đã sẵn sàng để AI Auto-Designer cá nhân hóa thiệp. Theo dõi trạng thái đơn hàng trong Cổng Khách Hàng.
            </div>
          </div>

          <div className="w-full flex flex-col gap-2 pt-2">
            <button
              onClick={() => navigate(`/dashboard/don-hang/${orderId}`)}
              className="w-full h-11 rounded-full bg-burgundy-wine hover:bg-[#851622] text-white font-label-md text-xs font-semibold shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Icon name="visibility" className="text-[18px]" />
              <span>Vào Cổng Khách Hàng & Xem tiến độ</span>
            </button>
          </div>
        </div>
      ) : isSubmitted || order?.paymentStatus === 'pending_confirmation' ? (
        /* STATE 2: PENDING ADMIN CONFIRMATION */
        <div className="bg-surface-card rounded-2xl p-6 shadow-xl border border-border-delicate flex flex-col items-center gap-5 text-center animate-in fade-in zoom-in-95">
          <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-700 border-2 border-amber-400 flex items-center justify-center shadow-xs">
            <Icon name="hourglass_top" className="text-[32px] animate-pulse" />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-label-caps text-[11px] px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-300 font-bold tracking-wider mx-auto">
              Đang chờ xác nhận thanh toán
            </span>
            <h1 className="font-serif text-2xl font-bold text-deep-espresso mt-2">
              Thanh toán đã được gửi.
            </h1>
            <p className="text-sm font-medium text-burgundy-wine">
              OART MOMENT đang kiểm tra giao dịch của bạn.
            </p>
          </div>

          <div className="w-full bg-surface-subtle/70 p-4 rounded-xl border border-border-delicate text-xs text-left flex flex-col gap-2">
            <div className="flex justify-between">
              <span className="text-text-muted">Mã đơn hàng:</span>
              <span className="font-mono font-bold text-deep-espresso">#{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Cặp đôi:</span>
              <span className="font-medium text-deep-espresso">{customerTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Số tiền chuyển khoản:</span>
              <span className="font-serif font-bold text-burgundy-wine">{formatCurrency(amount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Ngân hàng thụ hưởng:</span>
              <span className="font-semibold text-deep-espresso">{BIDV_BANK_NAME}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Thời gian gửi:</span>
              <span className="font-medium text-deep-espresso">Vừa xong</span>
            </div>
            <div className="pt-2 border-t border-border-delicate text-[11px] text-text-muted leading-relaxed">
              Thông tin chuyển khoản đã được ghi nhận. Trạng thái đơn hàng sẽ tự động cập nhật sau khi giao dịch được xác nhận.
            </div>
          </div>

          <div className="w-full flex flex-col gap-2 pt-2">
            <button
              onClick={() => navigate(`/dashboard/don-hang/${orderId}`)}
              className="w-full h-11 rounded-full bg-burgundy-wine hover:bg-[#851622] text-white font-label-md text-xs font-semibold shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Icon name="visibility" className="text-[18px]" />
              <span>Xem tiến trình đơn hàng</span>
            </button>
          </div>
        </div>
      ) : (
        /* Unpaid QR Scan State - Static QR uploaded by Admin */
        <>
          {/* Header */}
          <div className="text-center">
            <span className="font-label-caps text-xs text-burgundy-wine tracking-widest font-bold">
              Chuyển khoản ngân hàng
            </span>
            <h1 className="font-serif text-2xl font-bold text-deep-espresso mt-1">
              Quét mã thanh toán dịch vụ.
            </h1>
            <p className="text-xs text-text-muted mt-1">
              Mã đơn hàng: <strong className="text-burgundy-wine font-mono">#{orderId}</strong> • <span className="font-medium text-deep-espresso">{customerTitle}</span>
            </p>
          </div>

          {/* Static QR Code Container */}
          <div className="bg-surface-card rounded-2xl p-6 shadow-md border border-border-delicate flex flex-col items-center gap-4 text-center">
            {/* Instruction badge */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-subtle text-deep-espresso border border-border-delicate text-xs font-semibold">
              <Icon name="qr_code_2" className="text-[16px] text-burgundy-wine" />
              <span>Quét mã QR từ ứng dụng ngân hàng của bạn</span>
            </div>

            {/* Static QR Code Box (Uploaded by Admin) */}
            <div className="p-4 bg-white rounded-2xl border-2 border-gold-foil/50 shadow-inner flex flex-col items-center">
              <img
                src="/vietqr-bidv.jpg"
                alt="VietQR BIDV - OART MOMENT"
                className="w-60 h-60 object-contain rounded-xl"
              />
              <span className="text-[11px] text-text-muted mt-2 font-medium">
                Mã QR tài khoản ngân hàng chính thức
              </span>
            </div>

            {/* Transfer details */}
            <div className="w-full flex flex-col gap-2 pt-2 text-left text-xs border-t border-border-delicate">
              <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-surface-subtle/50">
                <span className="text-text-muted">Ngân hàng:</span>
                <span className="font-semibold text-deep-espresso">{BIDV_BANK_NAME}</span>
              </div>

              <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-surface-subtle/50">
                <span className="text-text-muted">Số tài khoản:</span>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono font-bold text-deep-espresso">{BIDV_ACCOUNT_NUMBER}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(BIDV_ACCOUNT_NUMBER, 'acc')}
                    className="text-[11px] text-burgundy-wine font-semibold hover:underline"
                  >
                    {copiedField === 'acc' ? 'Đã chép' : 'Sao chép'}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-surface-subtle/50">
                <span className="text-text-muted">Chủ tài khoản:</span>
                <span className="font-semibold text-deep-espresso">{BIDV_ACCOUNT_HOLDER}</span>
              </div>

              <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-surface-subtle/50">
                <span className="text-text-muted">Số tiền thanh toán:</span>
                <span className="font-serif font-bold text-burgundy-wine text-sm">
                  {formatCurrency(amount)}
                </span>
              </div>

              <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-surface-subtle/50">
                <span className="text-text-muted">Nội dung chuyển khoản:</span>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono font-bold text-burgundy-wine bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                    {orderId}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(orderId, 'code')}
                    className="text-[11px] text-burgundy-wine font-semibold hover:underline"
                  >
                    {copiedField === 'code' ? 'Đã chép' : 'Sao chép'}
                  </button>
                </div>
              </div>
            </div>

            {/* Notice for Customer */}
            <div className="p-3 rounded-xl bg-surface-subtle border border-border-delicate text-left text-[11px] text-text-muted leading-relaxed">
              <span className="font-bold text-deep-espresso block mb-0.5">Lưu ý quan trọng:</span>
              {paymentSettings.paymentNote}
            </div>

            {/* CTA Button: "Tôi đã hoàn tất chuyển khoản" */}
            <button
              onClick={handleCustomerSubmitPayment}
              className="w-full h-12 rounded-full bg-burgundy-wine hover:bg-[#851622] text-white font-label-md text-xs font-semibold shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 mt-1"
            >
              <Icon name="check_circle" className="text-[18px]" />
              <span>Tôi đã hoàn tất chuyển khoản</span>
            </button>
          </div>
        </>
      )}
      <div className="rounded-2xl border border-dashed border-amber-400 bg-amber-50 p-4">
        <p className="text-xs leading-relaxed text-amber-950">
          Chỉ dùng để kiểm thử giao diện: nút này mô phỏng hoàn tất đơn và không xác nhận giao dịch BIDV thật. Thư mục Drive trong bản demo cũng chưa được tạo/tải lên Google Drive.
        </p>
        {demoError && <p role="alert" className="mt-2 text-xs text-red-700">{demoError}</p>}
        <button type="button" onClick={handleDemoGeneration} disabled={!order} className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#D4F637] px-4 text-sm font-bold text-[#061E34] hover:brightness-95 disabled:opacity-50">
          <Icon name="auto_awesome" className="text-lg" />
          Test AI Tự Động Tạo Thiệp (3 phút)
        </button>
      </div>
    </div>
  );
};
