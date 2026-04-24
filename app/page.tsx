"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

export default function Page() {
  const [cars, setCars] = useState<any[]>([])
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const [form, setForm] = useState({
    title: "",
    phone: "",
    notes: ""
  })

  async function loadData() {
    const { data } = await supabase.from("cars").select("*")
    setCars(data || [])
  }

  useEffect(() => {
    loadData()
  }, [])

  async function addCar() {
    if (!form.title) return

    await supabase.from("cars").insert([
      {
        title: form.title,
        phone: form.phone,
        notes: form.notes,
        status: "contact"
      }
    ])

    setForm({ title: "", phone: "", notes: "" })
    loadData()
  }

  async function updateStatus(id: number, status: string) {
    await supabase.from("cars").update({ status }).eq("id", id)
    loadData()
  }

  const getColor = (status: string) => {
    switch (status) {
      case "contact": return "#38bdf8"
      case "rdv": return "#3b82f6"
      case "en_depot": return "#a78bfa"
      case "depose": return "#4ade80"
      case "relance": return "#fb923c"
      case "refuse": return "#ef4444"
      default: return "#94a3b8"
    }
  }

  const filteredCars = cars.filter((car) => {
    const matchSearch =
      car.title?.toLowerCase().includes(search.toLowerCase()) ||
      car.phone?.includes(search)

    const matchStatus =
      statusFilter === "all" || car.status === statusFilter

    return matchSearch && matchStatus
  })

  return (
    <div className={inter.className} style={styles.page}>

      <h1 style={styles.title}>🚗 CRM RN AUTOMOBILE</h1>

      {/* FORM */}
      <div style={styles.form}>
        <input
          placeholder="Voiture"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={styles.input}
        />

        <input
          placeholder="Téléphone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          style={styles.input}
        />

        <input
          placeholder="Notes"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          style={styles.input}
        />

        <button onClick={addCar} style={styles.addBtn}>
          Ajouter
        </button>
      </div>

      {/* SEARCH */}
      <input
        placeholder="🔎 Recherche..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* FILTERS */}
      <div style={styles.filters}>
        <button onClick={() => setStatusFilter("all")}>Tous</button>
        <button onClick={() => setStatusFilter("contact")}>📞 Contact</button>
        <button onClick={() => setStatusFilter("rdv")}>📅 RDV</button>
        <button onClick={() => setStatusFilter("en_depot")}>📦 Dépôt</button>
        <button onClick={() => setStatusFilter("depose")}>✅ Déposé</button>
        <button onClick={() => setStatusFilter("relance")}>🔁 Relance</button>
        <button onClick={() => setStatusFilter("refuse")}>❌ Refusé</button>
      </div>

      {/* LIST */}
      <div style={styles.grid}>
        {filteredCars.map((car) => (
          <div key={car.id} style={styles.card}>

            <div style={{ ...styles.badge, background: getColor(car.status) }}>
              {car.status}
            </div>

            <h3 style={styles.cardTitle}>{car.title}</h3>
            <p style={styles.text}>📞 {car.phone}</p>
            <p style={styles.text}>{car.notes}</p>

            {/* ACTIONS */}
            <div style={styles.actions}>

              {/* CONTACT */}
              <button
                onClick={() => updateStatus(car.id, "contact")}
                style={styles.btnSky}
              >
                Contact
              </button>

              {/* RDV */}
              <button
                onClick={() =>
                  window.location.href = `/appointments?name=${car.title}&phone=${car.phone}`
                }
                style={styles.btnBlue}
              >
                RDV
              </button>

              {/* DEPOT */}
              <button
                onClick={() => updateStatus(car.id, "en_depot")}
                style={styles.btnPurple}
              >
                Dépôt
              </button>

              {/* DEPOSE */}
              <button
                onClick={() => updateStatus(car.id, "depose")}
                style={styles.btnGreen}
              >
                Déposé
              </button>

              {/* RELANCE */}
              <button
                onClick={() => updateStatus(car.id, "relance")}
                style={styles.btnOrange}
              >
                Relance
              </button>

              {/* REFUS */}
              <button
                onClick={() => updateStatus(car.id, "refuse")}
                style={styles.btnRed}
              >
                Refusé
              </button>

            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

const styles: any = {
  page: {
    padding: 30,
    background: "linear-gradient(135deg, #0f172a, #111827)",
    minHeight: "100vh",
    color: "white"
  },

  title: {
    fontSize: 34,
    fontWeight: 800,
    marginBottom: 25,
    background: "linear-gradient(90deg, #60a5fa, #a78bfa, #34d399)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  },

  form: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    marginBottom: 20,
    padding: 15,
    background: "#1e293b",
    borderRadius: 14
  },

  input: {
    padding: 12,
    borderRadius: 10,
    border: "1px solid #334155",
    background: "#0f172a",
    color: "white"
  },

  addBtn: {
    padding: "12px 16px",
    background: "#22c55e",
    border: "none",
    borderRadius: 10,
    color: "white",
    fontWeight: 700
  },

  search: {
    width: "100%",
    padding: 12,
    marginBottom: 20,
    borderRadius: 10,
    background: "#1e293b",
    color: "white",
    border: "1px solid #334155"
  },

  filters: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    marginBottom: 20
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: 15
  },

  card: {
    background: "linear-gradient(145deg, #1e293b, #0f172a)",
    padding: 15,
    borderRadius: 16,
    border: "1px solid #334155"
  },

  badge: {
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 11,
    display: "inline-block",
    marginBottom: 10,
    color: "black",
    fontWeight: "bold"
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 700
  },

  text: {
    fontSize: 13,
    color: "#cbd5e1"
  },

  actions: {
    display: "flex",
    gap: 6,
    flexWrap: "wrap",
    marginTop: 10
  },

  btnSky: { padding: "6px 10px", background: "#38bdf8", border: "none", borderRadius: 8, color: "black" },
  btnBlue: { padding: "6px 10px", background: "#3b82f6", border: "none", borderRadius: 8, color: "white" },
  btnPurple: { padding: "6px 10px", background: "#a78bfa", border: "none", borderRadius: 8, color: "white" },
  btnGreen: { padding: "6px 10px", background: "#4ade80", border: "none", borderRadius: 8, color: "black" },
  btnOrange: { padding: "6px 10px", background: "#fb923c", border: "none", borderRadius: 8, color: "white" },
  btnRed: { padding: "6px 10px", background: "#ef4444", border: "none", borderRadius: 8, color: "white" }
}