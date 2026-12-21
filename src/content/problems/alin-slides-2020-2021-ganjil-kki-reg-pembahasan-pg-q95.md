---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q95"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 35
question_label: "35"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$'
  - key: "b"
    text: '$\operatorname{Row}(A) = \operatorname{Coll}(A)$'
  - key: "c"
    text: '$\operatorname{Row}(A) = \operatorname{Row}(A^{T})$'
  - key: "d"
    text: 'Semua jawaban a, b, c BISA benar'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 31)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: d is selected and highlighted."
---

## Problem

$A$ matriks persegi, maka berikut ini pernyataan yang BISA benar adalah...

a. $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$

b. $\operatorname{Row}(A) = \operatorname{Coll}(A)$

c. $\operatorname{Row}(A) = \operatorname{Row}(A^{T})$

d. Semua jawaban a, b, c BISA benar

## Hint

Try a symmetric matrix, for which row space and column space coincide.

## Solution

- a. is always true: the rows of $A^{T}$ are the columns of $A$, so $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$, hence certainly possibly true.
- b. and c. are true for any symmetric matrix $A = A^{T}$, where $\operatorname{Row}(A) = \operatorname{Coll}(A) = \operatorname{Row}(A^{T})$.

Since a is always true and b, c can be true together (take a symmetric matrix), all three can be true. The answer is **d**.
