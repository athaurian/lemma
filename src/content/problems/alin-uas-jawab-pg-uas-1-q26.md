---
id: "alin-uas-jawab-pg-uas-1-q26"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 26
question_label: "26"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "Nilai eigen bisa bernilai pecahan"
  - key: "b"
    text: "Setiap nilai eigen bersesuaian dengan satu vektor eigen"
  - key: "c"
    text: "Nilai eigen bisa berupa bilangan kompleks"
  - key: "d"
    text: "$A$ memiliki paling banyak $n$ nilai eigen berbeda"
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 8)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 8)"
has_diagram: false
---

## Problem

Berikut ini kalimat mengenai nilai eigen $A_{n \times n}$ yang SALAH adalah...

a. Nilai eigen bisa bernilai pecahan

b. Setiap nilai eigen bersesuaian dengan satu vektor eigen

c. Nilai eigen bisa berupa bilangan kompleks

d. $A$ memiliki paling banyak $n$ nilai eigen berbeda

## Hint

An eigenvalue comes with a whole eigenspace of eigenvectors, not a single one.

## Solution

The answer is **b**. Every nonzero vector in the eigenspace $E_\lambda$ is an eigenvector for $\lambda$, so there are infinitely many of them when $\lambda$ is an eigenvalue. For instance $A = 2I$ has the single eigenvalue $2$, and every nonzero vector is an eigenvector. Statement a is possible (e.g. $\operatorname{diag}(1/2, 1)$), c is possible (a rotation matrix has eigenvalues $\pm i$), and d is true because the characteristic polynomial has degree $n$.

## Rubric Notes

Source markings: **b** is highlighted and also saved.
