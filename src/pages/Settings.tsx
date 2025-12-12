import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { 
  User, 
  Building2, 
  CreditCard, 
  Bell, 
  Palette,
  Save,
  Camera
} from "lucide-react";
import { Link } from "react-router-dom";

const Settings = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'company' | 'subscription' | 'notifications'>('profile');
  
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [company, setCompany] = useState({
    name: user?.company?.name || 'Minha Ótica',
    cnpj: user?.company?.cnpj || '',
    address: user?.company?.address || '',
    logo: user?.company?.logo || '',
  });

  const [notifications, setNotifications] = useState({
    email: true,
    whatsapp: false,
    sms: false,
    appointmentReminders: true,
    marketingEmails: false,
  });

  const handleSaveProfile = () => {
    updateUser({ name: profile.name, email: profile.email });
    toast.success('Perfil atualizado com sucesso!');
  };

  const handleSaveCompany = () => {
    updateUser({ 
      company: {
        name: company.name,
        cnpj: company.cnpj,
        address: company.address,
        logo: company.logo,
      }
    });
    toast.success('Dados da empresa atualizados!');
  };

  const tabs = [
    { id: 'profile', label: 'Perfil', icon: User },
    { id: 'company', label: 'Empresa', icon: Building2 },
    { id: 'subscription', label: 'Assinatura', icon: CreditCard },
    { id: 'notifications', label: 'Notificações', icon: Bell },
  ];

  return (
    <DashboardLayout title="Configurações">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="glass-card p-2 lg:sticky lg:top-24">
            <nav className="flex lg:flex-col gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all w-full text-left ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="glass-card p-6 animate-fade-in">
              <h3 className="text-lg font-semibold font-display text-foreground mb-6">Informações Pessoais</h3>
              
              {/* Avatar */}
              <div className="flex items-center gap-6 mb-8">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-3xl font-bold text-primary-foreground">
                      {profile.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center hover:bg-secondary/80 transition-colors">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{profile.name}</p>
                  <p className="text-sm text-muted-foreground">{profile.email}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome completo</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    placeholder="(00) 00000-0000"
                    className="input-field"
                  />
                </div>
              </div>

              <hr className="my-6 border-border" />

              <h4 className="font-semibold text-foreground mb-4">Alterar Senha</h4>
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Senha atual</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={profile.currentPassword}
                    onChange={(e) => setProfile({ ...profile, currentPassword: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">Nova senha</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={profile.newPassword}
                    onChange={(e) => setProfile({ ...profile, newPassword: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmar senha</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={profile.confirmPassword}
                    onChange={(e) => setProfile({ ...profile, confirmPassword: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <Button onClick={handleSaveProfile}>
                <Save className="w-4 h-4" />
                Salvar Alterações
              </Button>
            </div>
          )}

          {/* Company Tab */}
          {activeTab === 'company' && (
            <div className="glass-card p-6 animate-fade-in">
              <h3 className="text-lg font-semibold font-display text-foreground mb-6">Dados da Ótica</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Nome da Ótica</Label>
                  <Input
                    id="companyName"
                    value={company.name}
                    onChange={(e) => setCompany({ ...company, name: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cnpj">CNPJ</Label>
                  <Input
                    id="cnpj"
                    value={company.cnpj}
                    onChange={(e) => setCompany({ ...company, cnpj: e.target.value })}
                    placeholder="00.000.000/0000-00"
                    className="input-field"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="companyAddress">Endereço</Label>
                  <Input
                    id="companyAddress"
                    value={company.address}
                    onChange={(e) => setCompany({ ...company, address: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="logo">URL do Logo</Label>
                  <Input
                    id="logo"
                    value={company.logo}
                    onChange={(e) => setCompany({ ...company, logo: e.target.value })}
                    placeholder="https://..."
                    className="input-field"
                  />
                </div>
              </div>

              <Button onClick={handleSaveCompany}>
                <Save className="w-4 h-4" />
                Salvar Dados da Empresa
              </Button>
            </div>
          )}

          {/* Subscription Tab */}
          {activeTab === 'subscription' && (
            <div className="glass-card p-6 animate-fade-in">
              <h3 className="text-lg font-semibold font-display text-foreground mb-6">Sua Assinatura</h3>
              
              <div className="p-6 rounded-xl border-2 border-primary bg-primary/5 mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Plano atual</p>
                    <p className="text-2xl font-bold text-foreground capitalize">
                      {user?.subscription.plan || 'Teste Gratuito'}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    user?.subscription.status === 'active' 
                      ? 'bg-green-100 text-green-700'
                      : user?.subscription.status === 'trial'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {user?.subscription.status === 'active' ? 'Ativo' : 
                     user?.subscription.status === 'trial' ? 'Período de Teste' : 'Inativo'}
                  </span>
                </div>
                
                {user?.subscription.expiresAt && (
                  <p className="text-sm text-muted-foreground">
                    {user?.subscription.status === 'trial' ? 'Teste expira em:' : 'Próxima cobrança:'}{' '}
                    {new Date(user.subscription.expiresAt).toLocaleDateString('pt-BR')}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/subscription">
                  <Button>Alterar Plano</Button>
                </Link>
                <Button variant="outline" className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground">
                  Cancelar Assinatura
                </Button>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="glass-card p-6 animate-fade-in">
              <h3 className="text-lg font-semibold font-display text-foreground mb-6">Preferências de Notificação</h3>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl border-2 border-border">
                  <div>
                    <p className="font-medium text-foreground">Notificações por Email</p>
                    <p className="text-sm text-muted-foreground">Receba atualizações importantes por email</p>
                  </div>
                  <Switch
                    checked={notifications.email}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl border-2 border-border">
                  <div>
                    <p className="font-medium text-foreground">Notificações WhatsApp</p>
                    <p className="text-sm text-muted-foreground">Receba lembretes via WhatsApp</p>
                  </div>
                  <Switch
                    checked={notifications.whatsapp}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, whatsapp: checked })}
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl border-2 border-border">
                  <div>
                    <p className="font-medium text-foreground">Lembretes de Consultas</p>
                    <p className="text-sm text-muted-foreground">Notificações de consultas agendadas</p>
                  </div>
                  <Switch
                    checked={notifications.appointmentReminders}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, appointmentReminders: checked })}
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl border-2 border-border">
                  <div>
                    <p className="font-medium text-foreground">Emails de Marketing</p>
                    <p className="text-sm text-muted-foreground">Novidades e promoções do sistema</p>
                  </div>
                  <Switch
                    checked={notifications.marketingEmails}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, marketingEmails: checked })}
                  />
                </div>
              </div>

              <Button className="mt-6" onClick={() => toast.success('Preferências salvas!')}>
                <Save className="w-4 h-4" />
                Salvar Preferências
              </Button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
