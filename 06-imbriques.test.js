import { tousLesPrenoms, totalPoints, aMaitriseCompetence, projetsEnRetard, resumePromo } from "./06-imbriques.js"

// À ce stade tu sais écrire des tests complets.
// Écris tes propres describe et it pour chaque fonction.
// Pense aux cas limites : tableau vide, aucun résultat, un seul élément.

describe("tousLesPrenoms", () => {

  it("retourne les prénom dans un tableau", () => {
    expect(tousLesPrenoms([
      { nom: "Lovelace", prenoms: ["Ada", "Augusta"] }, 
      { nom: "Hopper", prenoms: ["Grace"] }
    ])).toEqual(["Ada", "Augusta", "Grace"])
  })

  it("retourne un tableau vide, si le tableau d'entrée est vide ou pas de prénom", () => {
    expect(tousLesPrenoms([])).toEqual([])
  })

})

// =============================

describe("totalPoints", () => {

  it("retourne les objets etudiant > {nom + totalPoint}", () => {
    expect(totalPoints([
      { nom: "prenom1", notes: [12, 18] }, 
      { nom: "prenom2", notes: [16] }
    ])).toEqual([{ nom: "prenom1", total: 30 }, 
      { nom: "prenom2", total: 16 }])
  })

})

// =============================

describe("aMaitriseCompetence", () => {

  it("retourne le nom des étudiants qui ont la compétence recherchée", () => {
    expect(aMaitriseCompetence([
      { nom: "prenom1", competences: ["HTML", "CSS"] }, 
      { nom: "prenom2", competences: ["JS"] }
    ], "JS")).toEqual(["prenom2"])
  })

  it("retourne un tableau vide si personne ne possède la compétence", () => {
    expect(aMaitriseCompetence([
      { nom: "prenom1", competences: ["HTML", "CSS", "JS"] }
    ], "REACT")).toEqual([])
  })

})

// =============================

describe("projetsEnRetard", () => {
  it.todo("à compléter")
})

describe("resumePromo", () => {
  it.todo("à compléter")
})
