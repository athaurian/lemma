---
id: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Transformasi Linier"
paper_slug: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25"
question_number: 2
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8 bag 1 shared Transformasi Linier komplit 27 Nov 25.pdf (p. 14)"
rubric_files: []
has_diagram: false
---
## Problem

Transformasi linier $T: P^2 \to P^3$. Untuk $v = a_0 + a_1x + a_2x^2 \in P^2$ didefinisikan

$$T(v) = a_1x^2 + a_2x^3.$$

Tunjukkan bahwa $T$ merupakan transformasi linier.

## Hint

Work with the coefficients of the polynomials. Expand $v + w$ and $kv$ coefficient by coefficient, then apply $T$ and compare with $T(v) + T(w)$ and $kT(v)$.

## Solution

Let $v = a_0 + a_1x + a_2x^2$ and $w = b_0 + b_1x + b_2x^2$ in $P^2$, and let $k$ be a scalar.

**Additivity.** Adding polynomials adds coefficients:

$$v + w = (a_0 + b_0) + (a_1 + b_1)x + (a_2 + b_2)x^2.$$

Then

$$T(v + w) = (a_1 + b_1)x^2 + (a_2 + b_2)x^3 = (a_1x^2 + a_2x^3) + (b_1x^2 + b_2x^3) = T(v) + T(w).$$

**Homogeneity.** Scalar multiplication scales every coefficient:

$$kv = ka_0 + ka_1x + ka_2x^2,$$

so

$$T(kv) = ka_1x^2 + ka_2x^3 = k(a_1x^2 + a_2x^3) = k\,T(v).$$

Both properties are satisfied, so $T$ is a linear transformation.
