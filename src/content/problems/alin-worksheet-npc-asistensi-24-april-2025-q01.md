---
id: "alin-worksheet-npc-asistensi-24-april-2025-q01"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Soal RHKD Aljabar Linear (24 April 2025)"
paper_slug: "alin-worksheet-npc-asistensi-24-april-2025"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\{(a, 0, 0) \mid a, b \text{ bilangan nyata}\}$'
  - key: "b"
    text: '$\{(a, 0, -b) \mid a, b \text{ bilangan nyata}\}$'
  - key: "c"
    text: '$\{(0, 0, 0)\}$'
  - key: "d"
    text: '$\{(0, 0, a) \mid a \text{ bilangan nyata}\}$'
  - key: "e"
    text: "Semua jawaban SALAH"
correct_choice: "b"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-24-april-2025-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi 24 April 2025.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Option a is printed with an unused b, '{(a, 0, 0)| a, b bilangan nyata}'; transcribed verbatim."
---

## Problem

Diberikan ruang Euclid $R^3$ dan $W$ himpunan semua vektor pada sumbu-$y$. Maka $W^{\perp}$ adalah

a. $\{(a, 0, 0) \mid a, b \text{ bilangan nyata}\}$

b. $\{(a, 0, -b) \mid a, b \text{ bilangan nyata}\}$

c. $\{(0, 0, 0)\}$

d. $\{(0, 0, a) \mid a \text{ bilangan nyata}\}$

e. Semua jawaban SALAH

## Hint

A vector $(x,y,z)$ lies in $W^{\perp}$ when it is orthogonal to every vector of the $y$-axis, that is, when its dot product with $(0,1,0)$ is zero. Which coordinate must then be zero?

## Solution

The subspace $W$ is the $y$-axis, $W = \{(0, t, 0) : t \in R\}$. A vector $v = (x, y, z)$ is in $W^{\perp}$ exactly when

$$\langle (x, y, z), (0, t, 0) \rangle = yt = 0 \quad \text{for every } t \in R,$$

which forces $y = 0$. Hence $W^{\perp} = \{(x, 0, z) : x, z \in R\}$, the $xz$-plane.

- Option b, $\{(a, 0, -b) : a, b \in R\}$, is exactly this plane: as $a$ and $b$ range over $R$ it produces every $(x, 0, z)$ (take $a = x$, $b = -z$).
- Option a is the $x$-axis and option d is the $z$-axis. Both are subsets of $W^{\perp}$ but smaller than it.
- Option c is only the zero vector.

The answer is **b**.
