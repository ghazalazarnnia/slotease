export default function PageHeader({ title, subtitle }) {
  return (
    <div className="rounded-hero bg-brand-700 p-6 text-white md:p-8">
      <h1 className="text-3xl font-bold md:text-[44px] md:leading-[48px]">
        {title}
      </h1>
      {subtitle && <p className="mt-2 text-sm">{subtitle}</p>}
    </div>
  );
}
