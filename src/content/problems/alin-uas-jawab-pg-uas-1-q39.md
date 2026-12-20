---
id: "alin-uas-jawab-pg-uas-1-q39"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 39
question_label: "39"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$\\operatorname{Null}(A) = R^n$"
  - key: "b"
    text: "$A^{-1}$ ortogonal"
  - key: "c"
    text: "$A^T$ ortogonal"
  - key: "d"
    text: "$\\det(2A) = 2^n\\det(A)$"
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 12)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 12)"
has_diagram: false
---

## Problem

Berikut ini BUKAN sifat orthogonal matriks $A_{n \times n}$...

a. $\operatorname{Null}(A) = R^n$

b. $A^{-1}$ ortogonal

c. $A^T$ ortogonal

d. $\det(2A) = 2^n\det(A)$

## Hint

An orthogonal matrix is invertible, so its null space is as small as possible.

## Solution

The answer is **a**. An orthogonal matrix satisfies $A^TA = I$, so it is invertible and $\operatorname{Null}(A) = \{\mathbf{0}\}$, not $R^n$. Statement b holds because $A^{-1} = A^T$ is orthogonal, c holds because the transpose of an orthogonal matrix is orthogonal, and d holds for every $n \times n$ matrix by multilinearity of the determinant.

## Rubric Notes

Source markings: **a** is highlighted (the intended answer), the saved answer is d.
