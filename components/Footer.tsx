export default function Footer() {
  return (
    <footer className="border-t border-divider">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-serif text-xl text-ivory">scenora</span>
        <p className="text-[13px] font-medium text-muted">
          © 2026 Scenora — a quiet place for every kind of cinema.
        </p>
      </div>
    </footer>
  );
}
