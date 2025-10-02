export default function Filters({ filters, onFilterChange }) {
  return (
    <div className="bg-skin-surface text-skin-text rounded-2xl shadow-lg p-5 mb-8 border border-skin-border">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
        <h2
          className="text-2xl font-black"
          style={{ fontFamily: "'Creepster', cursive" }}
        >
          Filtros
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-bold text-skin-muted mb-1.5">
            Estado
          </label>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange("status", e.target.value)}
            className="w-full px-4 py-2.5 bg-skin-surface text-skin-text border-2 border-skin-border rounded-xl focus:ring-4 focus:ring-green-700/30 focus:border-green-600 outline-none font-semibold"
          >
            <option value="">Todos</option>
            <option value="alive">Vivo</option>
            <option value="dead">Muerto</option>
            <option value="unknown">Desconocido</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold text-skin-muted mb-1.5">
            Especie
          </label>
          <select
            value={filters.species}
            onChange={(e) => onFilterChange("species", e.target.value)}
            className="w-full px-4 py-2.5 bg-skin-surface text-skin-text border-2 border-skin-border rounded-xl focus:ring-4 focus:ring-blue-700/30 focus:border-blue-600 outline-none font-semibold"
          >
            <option value="">Todas</option>
            <option value="Human">Humano</option>
            <option value="Alien">Alienígena</option>
            <option value="Humanoid">Humanoide</option>
            <option value="Robot">Robot</option>
            <option value="Mythological Creature">Criatura mitológica</option>
            <option value="Animal">Animal</option>
          </select>
        </div>
      </div>
    </div>
  );
}
