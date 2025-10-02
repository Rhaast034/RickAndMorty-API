import CharacterCard from "./components/CharacterCard";
import CharacterModal from "./components/CharacterModal";
import Filters from "./components/Filters";
import { useRickAndMorty } from "./hooks/useRickAndMorty";

export default function App() {
  const {
    filteredCharacters,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    selectedCharacter,
    setSelectedCharacter,
    page,
    setPage,
    totalPages,
    filters,
    handleFilterChange,
    refetch,
  } = useRickAndMorty();

  if (loading) {
    return (
      <div className="min-h-screen bg-skin-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-28 w-28 border-b-8 border-skin-border mx-auto mb-6"></div>
          <p
            className="text-skin-text text-2xl font-black"
            style={{ fontFamily: "'Creepster', cursive" }}
          >
            Cargando personajes...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-skin-bg flex items-center justify-center p-4">
        <div className="bg-skin-surface text-skin-text rounded-3xl p-8 max-w-md text-center shadow-xl border border-skin-border">
          <div className="text-6xl mb-5">⚠️</div>
          <h2
            className="text-2xl font-black mb-3"
            style={{ fontFamily: "'Creepster', cursive" }}
          >
            ¡Ups! Algo salió mal
          </h2>
          <p className="text-skin-muted mb-6">{error}</p>
          <button
            onClick={refetch}
            className="bg-skin-surface text-skin-text px-6 py-3 rounded-xl hover:bg-skin-surface/90 transition font-bold border border-skin-border"
          >
            Intentar de nuevo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-skin-bg via-skin-surface to-skin-surface text-skin-text">
      <link
        href="https://fonts.googleapis.com/css2?family=Creepster&display=swap"
        rel="stylesheet"
      />

      <header className="bg-skin-surface/95 border-b border-skin-border shadow-md sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-skin-surface/80">
        <div className="container mx-auto px-4 py-6 max-w-5xl">
          <h1
            className="text-4xl md:text-5xl font-black text-center mb-2"
            style={{ fontFamily: "'Creepster', cursive" }}
          >
            Rick y Morty
          </h1>
          <p className="text-center text-skin-muted font-medium">
            Explora el multiverso de personajes
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Buscador */}
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="🔍 Buscar personaje por nombre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 text-base rounded-2xl shadow bg-skin-surface text-skin-text border border-skin-border focus:ring-4 focus:ring-yellow-500/20 focus:outline-none font-semibold"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 text-xl font-bold"
                aria-label="Limpiar búsqueda"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <Filters filters={filters} onFilterChange={handleFilterChange} />

        <div className="bg-skin-surface rounded-2xl shadow p-3 mb-6 border border-skin-border">
          <p className="text-center text-skin-muted">
            Mostrando{" "}
            <span className="font-black text-green-400 text-xl">
              {filteredCharacters.length}
            </span>{" "}
            personajes
          </p>
        </div>

        {filteredCharacters.length === 0 ? (
          <div className="bg-skin-surface rounded-3xl shadow-xl p-12 text-center border border-skin-border">
            <div className="text-6xl mb-5">🔍</div>
            <h3
              className="text-2xl font-black mb-3"
              style={{ fontFamily: "'Creepster', cursive" }}
            >
              No se encontraron personajes
            </h3>
            <p className="text-skin-muted mb-5">
              Intenta con otros filtros o términos de búsqueda
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                handleFilterChange("status", "");
                handleFilterChange("species", "");
              }}
              className="bg-skin-surface text-skin-text px-6 py-3 rounded-xl hover:bg-skin-surface/90 transition font-bold border border-skin-border"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 place-items-center">
              {filteredCharacters.map((character) => (
                <CharacterCard
                  key={character.id}
                  character={character}
                  onClick={setSelectedCharacter}
                />
              ))}
            </div>

            <>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <button
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  disabled={page === 1}
                  className="bg-skin-surface px-6 py-3 rounded-xl font-black shadow border border-skin-border hover:bg-skin-surface/90 disabled:opacity-50 disabled:cursor-not-allowed transition w-full sm:w-auto"
                >
                  ← Anterior
                </button>
                <span className="bg-skin-surface px-6 py-3 rounded-xl font-black shadow border border-skin-border">
                  Página {page} de {totalPages}
                </span>
                <button
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  disabled={page === totalPages}
                  className="bg-skin-surface px-6 py-3 rounded-xl font-black shadow border border-skin-border hover:bg-skin-surface/90 disabled:opacity-50 disabled:cursor-not-allowed transition w-full sm:w-auto"
                >
                  Siguiente →
                </button>
              </div>
            </>
          </>
        )}
      </main>

      {selectedCharacter && (
        <CharacterModal
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      )}
    </div>
  );
}
