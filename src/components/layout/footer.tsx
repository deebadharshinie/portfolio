import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 py-10 px-4 md:flex-row md:px-6">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Deeba Dharshinie. All rights reserved.
        </p>
        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-6">
          <a href="https://www.linkedin.com/in/deeba-dharshinie-8971132a4" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary">
            <Linkedin className="h-6 w-6" />
            <span className="text-sm font-medium">LinkedIn</span>
          </a>
          <a href="https://github.com/deebadharshinie" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary">
            <Github className="h-6 w-6" />
            <span className="text-sm font-medium">GitHub</span>
          </a>
          <a href="mailto:deebadharshinie31@gmail.com" className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary">
            <Mail className="h-6 w-6" />
            <span className="text-sm font-medium">deebadharshinie31@gmail.com</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
