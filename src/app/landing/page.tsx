import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Wallet, PieChart, Smartphone, FileText } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-4 py-20 text-center bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
            Controle suas finanças de <span className="text-blue-600">forma simples e visual</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Diga adeus às planilhas complexas e anotações dispersas. Organize suas receitas e despesas em um único lugar e tome decisões financeiras melhores.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8">Começar Agora</Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="text-lg px-8">Entrar</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold text-slate-900">Tudo o que você precisa</h2>
            <p className="text-slate-600">Recursos pensados para facilitar sua gestão financeira diária</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Wallet className="w-6 h-6 text-blue-600" />}
              title="Gestão de Gastos"
              description="Registre cada centavo que entra e sai com facilidade e rapidez."
            />
            <FeatureCard
              icon={<PieChart className="w-6 h-6 text-blue-600" />}
              title="Dashboard Visual"
              description="Visualize onde você gasta mais com gráficos intuitivos de categorias."
            />
            <FeatureCard
              icon={<Smartphone className="w-6 h-6 text-blue-600" />}
              title="100% Responsivo"
              description="Acesse seus dados de qualquer lugar, seja no celular, tablet ou computador."
            />
            <FeatureCard
              icon={<FileText className="w-6 h-6 text-blue-600" />}
              title="Exportação CSV"
              description="Exporte seus dados filtrados para planilhas sempre que precisar de relatórios."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t bg-slate-50 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Finanças Pessoais App. Todos os direitos reservados.</p>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="border-none shadow-none bg-slate-50 hover:bg-slate-100 transition-colors">
      <CardHeader>
        <div className="mb-2">{icon}</div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-slate-600 text-sm leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  )
}
