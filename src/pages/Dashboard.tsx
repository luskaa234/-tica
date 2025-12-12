import DashboardLayout from "@/components/layout/DashboardLayout";
import { 
  Users, 
  DollarSign, 
  Calendar, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Eye
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { mockSalesData, mockAppointmentsChart, mockTransactions, mockClients } from "@/data/mockData";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const Dashboard = () => {
  const stats = [
    { 
      title: "Total de Clientes", 
      value: "127", 
      change: "+12%", 
      trend: "up",
      icon: Users,
      color: "bg-primary"
    },
    { 
      title: "Vendas do Mês", 
      value: "R$ 35.280", 
      change: "+23%", 
      trend: "up",
      icon: DollarSign,
      color: "bg-secondary"
    },
    { 
      title: "A Receber", 
      value: "R$ 8.450", 
      change: "-5%", 
      trend: "down",
      icon: TrendingUp,
      color: "bg-blue-light"
    },
    { 
      title: "Consultas Hoje", 
      value: "8", 
      change: "+2", 
      trend: "up",
      icon: Calendar,
      color: "bg-primary"
    },
  ];

  const quickActions = [
    { label: "Novo Cliente", path: "/clients/new", icon: Users },
    { label: "Agendar Consulta", path: "/appointments", icon: Calendar },
    { label: "Lançar Venda", path: "/financial", icon: DollarSign },
    { label: "Ver Relatórios", path: "/reports", icon: Eye },
  ];

  const recentActivities = [
    { type: "client", text: "Maria Silva - Nova cliente cadastrada", time: "Há 5 minutos" },
    { type: "sale", text: "Venda de R$ 850,00 - João Pedro", time: "Há 30 minutos" },
    { type: "appointment", text: "Consulta confirmada - Ana Mendes", time: "Há 1 hora" },
    { type: "sale", text: "Venda de R$ 1.200,00 - Carlos Lima", time: "Há 2 horas" },
  ];

  return (
    <DashboardLayout title="Dashboard">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                stat.trend === 'up' ? 'text-green-600' : 'text-destructive'
              }`}>
                {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {stat.change}
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="glass-card p-6 mb-8">
        <h3 className="text-lg font-semibold font-display text-foreground mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link key={index} to={action.path}>
              <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2">
                <action.icon className="w-5 h-5" />
                <span className="text-sm">{action.label}</span>
              </Button>
            </Link>
          ))}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="text-lg font-semibold font-display text-foreground mb-4">Vendas x Meta</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockSalesData}>
                <defs>
                  <linearGradient id="colorVendas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(224, 76%, 33%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(224, 76%, 33%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" stroke="hsl(220, 9%, 46%)" fontSize={12} />
                <YAxis stroke="hsl(220, 9%, 46%)" fontSize={12} tickFormatter={(value) => `R$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(0, 0%, 100%)', 
                    border: '1px solid hsl(220, 13%, 91%)',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`R$ ${value.toLocaleString()}`, '']}
                />
                <Area 
                  type="monotone" 
                  dataKey="vendas" 
                  stroke="hsl(224, 76%, 33%)" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorVendas)" 
                  name="Vendas"
                />
                <Area 
                  type="monotone" 
                  dataKey="meta" 
                  stroke="hsl(217, 91%, 60%)" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fill="transparent" 
                  name="Meta"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Appointments Chart */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold font-display text-foreground mb-4">Consultas por Tipo</h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockAppointmentsChart}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {mockAppointmentsChart.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {mockAppointmentsChart.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
                <span className="font-medium text-foreground">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity & Transactions */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold font-display text-foreground mb-4">Atividades Recentes</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'client' ? 'bg-primary' : 
                  activity.type === 'sale' ? 'bg-green-500' : 'bg-secondary'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-foreground">{activity.text}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold font-display text-foreground">Últimas Transações</h3>
            <Link to="/financial">
              <Button variant="ghost" size="sm">Ver todas</Button>
            </Link>
          </div>
          <div className="space-y-4">
            {mockTransactions.slice(0, 4).map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between pb-4 border-b border-border last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    <DollarSign className={`w-5 h-5 ${
                      transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{transaction.description}</p>
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
                <span className={`font-semibold ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'}R$ {transaction.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
