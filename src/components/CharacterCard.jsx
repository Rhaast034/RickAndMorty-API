import { getStatusColor } from "../utils/colors";
import { translate } from "../utils/i18n";

export default function CharacterCard({ character, onClick }) {
  return (
    <div className="w-full max-w-sm bg-skin-surface text-skin-text rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl relative mx-auto border border-skin-border">
      {/* Favoritos eliminado */}

      <div onClick={() => onClick(character)} className="cursor-pointer">
        <div className="relative">
          <img
            src={character.image}
            alt={character.name}
            className="w-full h-56 object-cover"
            loading="lazy"
          />
          <div className="absolute bottom-3 right-3">
            <span
              className={`${getStatusColor(
                character.status
              )} text-white px-3 py-1.5 rounded-full text-xs font-bold shadow`}
            >
              {translate(character.status)}
            </span>
          </div>
        </div>

        <div className="p-4">
          <h3
            className="text-xl font-black text-skin-text mb-2 truncate"
            style={{ fontFamily: "'Creepster', cursive" }}
          >
            {character.name}
          </h3>
          <div className="space-y-1.5 text-sm">
            <p className="text-skin-muted">
              <span className="font-bold text-green-400">Especie:</span>{" "}
              {translate(character.species)}
            </p>
            <p className="text-skin-muted">
              <span className="font-bold text-blue-400">Género:</span>{" "}
              {translate(character.gender)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
