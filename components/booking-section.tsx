import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone } from "lucide-react"

export function BookingSection() {
  return (
    <section id="booking" className="border-b bg-muted/30 py-12 md:py-20">
      <div className="mx-auto max-w-3xl px-4">
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            <Card>
              <CardContent className="p-4 sm:p-6">
                <h3 className="mb-3 font-serif text-xl font-semibold sm:mb-4 sm:text-2xl">Order a Pick-up</h3>
                <p className="mb-4 text-xs leading-relaxed text-muted-foreground sm:mb-6 sm:text-sm">
                  Order your favorite Thai dishes online for quick and convenient pick-up.
                </p>
                <Button asChild className="w-full" size="default">
                  <a href="https://order.star-of-siam.co.uk" target="_blank" rel="noopener noreferrer">
                    Order Online
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 sm:p-6">
                <h3 className="mb-3 font-serif text-xl font-semibold sm:mb-4 sm:text-2xl">Book a Table</h3>
                <p className="mb-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Looking for a place to host birthday celebrations or tour group of people going around the lake
                  district. We are able to accommodate large groups no problem. Give us a call if you have any questions
                  or enquiries.
                </p>
                <div className="space-y-2 sm:space-y-3">
                  <Button asChild className="w-full" size="default">
                    <a href="tel:07823673738">
                      <Phone className="mr-2 h-4 w-4" />
                      07823673738
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full bg-transparent" size="default">
                    <a href="https://web.dojo.app/create_booking/vendor/egAxKvUZGUi3GFFEersIqV0R7PhEvbFkUr0l-_I145A_restaurant" target="_blank" rel="noopener noreferrer">
                      Book Online
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
      </div>
    </section>
  )
}
