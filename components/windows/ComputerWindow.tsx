// TODO: Ajusta las specs a lo que realmente quieras mostrar.
const SPECS = [
  ["Nombre del equipo", "PIRLO"],
  ["Procesador", "Intel Core i9 Ultra"],
  ["Tarjeta gráfica", "NVIDIA GeForce RTX 5090"],
  ["Memoria RAM", "128 GB"],
];

const USED_GB = 640;
const TOTAL_GB = 2000;
const USED_PCT = Math.round((USED_GB / TOTAL_GB) * 100);

export default function ComputerWindow() {
  return (
    <div>
      <div className="text-xs">
        {SPECS.map(([label, value]) => (
          <div
            key={label}
            className="flex justify-between border-b border-[#0a1f1c]/10 py-1.5"
          >
            <span className="text-[#5a6d68]">{label}</span>
            <span className="font-semibold">{value}</span>
          </div>
        ))}
      </div>

      <h3 className="font-pixel mt-6 text-[11px] text-[#0f3a33] uppercase">
        Almacenamiento
      </h3>
      <div className="mt-3 flex items-center gap-5">
        <div
          className="h-24 w-24 shrink-0 rounded-full border-2 border-[#0a1f1c]"
          style={{
            background: `conic-gradient(#2dd4bf 0% ${USED_PCT}%, #e8e4d8 ${USED_PCT}% 100%)`,
          }}
        />
        <div className="flex flex-col gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 border border-[#0a1f1c] bg-[#2dd4bf]" />
            Usado — {USED_GB} GB
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 border border-[#0a1f1c] bg-[#e8e4d8]" />
            Libre — {(TOTAL_GB - USED_GB) / 1000} TB
          </div>
          <span className="text-[#5a6d68]">de {TOTAL_GB / 1000} TB totales</span>
        </div>
      </div>
    </div>
  );
}
