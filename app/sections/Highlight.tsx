export default function Highlight() {
  interface Highlights {
    value: number;
    subtitle: string;
  }

  const obj: Highlights[] = [
    {
      value: 1,
      subtitle: "Clients Order",
    },
    {
      value: 1,
      subtitle: "Completed Projects",
    },
    {
      value: 1,
      subtitle: "Stars Rating",
    },
    {
      value: 1,
      subtitle: "Months Of Experience",
    },
  ];

  return (
    <section className="bg-[url('/Background-Port.png')] w-full min-h-[440px] py-32">
      <div className="grid grid-cols-4 px-44 gap-3.75">
        {obj.map((item, idx) => (
          <div
            className="px-12 py-16 rounded-lg border-dashed border bg-DrkGrey/90 text-center hover:bg-PrLavender hover:border-solid hover:border-PrLavender duration-300"
            key={idx}
          >
            <h2 className="font-semibold text-5xl">{item.value}</h2>
            <h3 className="text-body-6">{item.subtitle}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
