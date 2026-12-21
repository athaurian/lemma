---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q84"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 24
question_label: "24"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\mathbf{b}$ berada di $\operatorname{Coll}(A)$.'
  - key: "b"
    text: 'Solusi SPL dan solusi persamaan normalnya sama.'
  - key: "c"
    text: 'Matriks augmented dan koefisien SPL tersebut mempunyai nulitas yang sama.'
  - key: "d"
    text: '$\mathbf{b}$ dapat disajikan sebagai kombinasi linear kolom-kolom $A$.'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: c is selected and highlighted."
---

## Problem

Diketahui bahwa $A\mathbf{x} = \mathbf{b}$ konsisten, maka kalimat berikut ini yang bisa SALAH adalah...

a. $\mathbf{b}$ berada di $\operatorname{Coll}(A)$.

b. Solusi SPL dan solusi persamaan normalnya sama.

c. Matriks augmented dan koefisien SPL tersebut mempunyai nulitas yang sama.

d. $\mathbf{b}$ dapat disajikan sebagai kombinasi linear kolom-kolom $A$.

## Hint

Consistency means $\operatorname{rank}(A) = \operatorname{rank}([A \mid \mathbf{b}])$. Compare nullities using the column counts.

## Solution

Consistency of $A\mathbf{x} = \mathbf{b}$ means $\mathbf{b} \in \operatorname{Coll}(A)$, which makes a and d true.

- b. is true: any solution of $A\mathbf{x} = \mathbf{b}$ satisfies the normal equation, and conversely a normal solution $\mathbf{x}$ has $A\mathbf{x} - \mathbf{b} \in \operatorname{Coll}(A) \cap \operatorname{Coll}(A)^{\perp} = \{0\}$.
- c. can be false: the augmented matrix has one more column while the ranks agree, so $\operatorname{nullity}([A \mid \mathbf{b}]) = \operatorname{nullity}(A) + 1$.

The answer is **c**.
