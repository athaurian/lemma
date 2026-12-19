---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q155"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 5
question_label: "5"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q155.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 305)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

5. Find an inverse of $a$ modulo $m$ for each of these pairs of relatively prime integers using the method followed in Example 2.

a) $a = 4$, $m = 9$

b) $a = 19$, $m = 141$

c) $a = 55$, $m = 89$

d) $a = 89$, $m = 232$

## Hint

Run the Euclidean algorithm on $a$ and $m$, then back-substitute to write $1 = sa + tm$. The coefficient $s$ is the inverse.

## Solution

a) $9 = 2 \cdot 4 + 1$, hence $1 = 9 - 2 \cdot 4$ and the inverse is $-2 \equiv 7 \pmod 9$.

b) $141 = 7 \cdot 19 + 8$, $19 = 2 \cdot 8 + 3$, $8 = 2 \cdot 3 + 2$, $3 = 1 \cdot 2 + 1$. Back-substituting:
$$1 = 52 \cdot 19 - 7 \cdot 141,$$
hence the inverse is 52.

c) The Euclidean algorithm on 55 and 89 gives $1 = 34 \cdot 55 - 21 \cdot 89$, hence the inverse is 34.

d) The Euclidean algorithm on 89 and 232 gives $1 = 73 \cdot 89 - 28 \cdot 232$, hence the inverse is 73.
