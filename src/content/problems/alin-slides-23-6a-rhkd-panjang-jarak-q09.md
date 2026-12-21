---
id: "alin-slides-23-6a-rhkd-panjang-jarak-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - RHKD Panjang Jarak (23_6a)"
paper_slug: "alin-slides-23-6a-rhkd-panjang-jarak"
question_number: 9
question_label: "Menghitung panjang vektor"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-23-6a-rhkd-panjang-jarak-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/23_6a RHKD Panjang Jarak .pdf (p. 51)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide computation from the RHKD Panjang Jarak deck. The slide prints the task but not the numeric answer."
  - "The slide writes the weights as $2p_0q_0 + p_1q_1 + 3p_2q_2$, so $p_0$, $p_1$, $p_2$ are the coefficients of $1$, $x$, $x^2$."
  - "Academic year and term are not printed on the slides."
---

## Problem

Menghitung panjang vektor

RHKD: $P^2$ didefinisikan: $\langle \mathbf{p}, \mathbf{q} \rangle = 2p_0q_0 + p_1q_1 + 3p_2q_2$

Panjang $\mathbf{p}$ adalah $\sqrt{\langle \mathbf{p}, \mathbf{p} \rangle}$

$p(x) = 2 + 3x + x^2$

## Hint

Substitute the coefficients $p_0 = 2$, $p_1 = 3$, and $p_2 = 1$ into the inner product, then take the square root.

## Solution

For $p(x) = 2 + 3x + x^2$ the coefficients are $p_0 = 2$, $p_1 = 3$, and $p_2 = 1$. Then
$$\langle \mathbf{p}, \mathbf{p} \rangle = 2(2)(2) + (3)(3) + 3(1)(1) = 8 + 9 + 3 = 20,$$
so
$$\lVert \mathbf{p} \rVert = \sqrt{20} = 2\sqrt{5}.$$
