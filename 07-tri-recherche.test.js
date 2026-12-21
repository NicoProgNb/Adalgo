import { rechercheLineaire, rechercheDict, triBulles, rechercheNative, triNatif, myIncludes, myIndexOf, myStartsWith } from "./07-tri-recherche.js"

// Fichier de test vide — tu écris tout.
// Pour chaque fonction, pense à tester :
// - le cas normal
// - la valeur absente / tableau vide
// - les cas limites (premier élément, dernier élément, un seul élément)

// =============================

describe("rechercheLineaire", () => {
  
  it("retourne l'index de la valeur dans le tableau", () => {
    expect(rechercheLineaire([5, 8, 16, 22], 8)).toBe(1)
  })

  it("retourne -1 si la valeur ne se trouve pas dans le tableau", () => {
    expect(rechercheLineaire([5, 8, 16, 22], 7)).toBe(-1)
  })

})

// =============================

describe("rechercheDict", () => {

  it("retourne l'index de la valeur dans le tableau", () => {
    expect(rechercheDict([5, 8, 16, 22], 8)).toBe(1)
  })

  it("retourne -1 si la valeur ne se trouve pas dans le tableau", () => {
    expect(rechercheDict([5, 8, 16, 22], 7)).toBe(-1)
  })
  
})

// =============================

describe("triBulles", () => {

  it("retourne un nouveau tableau trié", () => 
    {
      expect(triBulles([1, 6, 3, 12])).toEqual([1, 3, 6, 12])
  })

})

// =============================

describe("rechercheNative", () => {
  it.todo("à compléter")
})

describe("triNatif", () => {
  it.todo("à compléter")
})

describe("myIncludes", () => {
  it.todo("à compléter")
})

describe("myIndexOf", () => {
  it.todo("à compléter")
})

describe("myStartsWith", () => {
  it.todo("à compléter")
})
