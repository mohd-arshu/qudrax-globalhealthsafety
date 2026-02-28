const stats = [
  { value: "15+", label: "Years in the UAE" },
  { value: "8,000+", label: "Professionals Trained" },
  { value: "350+", label: "UAE Companies Served" },
  { value: "99%", label: "ADNOC Approval Rate" },
];

const StatsSection = () => {
  return (
    <section className="py-20 bg-navy-gradient">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-blue mb-2 font-display">
                {stat.value}
              </div>
              <div className="text-sm text-primary-foreground/60 uppercase tracking-wider font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
