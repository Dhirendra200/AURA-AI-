export const rankPalettes = (palettes) => {

  return palettes.sort((a, b) => {

    return a.name.localeCompare(b.name);

  });

};