---
id: "alin-uas-jawab-pg-uas-1-q31"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 31
question_label: "31"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$A$ mempunyai nilai eigen selain 0."
  - key: "b"
    text: "$A$ dapat didiagonalkan"
  - key: "c"
    text: "$(\\operatorname{Coll}(A))^\\perp = \\mathbf{0}$"
  - key: "d"
    text: "Jika $A$ adalah matriks standar transformasi linear $T$, maka $T$ isomorfisma."
correct_choice: "b"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 10)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 10)"
has_diagram: false
audit_notes:
  - "No key marking. The answer was derived and it agrees with the saved answer."
---

## Problem

Berikut ini kalimat yang ekuivalen dengan 'A mempunyai inverse.', **kecuali**...

a. $A$ mempunyai nilai eigen selain 0.

b. $A$ dapat didiagonalkan

c. $(\operatorname{Coll}(A))^\perp = \mathbf{0}$

d. Jika $A$ adalah matriks standar transformasi linear $T$, maka $T$ isomorfisma.

## Hint

Invertibility is about nonzero determinant, equivalently about the column space being everything, not about having a basis of eigenvectors.

## Solution

The answer is **b**. Diagonalizability is not equivalent to invertibility: $\operatorname{diag}(0,1)$ is diagonalizable but singular, and $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ is invertible but not diagonalizable. The others describe invertibility: no zero eigenvalue (a), $\operatorname{Col}(A) = R^n$ (c), and the standard map being an isomorphism (d).

## Rubric Notes

Source markings: no highlight, the saved answer is b.
