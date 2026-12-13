import Button from "./Button";
import Card from "./Card";

export default function ServiceCard({ service }) {
  return (
    <Card className="flex flex-col">
      <p className="text-[10px] font-bold uppercase tracking-wide text-brand-700">
        {service.category}
      </p>
      <h3 className="mt-1 text-lg font-bold">{service.name}</h3>
      <p className="mt-1 text-sm text-ink-muted">{service.description}</p>
      <p className="mb-4 mt-3 text-sm font-semibold">
        {service.duration} min · {service.visitType}
      </p>
      <Button href={`/book/${service.id}`} className="mt-auto">
        Book now
      </Button>
    </Card>
  );
}
