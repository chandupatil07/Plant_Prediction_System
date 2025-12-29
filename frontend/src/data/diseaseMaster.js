// diseaseMaster.js
// Used later if you want auto-mapping / expansion

export const generateDiseaseMaster = (classNames) => {
  const map = {};
  classNames.forEach((name, index) => {
    map[index] = name;
  });
  return map;
};
