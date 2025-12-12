import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { mockClients } from "@/data/mockData";
import { Client, TREATMENTS, LENS_TYPES, MATERIALS, FRAME_FORMATS } from "@/types";
import { toast } from "sonner";
import { Save, ArrowLeft, User, FileText, Eye as EyeIcon } from "lucide-react";

const ClientForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [activeTab, setActiveTab] = useState<'dados' | 'receituario'>('dados');
  const [formData, setFormData] = useState<Partial<Client>>({
    name: '',
    cpf: '',
    birthDate: '',
    phone: '',
    email: '',
    address: '',
    photo: '',
    prescription: {
      odSpherical: '',
      odCylindrical: '',
      odAxis: '',
      osSpherical: '',
      osCylindrical: '',
      osAxis: '',
      addition: '',
      height: '',
      dnpOd: '',
      dnpOs: '',
      lensType: '',
      material: '',
      frameFormat: '',
      treatments: [],
      problem: '',
      observations: '',
    },
  });

  useEffect(() => {
    if (isEditing) {
      const client = mockClients.find(c => c.id === id);
      if (client) {
        setFormData(client);
      }
    }
  }, [id, isEditing]);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePrescriptionChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      prescription: {
        ...prev.prescription!,
        [field]: value,
      },
    }));
  };

  const handleTreatmentToggle = (treatment: string) => {
    const current = formData.prescription?.treatments || [];
    const updated = current.includes(treatment)
      ? current.filter(t => t !== treatment)
      : [...current, treatment];
    handlePrescriptionChange('treatments', updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(isEditing ? 'Cliente atualizado com sucesso!' : 'Cliente cadastrado com sucesso!');
    navigate('/clients');
  };

  return (
    <DashboardLayout title={isEditing ? "Editar Cliente" : "Novo Cliente"}>
      <form onSubmit={handleSubmit}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button type="button" variant="ghost" onClick={() => navigate('/clients')}>
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
          <Button type="submit">
            <Save className="w-4 h-4" />
            Salvar Cliente
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <Button
            type="button"
            variant={activeTab === 'dados' ? 'default' : 'outline'}
            onClick={() => setActiveTab('dados')}
          >
            <User className="w-4 h-4" />
            Dados Pessoais
          </Button>
          <Button
            type="button"
            variant={activeTab === 'receituario' ? 'default' : 'outline'}
            onClick={() => setActiveTab('receituario')}
          >
            <FileText className="w-4 h-4" />
            Receituário
          </Button>
        </div>

        {/* Dados Pessoais */}
        {activeTab === 'dados' && (
          <div className="glass-card p-6 animate-fade-in">
            <h3 className="text-lg font-semibold font-display text-foreground mb-6">Informações do Cliente</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nome Completo *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cpf">CPF *</Label>
                <Input
                  id="cpf"
                  value={formData.cpf}
                  onChange={(e) => handleChange('cpf', e.target.value)}
                  placeholder="000.000.000-00"
                  className="input-field"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="birthDate">Data de Nascimento</Label>
                <Input
                  id="birthDate"
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => handleChange('birthDate', e.target.value)}
                  className="input-field"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Telefone *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="(00) 00000-0000"
                  className="input-field"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="input-field"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="photo">URL da Foto</Label>
                <Input
                  id="photo"
                  value={formData.photo}
                  onChange={(e) => handleChange('photo', e.target.value)}
                  placeholder="https://..."
                  className="input-field"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">Endereço</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  className="input-field"
                />
              </div>
            </div>
          </div>
        )}

        {/* Receituário */}
        {activeTab === 'receituario' && (
          <div className="space-y-6 animate-fade-in">
            {/* Prescrição OD/OE */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold font-display text-foreground mb-6 flex items-center gap-2">
                <EyeIcon className="w-5 h-5" />
                Prescrição Óptica
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-2 font-semibold text-foreground">Olho</th>
                      <th className="text-center p-2 font-semibold text-foreground">Esférico</th>
                      <th className="text-center p-2 font-semibold text-foreground">Cilíndrico</th>
                      <th className="text-center p-2 font-semibold text-foreground">Eixo</th>
                      <th className="text-center p-2 font-semibold text-foreground">DNP</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border">
                      <td className="p-2 font-medium text-primary">OD (Direito)</td>
                      <td className="p-2">
                        <Input
                          value={formData.prescription?.odSpherical}
                          onChange={(e) => handlePrescriptionChange('odSpherical', e.target.value)}
                          placeholder="-0.00"
                          className="input-field text-center"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          value={formData.prescription?.odCylindrical}
                          onChange={(e) => handlePrescriptionChange('odCylindrical', e.target.value)}
                          placeholder="-0.00"
                          className="input-field text-center"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          value={formData.prescription?.odAxis}
                          onChange={(e) => handlePrescriptionChange('odAxis', e.target.value)}
                          placeholder="0°"
                          className="input-field text-center"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          value={formData.prescription?.dnpOd}
                          onChange={(e) => handlePrescriptionChange('dnpOd', e.target.value)}
                          placeholder="00"
                          className="input-field text-center"
                        />
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium text-secondary">OE (Esquerdo)</td>
                      <td className="p-2">
                        <Input
                          value={formData.prescription?.osSpherical}
                          onChange={(e) => handlePrescriptionChange('osSpherical', e.target.value)}
                          placeholder="-0.00"
                          className="input-field text-center"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          value={formData.prescription?.osCylindrical}
                          onChange={(e) => handlePrescriptionChange('osCylindrical', e.target.value)}
                          placeholder="-0.00"
                          className="input-field text-center"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          value={formData.prescription?.osAxis}
                          onChange={(e) => handlePrescriptionChange('osAxis', e.target.value)}
                          placeholder="0°"
                          className="input-field text-center"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          value={formData.prescription?.dnpOs}
                          onChange={(e) => handlePrescriptionChange('dnpOs', e.target.value)}
                          placeholder="00"
                          className="input-field text-center"
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="addition">Adição</Label>
                  <Input
                    id="addition"
                    value={formData.prescription?.addition}
                    onChange={(e) => handlePrescriptionChange('addition', e.target.value)}
                    placeholder="+0.00"
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">Altura</Label>
                  <Input
                    id="height"
                    value={formData.prescription?.height}
                    onChange={(e) => handlePrescriptionChange('height', e.target.value)}
                    placeholder="00 mm"
                    className="input-field"
                  />
                </div>
              </div>
            </div>

            {/* Lentes e Armação */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold font-display text-foreground mb-6">Lentes e Armação</h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>Tipo de Lente</Label>
                  <select
                    value={formData.prescription?.lensType}
                    onChange={(e) => handlePrescriptionChange('lensType', e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    <option value="">Selecione...</option>
                    {LENS_TYPES.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Material</Label>
                  <select
                    value={formData.prescription?.material}
                    onChange={(e) => handlePrescriptionChange('material', e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    <option value="">Selecione...</option>
                    {MATERIALS.map(material => (
                      <option key={material} value={material}>{material}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Formato da Armação</Label>
                  <select
                    value={formData.prescription?.frameFormat}
                    onChange={(e) => handlePrescriptionChange('frameFormat', e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    <option value="">Selecione...</option>
                    {FRAME_FORMATS.map(format => (
                      <option key={format} value={format}>{format}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Tratamentos */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold font-display text-foreground mb-6">Tratamentos</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {TREATMENTS.map(treatment => (
                  <label
                    key={treatment}
                    className="flex items-center gap-3 p-3 rounded-xl border-2 border-border hover:border-primary/50 cursor-pointer transition-colors"
                  >
                    <Checkbox
                      checked={formData.prescription?.treatments?.includes(treatment)}
                      onCheckedChange={() => handleTreatmentToggle(treatment)}
                    />
                    <span className="text-sm text-foreground">{treatment}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Observações */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold font-display text-foreground mb-6">Informações Adicionais</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="problem">Problema Corrigido</Label>
                  <Input
                    id="problem"
                    value={formData.prescription?.problem}
                    onChange={(e) => handlePrescriptionChange('problem', e.target.value)}
                    placeholder="Ex: Miopia, Astigmatismo..."
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="observations">Observações</Label>
                  <Textarea
                    id="observations"
                    value={formData.prescription?.observations}
                    onChange={(e) => handlePrescriptionChange('observations', e.target.value)}
                    placeholder="Observações adicionais..."
                    className="input-field min-h-[100px]"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </form>
    </DashboardLayout>
  );
};

export default ClientForm;
