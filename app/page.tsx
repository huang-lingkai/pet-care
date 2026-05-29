import Image from "next/image";
import {
  bookingMeta,
  navItems,
  pricePackages,
  processSteps,
  reviews,
  services,
} from "@/lib/site-data";

const phoneHref = "tel:13800008888";

function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const classes =
    variant === "secondary"
      ? "bg-white text-ink shadow-[inset_0_0_0_1px_rgba(33,48,51,0.14)]"
      : "bg-mint-dark text-white shadow-button";

  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-bold transition hover:-translate-y-0.5 hover:shadow-soft ${classes}`}
      href={href}
    >
      {children}
    </a>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-white/40 bg-paper/85 backdrop-blur-xl">
      <nav
        aria-label="主导航"
        className="mx-auto flex min-h-[70px] w-[min(1160px,calc(100%_-_32px))] items-center justify-between gap-6"
      >
        <a className="flex items-center gap-2.5 font-extrabold" href="#top" aria-label="萌泡泡宠物洗护首页">
          <span className="grid aspect-square w-10 place-items-center rounded-full bg-[conic-gradient(from_200deg,#69c7b2,#f4c76b,#f27863,#69c7b2)] text-lg font-black text-white shadow-[0_10px_24px_rgba(31,142,123,0.26)]">
            泡
          </span>
          <span>萌泡泡宠物洗护</span>
        </a>
        <div className="hidden items-center gap-6 text-sm text-[#36494d] md:flex">
          {navItems.map((item) => (
            <a className="transition hover:text-mint-dark" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <a
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-mint-dark px-5 text-sm font-bold text-white shadow-button transition hover:-translate-y-0.5"
          href={phoneHref}
          aria-label="电话预约"
        >
          电话预约
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section
      className="relative isolate grid min-h-[92vh] items-end overflow-hidden bg-[#dfeee8] pb-10 pt-28"
      aria-label="宠物洗护店首屏"
    >
      <div className="hero-carousel" aria-hidden="true">
        <div className="hero-slide hero-slide-reception" />
        <div className="hero-slide hero-slide-spa" />
        <div className="hero-slide hero-slide-lounge" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[-1] h-1/3 bg-gradient-to-t from-paper to-paper/0" />
      <div className="mx-auto w-[min(1160px,calc(100%_-_32px))]">
        <div className="max-w-[610px] pb-14">
          <div className="mb-5 inline-flex items-center gap-2 text-sm font-extrabold text-mint-dark before:h-0.5 before:w-7 before:bg-coral before:content-['']">
            社区宠物洗护与造型
          </div>
          <h1 className="max-w-3xl text-[clamp(44px,7vw,82px)] font-black leading-[0.96] text-ink">
            萌泡泡宠物洗护
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            给毛孩子一次轻松、干净、被温柔对待的洗护体验。从基础清洁到精致造型，每一步都看得见细心。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#booking">立即预约</ButtonLink>
            <ButtonLink href="#prices" variant="secondary">
              查看套餐
            </ButtonLink>
          </div>
          <div className="mt-9 flex gap-2" aria-hidden="true">
            <span className="h-2.5 w-8 rounded-full bg-mint-dark" />
            <span className="h-2.5 w-2.5 rounded-full bg-mint-dark/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-mint-dark/30" />
          </div>
        </div>
      </div>
      <div
        className="mx-auto grid w-[min(1160px,calc(100%_-_32px))] gap-3 rounded-[18px] border border-white/70 bg-white/80 p-3 shadow-soft backdrop-blur md:grid-cols-3"
        aria-label="门店亮点"
      >
        {[
          ["1v1", "专属洗护师接待"],
          ["45-120 分钟", "按体型与毛量安排"],
          ["可视洗护", "透明流程更安心"],
        ].map(([value, label]) => (
          <div className="min-h-[92px] rounded-xl bg-mist p-5" key={value}>
            <strong className="block text-2xl font-black text-mint-dark">{value}</strong>
            <span className="mt-1 block text-sm text-muted">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-9 max-w-[720px]">
      {eyebrow ? <p className="mb-2 text-sm font-extrabold text-coral">{eyebrow}</p> : null}
      <h2 className="text-[clamp(30px,4vw,46px)] font-black leading-tight text-ink">{title}</h2>
      <p className="mt-4 text-base text-muted md:text-lg">{description}</p>
    </div>
  );
}

function RatingDots({ rating }: { rating: number }) {
  return (
    <span
      aria-label={`${rating.toFixed(1)} 星好评`}
      className="inline-flex items-center gap-1.5"
    >
      <span aria-hidden="true" className="inline-flex gap-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            className={`h-2 w-2 rounded-full ${
              index < rating ? "bg-honey" : "bg-black/10"
            }`}
            key={index}
          />
        ))}
      </span>
      <span className="text-xs font-extrabold text-muted">{rating.toFixed(1)}</span>
    </span>
  );
}

function Services() {
  return (
    <section className="py-24" id="services">
      <div className="mx-auto w-[min(1160px,calc(100%_-_32px))]">
        <SectionHeading
          title="洗干净，也洗得舒服"
          description="根据猫狗体型、毛质、皮肤状态和情绪反应安排护理，不赶时间，不粗暴处理。"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              className="min-h-[250px] rounded-lg border border-black/10 bg-white p-6 shadow-[0_16px_38px_rgba(33,48,51,0.08)]"
              key={service.title}
            >
              <div className="mb-7 grid aspect-square w-12 place-items-center rounded-full bg-mist text-xl font-black text-mint-dark">
                {service.icon}
              </div>
              <h3 className="text-xl font-extrabold">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="bg-mist py-24" id="prices">
      <div className="mx-auto w-[min(1160px,calc(100%_-_32px))]">
        <SectionHeading
          title="清晰的套餐价格"
          description="实际费用会根据体重、毛量、打结程度和宠物配合度微调，到店前可先电话确认。"
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {pricePackages.map((item) => (
            <article className="rounded-lg bg-paper p-7 shadow-soft" key={item.title}>
              <h3 className="text-xl font-extrabold">{item.title}</h3>
              <div className="my-5 flex items-end gap-2 text-mint-dark">
                <strong className="text-5xl font-black leading-none">{item.price}</strong>
                <span className="pb-1 font-bold">起</span>
              </div>
              <ul className="space-y-3 text-sm leading-6 text-muted">
                {item.features.map((feature) => (
                  <li className="flex gap-2 before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-coral before:content-['']" key={feature}>
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-24" id="process">
      <div className="mx-auto grid w-[min(1160px,calc(100%_-_32px))] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="overflow-hidden rounded-lg shadow-soft">
          <Image
            alt="明亮干净的宠物洗护店环境"
            className="h-full min-h-[360px] w-full object-cover"
            height={900}
            priority={false}
            src="/assets/carousel-spa.png"
            width={1200}
          />
        </div>
        <div>
          <SectionHeading
            title="从进店到回家，每一步都有交付"
            description="先了解宠物状态，再安排洗护强度，结束后同步毛发、皮肤和耳朵观察结果。"
          />
          <ol className="space-y-4">
            {processSteps.map((step, index) => (
              <li className="grid grid-cols-[64px_1fr] gap-4 rounded-lg border border-black/10 bg-white p-5" key={step.title}>
                <span className="text-xl font-black text-coral">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-extrabold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="bg-paper py-24">
      <div className="mx-auto w-[min(1160px,calc(100%_-_32px))]">
        <SectionHeading
          title="熟客常说的小细节"
          description="舒服、干净、拍照好看，是门店最想稳定做到的三件事。"
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {reviews.map((review) => (
            <article className="rounded-lg bg-white p-7 shadow-[0_16px_38px_rgba(33,48,51,0.08)]" key={review.author}>
              <p className="text-base leading-8 text-ink">“{review.quote}”</p>
              <div className="mt-5 flex items-center justify-between gap-4">
                <strong className="text-sm text-mint-dark">{review.author}</strong>
                <RatingDots rating={review.rating} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  return (
    <section className="bg-ink py-24 text-white" id="booking">
      <div className="mx-auto w-[min(1160px,calc(100%_-_32px))]">
        <div className="grid overflow-hidden rounded-lg bg-[#2d4246] shadow-soft lg:grid-cols-[1.08fr_0.92fr]">
          <div className="p-8 md:p-12">
            <h2 className="text-[clamp(30px,4vw,46px)] font-black leading-tight">预约今天的清爽时刻</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/75">
              建议提前 1 天预约周末档期。首次到店请告知宠物年龄、体重、近期皮肤情况和是否容易紧张。
            </p>
            <div className="my-8 grid gap-3 sm:grid-cols-2">
              {bookingMeta.map((item) => (
                <div className="rounded-lg bg-white/[0.08] p-4" key={item.label}>
                  <span className="block text-xs font-bold text-white/60">{item.label}</span>
                  <strong className="mt-1 block">{item.value}</strong>
                </div>
              ))}
            </div>
            <ButtonLink href={phoneHref}>拨打预约电话</ButtonLink>
          </div>
          <div
            className="booking-photo-bg min-h-[360px]"
            role="img"
            aria-label="宠物洗护店环境照片"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-paper py-7 text-sm text-muted">
      <div className="mx-auto flex w-[min(1160px,calc(100%_-_32px))] flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <span>© 2026 萌泡泡宠物洗护</span>
        <span>洗护、造型、护理建议一站完成</span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <Pricing />
        <Process />
        <Reviews />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
