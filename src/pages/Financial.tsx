import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  Plus,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  X,
  Eye,
  Pencil,
  Printer,
} from "lucide-react";
import { mockClients } from "@/data/mockData";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* =================== LOCAL STORAGE =================== */
const loadTransactions = () => {
  const data = localStorage.getItem("transactions");
  return data ? JSON.parse(data) : [];
};

const saveTransactions = (list: any[]) =>
  localStorage.setItem("transactions", JSON.stringify(list));

/* ======================================================= */

export default function Financial() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");

  const [openNew, setOpenNew] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openView, setOpenView] = useState(false);

  const [parcelValues, setParcelValues] = useState<string[]>([]);
  const [selected, setSelected] = useState<any>(null);

  const [form, setForm] = useState({
    id: "",
    description: "",
    clientName: "",
    category: "",
    amount: "",
    date: "",
    status: "pending",
    type: "income",
    paymentMode: "avista",
    entry: "",
    installments: "",
    cardInstallments: "",
    parcels: [],
  });

  useEffect(() => {
    setTransactions(loadTransactions());
  }, []);

  const handle = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ===========================================================
     🔥 GERA PARCELAMENTO (ENTRADA + PARCELAS)
  ============================================================ */
  const generateEntryParcels = () => {
    if (!form.amount || !form.installments) return [];

    const total = Number(form.amount) - Number(form.entry || 0);
    const qtd = Number(form.installments);
    const base = total / qtd;

    return Array(qtd)
      .fill(0)
      .map(() => base.toFixed(2));
  };

  /* ===========================================================
     🔥 GERA PARCELAMENTO (CARTÃO)
  ============================================================ */
  const generateCardParcels = () => {
    if (!form.amount || !form.cardInstallments) return [];

    const qtd = Number(form.cardInstallments);
    const base = Number(form.amount) / qtd;

    return Array(qtd)
      .fill(0)
      .map(() => base.toFixed(2));
  };

  /* ===========================================================
     🔥 ADICIONAR TRANSAÇÃO
  ============================================================ */
  const addTransaction = () => {
    if (!form.description || !form.amount || !form.date) {
      toast.error("Preencha os campos obrigatórios.");
      return;
    }

    let parcels: any[] = [];

    if (form.paymentMode === "entrada") {
      parcels = generateEntryParcels();
    }

    if (form.paymentMode === "cartao") {
      parcels = generateCardParcels();
    }

    const item = {
      ...form,
      id: Date.now(),
      parcels,
    };

    const nova = [...transactions, item];
    setTransactions(nova);
    saveTransactions(nova);

    toast.success("Transação adicionada!");
    setOpenNew(false);
    resetForm();
  };

  const resetForm = () =>
    setForm({
      id: "",
      description: "",
      clientName: "",
      category: "",
      amount: "",
      date: "",
      status: "pending",
      type: "income",
      paymentMode: "avista",
      entry: "",
      installments: "",
      cardInstallments: "",
      parcels: [],
    });

  /* ===========================================================
     🔥 EXCLUIR
  ============================================================ */
  const deleteTransaction = (id: any) => {
    if (!confirm("Excluir esta transação?")) return;

    const nova = transactions.filter((t) => t.id !== id);
    setTransactions(nova);
    saveTransactions(nova);
    toast.success("Transação excluída.");
  };

  /* ===========================================================
     🔥 ATUALIZAR
  ============================================================ */
  const updateTransaction = () => {
    const nova = transactions.map((t) =>
      t.id === form.id ? { ...form } : t
    );

    setTransactions(nova);
    saveTransactions(nova);

    toast.success("Transação atualizada!");
    setOpenEdit(false);
    resetForm();
  };

  /* ===========================================================
     🔥 CÁLCULOS GERAIS
  ============================================================ */
  const filtered =
    filter === "all"
      ? transactions
      : transactions.filter((t) => t.type === filter);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  const monthlyData = [
    { month: "Jul", receitas: 22800, despesas: 15200 },
    { month: "Ago", receitas: 26500, despesas: 16800 },
    { month: "Set", receitas: 23200, despesas: 14500 },
    { month: "Out", receitas: 28900, despesas: 17200 },
    { month: "Nov", receitas: 31500, despesas: 18500 },
    { month: "Dez", receitas: 35200, despesas: 19700 },
  ];

  const printPage = () => window.print();

  /* =========================================================== */

  return (
    <DashboardLayout title="Financeiro">
      {/* ================= CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <FinancialCard
          title="Receitas"
          icon={<TrendingUp className="text-green-600" />}
          value={totalIncome}
          arrow={<ArrowUpRight className="text-green-600" />}
        />

        <FinancialCard
          title="Despesas"
          icon={<TrendingDown className="text-red-600" />}
          value={totalExpense}
          arrow={<ArrowDownRight className="text-red-600" />}
        />

        <FinancialCard
          title="Saldo Geral"
          icon={<DollarSign className="text-primary" />}
          value={balance}
          arrow={
            balance >= 0 ? (
              <ArrowUpRight className="text-green-600" />
            ) : (
              <ArrowDownRight className="text-red-600" />
            )
          }
        />
      </div>

      {/* ================= GRÁFICO ================= */}
      <div className="glass-card p-6 mb-8">
        <h3 className="font-display font-semibold mb-4">
          Desempenho dos últimos 6 meses
        </h3>

        <div className="h-[300px]">
          <ResponsiveContainer>
            <BarChart data={monthlyData}>
              <CartesianGrid stroke="#ccc" strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="receitas" fill="#16a34a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="despesas" fill="#dc2626" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= TABELA ================= */}
      <div className="glass-card p-6">
        <HeaderActions setOpenNew={setOpenNew} printPage={printPage} />

        <TransactionTable
          filtered={filtered}
          setSelected={setSelected}
          setOpenView={setOpenView}
          setForm={setForm}
          setOpenEdit={setOpenEdit}
          deleteTransaction={deleteTransaction}
        />
      </div>

      {/* ================= MODAIS ================= */}

      {/* NOVA */}
      {openNew && (
        <Modal title="Nova Transação" onClose={() => setOpenNew(false)}>
          <FormFields form={form} handle={handle} />

          {(form.paymentMode === "entrada" ||
            form.paymentMode === "cartao") && (
            <ParcelEditor
              form={form}
              parcelValues={parcelValues}
              setParcelValues={setParcelValues}
              setForm={setForm}
            />
          )}

          <Button className="w-full mt-4" onClick={addTransaction}>
            Salvar
          </Button>
        </Modal>
      )}

      {/* EDITAR */}
      {openEdit && (
        <Modal title="Editar Transação" onClose={() => setOpenEdit(false)}>
          <FormFields form={form} handle={handle} />

          {(form.paymentMode === "entrada" ||
            form.paymentMode === "cartao") && (
            <ParcelEditor
              form={form}
              parcelValues={parcelValues}
              setParcelValues={setParcelValues}
              setForm={setForm}
            />
          )}

          <Button className="w-full mt-4" onClick={updateTransaction}>
            Atualizar
          </Button>
        </Modal>
      )}

      {/* VISUALIZAR */}
      {openView && selected && (
        <Modal title="Detalhes da Transação" onClose={() => setOpenView(false)}>
          <ViewDetails selected={selected} />
        </Modal>
      )}
    </DashboardLayout>
  );
}

