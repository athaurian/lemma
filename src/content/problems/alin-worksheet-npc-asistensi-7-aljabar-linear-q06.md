---
id: "alin-worksheet-npc-asistensi-7-aljabar-linear-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 7 Aljabar Linear"
paper_slug: "alin-asistensi-7-2025"
question_number: 6
question_label: "Slide 12"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$1 + x$"
  - key: "b"
    text: "$3 + x - 2x^2$"
  - key: "c"
    text: "$0$"
  - key: "d"
    text: "$3x + 2x^2$"
correct_choice: "b"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-7-aljabar-linear-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 7 Aljabar Linear.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The four answer options are handwritten on the slide and were read from a 300 dpi render."
  - "The deck's answer slide (p. 13) states B with the computations for each option."
---

## Problem

Diberikan ruang hasil kali dalam $P^2$ dengan fungsi hasil kali dalam berikut:

$$\langle p,q \rangle = p_0q_0 + 2p_1q_1 + 3p_2q_2$$

untuk setiap vektor $p = p(x) = p_0 + p_1x + p_2x^2$ dan $q = q(x) = q_0 + q_1x + q_2x^2$ di $P^2$.

Polinomial berikut ini yang TIDAK ortogonal dengan $2 - x + x^2$ adalah..

a. $1 + x$

b. $3 + x - 2x^2$

c. $0$

d. $3x + 2x^2$

## Hint

Represent each polynomial by its coefficient triple and apply the weighted formula to the pair. Orthogonal means the result is zero.

## Solution

Write $2 - x + x^2$ as the coefficient triple $(2,-1,1)$. For a polynomial with triple $(q_0,q_1,q_2)$,

$$\langle (2,-1,1), (q_0,q_1,q_2) \rangle = 2q_0 - 2q_1 + 3q_2.$$

Checking each option:

- a. $1 + x$ has triple $(1,1,0)$: $2 - 2 + 0 = 0$, orthogonal.
- b. $3 + x - 2x^2$ has triple $(3,1,-2)$: $6 - 2 - 6 = -2 \neq 0$, not orthogonal.
- c. $0$ has triple $(0,0,0)$: the result is $0$, orthogonal.
- d. $3x + 2x^2$ has triple $(0,3,2)$: $0 - 6 + 6 = 0$, orthogonal.

Hence the polynomial that is not orthogonal to $2 - x + x^2$ is option b.