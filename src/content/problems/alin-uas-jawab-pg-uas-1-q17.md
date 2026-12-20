---
id: "alin-uas-jawab-pg-uas-1-q17"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 17
question_label: "17"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 6)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 6)"
has_diagram: false
audit_notes:
  - "The token (5) is printed at the end of the statement and was transcribed verbatim."
---

## Problem

$A$ matriks persegi $n \times n$ dengan entri-entri real, maka $A$ mempunyai paling banyak $n$ nilai eigen real berbeda dan paling sedikit satu nilai eigen real. (5)

## Hint

A real characteristic polynomial of even degree need not have a real root.

## Solution

**False.** The first claim is true: the characteristic polynomial has degree $n$, so it has at most $n$ distinct real roots. The second claim fails for even $n$: $A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ is real but has eigenvalues $\pm i$. For odd $n$ a real eigenvalue is guaranteed.

## Rubric Notes

Source markings: **False** is highlighted and also saved.
