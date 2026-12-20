---
id: 'alin-uas-pilgan-uas-searchable-q55'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 55
question_label: "55"
points: 1
language: "id"
topics:
  - 'linear-transformations'
  - 'determinants'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$T : \begin{pmatrix} 1 & b \\ c & d \end{pmatrix} \mapsto 0$'
  - key: 'b'
    text: '$T : \begin{pmatrix} 1 & b \\ c & d \end{pmatrix} \mapsto a + b + 3c - 2d$'
  - key: 'c'
    text: '$T(A) = \det(A)$'
  - key: 'd'
    text: '$T : A \mapsto \operatorname{trace}(2A)$'
correct_choice:
  - 'c'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 18)'
rubric_files: []
audit_notes:
  - 'The source prints 1 in the top-left entry of the matrix in options a and b, while option b uses a in its formula. Kept verbatim.'
has_diagram: false
---

## Problem

Diberikan fungsi $T$ yang memetakan matriks $2 \times 2$ ke himpunan bilangan nyata. Berikut ini yang **bukan** transformasi linier adalah...

## Hint

Test additivity on the determinant with simple matrices like $I$ and $2I$.

## Solution

- **a** the zero map is linear.
- **b** the map $T(A) = a + b + 3c - 2d$ is a linear functional of the entries.
- **d** $T(A) = \operatorname{trace}(2A) = 2\operatorname{trace}(A)$ is linear.
- **c** the determinant is not linear. For example, with $A = B = I$ in the $2 \times 2$ case, $\det(A + B) = \det(2I) = 4$ while $\det A + \det B = 1 + 1 = 2$.

The answer is **c**.

The matrix in options a and b is printed with $1$ in the top-left entry, while b uses $a$ in the formula. The $1$ is evidently a typo for $a$.
