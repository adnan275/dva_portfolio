import { Mail } from 'lucide-react';
import { LinkedinIcon as Linkedin, GithubIcon as Github } from './Icons';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-black text-white border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Let's talk data.</h2>
        <p className="text-lg text-ink-muted max-w-2xl mx-auto mb-12 text-balance">
          Currently seeking internship opportunities where I can apply my analytical skills to solve real-world business challenges.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <a 
            href="mailto:adnan.rizvi2004@gmail.com" 
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-lg font-medium hover:bg-gray-200 transition-colors w-full sm:w-auto justify-center"
          >
            <Mail size={20} />
            Email Me
          </a>
          <a 
            href="https://www.linkedin.com/in/adnan-rizvi-o1/" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-white/10 text-white rounded-lg font-medium hover:bg-white/5 transition-colors w-full sm:w-auto justify-center"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>
          <a 
            href="https://github.com/adnan275" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-white/10 text-white rounded-lg font-medium hover:bg-white/5 transition-colors w-full sm:w-auto justify-center"
          >
            <Github size={20} />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
