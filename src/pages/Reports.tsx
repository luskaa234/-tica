import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  Users, 
  Calendar, 
  DollarSign, 
  Package,
  Download,
  FileSpreadsheet,
  Eye
} from "lucide-react";

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const reports = [
    {
      id: 'clients',
      title: 'Relatório de Clientes',
      description: 'Lista completa de clientes cadastrados com informações de contato',
      icon: Users,
      color: 'bg-primary',
    },
    {
      id: 'appointments',
      title: 'Relatório de Consultas',
      description: 'Histórico de consultas realizadas e agendadas',
      icon: Calendar,
      color: 'bg-secondary',
    },
    {
      id: 'financial',
      title: 'Relatório Financeiro',
      description: 'Resumo de receitas, despesas e fluxo de caixa',
      icon: DollarSign,
      color: 'bg-green-500',
    },
    {
      id: 'products',
      title: 'Relatório de Estoque',
      description: 'Inventário completo com níveis de estoque',
      icon: Package,
      color: 'bg-blue-500',
    },
  ];

  const handleExport = (format: 'pdf' | 'excel' | 'csv') => {
    // Simulated export
    alert(`Exportando relatório em formato ${format.toUpperCase()}`);
  };

  return (
    <DashboardLayout title="Relatórios">
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {reports.map((report) => (
          <div
            key={report.id}
            className={`glass-card-hover p-6 cursor-pointer ${
              selectedReport === report.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedReport(report.id)}
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl ${report.color} flex items-center justify-center`}>
                <report.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold font-display text-foreground mb-1">{report.title}</h3>
                <p className="text-sm text-muted-foreground">{report.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedReport && (
        <div className="glass-card p-6 animate-fade-in">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg font-semibold font-display text-foreground">
                {reports.find(r => r.id === selectedReport)?.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                Gerado em: {new Date().toLocaleDateString('pt-BR')}
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => handleExport('pdf')}>
                <FileText className="w-4 h-4" />
                PDF
              </Button>
              <Button variant="outline" onClick={() => handleExport('excel')}>
                <FileSpreadsheet className="w-4 h-4" />
                Excel
              </Button>
              <Button variant="outline" onClick={() => handleExport('csv')}>
                <Download className="w-4 h-4" />
                CSV
              </Button>
            </div>
          </div>

          {/* Report Preview */}
          <div className="border-2 border-border rounded-xl p-6 min-h-[400px]">
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Eye className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-foreground mb-2">Visualização do Relatório</h4>
                <p className="text-muted-foreground mb-4">
                  O relatório será gerado com os dados atuais do sistema
                </p>
                <Button>
                  <Eye className="w-4 h-4" />
                  Visualizar Relatório Completo
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="p-4 rounded-xl bg-muted text-center">
              <p className="text-2xl font-bold text-primary">127</p>
              <p className="text-xs text-muted-foreground">Registros</p>
            </div>
            <div className="p-4 rounded-xl bg-muted text-center">
              <p className="text-2xl font-bold text-secondary">30</p>
              <p className="text-xs text-muted-foreground">Dias</p>
            </div>
            <div className="p-4 rounded-xl bg-muted text-center">
              <p className="text-2xl font-bold text-green-600">+23%</p>
              <p className="text-xs text-muted-foreground">Crescimento</p>
            </div>
            <div className="p-4 rounded-xl bg-muted text-center">
              <p className="text-2xl font-bold text-foreground">PDF</p>
              <p className="text-xs text-muted-foreground">Formato</p>
            </div>
          </div>
        </div>
      )}

      {!selectedReport && (
        <div className="glass-card p-12 text-center">
          <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Selecione um Relatório</h3>
          <p className="text-muted-foreground">
            Clique em um dos cards acima para gerar e visualizar o relatório
          </p>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Reports;
