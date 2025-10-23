export function Footer() {
  return (
    <footer className="border-t bg-secondary py-12 text-secondary-foreground">
      <div className="container px-4">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="mb-4 font-serif text-xl font-bold">Star of Siam</h3>
              <p className="text-sm leading-relaxed opacity-90">
                Authentic Thai cuisine in the heart of Keswick, Lake District.
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">Contact</h4>
              <div className="space-y-2 text-sm opacity-90">
                <p>Main Street, Keswick</p>
                <p>Phone: 07823673738</p>
              </div>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">Hours</h4>
              <div className="space-y-2 text-sm opacity-90">
                <p>Monday - Sunday</p>
                <p>12:00 PM - 9:00 PM</p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-secondary-foreground/20 pt-8 text-center text-sm opacity-75">
            <p>&copy; {new Date().getFullYear()} Star of Siam. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
