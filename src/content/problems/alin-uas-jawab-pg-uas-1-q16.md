---
id: "alin-uas-jawab-pg-uas-1-q16"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 16
question_label: "16"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 5)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 5)"
has_diagram: false
---

## Problem

Untuk suatu matriks $A$, multiplisitas geometri dari setiap nilai Eigen kurang dari atau sama dengan multiplisitas aljabarnya.

## Hint

Compare the dimension of the eigenspace with the multiplicity of the eigenvalue as a root of the characteristic polynomial.

## Solution

**True.** For an eigenvalue $\lambda$, the geometric multiplicity is $\dim \operatorname{Null}(A - \lambda I) = n - \operatorname{rank}(A - \lambda I)$, and the algebraic multiplicity is the multiplicity of $\lambda$ as a root of $\det(A - \lambda I)$. Since the eigenspace is contained in the generalized eigenspace, $\text{geo} \le \text{alg}$ always holds.

## Rubric Notes

Source markings: **True** is highlighted and also saved.
