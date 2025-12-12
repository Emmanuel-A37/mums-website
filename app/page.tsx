import type React from "react"
import {
  Building2,
  ClipboardCheck,
  FolderKanban,
  TrendingUp,
  Warehouse,
  Gavel,
  Home,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <Image src="/aac-icon.png" alt="AAC Logo" width={40} height={40} className="h-9 w-9 md:h-10 md:w-10" />
            <span className="font-bold text-lg text-foreground hidden sm:inline">Ade Akanji & Co.</span>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <Link
              href="#services"
              className="text-sm cursor-pointer font-medium  text-muted-foreground hover:text-foreground transition-colors hidden md:inline"
            >
              Services
            </Link>
            <Link
              href="#contact"
              className="text-sm cursor-pointer  font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:inline"
            >
              Contact
            </Link>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden bg-gradient-to-b from-muted/50 via-background to-background">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,transparent_49%,rgba(180,180,180,0.1)_50%,transparent_51%,transparent_100%),linear-gradient(to_bottom,transparent_0%,transparent_49%,rgba(180,180,180,0.1)_50%,transparent_51%,transparent_100%)] bg-[length:80px_80px]" />
        <div className="container relative mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 flex flex-col items-center gap-8 md:mb-14">
              <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8 md:gap-10">
                <Image
                  src="/aac-icon.png"
                  alt="AAC Logo"
                  width={140}
                  height={140}
                  priority
                  className="h-28 w-28 sm:h-32 sm:w-32 md:h-36 md:w-36"
                />

                <div className="flex flex-col items-center sm:items-start">
                  <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight text-center sm:text-left">
                    Ade Akanji & Co.
                  </h1>
                  <div className="mt-3 rounded-sm bg-primary px-5 py-1.5 md:px-6 md:py-2">
                    <p className="font-semibold text-sm sm:text-base md:text-lg text-primary-foreground tracking-wide">
                      Estate Surveyors & Valuers
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <Image
                    src="/niesv-logo.png"
                    alt="NIESV Member"
                    width={90}
                    height={90}
                    priority
                    className="h-20 w-20 sm:h-22 sm:w-22 md:h-24 md:w-24"
                  />
                  <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Member</span>
                </div>
              </div>
            </div>


            <div className="text-center">
              <p className="mb-5 text-lg font-medium text-foreground/80 md:text-xl">
                Professional Estate Surveying & Valuation Services
              </p>
              <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
                Providing comprehensive property solutions across Lagos and beyond. With decades of professional
                experience, we deliver accurate valuations, expert management, and trusted advisory services.
              </p>
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
                <Link href="#contact">
                  <Button size="lg" className="h-12 w-full px-8 text-base font-medium sm:w-auto cursor-pointer">
                    Contact Us
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="#services">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 w-full px-8 text-base font-medium sm:w-auto bg-transparent cursor-pointer"
                  >
                    Our Services
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section id="services" className="py-16 md:py-24 lg:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-12 text-center md:mb-16">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
              What We Do
            </span>
            <h2 className="mb-4 font-serif text-3xl font-normal tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
              Our Services
            </h2>
            <p className="mx-auto max-w-xl text-base text-muted-foreground md:text-lg text-pretty">
              Comprehensive real estate solutions tailored to meet your unique property needs
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
            <ServiceCard
              icon={<TrendingUp className="h-5 w-5" />}
              title="Property Valuation"
              description="Accurate valuations for purchase, sale, insurance, taxation, and legal purposes."
            />
            <ServiceCard
              icon={<Home className="h-5 w-5" />}
              title="Property Management"
              description="End-to-end management ensuring optimal returns and asset maintenance."
            />
            <ServiceCard
              icon={<FolderKanban className="h-5 w-5" />}
              title="Project Management"
              description="Expert oversight from project inception through to successful completion."
            />
            <ServiceCard
              icon={<ClipboardCheck className="h-5 w-5" />}
              title="Feasibility Appraisals"
              description="Comprehensive financial and practical feasibility analysis for developments."
            />
            <ServiceCard
              icon={<Warehouse className="h-5 w-5" />}
              title="Facilities Management"
              description="Professional management of building operations and facility services."
            />
            <ServiceCard
              icon={<Gavel className="h-5 w-5" />}
              title="Auctioneering"
              description="Licensed services for property sales and asset liquidation."
            />
          </div>


          <Card className="mx-auto mt-8 max-w-6xl overflow-hidden border-0 bg-gradient-to-br from-primary to-primary/90 p-0 shadow-lg md:mt-10">
            <div className="flex flex-col items-start gap-4 p-6 md:flex-row md:items-center md:gap-6 md:p-8">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/20 text-primary-foreground backdrop-blur-sm">
                <Building2 className="h-7 w-7" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2 text-xl font-bold text-primary-foreground md:text-2xl">
                  Property Letting, Sales & Purchases
                </h3>
                <p className="text-sm leading-relaxed text-primary-foreground/90 md:text-base">
                  Complete brokerage services for residential, commercial and industrial properties. We connect buyers, sellers, and
                  tenants while ensuring smooth transactions and full legal compliance.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>


      <section id="contact" className="border-t bg-muted/40 py-16 md:py-24 lg:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center md:mb-16">
              <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
                Get In Touch
              </span>
              <h2 className="mb-4 font-serif text-3xl font-normal tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
                Contact Us
              </h2>
              <p className="mx-auto max-w-xl text-base text-muted-foreground md:text-lg text-pretty">
                Ready to discuss your property needs? Our experienced team is here to help.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="overflow-hidden border-0 bg-card p-0 shadow-md">
                <div className="border-b bg-primary/5 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">Office Address</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-base leading-relaxed text-muted-foreground">
                    2nd Floor, Suite Co5, Riggs Plaza
                    <br />
                    Plot 24 Isheri Road, Omole B/Stop
                    <br />
                    Lagos, Nigeria
                  </p>
                </div>
              </Card>

              <Card className="overflow-hidden border-0 bg-card p-0 shadow-md">
                <div className="border-b bg-primary/5 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Phone className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">Get In Touch</h3>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    <a
                      href="tel:08033293333"
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted"
                    >
                      <Phone className="h-5 w-5 text-primary" />
                      <span className="text-base font-medium text-foreground">080-3329-3333</span>
                    </a>
                    <a
                      href="tel:08128463714"
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted"
                    >
                      <Phone className="h-5 w-5 text-primary" />
                      <span className="text-base font-medium text-foreground">081-2846-3714</span>
                    </a>
                    <a
                      href="mailto:adeakanjiandco@yahoo.com"
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted"
                    >
                      <Mail className="h-5 w-5 text-primary" />
                      <span className="text-base font-medium text-foreground">adeakanjiandco@yahoo.com</span>
                    </a>
                    <a
                      href="mailto:ayakanji@yahoo.com"
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted"
                    >
                      <Mail className="h-5 w-5 text-primary" />
                      <span className="text-base font-medium text-foreground">ayakanji@yahoo.com</span>
                    </a>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>


      <footer className="border-t bg-card py-10 md:py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-3">
              <Image src="/aac-icon.png" alt="AAC Logo" width={36} height={36} className="h-9 w-9" />
              <span className="font-bold text-lg text-foreground">Ade Akanji & Co.</span>
            </div>
            <div className="flex items-center gap-2">
              <Image src="/niesv-logo.png" alt="NIESV" width={24} height={24} className="h-6 w-6" />
              <p className="text-sm text-muted-foreground">
                Certified Member of the Nigerian Institution of Estate Surveyors and Valuers
              </p>
            </div>
            <div className="h-px w-full max-w-xs bg-border" />
            <p className="text-center text-sm text-muted-foreground">
              © {new Date().getFullYear()} Ade Akanji & Co. Estate Surveyors & Valuers. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card className="group relative overflow-hidden border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-primary/40">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="relative">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110">
          {icon}
        </div>
        <h3 className="mb-2 text-lg font-bold text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </Card>
  )
}
