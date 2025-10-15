const steps = [
  {
    number: "01",
    title: "Discover & Strategize",
    description:
      "We start by deeply understanding your goals and your users' needs to build a strategic foundation.",
  },
  {
    number: "02",
    title: "Design & Prototype",
    description:
      "We create wireframes and high-fidelity, interactive prototypes to bring the user experience to life.",
  },
  {
    number: "03",
    title: "Test & Deliver",
    description:
      "We refine the design through user feedback and deliver pixel-perfect assets ready for development.",
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="py-24 px-6">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-16 text-center">
          Our <span className="text-gradient">Process</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="text-6xl font-heading font-bold text-primary/20 group-hover:text-primary/40 transition-colors mb-4">
                {step.number}
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-4">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
