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
    milieu = 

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


INIT


DEBUT FUNCTION (  )



FIN
```
