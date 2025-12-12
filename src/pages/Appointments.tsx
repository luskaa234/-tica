import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockAppointments, mockClients } from "@/data/mockData";
import { Appointment, Client } from "@/types";
import {
  Plus,
  Calendar as CalendarIcon,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Pencil,
  Trash2,
} from "lucide-react";

// ==========================================================
// 🔄 Carregar do LocalStorage
// ==========================================================
const loadAppointments = (): Appointment[] => {
  const data = localStorage.getItem("appointments");
  return data ? JSON.parse(data) : mockAppointments;
};

// ==========================================================
// 💾 Salvar
// ==========================================================
const saveAppointments = (list: Appointment[]) => {
  localStorage.setItem("appointments", JSON.stringify(list));
};

export default function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  // FORM STATE
  const [form, setForm] = useState<Appointment>({
    id: "",
    clientId: "",
    clientName: "",
    date: "",
    time: "",
    type: "",
    status: "pending",
    notes: "",
  });

  // CLIENT LIST
  const [clients] = useState<Client[]>(mockClients);

  const timeSlots = [
    "08:00", "08:30", "09:00", "09:30",
    "10:00", "10:30", "11:00", "11:30",
    "14:00", "14:30", "15:00", "15:30",
    "16:00", "16:30", "17:00", "17:30"
  ];

  // ==========================================================
  // LOAD ON INIT
  // ==========================================================
  useEffect(() => {
    setAppointments(loadAppointments());
  }, []);

  // ==========================================================
  // FORM CHANGE
  // ==========================================================
  function handleChange(e: any) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleClientSelect(e: any) {
    const id = e.target.value;
    const client = clients.find((c) => c.id === id);

    setForm({
      ...form,
      clientId: id,
      clientName: client?.name || "",
    });
  }

  // ==========================================================
  // Save Appointment
  // ==========================================================
  function save() {
    if (!form.clientId || !form.date || !form.time || !form.type) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    let updated: Appointment[];

    if (editId) {
      updated = appointments.map((a) =>
        a.id === editId ? { ...form, id: editId } : a
      );
    } else {
      updated = [...appointments, { ...form, id: Date.now().toString() }];
    }

    setAppointments(updated);
    saveAppointments(updated);

    setShowModal(false);
    setEditId(null);

    setForm({
      id: "",
      clientId: "",
      clientName: "",
      date: "",
      time: "",
      type: "",
      status: "pending",
      notes: "",
    });
  }

  // ==========================================================
  // EDIT
  // ==========================================================
  function edit(apt: Appointment) {
    setEditId(apt.id);
    setForm(apt);
    setShowModal(true);
  }

  // ==========================================================
  // DELETE
  // ==========================================================
  function remove(id: string) {
    if (!confirm("Deseja realmente remover esta consulta?")) return;

    const updated = appointments.filter((a) => a.id !== id);

    setAppointments(updated);
    saveAppointments(updated);
  }

  // ==========================================================
  // FILTERED LIST
  // ==========================================================
  const filteredAppointments = appointments.filter(
    (a) => a.date === selectedDate
  );

  const getStatusColor = (status: Appointment["status"]) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-700 border-green-300";
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-300";
    }
  };

  const getStatusIcon = (status: Appointment["status"]) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "pending":
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case "cancelled":
        return <XCircle className="w-4 h-4 text-red-600" />;
    }
  };

  // =====================================================================
  // UI
  // =====================================================================
  return (
    <DashboardLayout title="Consultas">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <Input
          type="date"
          className="input-field w-auto"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />

        <Button onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4 mr-1" />
          Nova Consulta
        </Button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-primary">
            {filteredAppointments.length}
          </p>
          <p className="text-sm text-muted-foreground">Consultas Hoje</p>
        </div>

        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-green-600">
            {filteredAppointments.filter((a) => a.status === "confirmed").length}
          </p>
          <p className="text-sm text-muted-foreground">Confirmadas</p>
        </div>

        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-yellow-600">
            {filteredAppointments.filter((a) => a.status === "pending").length}
          </p>
          <p className="text-sm text-muted-foreground">Pendentes</p>
        </div>

        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-red-600">
            {filteredAppointments.filter((a) => a.status === "cancelled").length}
          </p>
          <p className="text-sm text-muted-foreground">Canceladas</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* LEFT SIDE – TIME SLOTS */}
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="text-lg font-semibold font-display flex items-center gap-2 mb-4">
            <CalendarIcon className="w-5 h-5" />
            Agenda do Dia
          </h3>

          <div className="space-y-3">
            {timeSlots.map((time) => {
              const apt = appointments.find(
                (a) => a.date === selectedDate && a.time === time
              );

              return (
                <div
                  key={time}
                  className={`p-3 rounded-xl border flex items-center justify-between ${
                    apt
                      ? "border-primary/40 bg-primary/5"
                      : "border-border hover:border-primary/30"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{time}</span>
                  </div>

                  {apt ? (
                    <div className="flex-1 flex items-center justify-between ml-4">
                      <div>
                        <p className="font-semibold">{apt.clientName}</p>
                        <p className="text-sm text-muted-foreground">
                          {apt.type}
                        </p>
                      </div>

                      <div
                        className={`flex items-center gap-2 px-3 py-1 rounded-full border ${getStatusColor(
                          apt.status
                        )}`}
                      >
                        {getStatusIcon(apt.status)}
                        <span className="text-sm font-medium capitalize">
                          {apt.status}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      Horário disponível
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT SIDE – LIST OF APPOINTMENTS */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold font-display mb-4">
            Consultas de Hoje
          </h3>

          {filteredAppointments.length === 0 ? (
            <div className="text-center py-6">
              <CalendarIcon className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">Nenhuma consulta</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="p-4 rounded-xl border border-border hover:border-primary/40 transition"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{apt.clientName}</p>
                      <p className="text-sm text-muted-foreground">
                        {apt.type} — {apt.time}
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => edit(apt)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>

                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-red-500"
                        onClick={() => remove(apt.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div
                    className={`inline-flex items-center gap-2 mt-2 px-3 py-1 rounded-full border ${getStatusColor(
                      apt.status
                    )}`}
                  >
                    {getStatusIcon(apt.status)}
                    <span className="text-sm font-medium capitalize">
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ==========================================================
        MODAL
      ========================================================== */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="glass-card p-6 w-[95%] max-w-lg rounded-2xl relative">
            <h2 className="text-xl font-semibold mb-4">
              {editId ? "Editar Consulta" : "Nova Consulta"}
            </h2>

            {/* CLOSE BUTTON */}
            <button
              className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
              onClick={() => {
                setShowModal(false);
                setEditId(null);
              }}
            >
              <XCircle className="w-6 h-6" />
            </button>

            {/* FORM */}
            <div className="space-y-3">
              {/* Client Select */}
              <select
                name="clientId"
                className="input-field p-2 rounded-xl w-full"
                value={form.clientId}
                onChange={handleClientSelect}
              >
                <option value="">Selecione um cliente</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <Input
                name="type"
                placeholder="Tipo de consulta"
                value={form.type}
                onChange={handleChange}
              />

              <Input
                name="notes"
                placeholder="Observações"
                value={form.notes}
                onChange={handleChange}
              />

              <Input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
              />

              <select
                name="time"
                className="input-field p-2 rounded-xl w-full"
                value={form.time}
                onChange={handleChange}
              >
                <option value="">Horário</option>
                {timeSlots.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>

              {/* Status */}
              <select
                name="status"
                className="input-field p-2 rounded-xl"
                value={form.status}
                onChange={handleChange}
              >
                <option value="pending">Pendente</option>
                <option value="confirmed">Confirmada</option>
                <option value="cancelled">Cancelada</option>
              </select>
            </div>

            <Button className="w-full mt-4" onClick={save}>
              {editId ? "Salvar Alterações" : "Adicionar Consulta"}
            </Button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}