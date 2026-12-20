---
id: "alin-uas-jawab-pg-uas-1-q28"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 28
question_label: "28"
points: 1
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$T$ adalah surjektif"
  - key: "b"
    text: "$T$ mempunyai inverse"
  - key: "c"
    text: "$\\operatorname{Kernel}(T) = \\{\\mathbf{0}\\}$, $\\mathbf{0}$ adalah matriks nol berukuran $n \\times n$."
  - key: "d"
    text: "$\\operatorname{Rank}(T) = n$"
correct_choice: "d"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 9)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 9)"
has_diagram: false
audit_notes:
  - "The key highlights b, but b is a true property of T. The answer d was chosen and the discrepancy is recorded in Rubric Notes."
---

## Problem

Diberikan fungsi $T$ di himpunan semua matriks $n \times n$ yang memetakan matriks ke transposenya, $T : M \to M$ didefinisikan $T(A) = A^T$. Berikut ini yang **bukan** sifat dari $T$ adalah...

a. $T$ adalah surjektif

b. $T$ mempunyai inverse

c. $\operatorname{Kernel}(T) = \{\mathbf{0}\}$, $\mathbf{0}$ adalah matriks nol berukuran $n \times n$.

d. $\operatorname{Rank}(T) = n$

## Hint

$T$ is its own inverse. What is the dimension of the space $M_{n \times n}$ it acts on?

## Solution

The answer is **d**. Since $T(T(A)) = (A^T)^T = A$, the map $T$ is an involution: it is invertible, surjective, and its kernel is $\{\mathbf{0}\}$, so a, b and c are genuine properties. As a linear operator on $M_{n \times n}$, a space of dimension $n^2$, $T$ has rank $n^2$, not $n$ (they agree only for $n = 1$).

## Rubric Notes

Source markings: **b** is highlighted (the intended answer), the saved answer is a.

[Verification Note: $T \circ T$ is the identity, so $T$ does have an inverse and b is a true property. The rank of $T$ on $M_{n \times n}$ is $n^2$, so d is the statement that is not a property of $T$.]
