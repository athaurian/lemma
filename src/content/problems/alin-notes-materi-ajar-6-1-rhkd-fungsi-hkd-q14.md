---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 14
question_label: "Latihan 1.1: bobot negatif"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 39)"
rubric_files: []
has_diagram: false
---

## Problem

1. Misalkan $\mathbf{u}$ dan $\mathbf{v}$ dua vektor di $R^3$, didefinisikan:

$$f(\mathbf{u}, \mathbf{v}) = 3u_1v_1 + 2u_2v_2 - 5u_3v_3.$$

Tunjukkan bahwa $f$ bukan hasil kali dalam.

2. Berikan fungsi yang $f(R^4 \times R^4) \to R$ yang merupakan hasil kali titik berbobot.

3. Berikan fungsi yang $f(R^4 \times R^4) \to R$ yang BUKAN merupakan hasil kali dalam.

## Hint

For item 1, find one vector $\mathbf{v} \neq \mathbf{0}$ with $f(\mathbf{v}, \mathbf{v}) = 0$ or negative. For items 2 and 3, choose coefficients and check the positivity axiom.

## Solution

1. Take $\mathbf{v} = (1, 1, 1)$. Then

$$f(\mathbf{v}, \mathbf{v}) = 3\cdot 1\cdot 1 + 2\cdot 1\cdot 1 - 5\cdot 1\cdot 1 = 0,$$

yet $\mathbf{v} \neq \mathbf{0}$. The positivity axiom is not satisfied, so $f$ is not an inner product. In general, a negative weight breaks axiom 4: with $\mathbf{v} = \mathbf{e}_3$ we even get $f(\mathbf{v}, \mathbf{v}) = -5 < 0$.

2. One example is

$$f(\mathbf{u}, \mathbf{v}) = 2u_1v_1 + u_2v_2 + 3u_3v_3 + 4u_4v_4.$$

All weights are positive, so the four axioms hold: it is symmetric and bilinear, and $f(\mathbf{v}, \mathbf{v}) = 2v_1^2 + v_2^2 + 3v_3^2 + 4v_4^2 \ge 0$, with equality only for $\mathbf{v} = \mathbf{0}$.

3. One example is

$$f(\mathbf{u}, \mathbf{v}) = u_1v_1 + u_2v_2 + u_3v_3 - u_4v_4.$$

It is symmetric and bilinear, but with $\mathbf{v} = \mathbf{e}_4$ we get $f(\mathbf{v}, \mathbf{v}) = -1 < 0$, so it is not an inner product. Another example is $f(\mathbf{u}, \mathbf{v}) = u_1v_1$, for which $f(\mathbf{e}_2, \mathbf{e}_2) = 0$ while $\mathbf{e}_2 \neq \mathbf{0}$.
