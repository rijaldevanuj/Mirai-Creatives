import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20"
    style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')", // Update this path to your image
        backgroundSize: 'cover',
        backgroundPosition: 'center',
           backgroundRepeat: 'no-repeat',
    opacity: 1, // Adjust this value between 0 and 1
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Adds a dark overlay
    backgroundBlendMode: 'overlay', // Blends the background color with the image
    transition: 'opacity 0.3s ease', // Smooth transition for opacity changes
      }}
    
    >
      <div className="container mx-auto text-center animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight">
          Designing the{" "}
          <span className="text-gradient">Future of Experience</span>
        </h1>
        <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto mb-12 leading-relaxed">
          A UI/UX design studio focused on eliminating friction and creating
          digital products that don't just work, but feel right.
        </p>
        <Button
          size="lg"
          onClick={scrollToProjects}
          className="bg-primary hover:bg-primary/90 text-white text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
        >
          View Our Work
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
