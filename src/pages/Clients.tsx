import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { mockClients } from "@/data/mockData";
import { 
  Plus, 
  Search, 
  Eye, 
  Edit, 
  Trash2, 
  Download,
  FileSpreadsheet,
  FileText,
  FileJson,
  Phone,
  Mail
} from "lucide-react";
import { Client } from "@/types";

const Clients = () => {
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [search, setSearch] = useState("");
  const [showExportMenu, setShowExportMenu] = useState(false);

  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(search.toLowerCase()) ||
    client.cpf.includes(search) ||
    client.email.toLowerCase().includes(search.toLowerCase()) ||
    client.phone.includes(search)
  );

  const highlightMatch = (text: string, query: string) => {
    if (!query) return text;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, index) => 
      part.toLowerCase() === query.toLowerCase() 
        ? <mark key={index} className="bg-secondary/30 text-foreground px-0.5 rounded">{part}</mark>
        : part
    );
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este cliente?')) {
      setClients(clients.filter(c => c.id !== id));
    }
  };

  const exportToCSV = () => {
    const headers = ['Nome', 'CPF', 'Telefone', 'Email', 'Endereço'];
    const data = filteredClients.map(c => [c.name, c.cpf, c.phone, c.email, c.address]);
    const csv = [headers, ...data].map(row => row.join(',')).join('\n');
    downloadFile(csv, 'clientes.csv', 'text/csv');
  };

  const exportToJSON = () => {
    const json = JSON.stringify(filteredClients, null, 2);
    downloadFile(json, 'clientes.json', 'application/json');
  };

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardLayout title="Clientes">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome, CPF, email ou telefone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 input-field"
          />
        </div>
        
        <div className="flex items-center gap-3">
          {/* Export Menu */}
          <div className="relative">
            <Button 
              variant="outline" 
              onClick={() => setShowExportMenu(!showExportMenu)}
            >
              <Download className="w-4 h-4" />
              Exportar
            </Button>
            
            {showExportMenu && (
              <div className="absolute right-0 mt-2 w-48 glass-card py-2 z-10 animate-scale-in">
                <button
                  onClick={() => { exportToCSV(); setShowExportMenu(false); }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  Exportar CSV
                </button>
                <button
                  onClick={() => { exportToJSON(); setShowExportMenu(false); }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted"
                >
                  <FileJson className="w-4 h-4" />
                  Exportar JSON
                </button>
                <button
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted"
                >
                  <FileText className="w-4 h-4" />
                  Exportar PDF
                </button>
              </div>
            )}
          </div>

          <Link to="/clients/new">
            <Button>
              <Plus className="w-4 h-4" />
              Novo Cliente
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-primary">{clients.length}</p>
          <p className="text-sm text-muted-foreground">Total de Clientes</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-secondary">{filteredClients.length}</p>
          <p className="text-sm text-muted-foreground">Resultados</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-green-600">12</p>
          <p className="text-sm text-muted-foreground">Novos este mês</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">85%</p>
          <p className="text-sm text-muted-foreground">Taxa de Retorno</p>
        </div>
      </div>

      {/* Clients Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left p-4 font-semibold text-foreground">Cliente</th>
                <th className="text-left p-4 font-semibold text-foreground hidden md:table-cell">CPF</th>
                <th className="text-left p-4 font-semibold text-foreground hidden lg:table-cell">Contato</th>
                <th className="text-left p-4 font-semibold text-foreground hidden xl:table-cell">Cadastro</th>
                <th className="text-right p-4 font-semibold text-foreground">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client) => (
                <tr key={client.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {client.photo ? (
                        <img 
                          src={client.photo} 
                          alt={client.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                          <span className="text-sm font-semibold text-primary-foreground">
                            {client.name.charAt(0)}
                          </span>
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-foreground">
                          {highlightMatch(client.name, search)}
                        </p>
                        <p className="text-sm text-muted-foreground md:hidden">
                          {highlightMatch(client.cpf, search)}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    <span className="text-foreground">
                      {highlightMatch(client.cpf, search)}
                    </span>
                  </td>
                  <td className="p-4 hidden lg:table-cell">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span className="text-foreground">{highlightMatch(client.phone, search)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span className="text-foreground">{highlightMatch(client.email, search)}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 hidden xl:table-cell">
                    <span className="text-muted-foreground">{client.createdAt}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/clients/${client.id}`}>
                        <Button variant="ghost" size="icon" title="Visualizar">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Link to={`/clients/${client.id}`}>
                        <Button variant="ghost" size="icon" title="Editar">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        title="Excluir"
                        onClick={() => handleDelete(client.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredClients.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-muted-foreground">Nenhum cliente encontrado</p>
            <Link to="/clients/new">
              <Button className="mt-4">
                <Plus className="w-4 h-4" />
                Cadastrar Primeiro Cliente
              </Button>
            </Link>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Clients;
