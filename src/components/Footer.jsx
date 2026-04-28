const Footer = () => {
  return (
    <footer className="bg-black text-ink border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-sans font-semibold text-xl tracking-tight text-accent-500">
          Adnan Rizvi
        </div>
        <p className="text-ink-muted text-sm">
          © {new Date().getFullYear()} Adnan Rizvi. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
