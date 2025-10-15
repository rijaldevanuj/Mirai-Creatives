import { Button } from "@/components/ui/button";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 py-20"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1663775047687-0d5ebc0c9f35?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        opacity: 1,
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        backgroundBlendMode: "overlay",
        transition: "opacity 0.3s ease",
      }}
    >
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 text-center">
          The Feeling of{" "}
          <span className="text-gradient" style={{}}>
            Flow
          </span>
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-center">
          At Mirai Creatives, we believe that the best digital experiences are
          the ones you don't think about. Our philosophy centers on transforming
          complexity into clarity, where every interaction feels natural and
          effortless. We design with intention, removing friction at every
          touchpoint to create interfaces that guide users through their journey
          with intuitive grace. Flow isn't just a concept—it's the ultimate goal
          of good design. When technology disappears and the experience takes
          center stage, that's when we know we've achieved something special.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;

