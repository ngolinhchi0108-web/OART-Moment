import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../../../components/common/Icon';
import { usePublicTemplates } from '../../../mocks/templateStore';
import { useCmsContent } from '../../../mocks/cmsStore';
import { formatCurrency } from '../../../utils/formatters';
import { STANDARD_INVITATION_PRICE } from '../../../utils/constants';

export const HomePage: React.FC = () => {
  const publicTemplates = usePublicTemplates();
  const cms = useCmsContent();

  // Lọc chỉ những mẫu thiệp được ghim lên trang chủ (chỉ lấy mẫu có cờ isPinned === true)
  const pinnedTemplates = publicTemplates
    .filter((t) => Boolean(t.isPinned))
    .sort((a, b) => {
      const ids = cms.featuredTemplates?.featuredTemplateIds || [];
      const indexA = ids.indexOf(a.id);
      const indexB = ids.indexOf(b.id);
      if (indexA !== -1 && indexB !== -1) return indexA - indexB;
      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;
      return 0;
    });

  // Nếu Admin chưa ghim mẫu nào cụ thể, fallback hiển thị 4 mẫu mở bán đầu tiên để trang chủ không bị trống
  const filteredTemplates = pinnedTemplates.length > 0 ? pinnedTemplates : publicTemplates.slice(0, 4);

  const activeFeatures = (cms.features || [])
    .filter((f) => f.enabled)
    .sort((a, b) => (a.order ?? a.displayOrder ?? 0) - (b.order ?? b.displayOrder ?? 0));

  const activeTestimonials = (cms.testimonials || [])
    .filter((t) => t.enabled)
    .sort((a, b) => (a.order ?? a.displayOrder ?? 0) - (b.order ?? b.displayOrder ?? 0));

  return (
    <div className="flex flex-col w-full">
      {/* 1. Full-bleed Artistic Hero Section (CMS Dynamic) */}
      <section className="relative w-full min-h-[460px] sm:min-h-[660px] md:min-h-[740px] lg:min-h-[820px] flex items-center justify-center overflow-hidden bg-[#061E34] text-white">
        {/* Full-bleed Hero Image extending from edge to edge of Hero frame */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          {/* Mobile Hero Image (Chuyên biệt cho giao diện điện thoại) */}
          <img
            src={cms.hero.mobileCoverImageUrl || '/hero-mobile.jpg'}
            alt={cms.hero.headline}
            className="w-full h-full object-cover object-[center_28%] sm:hidden"
          />
          {/* Desktop/Tablet Hero Image (Phong cảnh ngang cho máy tính) */}
          <img
            src={cms.hero.coverImageUrl}
            alt={cms.hero.headline}
            className="w-full h-full object-cover object-[center_35%] sm:object-[center_28%] md:object-[center_30%] hidden sm:block"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061E34]/95 via-[#061E34]/55 to-[#061E34]/20" />
        </div>

        {/* Centered, balanced Hero content with widened container (800–1000px) */}
        <div className="relative z-10 w-full max-w-4xl lg:max-w-5xl mx-auto px-3 sm:px-6 pt-14 pb-8 sm:py-16 md:py-24 flex flex-col items-center text-center">
          <img src="/oart-logo-light.png" alt="OART MOMENT by Oart Creative" className="w-auto h-12 sm:h-16 object-contain mb-5" />
          <h1 className="font-serif text-[28px] min-[390px]:text-[32px] sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white drop-shadow-md max-w-4xl mx-auto text-balance">
            Lưu Giữ Trọn Khoảnh Khắc Với Thiệp Online
          </h1>
          <p className="text-white/85 text-sm sm:text-base md:text-lg mt-4 leading-relaxed max-w-2xl font-sans text-balance px-2 sm:px-0">
            Chỉ với 3 bước, sở hữu ngay thiệp mời online cá nhân hóa chỉ vỏn vẹn trong vòng 3 phút.
          </p>

          {/* 4. Primary CTA - "Xem mẫu thiệp" */}
          <a
            href={cms.hero.ctaLink || '#danh-sach-mau'}
            className="mt-5 sm:mt-7 md:mt-8 px-6 sm:px-9 md:px-10 h-10 sm:h-12 md:h-[50px] rounded-full bg-[#D4F637] hover:brightness-95 text-[#061E34] font-label-md text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 sm:gap-2 shadow-xl shadow-black/30 hover:scale-[1.02] active:scale-95 transition-all"
          >
            <span>{cms.hero.ctaText || 'Xem mẫu thiệp'}</span>
            <Icon name="arrow_downward" className="text-[16px] sm:text-[18px]" />
          </a>

          {/* 5. Supporting Value Points - Chỉ hiển thị khi có nhãn trong CMS */}
          {cms.hero.badges && cms.hero.badges.length > 0 ? (
            <div className="flex items-center justify-center gap-2 sm:gap-3 mt-4 sm:mt-6 text-[11px] sm:text-xs md:text-sm text-white/80 font-sans tracking-wide flex-wrap">
              {cms.hero.badges.map((badge, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <span className="text-white/40 select-none">•</span>}
                  <span className="font-normal">{badge}</span>
                </React.Fragment>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <span className="font-label-caps text-xs text-burgundy-wine tracking-widest font-bold">Bảng giá rõ ràng</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-deep-espresso mt-2">Chọn gói phù hợp với bạn</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Thiệp dùng chung</p>
              <p className="mt-3 text-3xl font-bold text-deep-espresso">69.000đ</p>
              <p className="mt-2 text-sm text-slate-600">Một đường dẫn thiệp dùng chung cho tất cả khách mời.</p>
              <Link to="/mau-thiep" className="mt-6 inline-flex rounded-full bg-[#D4F637] px-5 py-3 text-sm font-semibold text-[#061E34] hover:brightness-95 transition-colors">
                Chọn mẫu thiệp
              </Link>
            </article>
            <article className="rounded-2xl border-2 border-[#061E34] bg-[#061E34] p-6 sm:p-8 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D4F637]">Cá nhân hóa khách mời</p>
              <p className="mt-3 text-3xl font-bold">2.000đ<span className="text-base font-medium text-white/70">/khách</span></p>
              <p className="mt-2 text-sm text-white/75">Tự động cá nhân hóa tên trên từng thiệp gửi đến người nhận.</p>
              <Link to="/mau-thiep" className="mt-6 inline-flex rounded-full bg-[#D4F637] px-5 py-3 text-sm font-semibold text-[#061E34] hover:brightness-95 transition-all">
                Khám phá mẫu thiệp
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 2. Curated Templates Grid (Bộ sưu tập tuyển chọn) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full" id="danh-sach-mau">
        <div className="flex flex-col items-center text-center gap-2 mb-8">
          <span className="font-label-caps text-xs text-burgundy-wine tracking-widest font-bold">
            {cms.featuredTemplates.eyebrow}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-deep-espresso text-balance">
            Mẫu <span className="whitespace-nowrap">thiệp cưới</span> độc bản
          </h2>
          <p className="text-sm text-text-muted max-w-md">
            {cms.featuredTemplates.description}
          </p>
        </div>

        {/* Templates Grid Cards - Consistent 9:19.5 Modern Smartphone Ratio */}
        {filteredTemplates.length === 0 ? (
          <div className="bg-surface-card rounded-2xl p-10 text-center border border-border-delicate flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-surface-subtle flex items-center justify-center text-text-muted">
              <Icon name="style" className="text-[24px]" />
            </div>
            <p className="text-xs text-text-muted max-w-sm leading-relaxed">
              Chưa có mẫu thiệp nào thuộc nhóm này được ghim lên trang chủ. Khám phá toàn bộ bộ sưu tập tại trang Mẫu thiệp.
            </p>
            <Link
              to="/mau-thiep"
              className="mt-1 px-5 py-2 rounded-full bg-burgundy-wine text-white text-xs font-semibold hover:bg-[#851622] transition-colors inline-flex items-center gap-1.5 shadow-xs"
            >
              <span>Xem tất cả mẫu thiệp</span>
              <Icon name="arrow_forward" className="text-[15px]" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTemplates.map((template) => (
              <article
                key={template.id}
                className="flex flex-col bg-surface-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-border-delicate/60"
              >
                <div
                  className="relative w-full aspect-phone bg-surface-subtle overflow-hidden"
                  style={{ aspectRatio: '9 / 16' }}
                >
                  <Link to={`/mau-thiep/${template.slug}`} className="block w-full h-full">
                    <img
                      src={template.thumbnailUrl}
                      alt={template.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      style={{ objectPosition: template.thumbnailPosition || 'center 30%' }}
                    />
                  </Link>
                  <span className="absolute bottom-3 right-3 bg-burgundy-wine text-surface-cream font-serif text-sm font-semibold px-3 py-1 rounded-lg shadow-md pointer-events-none">
                    Từ {formatCurrency(STANDARD_INVITATION_PRICE)}
                  </span>
                </div>

                <div className="pt-3.5 px-4 pb-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-2 min-w-0">
                      <Link to={`/mau-thiep/${template.slug}`} className="min-w-0 flex-1">
                        <h3 className="font-serif text-[16px] sm:text-[17px] font-bold text-deep-espresso hover:text-burgundy-wine transition-colors line-clamp-2 leading-[1.3] min-h-[42px] flex items-center">
                          {template.name}
                        </h3>
                      </Link>
                      <span className="text-xs text-gold-foil font-semibold flex items-center gap-1 shrink-0 px-2 py-0.5 rounded-full bg-gold-foil/10 border border-gold-foil/25 mt-0.5">
                        <Icon name="star" className="text-[13px]" />
                        <span>{template.rating || 5.0}</span>
                      </span>
                    </div>
                    <p className="text-xs text-text-muted line-clamp-2 min-h-[34px] leading-relaxed">
                      {template.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-border-delicate">
                    <Link
                      to={`/mau-thiep/${template.slug}`}
                      className="flex-1 h-9 rounded-full bg-surface-subtle hover:bg-surface-container-high text-deep-espresso text-xs font-semibold flex items-center justify-center gap-1 transition-all"
                    >
                      <Icon name="visibility" className="text-[16px]" />
                      <span>Xem mẫu</span>
                    </Link>
                    <Link
                      to={`/mau-thiep/${template.slug}`}
                      className="flex-1 h-9 rounded-full bg-burgundy-wine hover:bg-[#851622] text-white text-xs font-semibold flex items-center justify-center gap-1 shadow-sm transition-all"
                    >
                      <Icon name="shopping_bag" className="text-[16px]" />
                      <span>Chọn mẫu</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Nút Xem thêm chuyển sang trang danh mục toàn bộ mẫu thiệp (/mau-thiep) */}
        <div className="flex justify-center items-center mt-10 sm:mt-12">
          <Link
            to="/mau-thiep"
            className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-burgundy-wine hover:bg-[#851622] text-white text-xs sm:text-sm font-semibold tracking-wide shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
          >
            <span>Xem thêm mẫu thiệp cưới</span>
            <Icon
              name="arrow_forward"
              className="text-[17px] transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      {/* 3. SECTION B — CAM KẾT GIÁ TRỊ TRỌN VẸN (CMS Dynamic) */}
      <section className="bg-surface-card py-16 border-y border-border-delicate relative overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-foil/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-burgundy-wine/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-2">
            <span className="font-label-caps text-xs text-burgundy-wine tracking-widest font-bold">
              Cam kết giá trị trọn vẹn
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-deep-espresso text-balance">
              Tất cả những gì cặp đôi cần cho <span className="whitespace-nowrap">ngày chung đôi</span>
            </h2>
            <p className="text-sm text-text-muted">
              Không chỉ dừng lại ở một tấm thiệp điện tử, OART MOMENT mang đến trải nghiệm toàn diện và lưu giữ trọn vẹn kỷ niệm ngày cưới.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeFeatures.map((feat) => (
              <div
                key={feat.id}
                className="p-6 rounded-2xl bg-surface-cream/80 border border-border-delicate hover:border-gold-foil/50 hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-4 group"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-burgundy-wine text-surface-cream flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                      <Icon name={feat.icon || 'star'} className="text-[24px]" />
                    </div>
                    {feat.subtitle && (
                      <span className="text-[11px] font-semibold text-gold-foil bg-gold-foil/10 px-2.5 py-1 rounded-full border border-gold-foil/20">
                        {feat.subtitle}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-lg font-bold text-deep-espresso mt-1">
                    {feat.title}
                  </h3>

                  <p className="text-xs text-text-muted leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-border-delicate/60 flex items-center gap-1.5 text-xs text-burgundy-wine font-medium">
                  <Icon name="check_circle" className="text-[16px] text-emerald-700" />
                  <span>Cam kết chuẩn Studio OART MOMENT</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Quy trình tự động 3 bước */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12 flex flex-col gap-2">
          <span className="font-label-caps text-xs text-burgundy-wine tracking-widest font-bold">
            3 bước · 3 phút
          </span>
          <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-deep-espresso text-balance leading-snug">
            Sở hữu thiệp online trong 3 phút
          </h2>
          <p className="text-sm text-text-muted">
            AI Auto-Designer tự động cá nhân hóa và gửi thành phẩm ngay sau khi thanh toán.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              step: '01',
              title: 'Chọn mẫu & chọn gói',
              desc: 'Chọn mẫu Thiệp Cưới hoặc Thiệp Tốt Nghiệp. Gói dùng chung 69.000đ hoặc cá nhân hóa tên từng người nhận với 2.000đ/khách.',
            },
            {
              step: '02',
              title: 'Nhập thông tin & chọn nhạc',
              desc: 'Nhập nội dung, tải ảnh nhân vật và chọn nhạc nền. AI Auto-Designer tự động thay ảnh, dàn chữ trực tiếp vào phôi template.',
            },
            {
              step: '03',
              title: 'Thanh toán & nhận thiệp',
              desc: 'Thanh toán VietQR và nhận thiệp sau 3 phút. Link thiệp cùng thư mục Google Drive ảnh lời chúc vuông 1080×1080px được gửi tự động về email của bạn.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-2xl bg-white border border-slate-200 flex flex-col gap-3 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="flex items-baseline gap-2.5 sm:gap-3">
                <span className="font-serif text-xl sm:text-2xl font-bold text-burgundy-wine shrink-0 select-none">
                  {item.step}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-deep-espresso leading-snug">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed font-sans">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SECTION A — LỜI CHÚC & PHẢN HỒI (CMS Dynamic Testimonials) */}
      <section className="bg-gradient-to-b from-surface-cream to-surface-subtle/60 py-16 border-t border-border-delicate relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-2">
            <span className="font-label-caps text-xs text-burgundy-wine tracking-widest font-bold">
              Hạnh phúc lan tỏa
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-deep-espresso text-balance">
              Lời chúc &amp; phản hồi từ <span className="whitespace-nowrap">các cặp đôi</span>
            </h2>
            <p className="text-sm text-text-muted">
              Lắng nghe cảm xúc thật từ những cặp đôi đã đồng hành cùng OART MOMENT để trao gửi tấm thiệp ngày chung đôi đến những người thân thương.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeTestimonials.map((review) => (
              <div
                key={review.id}
                className="bg-surface-card p-6 rounded-2xl border border-border-delicate shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  {/* Rating Stars */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-gold-foil">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Icon
                          key={i}
                          name="star"
                          className={`text-[16px] ${
                            i < review.rating ? 'text-gold-foil' : 'text-border-delicate'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-label-caps text-[11px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full font-semibold">
                      Đã xác thực
                    </span>
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-sm text-deep-espresso italic leading-relaxed font-serif pt-1">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                {/* Couple Profile */}
                <div className="pt-4 border-t border-border-delicate flex items-center gap-3">
                  <img
                    src={review.avatarUrl}
                    alt={review.coupleName}
                    className="w-12 h-12 rounded-full object-cover border-2 border-gold-foil/40 shadow-xs shrink-0"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="font-serif font-bold text-sm text-deep-espresso truncate">
                      {review.coupleName}
                    </span>
                    <span className="text-[11px] text-text-muted truncate">
                      {review.location} • {review.weddingDate}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 w-full">
        <div className="text-center mb-10">
          <span className="font-label-caps text-xs text-burgundy-wine tracking-widest font-bold">
            Thắc mắc phổ biến
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-deep-espresso mt-1 text-balance">
            Câu hỏi <span className="whitespace-nowrap">thường gặp</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {[
            {
              q: 'Có những gói thiệp nào?',
              a: 'Gói dùng chung có giá 69.000đ; gói cá nhân hóa tên từng người nhận có giá 2.000đ/khách.'
            },
            {
              q: 'Tôi có phải tự thiết kế thiệp hay canh chỉnh layout không?',
              a: 'Không. AI Auto-Designer tự động thay ảnh, dàn chữ và tích hợp nhạc nền vào mẫu thiệp sau khi bạn gửi thông tin.'
            },
            {
              q: 'Khi nào tôi nhận được thiệp?',
              a: 'Sau khi thanh toán VietQR, hệ thống gửi link thiệp và thư mục ảnh qua email trong khoảng 3 phút.'
            },
            {
              q: 'Nếu cần sửa lại ngày giờ hoặc thay ảnh thì sao?',
              a: 'Mỗi đơn hàng có sẵn 01 lần yêu cầu chỉnh sửa hoàn toàn miễn phí ngay trên Cổng Khách Hàng khi bàn giao bản thảo.'
            },
            {
              q: 'Thiệp cưới online được lưu trữ trong bao lâu?',
              a: 'Mỗi thiệp được lưu trữ và hiển thị trực tuyến 365 ngày (01 năm kể từ ngày cưới) để lưu giữ kỷ niệm và lưu bút của khách mời.'
            }
          ].map((faq, index) => (
            <details
              key={index}
              className="group bg-surface-card rounded-xl p-4 border border-border-delicate open:border-burgundy-wine/30 transition-all cursor-pointer"
            >
              <summary className="font-serif font-semibold text-deep-espresso text-sm flex items-center justify-between list-none">
                <span>{faq.q}</span>
                <Icon name="expand_more" className="text-[20px] text-burgundy-wine group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-xs text-text-muted mt-3 pt-3 border-t border-border-delicate leading-relaxed">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
};
