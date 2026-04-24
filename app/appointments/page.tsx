"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

export default function Page() {
  const [appointments, setAppointments] = useState<any[]>([])

  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    address: "57 avenue Carnot, 69250 Neuville-sur-Saône"
  })

  const addresses = [
    "57 avenue Carnot, 69250 Neuville-sur-Saône",
    "72 allée Jean Jacques Rousseau, 38300 Bourgoin"
  ]

  async function load() {
    const { data } = await supabase
      .from("appointments")
      .select("*")
      .order("date", { ascending: true })

    setAppointments(data || [])
  }

  useEffect(() => {
    load()
  }, [])

  async function add() {
    await supabase.from("appointments").insert([
      {
        name: form.name,
        phone: form.phone,
        date: form.date,
        time: form.time,
        address: form.address
      }
    ])

    setForm({
      name: "",
      phone: "",
      date: "",
      time: "",
      address: addresses[0]
    })

    load()
  }

  useEffect(() => {
    // récup URL params CRM → pré-remplissage
    const params = new URLSearchParams(window.location.search)

    const name = params.get("name")
    const phone = params.get("phone")

    if (name || phone) {
      setForm((f) => ({
        ...f,
        name: name || "",
        phone: phone || ""
      }))
    }
  }, [])

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>📅 Rendez-vous</h1>

      {/* FORM */}
      <div style={styles.form}>
        <input
          placeholder="Nom client"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={styles.input}
        />

        <input
          placeholder="Téléphone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          style={styles.input}
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          style={styles.input}
        />

        <input
          type="time"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
          style={styles.input}
        />

        <select
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          style={styles.input}
        >
          {addresses.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>

        <button onClick={add} style={styles.btn}>
          Créer RDV
        </button>
      </div>

      {/* LIST */}
      <div style={styles.list}>
        {appointments.map((a) => (
          <div key={a.id} style={styles.card}>
            <b>{a.name}</b>
            <div>{a.phone}</div>
            <div>{a.date} - {a.time}</div>
            <div>{a.address}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles: any = {
  page: {
    padding: 30,
    background: "#0f172a",
    minHeight: "100vh",
    color: "white"
  },

  title: {
    fontSize: 30,
    fontWeight: 800,
    marginBottom: 20
  },

  form: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    marginBottom: 20
  },

  input: {
    padding: 12,
    borderRadius: 10,
    border: "1px solid #334155",
    background: "#1e293b",
    color: "white"
  },

  btn: {
    padding: "12px 16px",
    background: "#3b82f6",
    border: "none",
    borderRadius: 10,
    color: "white",
    fontWeight: 700
  },

  list: {
    display: "grid",
    gap: 10
  },

  card: {
    background: "#1e293b",
    padding: 12,
    borderRadius: 10
  }
}