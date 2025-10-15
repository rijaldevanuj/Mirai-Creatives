import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-background py-12 border-t">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Mirai Creatives</h3>
            <p className="text-sm text-muted-foreground">
              Designing the future of digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Home</a></li>
              <li><a href="#about" className="text-sm text-muted-foreground hover:text-primary">About</a></li>
              <li><a href="#projects" className="text-sm text-muted-foreground hover:text-primary">Projects</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Contact</h3>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">rijaldevanuj@gmail.com</li>
              <li className="text-sm text-muted-foreground">+91 93945 21290</li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary">Instagram</a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Mirai Creatives. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;