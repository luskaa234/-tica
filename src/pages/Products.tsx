import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Package,
  AlertTriangle,
  X,
} from "lucide-react";

// ====================================
// 🔥 LocalStorage – salvar e carregar
// ====================================
const loadProducts = () => {
  const saved = localStorage.getItem("products");
  return saved ? JSON.parse(saved) : [];
};

const saveProducts = (data: any[]) => {
  localStorage.setItem("products", JSON.stringify(data));
};

export default function Products() {
  // ====================================
  // ESTADOS
  // ====================================
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [editingProduct, setEditingProduct] = useState<any | null>(null);

  // FORM DE CRIAÇÃO / EDIÇÃO
  const [form, setForm] = useState({
    name: "",
    brand: "",
    category: "",
    price: "",
    cost: "",
    stock: "",
    minStock: "",
  });

  // ====================================
  // CARREGAR AO INICIAR
  // ====================================
  useEffect(() => {
    const data = loadProducts();
    setProducts(data);
  }, []);

  // ====================================
  // HANDLER DOS INPUTS
  // ====================================
  function handleChange(e: any) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // ====================================
  // CRIAR PRODUTO
  // ====================================
  function createProduct() {
    if (!form.name || !form.price || !form.stock) {
      alert("Preencha os campos obrigatórios!");
      return;
    }

    const newProd = {
      id: Date.now(),
      ...form,
      price: Number(form.price),
      cost: Number(form.cost || 0),
      stock: Number(form.stock),
      minStock: Number(form.minStock || 0),
    };

    const updated = [...products, newProd];
    setProducts(updated);
    saveProducts(updated);

    setForm({
      name: "",
      brand: "",
      category: "",
      price: "",
      cost: "",
      stock: "",
      minStock: "",
    });

    setShowCreateModal(false);
  }

  // ====================================
  // EXCLUIR
  // ====================================
  function deleteProduct(id: number) {
    if (!confirm("Tem certeza que deseja excluir este produto?")) return;

    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    saveProducts(updated);
  }

  // ====================================
  // ABRIR EDITAR
  // ====================================
  function openEdit(product: any) {
    setEditingProduct(product);
    setForm(product);
    setShowEditModal(true);
  }

  // ====================================
  // SALVAR EDIÇÃO
  // ====================================
  function saveEdit() {
    const updated = products.map((p) =>
      p.id === editingProduct.id
        ? {
            ...p,
            ...form,
            price: Number(form.price),
            cost: Number(form.cost),
            stock: Number(form.stock),
            minStock: Number(form.minStock),
          }
        : p
    );

    setProducts(updated);
    saveProducts(updated);

    setShowEditModal(false);
    setEditingProduct(null);
  }

  // ====================================
  // FILTROS
  // ====================================
  const filteredProducts = products.filter((product) => {
    const matchSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.brand?.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === "all" || product.category === category;

    return matchSearch && matchCategory;
  });

  const categories = ["all", ...new Set(products.map((p: any) => p.category))];

  // ====================================
  // STATS
  // ====================================
  const totalStock = products.reduce((sum: any, p: any) => sum + p.stock, 0);
  const lowStockCount = products.filter((p: any) => p.stock <= p.minStock).length;
  const totalValue = products.reduce(
    (sum: any, p: any) => sum + p.price * p.stock,
    0
  );

  return (
    <DashboardLayout title="Produtos">
      {/* ======================================
            HEADER
      ======================================= */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Buscar produtos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 input-field"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-11 px-4 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all" ? "Todas categorias" : cat}
              </option>
            ))}
          </select>
        </div>

        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4" />
          Novo Produto
        </Button>
      </div>

      {/* ======================================
            STATS
      ======================================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-primary">{products.length}</p>
          <p className="text-sm text-muted-foreground">Total de Produtos</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-secondary">{totalStock}</p>
          <p className="text-sm text-muted-foreground">Itens em Estoque</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-yellow-600">{lowStockCount}</p>
          <p className="text-sm text-muted-foreground">Estoque Baixo</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-green-600">
            R$ {(totalValue / 1000).toFixed(1)}k
          </p>
          <p className="text-sm text-muted-foreground">Valor em Estoque</p>
        </div>
      </div>

      {/* ======================================
            LISTAGEM
      ======================================= */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="glass-card-hover p-6">

            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Package className="w-6 h-6 text-primary" />
              </div>

              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" onClick={() => openEdit(product)}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive"
                  onClick={() => deleteProduct(product.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{product.brand}</p>

            <div className="space-y-2 mb-4">
              <ItemRow label="Categoria" value={product.category} badge />
              <ItemRow label="Preço" value={`R$ ${product.price.toFixed(2)}`} green />
              <ItemRow label="Custo" value={`R$ ${product.cost.toFixed(2)}`} />
              <ItemRow
                label="Margem"
                value={`${Math.round(((product.price - product.cost) / product.price) * 100)}%`}
                blue
              />
            </div>

            <StockBar stock={product.stock} min={product.minStock} />
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="glass-card p-12 text-center">
          <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Nenhum produto encontrado</p>
          <Button onClick={() => setShowCreateModal(true)} className="mt-4">
            <Plus className="w-4 h-4" />
            Cadastrar Produto
          </Button>
        </div>
      )}

      {/* ======================================
            MODAL — CRIAR
      ======================================= */}
      {showCreateModal && (
        <Modal title="Novo Produto" onClose={() => setShowCreateModal(false)}>
          <ProductForm form={form} handleChange={handleChange} onSubmit={createProduct} />
        </Modal>
      )}

      {/* ======================================
            MODAL — EDITAR
      ======================================= */}
      {showEditModal && (
        <Modal title="Editar Produto" onClose={() => setShowEditModal(false)}>
          <ProductForm form={form} handleChange={handleChange} onSubmit={saveEdit} />
        </Modal>
      )}
    </DashboardLayout>
  );
}

