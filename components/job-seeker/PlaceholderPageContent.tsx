type PlaceholderPageProps = {
  title: string;
  description: string;
};

export function PlaceholderPageContent({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center rounded-3xl border border-dashed border-gray-200 bg-white px-6 py-20 text-center shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2A65F5]">
        Coming Soon
      </p>
      <h2 className="mt-2 text-2xl font-bold text-gray-900">{title}</h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-500">
        {description}
      </p>
    </div>
  );
}
