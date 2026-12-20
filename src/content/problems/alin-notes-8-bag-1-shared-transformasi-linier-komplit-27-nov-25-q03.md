---
id: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Transformasi Linier"
paper_slug: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25"
question_number: 3
question_label: "Contoh 2d"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8 bag 1 shared Transformasi Linier komplit 27 Nov 25.pdf (p. 15)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Photographed slide. The printed expansion line is cut off at the right page edge and disagrees with the definition. Only the legible definition is transcribed."
---
## Problem

2d. Transformasi linier $T: P^2 \to P^3$

$$T(a + bx + cx^2) = 2ab + (a - b)x + cx^3.$$

Tentukan apakah $T$ merupakan transformasi linier.

## Hint

Look at the term $2ab$. It multiplies two coefficients of the input, so test homogeneity with a polynomial whose $a$ and $b$ are both nonzero.

## Solution

$T$ is not a linear transformation. The term $2ab$ is a product of two coordinates of the input, so it is quadratic in the input, not linear.

Take $p = 1 + x$, that is $a = 1$, $b = 1$, $c = 0$. Then

$$T(p) = 2(1)(1) + (1 - 1)x + 0x^3 = 2.$$

For $2p = 2 + 2x$, that is $a = 2$, $b = 2$, $c = 0$, we get

$$T(2p) = 2(2)(2) + (2 - 2)x + 0x^3 = 8,$$

while

$$2T(p) = 2 \cdot 2 = 4.$$

Since $T(2p) \neq 2T(p)$, the map fails homogeneity, so it is not a linear transformation.
