import Button from '@/components/ui/Button';

export default function HeroSection() {
  return (
    <section className="relative h-[600px] overflow-hidden">
      <img
        src="/assets/generated/hero-coffee.webp"
        alt="Coffee cup on marble counter"
        width={1920}
        height={1088}
        className="absolute inset-0 h-full w-full object-cover object-right"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/20" />
      <div className="relative mx-auto flex h-full max-w-6xl items-center px-6">
        <div className="max-w-lg space-y-6">
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-foreground">
            Crafted with care,
            <br />
            served with warmth
          </h1>
          <p className="text-lg text-muted-foreground">
            Specialty coffee from sustainable farms, roasted in-house and brewed to perfection.
          </p>
          <Button size="lg">View Our Menu</Button>
        </div>
      </div>
    </section>
  );
}
