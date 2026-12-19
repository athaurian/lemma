---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q41"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 41
question_label: "Exercise 41"
points: null
language: "en"
topics:
  - "relations"
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R_1$ and $R_2$ be the "congruent modulo 3" and the "congruent modulo 4" relations, respectively, on the set of integers. That is, $R_1 = \{(a,b) \mid a \equiv b \pmod 3\}$ and $R_2 = \{(a,b) \mid a \equiv b \pmod 4\}$. Find

a) $R_1 \cup R_2$.
b) $R_1 \cap R_2$.
c) $R_1 - R_2$.
d) $R_2 - R_1$.
e) $R_1 \oplus R_2$.

## Hint

$3 \mid a - b$ and $4 \mid a - b$ together are equivalent to $12 \mid a - b$, since $\gcd(3,4) = 1$.

## Solution

a) $R_1 \cup R_2 = \{(a,b) \mid a \equiv b \pmod 3 \text{ or } a \equiv b \pmod 4\}$.
b) $R_1 \cap R_2 = \{(a,b) \mid a \equiv b \pmod{12}\}$, because a number divisible by both 3 and 4 is divisible by 12.
c) $R_1 - R_2 = \{(a,b) \mid a \equiv b \pmod 3 \text{ and } a \not\equiv b \pmod 4\}$.
d) $R_2 - R_1 = \{(a,b) \mid a \equiv b \pmod 4 \text{ and } a \not\equiv b \pmod 3\}$.
e) $R_1 \oplus R_2 = \{(a,b) \mid \text{exactly one of } a \equiv b \pmod 3,\ a \equiv b \pmod 4\}$.