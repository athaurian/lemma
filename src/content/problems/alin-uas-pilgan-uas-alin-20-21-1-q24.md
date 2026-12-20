---
id: "alin-uas-pilgan-uas-alin-20-21-1-q24"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 24
question_label: "24"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\mathbf{b}$ berada di $\operatorname{Col}(A)$.'
  - key: "b"
    text: 'Solusi SPL dan solusi persamaan normalnya sama.'
  - key: "c"
    text: 'Matriks augmented dan koefisien SPL tersebut mempunyai nulitas yang sama.'
  - key: "d"
    text: '$\mathbf{b}$ dapat disajikan sebagai kombinasi linear kolom-kolom $A$.'
correct_choice:
  - "c"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diketahui bahwa $A\mathbf{x} = \mathbf{b}$ konsisten, maka kalimat berikut ini yang bisa SALAH adalah...

## Hint

Count the columns: the augmented matrix has one more column than $A$, and consistency equates their ranks.

## Solution

If $A\mathbf{x} = \mathbf{b}$ is consistent, then $\mathbf{b} \in \operatorname{Col}(A)$. That is exactly statement **a**, and **d** is the same fact written as a linear combination of the columns. **b** is also true: when the system is consistent, the solution sets of $A\mathbf{x} = \mathbf{b}$ and of the normal equations $A^T A\mathbf{x} = A^T\mathbf{b}$ coincide.

**c** is the one that can fail. The augmented matrix $[A \mid \mathbf{b}]$ has $n + 1$ columns, and consistency gives $\operatorname{rank}([A \mid \mathbf{b}]) = \operatorname{rank}(A)$, hence

$$\operatorname{nulitas}([A \mid \mathbf{b}]) = (n + 1) - \operatorname{rank}(A) = \operatorname{nulitas}(A) + 1.$$

The two nullities always differ by $1$, so **c** is false (and therefore the answer to "which can be wrong").
