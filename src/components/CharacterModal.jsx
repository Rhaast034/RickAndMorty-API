import { translate } from "../utils/i18n";

export default function CharacterModal({ character, onClose }) {
  if (!character) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 overflow-y-auto backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-skin-surface text-skin-text rounded-3xl max-w-lg w-full my-4 shadow-2xl border border-skin-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img
            src={character.image}
            alt={character.name}
            className="w-full h-56 object-cover rounded-t-3xl"
          />
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute top-4 right-4 bg-skin-surface rounded-full p-3 hover:bg-skin-surface/90 transition shadow-xl"
          >
            <svg
              className="w-7 h-7 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          {/* Favoritos eliminado */}
        </div>

        <div className="p-3">
          <h2
            className="text-xl font-black text-white mb-3"
            style={{ fontFamily: "'Creepster', cursive" }}
          >
            {character.name}
          </h2>
          <div className="grid grid-cols-2 gap-5 mb-5">
            <div className="bg-skin-surface p-3 rounded-xl border border-skin-border">
              <p className="text-xs text-gray-400 font-semibold">Estado</p>
              <p className="font-bold text-base text-green-400">
                {translate(character.status)}
              </p>
            </div>
            <div className="bg-skin-surface p-3 rounded-xl border border-skin-border">
              <p className="text-xs text-gray-400 font-semibold">Especie</p>
              <p className="font-bold text-base text-blue-400">
                {translate(character.species)}
              </p>
            </div>
            <div className="bg-skin-surface p-3 rounded-xl border border-skin-border">
              <p className="text-xs text-gray-400 font-semibold">Género</p>
              <p className="font-bold text-base text-purple-400">
                {translate(character.gender)}
              </p>
            </div>
            <div className="bg-skin-surface p-3 rounded-xl border border-skin-border">
              <p className="text-xs text-gray-400 font-semibold">Tipo</p>
              <p className="font-bold text-base text-yellow-400">
                {translate(character.type) || "Ninguno"}
              </p>
            </div>
          </div>

          <div className="mb-4 bg-skin-surface p-3 rounded-xl border border-skin-border">
            <p className="text-xs text-skin-muted font-semibold">Origen</p>
            <p className="font-bold text-base text-skin-text">
              {character.origin.name}
            </p>
          </div>

          <div className="mb-4 bg-skin-surface p-3 rounded-xl border border-skin-border">
            <p className="text-xs text-skin-muted font-semibold">
              Ubicación actual
            </p>
            <p className="font-bold text-base text-skin-text">
              {character.location.name}
            </p>
          </div>

          <div className="bg-skin-surface rounded-xl p-3 border border-skin-border">
            <p className="text-xs text-skin-muted font-semibold mb-1.5">
              Episodios
            </p>
            <p className="text-skin-text font-semibold">
              Aparece en {character.episode.length} episodios
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
