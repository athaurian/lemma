---
id: "alin-uas-jawab-pg-uas-1-q63"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 63
question_label: "63"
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
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 20)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 20)"
has_diagram: false
---

## Problem

Ruang Eigen dari suatu nilai Eigen hanya terdiri dari vektor-vektor Eigen yang bersesuaian dengan nilai Eigen tersebut.

## Hint

The eigenspace is a subspace, so it contains the zero vector.

## Solution

**False.** The eigenspace $E_\lambda = \operatorname{Null}(A - \lambda I)$ also contains $\mathbf{0}$, which is not an eigenvector, and it is closed under addition: the sum of two eigenvectors for $\lambda$ need not be an eigenvector only in the sense that it may be $\mathbf{0}$, but it still lies in $E_\lambda$. So $E_\lambda$ consists of the eigenvectors together with the zero vector, plus all their combinations.

## Rubric Notes

Source markings: **False** is highlighted and also saved.
