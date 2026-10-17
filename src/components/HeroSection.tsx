import { ArrowDown, ArrowUpRight, Code2, Layers, MousePointerClick, Palette, Sparkles, Zap } from 'lucide-react';

interface HeroSectionProps {
  totalLinks: number;
  totalClicks: number;
  isLoading?: boolean;
  onCategorySelect: (category: string) => void;
}

export default function HeroSection({ totalLinks, totalClicks, isLoading, onCategorySelect }: HeroSectionProps) {
  const exploreCategory = (category: string) => {
    onCategorySelect(category);
    document.getElementById('resources')?.scrollIntoView({ behavior: 'auto', block: 'start' });
  };
  return (
    <section className="hero site-container" aria-labelledby="hero-title">
      <div className="hero-copy enter-view">
        <div className="eyebrow"><span className="status-dot" /> KHO TÀI NGUYÊN & CÔNG CỤ TUYỂN CHỌN</div>
        <h1 id="hero-title">Mọi công cụ hay.<br /><span className="gradient-text">Một nơi duy nhất.</span></h1>
        <p className="hero-description">Bớt thời gian tìm kiếm. Thêm cảm hứng sáng tạo.<br className="hidden sm:block" /> Khám phá phần mềm, script và tài nguyên thiết kế dành cho bạn.</p>
        <div className="hero-actions">
          <a href="#resources" className="primary-button">Khám phá ngay <ArrowDown size={17} aria-hidden="true" /></a>
          <span className="hero-note"><Zap size={15} aria-hidden="true" /> Chỉ vượt link 1 lần</span>
        </div>
        <dl className="hero-stats">
          <div><dt><Layers size={15} aria-hidden="true" /> Tài nguyên</dt><dd>{isLoading ? '—' : totalLinks.toLocaleString('vi-VN')}</dd></div>
          <div><dt><MousePointerClick size={15} aria-hidden="true" /> Lượt truy cập</dt><dd>{isLoading ? '—' : totalClicks.toLocaleString('vi-VN')}</dd></div>
          <div><dt><Sparkles size={15} aria-hidden="true" /> Khám phá</dt><dd className="stats-caption">Miễn phí</dd></div>
        </dl>
      </div>
      <div className="hero-art enter-view">
        <div className="art-orbit orbit-one" aria-hidden="true" /><div className="art-orbit orbit-two" aria-hidden="true" />
        <span className="art-spark spark-one" aria-hidden="true">✦</span><span className="art-spark spark-two" aria-hidden="true">✦</span>
        <div className="toolkit-window">
          <div className="window-top"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>your creative space</span><Layers size={14} aria-hidden="true" /></div>
          <div className="window-body">
            <span className="window-kicker">ÍT TÌM KIẾM. NHIỀU SÁNG TẠO.</span>
            <h2>Mở khóa ý tưởng<br />tiếp theo của bạn<span>.</span></h2>
            <div className="toolkit-items">
              <button onClick={() => exploreCategory('Tool Đồ Họa')} className="toolkit-item"><span className="toolkit-icon icon-cyan"><Palette size={22} aria-hidden="true" /></span><span><strong>Design toolkit</strong><small>Công cụ cho mọi ý tưởng</small></span><ArrowUpRight size={17} aria-hidden="true" /></button>
              <button onClick={() => exploreCategory('Code/Script')} className="toolkit-item"><span className="toolkit-icon icon-violet"><Code2 size={22} aria-hidden="true" /></span><span><strong>Code & automation</strong><small>Làm ít hơn, tạo nhiều hơn</small></span><ArrowUpRight size={17} aria-hidden="true" /></button>
              <button onClick={() => exploreCategory('Tài Nguyên Design')} className="toolkit-item"><span className="toolkit-icon icon-peach"><Layers size={22} aria-hidden="true" /></span><span><strong>Creative resources</strong><small>Mảnh ghép cho dự án mới</small></span><ArrowUpRight size={17} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
        <div className="art-floating-label"><span className="floating-icon"><Sparkles size={17} aria-hidden="true" /></span><span>Một chút cảm hứng.<br /><strong>Thật nhiều khả năng.</strong></span></div>
        <span className="art-caption">CURATED WITH CARE · MADE FOR CREATORS</span>
      </div>
    </section>
  );
}
