const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-3xl text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
          Have a project in <span className="text-gradient">mind</span>?
        </h2>
        <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
          Let's turn your idea into an unforgettable digital experience. Reach
          out and let's build the future, together.
        </p>
        <a
          href="mailto:hello@mirai.co"
          className="inline-block text-2xl font-heading font-semibold text-primary hover:text-primary/80 transition-colors border-b-2 border-primary hover:border-primary/80"
        >
         rijaldevanuj@gmail.com
        </a>
      </div>
    </section>
  );
};

export default ContactSection;


