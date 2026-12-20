---
id: 'alin-uas-pilgan-uas-searchable-q37'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 37
question_label: "37"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'matrix-algebra'
difficulty: 2
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice:
  - 'True'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 12)'
rubric_files: []
has_diagram: false
---

## Problem

Jika $A$ similar dengan $B$, dan $B$ similar dengan $Z$ maka multiplisitas aljabar untuk setiap nilai eigen $A$ sama dengan $Z$.

## Hint

Similar matrices have the same characteristic polynomial, and similarity is transitive.

## Solution

Similar matrices have the same characteristic polynomial: if $B = P^{-1}AP$, then

$$\det(B - \lambda I) = \det(P^{-1}(A - \lambda I)P) = \det(A - \lambda I).$$

Similarity is transitive, so $A$ is similar to $Z$ as well. Their characteristic polynomials coincide, hence every eigenvalue has the same algebraic multiplicity in $A$, $B$, and $Z$. The statement is **True** (reading "sama dengan $Z$" as "sama dengan multiplisitas aljabar $Z$").
