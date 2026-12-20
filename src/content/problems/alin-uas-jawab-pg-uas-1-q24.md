---
id: "alin-uas-jawab-pg-uas-1-q24"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 24
question_label: "24"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$\\mathbf{b}$ berada di $\\operatorname{Coll}(A)$."
  - key: "b"
    text: "Solusi SPL dan solusi persamaan normalnya sama."
  - key: "c"
    text: "Matriks augmented dan koefisien SPL tersebut mempunyai nulitas yang sama."
  - key: "d"
    text: "$\\mathbf{b}$ dapat disajikan sebagai kombinasi linear kolom-kolom $A$."
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 8)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 8)"
has_diagram: false
---

## Problem

Diketahui bahwa $A\mathbf{x} = \mathbf{b}$ konsisten, maka kalimat berikut ini yang bisa SALAH adalah...

a. $\mathbf{b}$ berada di $\operatorname{Coll}(A)$.

b. Solusi SPL dan solusi persamaan normalnya sama.

c. Matriks augmented dan koefisien SPL tersebut mempunyai nulitas yang sama.

d. $\mathbf{b}$ dapat disajikan sebagai kombinasi linear kolom-kolom $A$.

## Hint

Appending a column to a consistent system raises the number of columns by one without raising the rank.

## Solution

The answer is **c**. For a consistent system $\operatorname{rank}[A|\mathbf{b}] = \operatorname{rank}(A)$, hence

$$\operatorname{nulitas}[A|\mathbf{b}] = (n+1) - \operatorname{rank}(A) = \operatorname{nulitas}(A) + 1,$$

so the two nullities differ and c is false. Statements a and d are restatements of consistency, and b holds because for $\mathbf{b} \in \operatorname{Col}(A)$ the normal equations $A^TA\mathbf{x} = A^T\mathbf{b}$ are equivalent to $A\mathbf{x} = \mathbf{b}$.

## Rubric Notes

Source markings: **c** is highlighted and also saved.
