---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 1
question_label: "Apakah ruang vektor?"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah ruang vektor? Tentukan apakah himpunan-himpunan berikut, dengan operasi jumlahan dan perkalian dengan skalar yang biasa, merupakan ruang vektor.

1. $Z$ (himpunan semua bilangan bulat), jumlahan dan perkalian dengan skalar
2. $A$ himpunan semua matriks $3 \times 3$ yang mempunyai inverse
3. Himpunan semua matriks $3 \times 3$ yang tidak mempunyai inverse
4. $\{(a, b, 5) \mid a, b \text{ bilangan real}\}$
5. $\{(a, b, 0) \mid a, b \text{ bilangan real}\}$

## Hint

A set stops being a vector space as soon as one axiom fails. Check the zero element and closure under addition and scalar multiplication first, and use a single concrete counterexample for each failure.

## Solution

1. Not a vector space. $Z$ is not closed under scalar multiplication: $5 \in Z$ but $\frac{1}{3} \cdot 5 = \frac{5}{3} \notin Z$.
2. Not a vector space. The zero matrix has no inverse, so the set has no zero element, and $I + (-I) = 0$ shows it is not closed under addition even though $I$ and $-I$ are invertible.
3. Not a vector space. $I$ and $-I$ are invertible but $I + (-I) = 0$ is not, so the set is not closed under addition. Also $0 \cdot I = 0$ is not invertible.
4. Not a vector space. $(0,0,5) + (0,0,5) = (0,0,10)$ is not in the set, neither is the zero vector $(0,0,0)$, and $k(0,0,5) = (0,0,5k)$ is outside the set for $k \neq 1$.
5. Yes, a vector space. The set $R^2 \times \{0\}$ contains $(0,0,0)$ and inherits closure and the ten axioms from $R^3$.
