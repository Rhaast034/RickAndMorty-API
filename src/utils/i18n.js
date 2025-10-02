export const translate = (value) => {
  const map = {
    // Estado
    Alive: "Vivo",
    Dead: "Muerto",
    unknown: "Desconocido",
    // Género
    Male: "Masculino",
    Female: "Femenino",
    Genderless: "Sin género",
    // Especie
    Human: "Humano",
    Alien: "Alienígena",
    Humanoid: "Humanoide",
    Robot: "Robot",
    Animal: "Animal",
    "Mythological Creature": "Criatura mitológica",
  };
  return map[value] ?? (value == null || value === "" ? "Ninguno" : value);
};
