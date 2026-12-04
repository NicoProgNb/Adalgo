# 06-Tableaux d'Objets Imbriqués

## Exo 1
```text
VARIABLES
    personnes : ARRAY
    result : ARRAY

INIT
    LIRE personnes
    result = []

DEBUT FUNCTION tousLesPrenoms( personnes )

    POUR CHAQUE personne dans personnes
        POUR CHAQUE prénom dans prénoms
            ajouter prénom dans result
        FIN POUR CHAQUE
    FIN POUR CHAQUE

    RETURN result

FIN
```

## Exo 2
```text
VARIABLES
    etudiants : ARRAY
    totalNote : INTEGER
    result : ARRAY

INIT
    LIRE etudiants
    totalNote = 0
    result = []

DEBUT FUNCTION totalPoints( etudiants )

    POUR CHAQUE etudiant dans etudiants
        totalNote = 0

        POUR CHAQUE note dans etudiants.notes
            ajouter note dans totalNote
        FIN POUR CHAQUE

        AJOUTER dans result etudiant.nom et totalNote 
    FIN POUR CHAQUE

    RETURN result

FIN
```
## Exo 3

```text
VARIABLES
    etudiants : ARRAY
    competence : STRING
    result : ARRAY

INIT
    LIRE etudiants
    LIRE competence
    result = []

DEBUT FUNCTION aMaitriseCompetence( etudiantes, competence )

    POUR CHAQUE etudiant dans etudiants

        SI competence est présente dans etudiant.competences ALORS
            AJOUTER etudiant.nom dans result
        FIN SI

    FIN POUR CHAQUE

    RETURN result

FIN
```
