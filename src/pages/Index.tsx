import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Eye, 
  Users, 
  FileText, 
  BarChart3, 
  Bell, 
  Calendar,
  CheckCircle,
  Star,
  ArrowRight,
  ChevronDown,
  Sparkles,
  Shield,
  Zap,
  Clock
} from "lucide-react";

const Index = () => {
  const benefits = [
    { icon: Users, title: "Gestão de Clientes", description: "Cadastro completo com receituário digital e histórico" },
    { icon: FileText, title: "Receituário Digital", description: "Prescrições detalhadas com todos os parâmetros ópticos" },
    { icon: BarChart3, title: "Dashboard Inteligente", description: "Visualize métricas e indicadores em tempo real" },
    { icon: Bell, title: "Notificações WhatsApp", description: "Lembretes automáticos para seus clientes" },
    { icon: Calendar, title: "Agenda de Consultas", description: "Controle total de agendamentos e retornos" },
    { icon: Shield, title: "Relatórios Avançados", description: "Exporte dados em PDF, Excel e CSV" },
  ];

  const plans = [
    {
      name: "Mensal",
      price: "R$ 149",
      period: "/mês",
      features: [
        "Clientes ilimitados",
        "Receituário completo",
        "Dashboard analytics",
        "Agenda de consultas",
        "Controle financeiro",
        "Suporte por email",
      ],
      popular: false,
    },
    {
      name: "Anual",
      price: "R$ 99",
      period: "/mês",
      originalPrice: "R$ 149",
      features: [
        "Tudo do plano mensal",
        "2 meses grátis",
        "Notificações WhatsApp",
        "Relatórios avançados",
        "Suporte prioritário",
        "API de integração",
      ],
      popular: true,
    },
  ];

  const testimonials = [
    {
      name: "Dr. Roberto Mendes",
      role: "Ótica Visual Premium - SP",
      content: "O sistema revolucionou nossa gestão. Reduzimos erros de prescrição em 95% e aumentamos a produtividade da equipe.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    },
    {
      name: "Dra. Carla Santos",
      role: "Rede Óticas Luz - RJ",
      content: "Gerenciamos 5 lojas com facilidade. Os relatórios são essenciais para nossa tomada de decisão.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    {
      name: "Lucas Ferreira",
      role: "Ótica Centro - MG",
      content: "Atendimento impecável e sistema intuitivo. Meus funcionários aprenderam a usar em minutos.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
  ];

  const faqs = [
    { question: "Posso testar antes de assinar?", answer: "Sim! Oferecemos 7 dias de teste grátis com todas as funcionalidades." },
    { question: "Preciso instalar algo no computador?", answer: "Não! O sistema é 100% online e funciona em qualquer navegador." },
    { question: "Meus dados estão seguros?", answer: "Absolutamente. Utilizamos criptografia de ponta e backups diários." },
    { question: "Posso cancelar a qualquer momento?", answer: "Sim, sem multas ou taxas. Cancele quando quiser." },
    { question: "O sistema funciona no celular?", answer: "Sim! Interface responsiva adaptada para smartphones e tablets." },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Eye className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold font-display text-foreground">ÓticaERP</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#beneficios" className="text-muted-foreground hover:text-foreground transition-colors">Benefícios</a>
            <a href="#precos" className="text-muted-foreground hover:text-foreground transition-colors">Preços</a>
            <a href="#depoimentos" className="text-muted-foreground hover:text-foreground transition-colors">Depoimentos</a>
            <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost">Entrar</Button>
            </Link>
            <Link to="/subscription">
              <Button>Assinar Agora</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-card/20 backdrop-blur-sm border border-card/30 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-sm text-card font-medium">Novo: Notificações via WhatsApp integradas</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display text-card mb-6 leading-tight">
              O Melhor ERP para
              <span className="block text-secondary">Óticas do Brasil</span>
            </h1>
            
            <p className="text-lg md:text-xl text-card/80 mb-10 max-w-2xl mx-auto">
              Gerencie clientes, receituários, estoque e finanças em um único sistema. 
              Aumente sua produtividade e encante seus clientes.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register">
                <Button size="xl" variant="hero">
                  <Zap className="w-5 h-5" />
                  Testar Grátis por 7 Dias
                </Button>
              </Link>
              <Link to="/subscription">
                <Button size="xl" variant="hero-outline">
                  Ver Planos e Preços
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>

            <div className="flex items-center justify-center gap-8 mt-10 text-card/70">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-secondary" />
                <span className="text-sm">Sem cartão de crédito</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-secondary" />
                <span className="text-sm">Cancele quando quiser</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-secondary" />
                <span className="text-sm">Suporte 24/7</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-card/50" />
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
              Tudo que sua ótica precisa
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Funcionalidades completas para transformar a gestão do seu negócio
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="glass-card-hover p-6"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold font-display text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
              Para quem é o ÓticaERP?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { title: "Óticas Pequenas", description: "Comece a organizar seu negócio com ferramentas profissionais", icon: "🏪" },
              { title: "Redes de Óticas", description: "Gerencie múltiplas lojas com dashboard centralizado", icon: "🏢" },
              { title: "Autônomos", description: "Controle total de clientes e receituários na palma da mão", icon: "👤" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold font-display text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="precos" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
              Planos que cabem no seu bolso
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Escolha o plano ideal para o tamanho do seu negócio
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <div 
                key={index}
                className={`glass-card p-8 relative ${plan.popular ? 'border-2 border-primary ring-4 ring-primary/20' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Mais Popular
                  </div>
                )}
                
                <h3 className="text-2xl font-bold font-display text-foreground mb-2">{plan.name}</h3>
                
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                  {plan.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through ml-2">{plan.originalPrice}</span>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/subscription" className="block">
                  <Button className="w-full" size="lg" variant={plan.popular ? "default" : "outline"}>
                    Assinar Agora
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
              O que nossos clientes dizem
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="glass-card p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-foreground mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
              Perguntas Frequentes
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="glass-card group">
                <summary className="p-6 cursor-pointer flex items-center justify-between font-semibold text-foreground">
                  {faq.question}
                  <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-6 pb-6 text-muted-foreground">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-primary-foreground mb-4">
            Pronto para transformar sua ótica?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Comece seu teste grátis de 7 dias e descubra como o ÓticaERP pode revolucionar sua gestão.
          </p>
          <Link to="/register">
            <Button size="xl" variant="hero">
              Começar Teste Grátis
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <Eye className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold font-display text-background">ÓticaERP</span>
              </div>
              <p className="text-background/60">
                O sistema completo para gestão de óticas.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-background mb-4">Produto</h4>
              <ul className="space-y-2 text-background/60">
                <li><a href="#beneficios" className="hover:text-background transition-colors">Funcionalidades</a></li>
                <li><a href="#precos" className="hover:text-background transition-colors">Preços</a></li>
                <li><Link to="/register" className="hover:text-background transition-colors">Teste Grátis</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-background mb-4">Suporte</h4>
              <ul className="space-y-2 text-background/60">
                <li><a href="#faq" className="hover:text-background transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Contato</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-background mb-4">Legal</h4>
              <ul className="space-y-2 text-background/60">
                <li><a href="#" className="hover:text-background transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Privacidade</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/10 pt-8 text-center text-background/60">
            <p>© 2024 ÓticaERP. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
