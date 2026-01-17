import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, Cpu, Settings, Wrench, Loader2, Instagram, Youtube, Send } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Cpu className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight">ATHINA PC</h1>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <a href="#tweaks" className="text-sm font-medium hover:text-primary transition-colors">
                PC Tweaks
              </a>
              <a href="#tools" className="text-sm font-medium hover:text-primary transition-colors">
                Tools
              </a>
              <a href="#downloads" className="text-sm font-medium hover:text-primary transition-colors">
                Downloads
              </a>
              <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
                Contact
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="https://www.tiktok.com/@athinax9?_r=1&_t=ZS-939JOL0eGHI"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/d_tt1_1"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com/@d_tt1?si=UeimyflecCAcpBb_"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="https://t.me/lraqLive"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Send className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-primary font-medium">تطبيق من العراق 🇮🇶</span>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
            تويكات احترافية
            <br />
            <span className="text-primary">لتسريع جهازك</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground text-pretty max-w-2xl mx-auto leading-relaxed">
            مكتبة شاملة لأفضل التويكات والأدوات لتحسين أداء الكمبيوتر وتسريع الويندوز
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button size="lg" className="text-lg h-12 px-8">
              <Download className="mr-2 h-5 w-5" />
              تصفح التويكات
            </Button>
            <Button size="lg" variant="outline" className="text-lg h-12 px-8 bg-transparent">
              شاهد الشرح
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Tweaks - Coming Soon */}
      <section id="tweaks" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Featured Tweaks</h3>
          <p className="text-muted-foreground text-lg">أفضل التويكات المميزة قريباً</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="border-border/40 bg-card/50 backdrop-blur">
              <CardContent className="p-6">
                <div className="flex items-center justify-center h-48 rounded-lg bg-muted/50 mb-4">
                  <div className="text-center space-y-3">
                    <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
                    <p className="text-sm text-muted-foreground font-medium">قريباً...</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-6 bg-muted/50 rounded animate-pulse"></div>
                  <div className="h-4 bg-muted/50 rounded w-3/4 animate-pulse"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Tools & Downloads */}
      <section id="downloads" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">الأدوات والتحميلات</h3>
          <p className="text-muted-foreground text-lg">جميع الأدوات اللازمة لتحسين جهازك</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            {
              icon: Cpu,
              title: "تويك تسريع الأداء",
              description: "تويك بسيط وفعال لتحسين سرعة الجهاز وتقليل استهلاك الموارد",
              tag: "#ATHINA_PC",
            },
            {
              icon: Settings,
              title: "إعدادات الويندوز",
              description: "أفضل الإعدادات لتحسين أداء ويندوز وتقليل التأخير",
              tag: "#ATHINA_PC",
            },
            {
              icon: Wrench,
              title: "أدوات الصيانة",
              description: "مجموعة كاملة من أدوات صيانة وتنظيف النظام",
              tag: "#ATHINA_PC",
            },
          ].map((item, i) => (
            <Card
              key={i}
              className="border-border/40 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              <CardContent className="p-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-muted-foreground leading-relaxed text-sm">{item.description}</p>
                </div>

                <div className="pt-2">
                  <Button disabled className="w-full" variant="secondary">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    جاري التحضير...
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-2">{item.tag}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="border-border/40 bg-card/50 backdrop-blur max-w-4xl mx-auto">
          <CardContent className="p-8 md:p-12 text-center space-y-6">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Cpu className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold">عن ATHINA PC</h3>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              منصة عراقية متخصصة في نشر تويكات وأدوات تحسين أداء الكمبيوتر. نوفر لك أفضل الحلول لتسريع جهازك وتحسين
              تجربة استخدامك للويندوز بطرق احترافية ومجربة.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h3 className="text-3xl md:text-4xl font-bold">تابعنا</h3>
          <p className="text-lg text-muted-foreground">للحصول على آخر التحديثات والتويكات الجديدة</p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button size="lg" variant="outline" asChild>
              <a
                href="https://www.tiktok.com/@athinax9?_r=1&_t=ZS-939JOL0eGHI"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
                TikTok
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://instagram.com/d_tt1_1" target="_blank" rel="noopener noreferrer">
                <Instagram className="mr-2 h-5 w-5" />
                Instagram
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://youtube.com/@d_tt1?si=UeimyflecCAcpBb_" target="_blank" rel="noopener noreferrer">
                <Youtube className="mr-2 h-5 w-5" />
                YouTube
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://t.me/lraqLive" target="_blank" rel="noopener noreferrer">
                <Send className="mr-2 h-5 w-5" />
                Telegram
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2026 ATHINA PC. جميع الحقوق محفوظة</p>
            <p className="flex items-center gap-2">
              <span className="text-primary">   العراق</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
