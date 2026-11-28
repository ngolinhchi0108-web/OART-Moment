import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Icon } from '../common/Icon';
import { SocialIcon } from '../common/SocialIcon';
import { useCmsContent } from '../../mocks/cmsStore';
import { useAuth } from '../../mocks/authStore';

export const PublicLayout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const cms = useCmsContent();
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const hotline = '0968418506';
  const zaloUrl = 'https://zalo.me/0968418506';
  const socialLinks = [
    { id: 'tiktok', name: 'TikTok', url: import.meta.env.VITE_SOCIAL_TIKTOK?.trim() || '' },
    { id: 'facebook', name: 'Facebook Fanpage', url: import.meta.env.VITE_SOCIAL_FACEBOOK?.trim() || '' },
    { id: 'threads', name: 'Threads', url: import.meta.env.VITE_SOCIAL_THREADS?.trim() || '' },
    { id: 'instagram', name: 'Instagram', url: import.meta.env.VITE_SOCIAL_INSTAGRAM?.trim() || '' },
    { id: 'pinterest', name: 'Pinterest', url: import.meta.env.VITE_SOCIAL_PINTEREST?.trim() || '' },
  ];

  const navLinks = [
    { name: 'Trang chủ', path: '/' },
    { name: 'Mẫu thiệp cưới', path: '/mau-thiep' },
    { name: 'Liên hệ', path: '/lien-he' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-surface-cream text-on-surface font-sans">
      {/* 1. Light editorial header */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#F8FAFC]/95 text-[#061E34] backdrop-blur-md border-b border-slate-200 transition-colors shadow-sm pt-safe">
        <div className="h-14 sm:h-15 md:h-16 px-3 sm:px-4 md:px-8 max-w-7xl mx-auto flex items-center justify-between">
          {/* Left: Brand Logo & Title with Playfair Display matching logo font */}
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 md:gap-3 group shrink-0">
            <img
              src="/oart-logo-dark.png"
              alt="OART MOMENT by Oart Creative"
              loading="eager"
              className="w-auto h-7 sm:h-8 md:h-10 object-contain group-hover:scale-[1.02] transition-transform shrink-0"
            />
            <span className="font-sans text-[14px] sm:text-[15px] md:text-base font-semibold tracking-[0.08em] text-[#061E34] leading-none">
              OART MOMENT <span className="hidden sm:inline text-[10px] tracking-normal text-slate-500">by Oart Creative</span>
            </span>
          </Link>

          {/* Desktop Navigation Links: Trang chủ, Mẫu thiệp cưới, Liên hệ */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors ${
                    isActive ? 'text-[#061E34] font-semibold underline underline-offset-4' : 'text-[#061E34]/70 hover:text-[#061E34]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: ONE main entry point "Đăng nhập" before login */}
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 shrink-0">
            {!isAuthenticated ? (
              <Link
                to="/dang-nhap"
                className="px-3 py-1 sm:px-4 sm:py-1.5 md:px-5 md:py-2 text-[11px] sm:text-xs md:text-sm font-semibold text-[#061E34] bg-[#D4F637] hover:brightness-95 rounded-full shadow-xs active:scale-95 transition-all"
              >
                Đăng nhập
              </Link>
            ) : (
              <div className="flex items-center gap-1 sm:gap-2">
                {!isAdmin && (
                  <Link
                    to="/dashboard"
                    className="px-2 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold rounded-full bg-[#D4F637] text-[#061E34] hover:brightness-95 transition-all flex items-center gap-1 shadow-sm shrink-0"
                  >
                    <Icon name="dashboard" className="text-[13px] sm:text-[15px]" />
                    <span className="hidden sm:inline">Cổng Khách Hàng</span>
                    <span className="sm:hidden">Cổng KH</span>
                  </Link>
                )}
                <button
                  onClick={() => logout()}
                  className="px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-medium text-[#061E34]/70 hover:text-[#061E34] hover:bg-slate-100 rounded-full border border-slate-200 transition-all shrink-0"
                  title="Đăng xuất"
                >
                  Đăng xuất
                </button>
              </div>
            )}

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
              className="md:hidden w-8 h-8 flex items-center justify-center text-[#061E34]/90 hover:text-[#061E34] active:scale-95 transition-transform"
            >
              <Icon name={mobileMenuOpen ? 'close' : 'menu'} className="text-[20px] sm:text-[22px]" />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F8FAFC] border-t border-slate-200 px-4 py-4 flex flex-col gap-3 animate-in fade-in">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#061E34]/80 hover:text-[#061E34] text-sm py-1.5 font-medium flex items-center justify-between"
              >
                <span>{link.name}</span>
                <Icon name="chevron_right" className="text-[16px] text-slate-400" />
              </Link>
            ))}
            <div className="pt-3 border-t border-slate-200">
              {!isAuthenticated ? (
                <Link
                  to="/dang-nhap"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 text-center rounded-full bg-[#D4F637] hover:brightness-95 text-[#061E34] text-xs font-semibold block"
                >
                  Đăng nhập
                </Link>
              ) : (
                <div className="flex items-center gap-2">
                  {!isAdmin && (
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 py-2 text-center rounded-full bg-[#D4F637] text-[#061E34] text-xs font-semibold"
                    >
                      Cổng Khách Hàng
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="flex-1 py-2 text-center rounded-full bg-slate-100 text-[#061E34] text-xs font-medium border border-slate-200"
                  >
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-14 sm:pt-15 md:pt-16 flex flex-col w-full">
        <Outlet />
      </main>

      {/* Public Footer (CMS Dynamic) */}
      <footer className="bg-deep-espresso text-surface-cream pt-5 sm:pt-8 md:pt-12 pb-8 border-t border-gold-foil/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-16 pb-8 border-b border-white/10">
            {/* Col 1: Brand info */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <img
                  src="/oart-logo-light.png"
                  alt="OART MOMENT by Oart Creative"
                  loading="eager"
                  className="w-auto h-10 object-contain shrink-0"
                />
                <span className="font-sans text-lg sm:text-xl font-semibold tracking-[0.08em] text-surface-cream">
                  OART MOMENT <span className="block text-[10px] tracking-normal text-slate-300">by Oart Creative</span>
                </span>
              </div>
              <p className="text-body-sm text-text-muted max-w-sm leading-relaxed">
                Lưu giữ trọn khoảnh khắc bằng thiệp online cá nhân hóa, hoàn thiện tự động chỉ trong 3 phút.
              </p>
              <div className="flex items-center gap-3 pt-2 text-xs text-gold-foil font-medium">
                <span className="flex items-center gap-1">
                  <Icon name="verified" className="text-[14px]" /> Hoàn thiện tự động trong 3 phút
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                {socialLinks.map((social) => (
                  social.url ? (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D4F637] hover:text-[#061E34] text-surface-cream flex items-center justify-center transition-all"
                    >
                      <SocialIcon platform={social.id} className="w-4 h-4" />
                    </a>
                  ) : (
                    <span key={social.id} className="flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1.5 text-[10px] text-slate-300" title={`${social.name} — Coming Soon`}>
                      <SocialIcon platform={social.id} className="w-3 h-3" />
                      <span>{social.name}</span>
                      <span className="text-[#D4F637]">Coming Soon</span>
                    </span>
                  )
                ))}
              </div>
            </div>

            {/* Col 2: Support */}
            <div className="flex flex-col gap-2.5 md:pl-8 lg:pl-16">
              <span className="font-label-caps text-xs tracking-wider text-gold-foil font-semibold">
                Liên hệ hỗ trợ
              </span>
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <Icon name="call" className="text-[16px] text-gold-foil" />
                <a
                  href="tel:0968418506"
                  className="hover:text-surface-cream transition-colors"
                >
                  Hotline: {hotline} · 24/24
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <Icon name="chat" className="text-[16px] text-gold-foil" />
                <a
                  href={zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-surface-cream transition-colors underline underline-offset-2"
                >
                  Zalo: {hotline} · 24/24
                </a>
              </div>
              {cms.footer.email && (
                <div className="flex items-center gap-2 text-sm text-text-muted">
                  <Icon name="mail" className="text-[16px] text-gold-foil" />
                  <a href={`mailto:${cms.footer.email}`} className="hover:text-surface-cream transition-colors">
                    {cms.footer.email}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <Icon name="schedule" className="text-[16px] text-gold-foil" />
                <span>CSKH 24/24</span>
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-text-muted gap-2">
            <p>© 2026 OART MOMENT by Oart Creative. Bảo lưu mọi quyền.</p>
            <div className="flex items-center gap-4">
              <span>Bán theo sản phẩm</span>
              <span>•</span>
              <span>Chính sách bảo mật</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};
