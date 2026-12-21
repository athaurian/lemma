---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q68"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 8
question_label: "8"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Persamaan normal selalu konsisten'
  - key: "b"
    text: 'jika $Ax = \mathbf{b}$ konsisten, maka penyelesaian kuadrat terkecilnya sama dengan penyelesaian $Ax = \mathbf{b}$.'
  - key: "c"
    text: 'jika baris-baris $A$ bebas linear, maka solusi kuadrat terkecilnya tunggal'
  - key: "d"
    text: 'jika kolom-kolom $A$ bebas linear, maka $A^{T}A$ mempunyai inverse.'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: b is selected and c is highlighted as the intended answer."
  - "Handwritten note: harusnya kolom2 A bebas linear."
---

## Problem

Diberikan $A\mathbf{x} = \mathbf{b}$, berikut ini merupakan pernyataan tentang penyelesaian kuadrat terkecil yang SALAH adalah...

a. Persamaan normal selalu konsisten

b. jika $A\mathbf{x} = \mathbf{b}$ konsisten, maka penyelesaian kuadrat terkecilnya sama dengan penyelesaian $A\mathbf{x} = \mathbf{b}$.

c. jika baris-baris $A$ bebas linear, maka solusi kuadrat terkecilnya tunggal

d. jika kolom-kolom $A$ bebas linear, maka $A^{T}A$ mempunyai inverse.

## Hint

Uniqueness of the least-squares solution comes from independent columns of $A$, not rows.

## Solution

- a. is true: $A^{T}\mathbf{b} \in \operatorname{Coll}(A^{T}) = \operatorname{Coll}(A^{T}A)$, so the normal equation always has a solution.
- b. is true: if $A\mathbf{x} = \mathbf{b}$ is consistent, the residual is already zero and the least-squares solutions are exactly the solutions of the system.
- d. is true: independent columns give $\operatorname{Null}(A) = \{\mathbf{0}\}$, and $\operatorname{Null}(A^{T}A) = \operatorname{Null}(A)$, so $A^{T}A$ is invertible.
- c. is false: independent rows do not make $A^{T}A$ invertible (for example $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$), and then the least-squares solution is not unique.

The answer is **c**.

## Rubric Notes

Source markings: the saved answer is b and c is highlighted, with the note 'harusnya kolom2 A bebas linear' (it should be the columns of A that are linearly independent).
