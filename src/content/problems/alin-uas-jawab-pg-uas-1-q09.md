---
id: "alin-uas-jawab-pg-uas-1-q09"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 9
question_label: "9"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 3)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 3)"
has_diagram: false
---

## Problem

Vektor $2x + x^2$ dan $1 + x - x^2$ ortogonal di ruang hasil kali dalam $P^2$ dengan hasil kali dalam $\langle \mathbf{p}, \mathbf{q} \rangle = p_0q_0 + p_1q_1 + 3p_2q_2$ dengan $\mathbf{p} = p_0 + p_1x + p_2x^2$ dan $\mathbf{q} = q_0 + q_1x + q_2x^2$.

## Hint

Read off the coefficients and substitute them into the given weighted inner product.

## Solution

**False.** For $p = 2x + x^2$ we have $(p_0,p_1,p_2) = (0,2,1)$, and for $q = 1 + x - x^2$ we have $(q_0,q_1,q_2) = (1,1,-1)$. Then

$$\langle p, q \rangle = 0\cdot 1 + 2\cdot 1 + 3\cdot 1 \cdot (-1) = 2 - 3 = -1 \neq 0,$$

so the two vectors are not orthogonal.

## Rubric Notes

Source markings: **False** is highlighted and also saved.
