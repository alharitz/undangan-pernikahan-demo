export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-primary/95 border-b border-on-primary/20 pt-13">
      <nav aria-label="Primary sections" className="max-w-3xl mx-auto grid grid-cols-4 text-center px-gutter-sm [&_a]:grid [&_a]:min-h-11 [&_a]:place-items-center">
        <a
          href="#home"
          className="font-label text-label-sm uppercase tracking-widest text-on-primary hover:text-accent transition-colors duration-state-change whitespace-nowrap"
        >
          HOME
        </a>
        <a
          href="#venue"
          className="font-label text-label-sm uppercase tracking-widest text-on-primary hover:text-accent transition-colors duration-state-change whitespace-nowrap"
        >
          VENUE
        </a>
        <a
          href="#gift"
          className="font-label text-label-sm uppercase tracking-widest text-on-primary hover:text-accent transition-colors duration-state-change whitespace-nowrap"
        >
          GIFT
        </a>
        <a
          href="#rsvp"
          className="font-label text-label-sm uppercase tracking-widest text-on-primary hover:text-accent transition-colors duration-state-change whitespace-nowrap"
        >
          RSVP
        </a>
      </nav>
    </header>
  );
}
