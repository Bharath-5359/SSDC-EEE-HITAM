import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Download } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-background">
    <div className="container py-10">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <h3 className="text-base font-bold mb-2">HITAM</h3>
          <p className="text-xs text-background/60 leading-relaxed">
            Hyderabad Institute of Technology and Management<br />
            Department of Electrical and Electronics Engineering<br />
            Student Skill Development Center (SSDC)
          </p>
          <p className="text-xs text-background/40 mt-2">Established: 22-01-2018</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3 text-background/80">Quick Links</h4>
          <div className="space-y-1.5 text-xs text-background/50">
            <Link to="/about" className="block hover:text-background">About SSDC</Link>
            <Link to="/courses" className="block hover:text-background">Courses</Link>
            <Link to="/projects" className="block hover:text-background">Projects</Link>
            <Link to="/achievements" className="block hover:text-background">Achievements</Link>
            <Link to="/research" className="block hover:text-background">Research</Link>
            <Link to="/events" className="block hover:text-background">Events</Link>
            <Link to="/gallery" className="block hover:text-background">Gallery</Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3 text-background/80">Faculty</h4>
          <div className="space-y-1.5 text-xs text-background/50">
            <p>Reporting Head: Dr. O.P. Suresh</p>
            <p>Center I/C: Mr. S.V. Satyanarayana</p>
            <p>Faculty I/C: Ms. P. Madhavi</p>
          </div>
          <a
            href="/ssdc_report.pdf"
            download
            className="inline-flex items-center gap-1.5 mt-4 rounded-sm bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Download className="h-3 w-3" />
            Download Report
          </a>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3 text-background/80">Contact</h4>
          <div className="space-y-2 text-xs text-background/50">
            <div className="flex items-start gap-2">
              <MapPin className="h-3 w-3 shrink-0 mt-0.5" />
              <span>Gowdavelly (Village), Medchal (Mandal), Ranga Reddy (Dist.) – 501401, TS, India</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-3 w-3 shrink-0" />
              <span>ssdc.eee@hitam.org</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3 w-3 shrink-0" />
              <span>+91-40-2315 5555</span>
            </div>
          </div>
          <Link to="/contact" className="block mt-3 text-xs text-background/50 hover:text-background">
            Contact Us →
          </Link>
        </div>
      </div>
    </div>
    <div className="border-t border-background/10">
      <div className="container py-3 text-center text-xs text-background/30">
        © {new Date().getFullYear()} HITAM – Department of EEE. All Rights Reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
