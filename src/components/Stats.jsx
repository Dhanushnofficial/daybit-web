export default function Stats() {
  const stats = [
    ["10K+", "Journals"],
    ["50K+", "Memories"],
    ["100K+", "Expenses"],
    ["5K+", "Users"]
  ];

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">

        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-zinc-900 rounded-3xl p-8 text-center border border-white/10"
          >
            <h2 className="text-4xl text-orange-400 font-bold">
              {item[0]}
            </h2>

            <p className="text-gray-400 mt-2">
              {item[1]}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}