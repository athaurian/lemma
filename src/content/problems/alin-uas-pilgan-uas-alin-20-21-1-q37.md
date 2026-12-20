---
id: "alin-uas-pilgan-uas-alin-20-21-1-q37"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 37
question_label: "37"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "True"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika $A$ similar dengan $B$, dan $B$ similar dengan $Z$ maka multiplisitas aljabar untuk setiap nilai eigen $A$ sama dengan $Z$.

## Hint

Similarity is transitive and preserves the characteristic polynomial.

## Solution

Similarity is transitive: from $A = PBP^{-1}$ and $B = QZQ^{-1}$,

$$A = (PQ)\,Z\,(PQ)^{-1}.$$

Similar matrices have the same characteristic polynomial, $\det(A - \lambda I) = \det(Z - \lambda I)$, so each eigenvalue has the same algebraic multiplicity for $A$, $B$ and $Z$. The statement (read as "the algebraic multiplicities of $A$ equal those of $Z$") is **True**.
