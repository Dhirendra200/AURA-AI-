export const rankLighting = (lighting) => {

  return lighting.sort((a, b) => {

    return a.category.localeCompare(b.category);

  });

};