---
id: "alin-uas-pilgan-uas-alin-20-21-1-q56"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 56
question_label: "56"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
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
correct_choice:
  - "c"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Kalimat berikut ini yang TIDAK ekuivalen dengan "$a$ adalah nilai eigen $A$" adalah...

## Hint

For an eigenvector, the vector must be nonzero. Which sentence forgets that?

## Solution

$a$ is an eigenvalue of $A$ iff $(A - aI)\mathbf{x} = \mathbf{0}$ has a nontrivial solution.

- **a** is equivalent: $\det(aI - A) = (-1)^n\det(A - aI)$, so it vanishes exactly when $a$ is an eigenvalue.
- **b** is equivalent: it asks for a nontrivial solution of $(A - aI)\mathbf{x} = \mathbf{0}$.
- **d** is equivalent: this is the characteristic equation.
- **c** is not equivalent as written: $\mathbf{x} = \mathbf{0}$ satisfies $A\mathbf{x} = a\mathbf{x}$ for every scalar $a$, so the sentence would make every real $a$ an eigenvalue. It becomes equivalent only with the extra condition $\mathbf{x} \neq \mathbf{0}$.

The answer is **c**.
