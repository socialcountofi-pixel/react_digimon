import { useEffect, useState } from "react";

/* ===== TIPOS ===== */

interface DigimonListItem {
  id: number;
  name: string;
  image: string;
}

interface DigimonDetail {
  id: number;
  name: string;
  xAntibody: boolean;
  images: { href: string }[];
  levels: { level: string }[];
  types: { type: string }[];
  attributes: { attribute: string }[];
  fields: { field: string }[];
  releaseDate: string;
  descriptions: { description: string }[];
  skills: { skill: string; description: string }[];
  priorEvolutions: any[];
  nextEvolutions: any[];
}

/* ===== APP ===== */

function App() {
  const [list, setList] = useState<DigimonListItem[]>([]);
  const [selected, setSelected] = useState<DigimonDetail | null>(null);
  const [loading, setLoading] = useState(true);

  /* ===== FETCH LISTADO ===== */
  useEffect(() => {
    fetch("https://digi-api.com/api/v1/digimon")
      .then(res => res.json())
      .then(data => {
        setList(data.content);
        setLoading(false);
      });
  }, []);

  /* ===== FETCH DETALLE ===== */
  const loadDetail = async (id: number) => {
    const res = await fetch(`https://digi-api.com/api/v1/digimon/${id}`);
    const data = await res.json();
    setSelected(data);
  };

  if (loading) return <h1>Cargando...</h1>;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Digimon API (REAL)</h1>

      {/* ===== LISTADO ===== */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {list.map(d => (
          <div
            key={d.id}
            onClick={() => loadDetail(d.id)}
            style={{
              width: "150px",
              border: "1px solid #ccc",
              padding: "1rem",
              cursor: "pointer",
              textAlign: "center"
            }}
          >
            <img src={d.image} alt={d.name} width={120} />
            <div><strong>{d.name}</strong></div>
            <div>ID: {d.id}</div>
          </div>
        ))}
      </div>

      {/* ===== MODAL DETALLE ===== */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: "#fff",
              padding: "2rem",
              maxWidth: "800px",
              maxHeight: "90vh",
              overflow: "auto"
            }}
          >
            <h2>{selected.name}</h2>
            <p><b>ID:</b> {selected.id}</p>
            <p><b>xAntibody:</b> {String(selected.xAntibody)}</p>
            <p><b>Release:</b> {selected.releaseDate}</p>

            <h3>Images</h3>
            {selected.images.map((i, idx) => (
              <img key={idx} src={i.href} width={120} />
            ))}

            <h3>Levels</h3>
            {selected.levels.map(l => <div>{l.level}</div>)}

            <h3>Types</h3>
            {selected.types.map(t => <div>{t.type}</div>)}

            <h3>Attributes</h3>
            {selected.attributes.map(a => <div>{a.attribute}</div>)}

            <h3>Fields</h3>
            {selected.fields.map(f => <div>{f.field}</div>)}

            <h3>Descriptions</h3>
            {selected.descriptions.map((d, i) => (
              <p key={i}>{d.description}</p>
            ))}

            <h3>Skills</h3>
            {selected.skills.map((s, i) => (
              <div key={i}>
                <b>{s.skill}</b>: {s.description}
              </div>
            ))}

           {/* ===== Evoluciones ===== */}
<h3>Prior Evolutions</h3>
{selected.priorEvolutions.length > 0 ? (
  <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
    {selected.priorEvolutions.map((evo: any) => (
      <div
        key={evo.id}
        style={{
          border: "1px solid #ccc",
          padding: "0.5rem",
          textAlign: "center",
          width: "150px",
        }}
      >
        <img src={evo.image} alt={evo.digimon} width={100} />
        <div><b>{evo.digimon}</b></div>
        <div>ID: {evo.id}</div>
        <div>{evo.condition || "Sin condición"}</div>
        <a href={evo.url} target="_blank" rel="noopener noreferrer">Ver detalle</a>
      </div>
    ))}
  </div>
) : (
  <p>Ninguna prior evolution</p>
)}

<h3>Next Evolutions</h3>
{selected.nextEvolutions.length > 0 ? (
  <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
    {selected.nextEvolutions.map((evo: any) => (
      <div
        key={evo.id}
        style={{
          border: "1px solid #ccc",
          padding: "0.5rem",
          textAlign: "center",
          width: "150px",
        }}
      >
        <img src={evo.image} alt={evo.digimon} width={100} />
        <div><b>{evo.digimon}</b></div>
        <div>ID: {evo.id}</div>
        <div>{evo.condition || "Sin condición"}</div>
        <a href={evo.url} target="_blank" rel="noopener noreferrer">Ver detalle</a>
      </div>
    ))}
  </div>
) : (
  <p>Ninguna next evolution</p>
)}


            <button onClick={() => setSelected(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
