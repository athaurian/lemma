---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q116"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 56
question_label: "56"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Det}(aI - A) = 0$'
  - key: "b"
    text: 'Terdapat solusi tidak trivial SPL homogen $A\mathbf{x} = a\mathbf{x}$'
  - key: "c"
    text: 'Terdapat vektor $\mathbf{x}$ sedemikian hingga $A\mathbf{x} = a\mathbf{x}$'
  - key: "d"
    text: '$a$ adalah penyelesaian persamaan karakteristik $\det(A - aI) = 0$'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 38)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: d is selected and c is highlighted as the corrected answer."
---

## Problem

Kalimat berikut ini yang TIDAK ekuivalen dengan '$a$ adalah nilai eigen $A$' adalah...

a. $\operatorname{Det}(aI - A) = 0$

b. Terdapat solusi tidak trivial SPL homogen $A\mathbf{x} = a\mathbf{x}$

c. Terdapat vektor $\mathbf{x}$ sedemikian hingga $A\mathbf{x} = a\mathbf{x}$

d. $a$ adalah penyelesaian persamaan karakteristik $\det(A - aI) = 0$

## Hint

The definition of an eigenvalue requires a nonzero eigenvector.

## Solution

- a. and d. are equivalent to $a$ being an eigenvalue, since $\det(aI - A) = (-1)^{n}\det(A - aI)$.
- b. is equivalent: $A\mathbf{x} = a\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$ means $(A - aI)\mathbf{x} = \mathbf{0}$ has a nontrivial solution.
- c. is not equivalent: $\mathbf{x} = \mathbf{0}$ satisfies $A\mathbf{x} = a\mathbf{x}$ for every $a$, so the statement is always true.

The answer is **c**.
