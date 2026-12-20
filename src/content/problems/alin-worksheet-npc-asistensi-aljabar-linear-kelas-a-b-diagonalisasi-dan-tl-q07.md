---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 7
question_label: "07"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 18-20)"
rubric_files: []
has_diagram: false
---

## Problem

Buktikan kalau ini merupakan transformasi linear!

Transformasi linier $T: P^2 \to \mathbb{R}^2$

$$v = a_0 + a_1 x + a_2 x^2 \in P^2, \qquad T(v) = (a_0 + a_1, 2a_2)$$

## Hint

Check the two axioms, additivity $T(u + v) = T(u) + T(v)$ and homogeneity $T(ku) = kT(u)$. Each component of $T$ is a linear combination of the coefficients.

## Solution

Let $u = b_0 + b_1 x + b_2 x^2$ and $v = a_0 + a_1 x + a_2 x^2$ be polynomials in $P^2$, and let $k \in \mathbb{R}$.

**Additivity.** Since $u + v = (a_0 + b_0) + (a_1 + b_1)x + (a_2 + b_2)x^2$,
$$T(u + v) = \bigl((a_0 + b_0) + (a_1 + b_1),\, 2(a_2 + b_2)\bigr).$$
Regrouping the terms,
$$\bigl((a_0 + a_1) + (b_0 + b_1),\, 2a_2 + 2b_2\bigr) = (a_0 + a_1, 2a_2) + (b_0 + b_1, 2b_2) = T(v) + T(u).$$

**Homogeneity.** Since $kv = ka_0 + ka_1 x + ka_2 x^2$,
$$T(kv) = (ka_0 + ka_1, 2ka_2) = k(a_0 + a_1, 2a_2) = kT(v).$$

Both axioms are satisfied, so $T$ is a linear transformation.