/* ===============================================================
   ====================== COMPONENTES ============================
   =============================================================== */

function FinancialCard({ title, icon, value, arrow }: any) {
  return (
    <div className="stat-card">
      <div className="flex justify-between mb-4">
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
          {icon}
        </div>
        {arrow}
      </div>

      <p className="text-2xl font-bold">R$ {value.toLocaleString("pt-BR")}</p>
      <span className="text-sm text-muted-foreground">{title}</span>
    </div>
  );
}

function HeaderActions({ setOpenNew, printPage }: any) {
  return (
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-lg font-display font-semibold">Transações</h3>

      <div className="flex gap-3">
        <Button variant="outline" onClick={printPage}>
          <Printer className="w-4 h-4 mr-2" />
          Imprimir
        </Button>

        <Button onClick={() => setOpenNew(true)}>
          <Plus className="w-4 h-4 mr-1" />
          Nova
        </Button>
      </div>
    </div>
  );
}

function TransactionTable({
  filtered,
  setSelected,
  setOpenView,
  setForm,
  setOpenEdit,
  deleteTransaction,
}: any) {
  return (
    <table className="w-full">
      <thead>
        <tr className="border-b border-border">
          <th className="p-3 text-left">Descrição</th>
          <th className="p-3 text-left hidden md:table-cell">Categoria</th>
          <th className="p-3 text-left hidden lg:table-cell">Data</th>
          <th className="p-3 text-right">Valor</th>
          <th className="p-3 text-right">Ações</th>
        </tr>
      </thead>

      <tbody>
        {filtered.map((t: any) => (
          <tr key={t.id} className="border-b border-border hover:bg-muted/40">
            <td className="p-3">
              <div className="font-medium">{t.description}</div>
              {t.clientName && (
                <p className="text-sm text-muted-foreground">
                  Cliente: {t.clientName}
                </p>
              )}
            </td>

            <td className="p-3 hidden md:table-cell">{t.category || "-"}</td>

            <td className="p-3 hidden lg:table-cell">{t.date}</td>

            <td
              className={`p-3 text-right font-semibold ${
                t.type === "income" ? "text-green-600" : "text-red-600"
              }`}
            >
              R$ {Number(t.amount).toLocaleString("pt-BR")}
            </td>

            <td className="p-3 flex gap-2 justify-end">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setSelected(t);
                  setOpenView(true);
                }}
              >
                <Eye className="w-4 h-4" />
              </Button>

              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setForm(t);
                  setOpenEdit(true);
                }}
              >
                <Pencil className="w-4 h-4" />
              </Button>

              <Button
                size="sm"
                variant="destructive"
                onClick={() => deleteTransaction(t.id)}
              >
                <X className="w-4 h-4" />
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ViewDetails({ selected }: any) {
  return (
    <div className="space-y-3">
      <p><b>Descrição:</b> {selected.description}</p>
      <p><b>Cliente:</b> {selected.clientName || "-"}</p>
      <p><b>Categoria:</b> {selected.category || "-"}</p>
      <p><b>Data:</b> {selected.date}</p>
      <p><b>Status:</b> {selected.status}</p>
      <p><b>Tipo:</b> {selected.type === "income" ? "Receita" : "Despesa"}</p>
      <p><b>Valor:</b> R$ {selected.amount}</p>

      {selected.parcels?.length > 0 && (
        <>
          <h4 className="font-semibold mt-4">Parcelamento</h4>
          <ul className="list-disc pl-5">
            {selected.parcels.map((p: any, i: number) => (
              <li key={i}>
                Parcela {i + 1}: R$ {p}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function ParcelEditor({ form, parcelValues, setParcelValues, setForm }: any) {
  const qtd =
    form.paymentMode === "entrada"
      ? Number(form.installments)
      : Number(form.cardInstallments);

  useEffect(() => {
    if (qtd > 0) {
      let generated: string[] = [];

      if (form.paymentMode === "entrada") {
        generated = Array(qtd)
          .fill(0)
          .map(
            () =>
              (
                (Number(form.amount) - Number(form.entry)) /
                Number(form.installments)
              ).toFixed(2)
          );
      }

      if (form.paymentMode === "cartao") {
        generated = Array(qtd)
          .fill(0)
          .map(() => (Number(form.amount) / qtd).toFixed(2));
      }

      setParcelValues(generated);
      setForm((f: any) => ({ ...f, parcels: generated }));
    }
  }, [
    form.installments,
    form.cardInstallments,
    form.amount,
    form.entry,
    form.paymentMode,
  ]);

  const changeParcel = (idx: number, value: string) => {
    const updated = [...parcelValues];
    updated[idx] = value;
    setParcelValues(updated);
    setForm((f: any) => ({ ...f, parcels: updated }));
  };

  return (
    <div className="mt-4">
      <h4 className="font-semibold mb-2">Parcelas</h4>

      <div className="max-h-48 overflow-y-auto p-2 border rounded-xl space-y-2">
        {parcelValues.map((v: string, i: number) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-24 text-sm">Parcela {i + 1}:</span>
            <Input
              value={v}
              onChange={(e) => changeParcel(i, e.target.value)}
              className="w-32"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function Modal({ children, title, onClose }: any) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="glass-card p-6 w-[95%] max-w-md rounded-xl relative">
        <button className="absolute top-3 right-3" onClick={onClose}>
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        <h2 className="text-xl font-display font-semibold mb-4">
          {title}
        </h2>

        {children}
      </div>
    </div>
  );
}

function FormFields({ form, handle }: any) {
  return (
    <div className="space-y-3">

      <Input
        name="description"
        placeholder="Descrição"
        value={form.description}
        onChange={handle}
      />

      {/* CLIENTES */}
      <select
        name="clientName"
        value={form.clientName}
        onChange={handle}
        className="input-field p-2 rounded-xl w-full"
      >
        <option value="">Selecione o cliente</option>
        {mockClients.map((c) => (
          <option key={c.id} value={c.name}>
            {c.name}
          </option>
        ))}
      </select>

      <Input
        name="category"
        placeholder="Categoria"
        value={form.category}
        onChange={handle}
      />

      <Input
        name="amount"
        placeholder="Valor total"
        type="number"
        value={form.amount}
        onChange={handle}
      />

      <Input name="date" type="date" value={form.date} onChange={handle} />

      {/* STATUS */}
      <select
        name="status"
        className="input-field p-2 rounded-xl"
        value={form.status}
        onChange={handle}
      >
        <option value="pending">Pendente</option>
        <option value="paid">Pago</option>
        <option value="late">Atrasado</option>
      </select>

      {/* TIPO */}
      <select
        name="type"
        className="input-field p-2 rounded-xl"
        value={form.type}
        onChange={handle}
      >
        <option value="income">Receita</option>
        <option value="expense">Despesa</option>
      </select>

      {/* FORMA PAGAMENTO */}
      <select
        name="paymentMode"
        className="input-field p-2 rounded-xl"
        value={form.paymentMode}
        onChange={handle}
      >
        <option value="avista">À Vista</option>
        <option value="entrada">Entrada + Parcelas</option>
        <option value="cartao">Cartão</option>
        <option value="pix">Pix</option>
      </select>

      {/* ENTRADA + PARCELAS */}
      {form.paymentMode === "entrada" && (
        <>
          <Input
            name="entry"
            placeholder="Valor da entrada"
            type="number"
            value={form.entry}
            onChange={handle}
          />

          <Input
            name="installments"
            placeholder="Quantidade de parcelas"
            type="number"
            value={form.installments}
            onChange={handle}
          />
        </>
      )}

      {/* PARCELAMENTO CARTÃO */}
      {form.paymentMode === "cartao" && (
        <Input
          name="cardInstallments"
          placeholder="Quantidade de parcelas"
          type="number"
          value={form.cardInstallments}
          onChange={handle}
        />
      )}
    </div>
  );
}