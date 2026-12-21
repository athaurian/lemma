---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q106"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 46
question_label: "46"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Null}(A) = \{0\}$'
  - key: "b"
    text: 'Himpunan kolom-kolom $A$ merupakan basis ortogonal'
  - key: "c"
    text: '$\operatorname{Null}(A)$ ortogonal komplemen dengan $\operatorname{Null}(A^{T})$'
  - key: "d"
    text: '$\operatorname{Row}(A^{T}) = \operatorname{Row}(A)$'
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: c is selected."
---

## Problem

$A$ adalah matriks $n \times n$ yang mempunyai inverse, maka pernyataan berikut BENAR, **kecuali**...

a. $\operatorname{Null}(A) = \{0\}$

b. Himpunan kolom-kolom $A$ merupakan basis ortogonal

c. $\operatorname{Null}(A)$ ortogonal komplemen dengan $\operatorname{Null}(A^{T})$

d. $\operatorname{Row}(A^{T}) = \operatorname{Row}(A)$

## Hint

An invertible matrix has trivial null space, but its columns only form a basis, not necessarily an orthogonal one.

## Solution

- a. is true: invertibility means $\operatorname{Null}(A) = \{0\}$.
- c. is true: $\operatorname{Null}(A) = \{0\} = \operatorname{Null}(A^{T})$ and $\{0\}^{\perp} = R^{n}$, so each is the orthogonal complement of the other, and $\operatorname{Null}(A) \oplus \operatorname{Null}(A^{T}) = R^{n}$.
- d. is true: $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A) = R^{n} = \operatorname{Row}(A)$.
- b. is not always true: the columns of an invertible matrix form a basis, but not necessarily an orthogonal one, for example $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.

The answer is **b**.
