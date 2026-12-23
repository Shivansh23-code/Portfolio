import { ArrowUp } from "lucide-react";
import { profile } from "../data/content";

export default function Footer() {
  return <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} {profile.name}</span><span>Software engineering · Jabalpur, India</span><a href="#top">Back to top <ArrowUp size={15} /></a></div></footer>;
}
