---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q96"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 36
question_label: "36"
points: 1
language: "id"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Sudut antara $2\mathbf{a}$ dan $2\mathbf{b}$ sama dengan sudut antara $T(\mathbf{a})$ dan $T(\mathbf{b})$'
  - key: "b"
    text: '$\mathbf{a}$ dan $T(\mathbf{a})$ mempunyai panjang yang sama'
  - key: "c"
    text: '$(\operatorname{Det}([T]))^{2} = 1$'
  - key: "d"
    text: 'Semua jawaban lain BENAR'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 32)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: d is selected."
---

## Problem

$T : R^{3} \longrightarrow R^{3}$ merupakan isometri, maka...

a. Sudut antara $2\mathbf{a}$ dan $2\mathbf{b}$ sama dengan sudut antara $T(\mathbf{a})$ dan $T(\mathbf{b})$

b. $\mathbf{a}$ dan $T(\mathbf{a})$ mempunyai panjang yang sama

c. $(\operatorname{Det}([T]))^{2} = 1$

d. Semua jawaban lain BENAR

## Hint

An isometry preserves inner products, hence lengths and angles, and its matrix is orthogonal.

## Solution

An isometry satisfies $\langle T\mathbf{u}, T\mathbf{v} \rangle = \langle \mathbf{u}, \mathbf{v} \rangle$ for all $\mathbf{u}, \mathbf{v}$.

- a. is true: angles are determined by inner products, and scaling both vectors does not change the angle.
- b. is true: $|T\mathbf{a}|^{2} = \langle T\mathbf{a}, T\mathbf{a} \rangle = \langle \mathbf{a}, \mathbf{a} \rangle = |\mathbf{a}|^{2}$.
- c. is true: $[T]$ is orthogonal, so $\det([T]) = \pm 1$.

All three are true, so the answer is **d**.
