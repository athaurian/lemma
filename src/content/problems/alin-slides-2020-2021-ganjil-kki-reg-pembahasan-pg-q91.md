---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q91"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 31
question_label: "31"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$A$ mempunyai nilai eigen selain 0.'
  - key: "b"
    text: '$A$ dapat didiagonalkan'
  - key: "c"
    text: '$(\operatorname{Coll}(A))^{\perp} = 0$'
  - key: "d"
    text: 'jika $A$ adalah matriks standar transformasi linear $T$, maka $T$ isomorfisma.'
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: b is selected."
---

## Problem

Berikut ini kalimat yang ekuivalen dengan '$A$ mempunyai inverse.', **kecuali**...

a. $A$ mempunyai nilai eigen selain 0.

b. $A$ dapat didiagonalkan

c. $(\operatorname{Coll}(A))^{\perp} = 0$

d. jika $A$ adalah matriks standar transformasi linear $T$, maka $T$ isomorfisma.

## Hint

Look for a condition that does not force $\det(A) \neq 0$.

## Solution

- a. is equivalent: $0$ is an eigenvalue exactly when $\det(A) = 0$.
- c. is equivalent: $\operatorname{Coll}(A)^{\perp} = \operatorname{Null}(A^{T}) = \{0\}$ means $A^{T}$ has full rank.
- d. is equivalent: $T$ is an isomorphism exactly when its standard matrix is invertible.
- b. is not equivalent: the zero matrix is diagonalizable but not invertible.

The answer is **b**.