/* ===========================================
   COMPONENTES AUXILIARES
=========================================== */

function ItemRow({ label, value, badge, green, blue }: any) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span
        className={
          badge
            ? "px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs"
            : green
            ? "font-semibold text-green-600"
            : blue
            ? "text-primary font-medium"
            : "text-foreground"
        }
      >
        {value}
      </span>
    </div>
  );
}

function StockBar({ stock, min }: any) {
  return (
    <div className="pt-4 border-t border-border">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {stock <= min && <AlertTriangle className="w-4 h-4 text-yellow-600" />}
          <span className={`font-semibold ${stock <= min ? "text-yellow-600" : "text-foreground"}`}>
            {stock} unidades
          </span>
        </div>

        <span className="text-xs text-muted-foreground">Mín: {min}</span>
      </div>

      <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${
            stock <= min ? "bg-yellow-500" : "bg-primary"
          }`}
          style={{ width: `${Math.min((stock / (min * 3)) * 100, 100)}%` }}
        />
      </div>
    </div>
  );
}

function Modal({ title, children, onClose }: any) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="glass-card w-[95%] max-w-md p-6 rounded-2xl relative animate-scale-in">
        <button
          className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-display font-semibold mb-4">{title}</h2>

        {children}
      </div>
    </div>
  );
}

function ProductForm({ form, handleChange, onSubmit }: any) {
  return (
    <div className="space-y-3">
      <Input name="name" placeholder="Nome do produto" value={form.name} onChange={handleChange} />
      <Input name="brand" placeholder="Marca" value={form.brand} onChange={handleChange} />
      <Input name="category" placeholder="Categoria" value={form.category} onChange={handleChange} />
      <Input name="price" type="number" placeholder="Preço" value={form.price} onChange={handleChange} />
      <Input name="cost" type="number" placeholder="Custo" value={form.cost} onChange={handleChange} />
      <Input name="stock" type="number" placeholder="Estoque" value={form.stock} onChange={handleChange} />
      <Input name="minStock" type="number" placeholder="Estoque mínimo" value={form.minStock} onChange={handleChange} />

      <Button className="w-full mt-4" onClick={onSubmit}>
        Salvar
      </Button>
    </div>
  );
}