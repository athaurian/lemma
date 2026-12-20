---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q14"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 14
question_label: "NO 14"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$0$ (polinomial nol)'
  - key: "b"
    text: '$1 + x$'
  - key: "c"
    text: '$3 + x - 2x^2$'
  - key: "d"
    text: '$3x + 2x^2$'
correct_choice: "c"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 27-28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source writes P² for the space of polynomials of degree at most 2."
---

## Problem

Diberikan ruang hasil kali dalam $P^2$ dengan fungsi hasil kali dalam berikut:
$$(p,q) = p_0q_0 + 2p_1q_1 + 3p_2q_2$$
untuk setiap vektor $p(x) = p_0 + p_1x + p_2x^2$ dan $q(x) = q_0 + q_1x + q_2x^2$ di $P^2$.

Polinomial berikut ini yang **TIDAK** ortogonal dengan $2 - x + x^2$ adalah ....

a. $0$ (polinomial nol)

b. $1 + x$

c. $3 + x - 2x^2$

d. $3x + 2x^2$

## Hint

Use the coefficients as coordinates and compute the inner product with $2 - x + x^2$, whose coefficient vector is $(2,-1,1)$.

## Solution

The polynomial $2 - x + x^2$ has coefficient vector $w = (2,-1,1)$. For an option with coefficient vector $v = (v_0,v_1,v_2)$,
$$\langle v,w\rangle = 2v_0 - 2v_1 + 3v_2.$$

- a. $v = (0,0,0)$: $2(0) - 2(0) + 3(0) = 0$, orthogonal.
- b. $v = (1,1,0)$: $2(1) - 2(1) + 3(0) = 0$, orthogonal.
- c. $v = (3,1,-2)$: $2(3) - 2(1) + 3(-2) = 6 - 2 - 6 = -2 \ne 0$, not orthogonal.
- d. $v = (0,3,2)$: $2(0) - 2(3) + 3(2) = -6 + 6 = 0$, orthogonal.

The answer is **c**, $3 + x - 2x^2$.
