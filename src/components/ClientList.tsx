import React, { useEffect, useState } from "react";

interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
}

export function ClientList() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/clients")
      .then((res) => res.json())
      .then((data) => {
        setClients(data.clients);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load clients:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading clients...</p>;

  return (
    <div>
      <h2>Clients</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #e2e8f0", textAlign: "left" }}>
            <th style={{ padding: "8px 12px" }}>Name</th>
            <th style={{ padding: "8px 12px" }}>Email</th>
            <th style={{ padding: "8px 12px" }}>Phone</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
              <td style={{ padding: "8px 12px" }}>{client.name}</td>
              <td style={{ padding: "8px 12px" }}>{client.email}</td>
              <td style={{ padding: "8px 12px" }}>{client.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
