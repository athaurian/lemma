---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q99"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 39
question_label: "39"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Null}(A) = R^{n}$'
  - key: "b"
    text: '$A^{-1}$ ortogonal'
  - key: "c"
    text: '$A^{T}$ ortogonal'
  - key: "d"
    text: '$\det(2A) = 2^{n}\det(A)$'
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 32)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: d is selected and a is highlighted as the corrected answer."
---

## Problem

Berikut ini BUKAN sifat orthogonal matriks $A_{n \times n}$ ...

a. $\operatorname{Null}(A) = R^{n}$

b. $A^{-1}$ ortogonal

c. $A^{T}$ ortogonal

d. $\det(2A) = 2^{n}\det(A)$

## Hint

An orthogonal matrix is invertible, with $A^{-1} = A^{T}$, so its null space is the smallest possible.

## Solution

An orthogonal matrix satisfies $A^{T}A = I$, so $A$ is invertible and $\operatorname{Null}(A) = \{\mathbf{0}\}$, never $R^{n}$ for $n \ge 1$. Hence a is not a property.

The others are true: $A^{-1} = A^{T}$ is orthogonal, $A^{T}$ is orthogonal, and $\det(2A) = 2^{n}\det(A)$ holds for every $n \times n$ matrix by multilinearity of the determinant.

The answer is **a**.
