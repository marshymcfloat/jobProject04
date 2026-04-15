const Footer = () => {
  return (
    <footer className="section-dark border-t border-offwhite/10 py-12 md:py-16">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div>
            <span className="display-heading text-offwhite text-xl mb-2 block">
              Tømrer Fjellheim
            </span>
            <span className="text-offwhite/30 text-sm">AS</span>
          </div>

          <div className="text-offwhite/50 text-sm space-y-1">
            <p>Papyrusveien 26</p>
            <p>3050 Mjøndalen, Norge</p>
            <a
              href="tel:+4792042691"
              className="block hover:text-timber transition-colors duration-300 mt-2"
            >
              +47 920 42 691
            </a>
          </div>

          <div className="text-offwhite/30 text-sm md:text-right space-y-1">
            <p>Org. nr. 929 468 090</p>
            <p>© {new Date().getFullYear()} Tømrer Fjellheim AS</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
