import { Card } from "@/components/ui/card";

const projects = [
  {
    title: "E-Commerce Platform Clone",
    description: <a href="https://github.com/rijaldevanuj/E-Commerce-website-Clone">VIEW GITHUB REPO</a>,
    image: "https://media.istockphoto.com/id/1249219777/photo/shopping-online-concept-parcel-or-paper-cartons-with-a-shopping-cart-logo-in-a-trolley-on-a.jpg?s=2048x2048&w=is&k=20&c=RjYs5hYBJddTuiIhHokANVdvVfh89yl1YRCIxheJkzw=",
   
  },
  {
    title: "Real Estate Company Site",
    description: <a href="https://www.behance.net/gallery/230257247/Interio-Crafted-Luxury-Spaces">VIEW DESIGN AT BEHANCE </a>,
    image: "https://cdn.pixabay.com/photo/2018/10/28/12/44/interior-3778708_1280.jpg",
  
  },
  {
    title: "Incandescence Website",
    description: <a href="https://www.incand.in/">VIEW LIVE SITE</a>,
    image: "https://images.unsplash.com/photo-1619229725920-ac8b63b0631a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    
  },
  {
    title: "Tech Festival App",
    description: <a href="https://play.google.com/store/apps/details?id=org.tecnoesis.tecnoapp&pcampaignid=web_share">APP STORE LINK</a>,
    image: "https://plus.unsplash.com/premium_photo-1682125090365-58de6dbf8143?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
   
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-secondary/30">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-16 text-center">
          Featured <span className="text-gradient">Work</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-heading font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground">{project.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

