---
id: "alin-uas-jawab-pg-uas-1-q27"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 27
question_label: "27"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$f(\\mathbf{a}, \\mathbf{b}) = a_1b_1 + 2a_2b_2 + a_3b_3$"
  - key: "b"
    text: "$\\langle \\mathbf{a}, \\mathbf{b} \\rangle = 2a_1b_1 + a_2b_2$"
  - key: "c"
    text: "$\\langle \\mathbf{a}, \\mathbf{b} \\rangle = b_1 + a_2b_2 + 3a_3b_3$"
  - key: "d"
    text: "$f(\\mathbf{a}, \\mathbf{b}) = 4a_1b_1 + a_2b_2 - a_3b_3$"
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 9)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 9)"
has_diagram: false
---

## Problem

Diberikan ruang vektor $R^3$ dan sembarang vektor $a = (a_1, a_2, a_3)$ dan $b = (b_1, b_2, b_3)$. Fungsi berikut ini yang merupakan hasil kali dalam di $R^3$ adalah...

a. $f(\mathbf{a}, \mathbf{b}) = a_1b_1 + 2a_2b_2 + a_3b_3$

b. $\langle \mathbf{a}, \mathbf{b} \rangle = 2a_1b_1 + a_2b_2$

c. $\langle \mathbf{a}, \mathbf{b} \rangle = b_1 + a_2b_2 + 3a_3b_3$

d. $f(\mathbf{a}, \mathbf{b}) = 4a_1b_1 + a_2b_2 - a_3b_3$

## Hint

An inner product must be symmetric, bilinear and positive definite. Test $\langle \mathbf{v}, \mathbf{v} \rangle > 0$ for $\mathbf{v} \neq 0$.

## Solution

The answer is **a**. The form $a_1b_1 + 2a_2b_2 + a_3b_3$ is symmetric and bilinear with positive weights $1, 2, 1$, so $\langle \mathbf{v}, \mathbf{v} \rangle = v_1^2 + 2v_2^2 + v_3^2 > 0$ for $\mathbf{v} \neq 0$. Option b fails positivity: $\mathbf{v} = (0,0,1)$ gives $0$. Option c is not linear in $\mathbf{a}$ because of the isolated $b_1$ term. Option d fails positivity: $\mathbf{v} = (0,0,1)$ gives $-1$.

## Rubric Notes

Source markings: **a** is highlighted and also saved.
