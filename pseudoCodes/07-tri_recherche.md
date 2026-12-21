# 06-Tableaux d'Objets Imbriqués

## Exo 1
```text
VARIABLES
    tableau: ARRAY
    valeur: INT


INIT
    LIRE tableau
    LIRE valeur

DEBUT FUNCTION rechercheLIneaire(tableau, valeur)

    POUR i DE 0 à longueur(tableau) - 1 FAIRE
        SI tableau[i] = valeur ALORS
            RETOURNER i
        FIN SI
    FIN POUR

    RETOURNER -1

FIN
```

## Exo 2
```text
VARIABLES
    tableau: ARRAY
    valeur: INT
    gauche: INT
    droite: INT
    milieu: INT


INIT
    LIRE tableau
    LIRE valeur
    gauche = 0
    droite = longueur(tableau) - 1

DEBUT FUNCTION rechercheDict( tableau, valeur )

    TANT QUE gauche ≤ droite
        milieu ← ENTIER INFERIEUR((gauche + droite) / 2)
        SI tableau[milieu] = valeur
            RETOURNER milieu
        SINON SI tableau[milieu] < valeur
            gauche ← milieu + 1
        SINON
            droite ← milieu - 1
        FIN SI
    FIN TANT QUE

    RETOURNER -1

FIN
```
## Exo 3

```text
VARIABLES

    tableau: ARRAY
    i: INT
    j: INT
    temp: INT

INIT

    i = 0
    j = 0

DEBUT FUNCTION triBulles( tableau )

    POUR i DE 0 à longueur(tableau) - 1
        POUR j DE 0 à longueur(tableau) - i - 1
            SI tableau[j] > tableau[j+1]
                temp ← tableau[j]
                tableau[j] ← tableau[j+1]
                tableau[j+1] ← temp
            FIN SI
        FIN POUR
    FIN POUR

FIN
```
