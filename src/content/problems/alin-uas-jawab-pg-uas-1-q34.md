---
id: "alin-uas-jawab-pg-uas-1-q34"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 34
question_label: "34"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Hasil kali semua nilai eigen matriks $A$ adalah nol."
  - key: "b"
    text: "Jika $f : R^n \\to R^n$ dan $f(x) = Ax$, maka $\\operatorname{Range}(f) = R^n - \\{\\mathbf{0}\\}$."
  - key: "c"
    text: "Persamaan $A\\mathbf{x} = \\mathbf{0}$ mempunyai tak hingga banyak solusi."
  - key: "d"
    text: "Himpunan kolom-kolom $A$ merupakan basis $R^n$."
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 11)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 11)"
has_diagram: false
---

## Problem

$A$ adalah matriks persegi sedemikian hingga persamaan $A\mathbf{x} = \mathbf{b}$ konsisten untuk setiap $\mathbf{b} \in R^n$. Maka...

a. Hasil kali semua nilai eigen matriks $A$ adalah nol.

b. Jika $f : R^n \to R^n$ dan $f(x) = Ax$, maka $\operatorname{Range}(f) = R^n - \{\mathbf{0}\}$.

c. Persamaan $A\mathbf{x} = \mathbf{0}$ mempunyai tak hingga banyak solusi.

d. Himpunan kolom-kolom $A$ merupakan basis $R^n$.

## Hint

Consistency for every right-hand side forces the column space to be all of $R^n$.

## Solution

The answer is **d**. If $A\mathbf{x} = \mathbf{b}$ is solvable for every $\mathbf{b} \in R^n$, then $\operatorname{Col}(A) = R^n$, so $A$ is invertible and its $n$ columns form a basis of $R^n$. Consequently $\det A \neq 0$, so the product of the eigenvalues is nonzero (a is false), the range of $f$ is all of $R^n$, including $\mathbf{0}$ (b false), and $A\mathbf{x} = \mathbf{0}$ has only the trivial solution (c false).

## Rubric Notes

Source markings: **d** is highlighted and also saved.
