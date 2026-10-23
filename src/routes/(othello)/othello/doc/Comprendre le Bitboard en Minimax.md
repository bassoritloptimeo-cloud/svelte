# **Comprendre le Bitboard en Minimax**

[https\://gemini.google.com/app/5b37828d9f206891](https://gemini.google.com/app/5b37828d9f206891)

*User prompt: Comment passer du bitboard à l'affichage ?*

Response: Pour passer d'un bitboard (qui n'est qu'un nombre abstrait de 64 bits) à un affichage visuel compréhensible (comme une grille 8x8 dans la console), il faut **parcourir les 64 bits un par un** pour reconstruire le plateau case par case.

À Othello, on combine généralement les deux bitboards (black et white) dans une seule fonction d'affichage pour voir les pions noirs, les pions blancs et les cases vides.

Voici comment faire concrètement en JavaScript :

### **Le Code de conversion et d'affichage**

```ts
/**  
 * Affiche l'état complet du jeu Othello dans la console.  
 *   
 * @param {bigint} black - Bitboard des pions noirs  
 * @param {bigint} white - Bitboard des pions blancs  
 */  
function printOthelloBoard(black, white) {  
    let output = "  A B C D E F G H\n";

    // On parcourt les lignes du haut vers le bas (de la ligne 7 à la ligne 0)  
    for (let row = 7; row >= 0; row--) {  
        let rowStr = (row + 1) + " "; // Affiche le numéro de la ligne (1 à 8)

        for (let col = 0; col < 8; col++) {  
            // Calcul de la position du bit (0 à 63)  
            // row * 8 + col correspond à la convention standard (A1 = bit 0, H8 = bit 63)  
            let bitIndex = BigInt(row * 8 + col);  
            let mask = 1n << bitIndex;

            // On teste quelle couleur occupe cette case  
            if ((black & mask) !== 0n) {  
                rowStr += "X "; // X pour Noir  
            } else if ((white & mask) !== 0n) {  
                rowStr += "O "; // O pour Blanc  
            } else {  
                rowStr += ". "; // . pour Case vide  
            }  
        }  
        output += rowStr + "\n";  
    }

    console.log(output);  
}

// ==========================================  
// Test avec la position de départ d'Othello  
// ==========================================  
// Au centre d'Othello : D4/E5 en blanc, D5/E4 en noir  
// (correspondant aux bits 27, 36 et 28, 35 selon l'indexation)  
let initialBlack = 0x0000000810000000n;   
let initialWhite = 0x0000001008000000n;

printOthelloBoard(initialBlack, initialWhite);
```

### **Comment ça fonctionne ?**

> 1. **Les boucles de balayage :** On utilise une boucle imbriquée classique. La boucle externe gère les lignes (row de 7 à 0 pour afficher le haut du plateau en premier) et la boucle interne gère les colonnes (col de 0 à 7, de gauche à droite).  
> 2. **Le calcul de l'index (row \* 8 \+ col) :** Cette formule mathématique transforme des coordonnées 2D (ligne, colonne) en un index linéaire unique de 0 à 63\.  
> 3. **Le test du masque (& mask) :** On crée un masque avec un 1 positionné exactement sur la case ciblée (1n \<\< bitIndex). Grâce à un ET logique (&), on vérifie si ce bit est activé dans le bitboard black ou white.  
> 4. **Le rendu :** Si le bit est à 1 chez les noirs, on affiche X ; chez les blancs, O ; sinon, un point . pour une case vide.

### **Est-ce que ça ralentit le moteur ?**

**Non, absolument pas.** Ce type de fonction d'affichage n'est **jamais** appelé pendant la recherche Minimax (qui calcule des millions de positions par seconde en silence). On l'utilise uniquement pour :

> * Afficher le plateau à l'écran pour l'utilisateur entre chaque tour.  
> * Debugguer son code en affichant l'état du jeu dans la console lors de la conception.

---

*User prompt: En javascript, est ce possible d'appliquer le décalage avec une variable. Par exemple, au lieu de \<\< 1n faire \<\< mavariable ?*

Response: **Oui, c'est tout à fait possible** et c'est même indispensable pour écrire du code dynamique (par exemple, pour faire varier le nombre de décalages en fonction d'une case de départ ou d'une direction).

Cependant, il y a une **règle d'or très stricte en JavaScript** à respecter lorsque vous manipulez des BigInt.

### **La règle d'or : le type des deux côtés**

Avec les opérateurs de décalage (\<\< et \>\>), **les deux opérandes doivent obligatoirement être du même type** (soit tous les deux des Number, soit tous les deux des BigInt).

Puisque vos bitboards sont des BigInt (terminés par n), **votre variable de décalage doit elle aussi être un BigInt**. Si vous tentez de faire un mélange (ex: 1n \<\< 3), JavaScript plantera immédiatement avec une erreur de type (TypeError: can't convert BigInt to number).

### **Comment l'écrire concrètement ?**

#### **Cas 1 : Votre variable est déjà un BigInt**

C'est le cas idéal si vous concevez vos boucles avec des BigInt :

`let monBitboard = 1n;`  
`let maLigneDeDecalage = 3n; // C'est un BigInt`

`let resultat = monBitboard << maLigneDeDecalage; // Fonctionne parfaitement !`  
`console.log(resultat); // 8n`

#### **Cas 2 : Votre variable est un nombre classique (Number)**

Si vous utilisez un index de boucle standard (let i \= 0 à 63), vous devez convertir explicitement votre variable en BigInt à l'aide de la fonction BigInt() :

```ts
let monBitboard = 1n;  
let indexCase = 5; // C'est un nombre classique (Number)

// On convertit l'index à la volée avec BigInt()  
let resultat = monBitboard << BigInt(indexCase); 

console.log(resultat); // 32n (car 1 décalé de 5 bits = 2^5)
```

### **Un cas d'usage concret : Générer dynamiquement les 64 masques du plateau**

Grâce à cette technique, au lieu de coder en dur les masques de chaque case, vous pouvez initialiser une table ou parcourir le plateau dynamiquement :

```ts
// Créer un tableau contenant les 64 bitboards de base (un pour chaque case de 0 à 63)  
const casesMasques = [];

for (let i = 0; i < 64; i++) {  
    // On utilise la variable 'i' convertie en BigInt  
    casesMasques[i] = 1n << BigInt(i);  
}

// Exemple : afficher le bitboard de la case 10 (C2 aux échecs/Othello)  
console.log(casesMasques[10].toString(16)); // Affiche sa représentation hexadécimale
```

L'utilisation de variables pour les décalages est donc non seulement possible, mais c'est exactement de cette façon que vous structurerez l'ensemble de la logique de déplacement de votre moteur d'Othello \!

**Sources**

> 1. [content/files/en-us/web/javascript/reference/operators/right\_shift](https://github.com/mdn/content/blob/main/files/en-us/web/javascript/reference/operators/right_shift/index.md?plain=1)  
> 2. [BigInt \- TC39](https://tc39.es/proposal-bigint/)  
> 3. [Right shift (\>\>) \- JavaScript \- MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Right_shift)  
> 4. [Left shift (\<\<) \- JavaScript \- MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Left_shift)

---

*User prompt: Ré explique moi par un exemple concret comment sont représenté les pions avec un bitboard. Par exemple black \= 0x03*

Response: Prenons exactement ton exemple : **black \= 0x03**.

Voici concrètement, pas à pas, comment un ordinateur traduit ce petit nombre en positions sur le plateau d'Othello.

### **1\. Traduire l'hexadécimal en binaire**

En mathématiques, le nombre hexadécimal 0x03 vaut **3** en décimal. Si on l'écrit en binaire sur un entier de 64 bits (BigInt), cela donne une immense ligne de zéros qui se termine par deux 1 tout à droite :

`00000000 00000000 00000000 00000000 00000000 00000000 00000000 00000011`

*(Chaque chiffre ou groupe représente des bits. Les deux derniers à droite valent 1).*

### **2\. Le lien entre les bits et les cases du plateau**

Rappelle-toi de la convention d'indexation la plus courante pour les bitboards :

> * Le **bit 0** (tout à droite) correspond à la case **A1** (coin inférieur gauche).  
> * Le **bit 1** correspond à la case **B1** (juste à côté de A1).  
> * Le **bit 2** correspond à la case **C1**, et ainsi de suite jusqu'au bit 63 (H8).

Puisque dans 0x03 seuls **le bit 0 et le bit 1** valent 1 (et tous les autres valent 0), cela signifie simplement qu'il y a **deux pions noirs** posés côte à côte sur la toute première ligne.

### **3\. À quoi ça ressemble visuellement sur le plateau ?**

Si tu passes ce black \= 0x03 dans notre fonction d'affichage précédente, voici ce que l'ordinateur "voit" et affiche :

```ts
  A B C D E F G H  
8 . . . . . . . .  
7 . . . . . . . .  
6 . . . . . . . .  
5 . . . . . . . .  
4 . . . . . . . .  
3 . . . . . . . .  
2 . . . . . . . .  
1 X X . . . . . .   <-- Regarde ici !
```

> * **A1** contient un pion noir (X, car le bit 0 est à 1\)  
> * **B1** contient un pion noir (X, car le bit 1 est à 1\)  
> * Toutes les autres cases de la grille valent 0, donc elles affichent un point (.).

### **4\. Pourquoi c'est redoutablement efficace ?**

Imaginons que tu veuilles déplacer ces deux pions noirs d'une case vers la droite (vers l'Est) en utilisant l'opération de décalage que l'on a vue juste avant :

`let newBlack = black << 1n; // On décale de 1 bit vers la gauche en binaire (ce qui pousse vers la droite sur le plateau)`

> * **Ce qui se passe dans la tête de l'ordinateur :** Le nombre 0x03 (binaire ...11) devient 0x06 (binaire ...110).  
> * **L'impact sur le plateau :** Le pion qui était en **A1** (bit 0\) glisse sur **B1** (bit 1). Le pion qui était en **B1** (bit 1\) glisse sur **C1** (bit 2).

En **une seule micro-instruction processeur**, tous les pions concernés de tout le plateau ont bougé en même temps, sans avoir eu besoin de faire une boucle for pour vérifier où ils étaient \!

---

*User prompt: Au lieu de l'hexadécimal, on pourrait directement écrire un binaire, non ?*

Response: **Oui, tout à fait \!** JavaScript gère nativement les littéraux binaires.

Pour écrire directement un nombre en binaire, il suffit d'utiliser le préfixe **0b** (suivi de zéros et de uns), et d'ajouter un **n** à la fin pour en faire un BigInt.

Reprenons l'exemple précédent (0x03) :

`// Écriture en hexadécimal (comme tout à l'heure)`  
`let blackHex = 0x03n;` 

`// Écriture directe en binaire`  
`let blackBin = 0b11n;` 

`console.log(blackHex === blackBin); // true ! C'est exactement le même nombre pour l'ordinateur.`

### **Pourquoi utilise-t-on quand même l'hexadécimal pour les bitboards ?**

Bien que le binaire soit très intuitif pour de petits nombres (comme 0b11n pour A1 et B1), il devient vite impraticable pour un plateau entier de 64 cases.

> * **Le problème du binaire en grand :** Pour représenter une configuration complète sur 64 cases, tu devrais écrire une ligne de 64 caractères : 0b0000000000000000000000000000000000000000000000000000000000000011n C'est très long, illisible et facile de se tromper en comptant les zéros.  
> * **Pourquoi l'hexadécimal est le compromis idéal :** En hexadécimal, **un seul chiffre représente exactement 4 bits** (un demi-octet).  
  * 0x0 \= 0000  
  * 0x3 \= 0011  
  * 0xF \= 1111

### **Pour écrire un entier de 64 bits, il suffit de 16 caractères hexadécimaux au lieu de 64 caractères binaires (par exemple : 0x0000000810000000n). C'est beaucoup plus compact tout en restant directement traduisible en têtes de bits.**

Astuce si tu préfères le binaire pour coder :

Tu peux tout à fait utiliser le binaire pour de petites portions ou pour tester des masques de bits locaux, et laisser l'hexadécimal pour les structures globales du plateau \!

---

*User prompt: Peux-tu me donner la correspondance hexadécimal \-\> binaire de 0 à F dans un tableau ?*

Response: Voici le tableau de correspondance complet entre les chiffres hexadécimaux (**0 à F**) et leur écriture en binaire sur **4 bits** :

| Hexadécimal | Décimal | Binaire (4 bits) |
| :---- | :---- | :---- |
| **0** | 0 | 0000 |
| **1** | 1 | 0001 |
| **2** | 2 | 0010 |
| **3** | 3 | 0011 |
| **4** | 4 | 0100 |
| **5** | 5 | 0101 |
| **6** | 6 | 0110 |
| **7** | 7 | 0111 |
| **8** | 8 | 1000 |
| **9** | 9 | 1001 |
| **A** | 10 | 1010 |
| **B** | 11 | 1011 |
| **C** | 12 | 1100 |
| **D** | 13 | 1101 |
| **E** | 14 | 1110 |
| **F** | 15 | 1111 |

### **Pourquoi 4 bits par chiffre hexadécimal ?**

C'est ce qui rend l'hexadécimal si pratique pour les bitboards de 64 bits :

> * Chaque caractère hexadécimal représente exactement **4 bits**.  
> * Pour couvrir les **64 cases** de ton plateau d'Othello, il suffit de multiplier : 16 caracteˋres×4 bits=64 bits.  
> * C'est pour cela qu'un bitboard complet s'écrit avec exactement 16 caractères hexadécimaux (comme 0x0000000810000000n).

---

*User prompt: Comment compte-t-on le nombre de 1 dans un bitboard ? Par exemple pour connatr le nombre de pions blancs ?*

Response: Pour compter le nombre de 1 (les pions) dans un bitboard, on utilise une opération appelée le **population count** (ou *popcount*). À Othello, cela permet de connaître instantanément le score matériel (combien de pions un joueur possède sur le plateau).

En JavaScript, avec des objets BigInt, il existe principalement deux façons de faire : la méthode performante (recommandée pour un moteur) et la méthode "tricherie" (très courte, idéale pour du prototypage ou du debug).

### **Méthode 1 : L'algorithme de Brian Kernighan (La plus performante)**

C'est la méthode historique et ultra-optimisée utilisée dans les moteurs de jeux.

**Le principe :** À chaque tour de boucle, l'opération n & (n \- 1n) efface magiquement le tout premier 1 situé le plus à droite. On répète l'opération jusqu'à ce que le nombre vaille 0\.

> * *Avantage majeur :* La boucle ne tourne **que** le nombre de fois qu'il y a de pions. S'il y a 10 pions sur le plateau, la boucle ne fait que 10 tours, peu importe que le bitboard fasse 64 bits.

```ts
/**  
 * Compte le nombre de bits à 1 dans un BigInt  
 * @param {bigint} n - Le bitboard  
 * @returns {number} - Le nombre de pions  
 */  
function countBits(n) {  
    let count = 0;  
    while (n !== 0n) {  
        n &= n - 1n; // Supprime le bit '1' le plus à droite  
        count++;  
    }  
    return count;  
}

// Exemple d'utilisation pour les pions noirs :  
let black = 0x0000000810000000n; // Position initiale (4 pions au centre, 2 noirs, 2 blancs)  
console.log("Nombre de pions noirs :", countBits(black)); // Affiche 2
```

### **Méthode 2 : L'astuce textuelle (Rapide à écrire)**

Si vous ne cherchez pas la performance absolue (par exemple pour afficher le score dans l'interface ou pour du code de test), vous pouvez convertir le BigInt en chaîne de caractères binaire et compter les caractères 1 :

```ts
function countBitsString(n) {  
    // toString(2) transforme le BigInt en texte binaire "10101..."  
    // On retire tous les '0' et on regarde la longueur restante  
    return n.toString(2).replace(/0/g, '').length;  
}

let white = 0x0000001008000000n;  
console.log("Nombre de pions blancs :", countBitsString(white)); // Affiche 2
```

> * *Inconvénient :* Cette méthode crée de petits objets en mémoire (des chaînes de caractères), ce qui est un peu plus lent et peut ralentir un algorithme Minimax qui évalue des millions de positions.

### **À quoi ça sert concrètement à Othello ?**

Dans un moteur Minimax, la fonction d'évaluation (qui note si une position est bonne ou mauvaise pour l'ordinateur) utilise ce comptage :

> 1. **Pendant la partie :** Avoir beaucoup de pions au milieu d'Othello est souvent un désavantage (principe de la mobilité réduite). La fonction d'évaluation peut donc soustraire le nombre de vos pions à ceux de l'adversaire.  
> 2. **En fin de partie (Endgame) :** Lorsque le plateau est presque plein, le but devient purement de maximiser ses pions. La fonction bascule alors sur un comptage pur et dur (countBits(player)) pour gagner la partie.

**Sources**

> 1. [Brian Kernighan's Algorithm: Count set bits in a number \| by Claire Lee](https://yuminlee2.medium.com/brian-kernighans-algorithm-count-set-bits-in-a-number-18ab05edca93)  
> 2. [Brian Kernighan's Algorithm to count set bits in an integer](https://www.techiedelight.com/brian-kernighans-algorithm-count-set-bits-integer/)

---

Response: Veux-tu voir comment implémenter la fonction qui calcule et réalise les **retoursnements de pions** (les "flips") lorsqu'un coup est joué ?

---

*User prompt: C'est confus, dans la méthode 1, qu'est-ce que n et 1n ?*

Response: C'est tout à fait normal de vouloir éclaircir ce point, reprenons cela calmement. Dans la fonction :

```ts
function countBits(n) {  
    let count = 0;  
    while (n !== 0n) {  
        n &= n - 1n;   
        count++;  
    }  
    return count;  
}
```

Voici précisément ce que signifient **n** et **1n** :

### **1\. Qu'est-ce que n ?**

> * **n est simplement le nom de la variable** (le paramètre de la fonction) qui contient ton **bitboard** (ton grand nombre BigInt de 64 bits qui représente tous les pions de la couleur).  
> * Au début de la fonction, n vaut par exemple ton plateau complet (comme 0x0000000810000000n).  
> * À chaque tour de boucle, on modifie la valeur de n pour enlever un pion (un bit 1), jusqu'à ce que n vaille 0n (plus aucun pion).

### **2\. Qu'est-ce que 1n ?**

> * C'est le chiffre **1**, mais écrit sous forme de **BigInt** (grâce au n à la fin).  
> * **Pourquoi le n ?** En JavaScript, tu n'as pas le droit de mélanger un BigInt et un nombre classique (Number) dans une opération mathématique ou binaire. Comme n est un BigInt, si tu écris n \- 1 (sans le n), JavaScript plantera avec une erreur. Il faut donc écrire 1n pour dire à JavaScript : *"C'est un entier de 64 bits, tu peux le soustraire à n"*.

### **Un exemple pas à pas pour voir la magie opérer**

Imaginons un tout petit bitboard n qui ne contient que **2 pions** (aux bits 0 et 2, ce qui fait en binaire **0b101n**).

> 1. **Au départ :** n \= 0b101n (il y a bien deux 1).  
> 2. **1er tour de boucle :**  
   * On calcule n \- 1n : 0b101 moins 1 donne 0b100.  
   * On fait le "ET binaire" : n & (n \- 1n) ce qui donne 0b101 & 0b100 \= **0b100**.  
   * *Résultat :* Le tout premier 1 (tout à droite) a disparu \! n vaut maintenant 0b100.  
   * On augmente le compteur : count passe à **1**.  
> 3. **2e tour de boucle :** (n vaut 0b100)  
   * On calcule n \- 1n : 0b100 moins 1 donne 0b011.  
   * On fait le "ET binaire" : 0b100 & 0b011 \= **0b000**.  
   * *Résultat :* Le dernier 1 a disparu \! n vaut maintenant 0\.  
   * On augmente le compteur : count passe à **2**.  
> 4. **Fin de la boucle :** n vaut 0n, la boucle s'arrête.  
> 5. **Résultat retourné :** 2 (il y avait bien 2 pions).

En résumé : **n** c'est ton plateau de pions, et **1n** sert juste à retirer le premier pion trouvé pour pouvoir les compter un par un de manière ultra-rapide \!

---

*User prompt: 1n \-\> 0x1n ?*

Response: **Oui, tout à fait \!** 0x1n est parfaitement valide en JavaScript.

C'est exactement la même chose que 1n, mais écrit en **hexadécimal**.

> * **1n** : Écriture décimale (en base 10\) sous forme de BigInt.  
> * **0x1n** : Écriture hexadécimale (en base 16\) sous forme de BigInt.

Comme le chiffre 1 a la même valeur dans les deux systèmes, 1n et 0x1n représentent strictement le même nombre pour l'ordinateur.

### **D'autres exemples équivalents :**

Tu peux combiner le préfixe hexadécimal 0x et le suffixe n pour n'importe quel nombre :

> * 15n équivaut à 0xFn  
> * 16n équivaut à 0x10n  
> * 255n équivaut à 0xFFn

Dans le code des bitboards, on mélange souvent les deux selon ce qui est le plus lisible : on utilise 1n pour faire des décalages simples (comme \<\< 1n), et l'hexadécimal (0x...n) pour les grands masques de bits.

---

*User prompt: Pour représenter un board othello complet, il 2 bitboards (white, black), ou 3 (+ empty) ?*

Response: Strictly speaking, tu n'as besoin que de **2 bitboards** (black et white).

Il n'est pas nécessaire de stocker un troisième bitboard pour les cases vides (empty), car **les cases vides se déduisent instantanément** à partir des deux autres grâce aux opérations logiques.

### **Comment calculer les cases vides à la volée ?**

Puisque les cases vides correspondent à tout ce qui n'est **ni noir ni blanc**, on utilise le OU (\|) pour regrouper tous les pions occupés, puis le NON (\~) pour inverser le plateau :

```ts
// Masque représentant les 64 cases du plateau (tous les bits à 1 de 0 à 63)  
const FULL_BOARD = 0xFFFFFFFFFFFFFFFFn;

// Calcul instantané des cases vides  
let empty = ~(black | white) & FULL_BOARD;
```

### **⚠️ Le piège subtil en JavaScript (Important \!)**

Contrairement au C ou au C++ où un entier de 64 bits (uint64\_t) a une taille fixe, **les BigInt en JavaScript ont une taille infinie** (précision arbitraire).

Si tu écris simplement \~ (black \| white) en JavaScript, l'opérateur NON (\~) va inverser *tous* les bits à l'infini vers la gauche (transformant tous les zéros infinis en uns). C'est pour cela qu'on doit obligatoirement ajouter **& FULL\_BOARD** à la fin : cela permet de "nettoyer" et de ne garder que les 64 premiers bits (de la case 0 à la case 63\) du plateau d'Othello.

### **Pourquoi est-il préférable de n'utiliser que 2 bitboards ?**

> 1. **Zéro risque de désynchronisation :** Si tu avais 3 bitboards distincts (black, white, empty), à chaque fois que tu joues un coup, il faudrait penser à mettre à jour les trois en même temps. Si tu en oublies un, ton jeu devient incohérent (par exemple, un pion serait à la fois noir et vide). Avec 2 bitboards, l'état empty est toujours mathématiquement juste à 100 %.  
> 2. **Moins de mémoire à copier :** Dans un algorithme Minimax, tu vas devoir sauvegarder/cloner l'état du jeu pour explorer les branches de l'arbre. Copier 2 variables (BigInt) est plus rapide et plus léger que d'en copier 3\.

---

