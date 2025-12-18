import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, BarChart3, Smartphone } from 'lucide-react';
import { PricingSection } from '@/components/PricingSection';

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-emerald-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Agro Gestión</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <Link href="#features" className="text-sm font-medium text-slate-600 hover:text-emerald-600">
              Características
            </Link>
            <Link href="#benefits" className="text-sm font-medium text-slate-600 hover:text-emerald-600">
              Beneficios
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-slate-600 hover:text-emerald-600">
              Planes
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-700 hover:text-emerald-600"
            >
              Iniciar Sesión
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
            >
              Comenzar Gratis
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
              <div className="space-y-8">
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
                  La revolución digital <br />
                  <span className="text-emerald-600">para tu campo</span>
                </h1>
                <p className="text-lg text-slate-600 md:text-xl max-w-[600px]">
                  Centraliza la gestión operativa, controla tu stock ganadero y simplifica la trazabilidad.
                  Todo lo que necesitas para administrar tu establecimiento en un solo lugar.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/register"
                    className="inline-flex h-12 items-center justify-center rounded-full bg-emerald-600 px-8 text-base font-medium text-white shadow transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-700"
                  >
                    Probar Demo Gratis
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-8 text-base font-medium text-slate-900 shadow-sm transition-colors hover:bg-slate-50 hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950"
                  >
                    Ya tengo cuenta
                  </Link>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Sin tarjeta de crédito</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Setup instantáneo</span>
                  </div>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
                <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-900 shadow-2xl ring-1 ring-slate-900/10">
                  {/* Placeholder for a dashboard screenshot */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-slate-400">
                    <div className="text-center p-8">
                      <BarChart3 className="h-16 w-16 mx-auto mb-4 text-emerald-500 opacity-50" />
                      <p className="font-medium">Panel de Control Inteligente</p>
                      <p className="text-sm mt-2 opacity-70">Visualización en tiempo real de tu stock y movimientos</p>
                    </div>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-12 -right-12 h-64 w-64 rounded-full bg-emerald-600/10 blur-3xl" />
                <div className="absolute -bottom-12 -left-12 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Todo lo que necesitas para crecer
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Herramientas diseñadas específicamente para la gestión agropecuaria moderna.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition-all hover:shadow-lg hover:-translate-y-1">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-900">Trazabilidad Total</h3>
                <p className="text-slate-600">
                  Seguimiento detallado de cada animal desde el nacimiento hasta la venta. Historial sanitario y de movimientos.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition-all hover:shadow-lg hover:-translate-y-1">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-900">Gestión de Stock</h3>
                <p className="text-slate-600">
                  Control de inventario en tiempo real. Categorización automática y reportes de existencias por establecimiento.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition-all hover:shadow-lg hover:-translate-y-1">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                  <Smartphone className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-900">Movimientos Digitales</h3>
                <p className="text-slate-600">
                  Generación y gestión de DTEs y guías de traslado de forma digital. Simplifica la burocracia.
                </p>
              </div>
            </div>
          </div>
        </section>

        <PricingSection />

        {/* CTA Section */}
        <section className="py-20 bg-emerald-900 text-white">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              ¿Listo para modernizar tu campo?
            </h2>
            <p className="text-emerald-100 text-lg mb-10 max-w-2xl mx-auto">
              Únete a cientos de productores que ya están optimizando su gestión con Agro Gestión Campo.
            </p>
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-base font-bold text-emerald-900 shadow hover:bg-emerald-50 transition-colors"
            >
              Crear Cuenta Gratis
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <p className="mt-6 text-sm text-emerald-200">
              Prueba gratuita de 30 días. No requiere tarjeta de crédito.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t bg-slate-50 py-12">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-emerald-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">A</span>
            </div>
            <span className="font-bold text-slate-900">Agro Gestión</span>
          </div>
          <p className="text-sm text-slate-500">
            © 2024 Agro Gestión Campo. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-slate-500 hover:text-emerald-600">Términos</Link>
            <Link href="#" className="text-sm text-slate-500 hover:text-emerald-600">Privacidad</Link>
            <Link href="#" className="text-sm text-slate-500 hover:text-emerald-600">Contacto</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
