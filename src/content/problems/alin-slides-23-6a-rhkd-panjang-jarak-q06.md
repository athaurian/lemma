---
id: "alin-slides-23-6a-rhkd-panjang-jarak-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - RHKD Panjang Jarak (23_6a)"
paper_slug: "alin-slides-23-6a-rhkd-panjang-jarak"
question_number: 6
question_label: "Bukan hasil kali dalam di P3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/23_6a RHKD Panjang Jarak .pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the RHKD Panjang Jarak deck. The sidebar repeats the unweighted formula from the previous slide, but the definition in the body is the one used."
  - "Academic year and term are not printed on the slides."
---

## Problem

Bukan hasil kali dalam di $P^3$

Dua sembarang vektor di $P^3$
$$\mathbf{p} = a_0 + a_1x + a_2x^2 + a_3x^3$$
$$\mathbf{q} = b_0 + b_1x + b_2x^2 + b_3x^3$$

Didefinisikan:
$$\langle \mathbf{p}, \mathbf{q} \rangle = 2a_0b_0 + 2a_1b_1 - 7a_2b_2 + 3a_3b_3$$

Apakah fungsi $\langle \mathbf{p}, \mathbf{q} \rangle$ merupakan hasil kali dalam di $P^3$?

[Petunjuk: ambil $\mathbf{p} = 1 + x + x^2 + x^3$ tunjukkan bahwa aksioma 4 tidak dipenuhi]

## Hint

A single polynomial with $\langle \mathbf{p}, \mathbf{p} \rangle = 0$ but $\mathbf{p} \neq \mathbf{0}$ already violates the positivity axiom.

## Solution

Take $\mathbf{p} = 1 + x + x^2 + x^3$, so $a_0 = a_1 = a_2 = a_3 = 1$. Then
$$\langle \mathbf{p}, \mathbf{p} \rangle = 2 \cdot 1 \cdot 1 + 2 \cdot 1 \cdot 1 - 7 \cdot 1 \cdot 1 + 3 \cdot 1 \cdot 1 = 2 + 2 - 7 + 3 = 0.$$
The polynomial $\mathbf{p}$ is not the zero polynomial, yet its inner product with itself is $0$. Axiom 4 (positivity) is violated, so $\langle \mathbf{p}, \mathbf{q} \rangle$ is not an inner product on $P^3$.

The form is symmetric and bilinear, since it is a weighted dot product on the coefficient vectors $(a_0, a_1, a_2, a_3)$ with weights $2$, $2$, $-7$, $3$. Only the negative weight $-7$ makes positivity fail.
