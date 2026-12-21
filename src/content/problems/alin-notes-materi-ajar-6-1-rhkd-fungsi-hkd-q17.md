---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 17
question_label: "Bukan hasil kali dalam di P3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 48)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 54)"
rubric_files: []
has_diagram: false
---

## Problem

Dua sembarang vektor di $P^3$:

$$\mathbf{p} = a_0 + a_1x + a_2x^2 + a_3x^3, \qquad \mathbf{q} = b_0 + b_1x + b_2x^2 + b_3x^3.$$

Didefinisikan:

$$\langle \mathbf{p}, \mathbf{q} \rangle = 2a_0b_0 + 2a_1b_1 - 7a_2b_2 + 3a_3b_3.$$

Apakah fungsi $\langle \mathbf{p}, \mathbf{q} \rangle$ merupakan hasil kali dalam di $P^3$?

[Petunjuk: ambil $\mathbf{p} = 1 + x + x^2 + x^3$ tunjukkan bahwa aksioma 4 tidak dipenuhi]

## Hint

Evaluate $\langle \mathbf{p}, \mathbf{p} \rangle$ for the suggested polynomial. If it is zero while $\mathbf{p}$ is not the zero polynomial, the positivity axiom fails.

## Solution

No, it is not an inner product.

For $\mathbf{p} = 1 + x + x^2 + x^3$ the coefficients are $a_0 = a_1 = a_2 = a_3 = 1$, so

$$\langle \mathbf{p}, \mathbf{p} \rangle = 2\cdot 1\cdot 1 + 2\cdot 1\cdot 1 - 7\cdot 1\cdot 1 + 3\cdot 1\cdot 1 = 2 + 2 - 7 + 3 = 0.$$

But $\mathbf{p} \neq 0$, since $1 + x + x^2 + x^3$ is not the zero polynomial. Axiom 4 requires $\langle \mathbf{p}, \mathbf{p} \rangle = 0$ only when $\mathbf{p} = 0$, so axiom 4 fails and the function is not an inner product on $P^3$.

The negative weight is the source of the failure. Symmetry, additivity and homogeneity do hold, because the expression is a symmetric weighted sum of the coefficients.
