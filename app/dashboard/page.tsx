"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"

export default function Dashboard() {
  const [cars, setCars] = useState<any[]>([])
  const [appointments, setAppointments] = useState<any[]>([])

  async function load() {
    const { data: carsData } = await supabase.from("cars").select("*")
    const { data: rdvData } = await supabase.from("appointments").select("*")

    setCars(carsData || [])
    setAppointments(rdvData || [])
  }

  useEffect(() => {
    load()
  }, [])

  const contact = cars.filter(c => c.status === "contact").length
  const rdv = cars.filter(c => c.status === "rdv").length
  const depot = cars.filter(c => c.status === "depose").length

  // 📈 DATA GRAPHE SIMPLE
  const data = [
    { name: "Contact", value: contact },
    { name: "RDV", value: rdv },
    { name: "Dépôt", value: depot }
  ]

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>📊 Dashboard Pro</h1>

      {/* KPI */}
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>📞 Contacts</h3>
          <p style={styles.number}>{contact}</p>
        </div>

        <div style={styles.card}>
          <h3>📅 RDV</h3>
          <p style={styles.number}>{rdv}</p>
        </div>

        <div style={styles.card}>
          <h3>🚗 Déposés</h3>
          <p style={styles.number}>{depot}</p>
        </div>
      </div>

      {/* GRAPHE */}
      <div style={styles.chartBox}>
        <h2>📈 Activité</h2>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#3b82f6" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* CALENDRIER SIMPLE */}
      <div style={styles.calendar}>
        <h2>📅 Rendez-vous</h2>

        {appointments.length === 0 && (
          <p>Aucun rendez-vous</p>
        )}

        {appointments.map((a) => (
          <div key={a.id} style={styles.rdvCard}>
            <b>{a.name}</b>
            <div>{a.date} - {a.time}</div>
            <div>{a.phone}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles: any = {
  page: {
    padding: 30,
    background: "linear-gradient(135deg,#0f172a,#111827)",
    minHeight: "100vh",
    color: "white"
  },

  title: {
    fontSize: 32,
    fontWeight: 800,
    marginBottom: 20
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 15,
    marginBottom: 20
  },

  card: {
    background: "#1e293b",
    padding: 20,
    borderRadius: 15
  },

  number: {
    fontSize: 30,
    fontWeight: 800
  },

  chartBox: {
    background: "#0f172a",
    padding: 20,
    borderRadius: 15,
    border: "1px solid #334155",
    marginBottom: 20
  },

  calendar: {
    background: "#1e293b",
    padding: 20,
    borderRadius: 15
  },

  rdvCard: {
    padding: 10,
    borderBottom: "1px solid #334155"
  }
}