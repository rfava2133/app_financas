import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Wallet, LayoutDashboard, ListTodo, LogOut, Menu } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/transactions', label: 'Transações', icon: ListTodo },
  ]

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar for Desktop */}
      <aside className="w-64 border-r bg-white hidden md:flex flex-col">
        <div className="p-6 border-b">
          <div className="flex items-center gap-2 font-bold text-xl text-blue-600">
            <Wallet className="w-6 h-6" />
            <span>MyFinance</span>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t">
          <form action={async () => {
            'use server'
            const supabase = await createClient()
            await supabase.auth.signOut()
            redirect('/login')
          }}>
            <Button variant="ghost" className="w-full justify-start gap-3 text-slate-600 hover:text-red-600">
              <LogOut className="w-5 h-5" />
              <span>Sair</span>
            </Button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col">
        <header className="h-16 border-b bg-white flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            {/* Mobile Menu */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="w-6 h-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle className="text-left flex items-center gap-2 font-bold text-blue-600">
                      <Wallet className="w-6 h-6" />
                      <span>MyFinance</span>
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="flex flex-col gap-2 mt-6">
                    {navItems.map(item => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
                      >
                        <item.icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-auto pt-6 border-t">
                    <form action={async () => {
                      'use server'
                      const supabase = await createClient()
                      await supabase.auth.signOut()
                      redirect('/login')
                    }}>
                      <Button variant="ghost" className="w-full justify-start gap-3 text-slate-600 hover:text-red-600">
                        <LogOut className="w-5 h-5" />
                        <span>Sair</span>
                      </Button>
                    </form>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            <div className="hidden md:flex items-center gap-2 font-bold text-blue-600">
              <Wallet className="w-6 h-6" />
              <span className="text-lg">MyFinance</span>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-4">
            <span className="text-sm text-slate-500">{user.email}</span>
          </div>
        </header>
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
