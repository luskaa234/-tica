import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Eye, CheckCircle, CreditCard, Shield } from "lucide-react";
import { toast } from "sonner";

const Subscription = () => {
  const navigate = useNavigate();
  const { user, updateUser, isAuthenticated } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<'mensal' | 'anual'>('anual');
  const [loading, setLoading] = useState(false);

  const plans = {
    mensal: {
      name: "Mensal",
      price: 149,
      period: "mês",
      features: [
        "Clientes ilimitados",
        "Receituário completo",
        "Dashboard analytics",
        "Agenda de consultas",
        "Controle financeiro",
        "Suporte por email",
      ],
    },
    anual: {
      name: "Anual",
      price: 99,
      originalPrice: 149,
      period: "mês",
      features: [
        "Tudo do plano mensal",
        "2 meses grátis",
        "Notificações WhatsApp",
        "Relatórios avançados",
        "Suporte prioritário",
        "API de integração",
      ],
    },
  };

  const handleSubscribe = async () => {
    if (!isAuthenticated) {
      toast.info("Faça login ou crie uma conta para assinar");
      navigate("/register");
      return;
    }

    setLoading(true);
    
    // Simulated payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    updateUser({
      subscription: {
        plan: selectedPlan,
        status: 'active',
        expiresAt: new Date(Date.now() + (selectedPlan === 'anual' ? 365 : 30) * 24 * 60 * 60 * 1000).toISOString(),
      }
    });
    
    toast.success("Assinatura ativada com sucesso!");
    setLoading(false);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Eye className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold font-display text-foreground">ÓticaERP</span>
          </Link>
          
          {!isAuthenticated && (
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost">Entrar</Button>
              </Link>
              <Link to="/register">
                <Button>Criar Conta</Button>
              </Link>
            </div>
          )}
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
              Escolha seu plano
            </h1>
            <p className="text-lg text-muted-foreground">
              Selecione o plano ideal para sua ótica
            </p>
          </div>

          {/* Plan Toggle */}
          <div className="flex justify-center mb-8">
            <div className="glass-card p-1 inline-flex">
              <button
                onClick={() => setSelectedPlan('mensal')}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  selectedPlan === 'mensal' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Mensal
              </button>
              <button
                onClick={() => setSelectedPlan('anual')}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  selectedPlan === 'anual' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Anual
                <span className="ml-2 text-xs bg-secondary/20 text-secondary px-2 py-0.5 rounded-full">
                  Economia de 33%
                </span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Plan Details */}
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold font-display text-foreground mb-2">
                Plano {plans[selectedPlan].name}
              </h2>
              
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-bold text-primary">R$ {plans[selectedPlan].price}</span>
                <span className="text-muted-foreground">/{plans[selectedPlan].period}</span>
                {selectedPlan === 'anual' && (
                  <span className="text-sm text-muted-foreground line-through ml-2">
                    R$ {plans.anual.originalPrice}
                  </span>
                )}
              </div>

              {selectedPlan === 'anual' && (
                <div className="bg-primary/10 rounded-lg p-3 mb-6">
                  <p className="text-sm text-primary font-medium">
                    💰 Você economiza R$ 600/ano com o plano anual!
                  </p>
                </div>
              )}

              <ul className="space-y-4 mb-8">
                {plans[selectedPlan].features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Payment Form */}
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold font-display text-foreground mb-6">
                Finalizar Assinatura
              </h3>

              <div className="space-y-4 mb-6">
                <div className="p-4 bg-muted rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-muted-foreground">Plano {plans[selectedPlan].name}</span>
                    <span className="font-semibold text-foreground">R$ {plans[selectedPlan].price}/mês</span>
                  </div>
                  {selectedPlan === 'anual' && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Cobrança anual</span>
                      <span className="font-semibold text-foreground">R$ {plans[selectedPlan].price * 12}/ano</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="w-4 h-4" />
                  <span>Pagamento 100% seguro</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CreditCard className="w-4 h-4" />
                  <span>Cartão de crédito, débito ou PIX</span>
                </div>
              </div>

              <Button 
                className="w-full" 
                size="lg"
                onClick={handleSubscribe}
                disabled={loading}
              >
                {loading ? "Processando..." : `Assinar por R$ ${plans[selectedPlan].price}/mês`}
              </Button>

              <p className="mt-4 text-xs text-center text-muted-foreground">
                Cancele quando quiser. Sem multas ou taxas.
              </p>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold font-display text-foreground text-center mb-8">
              Comparativo de Planos
            </h3>
            
            <div className="glass-card overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-semibold text-foreground">Recurso</th>
                    <th className="text-center p-4 font-semibold text-foreground">Mensal</th>
                    <th className="text-center p-4 font-semibold text-foreground bg-primary/5">Anual</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Clientes cadastrados", mensal: "Ilimitado", anual: "Ilimitado" },
                    { feature: "Receituário digital", mensal: "✓", anual: "✓" },
                    { feature: "Dashboard analytics", mensal: "✓", anual: "✓" },
                    { feature: "Agenda de consultas", mensal: "✓", anual: "✓" },
                    { feature: "Controle financeiro", mensal: "✓", anual: "✓" },
                    { feature: "Notificações WhatsApp", mensal: "—", anual: "✓" },
                    { feature: "Relatórios avançados", mensal: "Básico", anual: "Completo" },
                    { feature: "Suporte", mensal: "Email", anual: "Prioritário" },
                    { feature: "API de integração", mensal: "—", anual: "✓" },
                  ].map((row, index) => (
                    <tr key={index} className="border-b border-border last:border-0">
                      <td className="p-4 text-foreground">{row.feature}</td>
                      <td className="p-4 text-center text-muted-foreground">{row.mensal}</td>
                      <td className="p-4 text-center text-foreground bg-primary/5 font-medium">{row.anual}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
