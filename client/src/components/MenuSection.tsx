import Card from '@/components/ui/Card';

const menuItems = [
  {
    name: 'Espresso',
    description: 'Rich, bold, and full-bodied',
    price: '$3.50',
  },
  {
    name: 'Cappuccino',
    description: 'Espresso with steamed milk and foam',
    price: '$4.50',
  },
  {
    name: 'Latte',
    description: 'Smooth espresso with steamed milk',
    price: '$4.75',
  },
  {
    name: 'Cold Brew',
    description: 'Slow-steeped for 18 hours',
    price: '$4.25',
  },
  {
    name: 'Pour Over',
    description: 'Hand-poured single origin',
    price: '$5.00',
  },
  {
    name: 'Matcha Latte',
    description: 'Ceremonial grade matcha with milk',
    price: '$5.25',
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="scroll-mt-16 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Our Menu</h2>
          <p className="mt-2 text-muted-foreground">Crafted with care, one cup at a time</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <Card key={item.name} className="flex flex-col gap-3 p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold text-foreground">{item.name}</h3>
                <span className="text-lg font-semibold text-primary">{item.price}</span>
              </div>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
