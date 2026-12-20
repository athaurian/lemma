---
id: 'alin-uas-pilgan-uas-searchable-q63'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 63
question_label: "63"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'vector-spaces'
difficulty: 2
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice:
  - 'False'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 20)'
rubric_files: []
has_diagram: false
---

## Problem

Ruang Eigen dari suatu nilai Eigen hanya terdiri dari vektor-vektor Eigen yang bersesuaian dengan nilai Eigen tersebut.

## Hint

Is the zero vector an eigenvector? Is it in the eigenspace?

## Solution

The eigenspace of $\lambda$ is $E_\lambda = \operatorname{Null}(A - \lambda I)$, a subspace. It contains the eigenvectors for $\lambda$, but also the zero vector,

$$\mathbf{0} \in E_\lambda, \qquad A\mathbf{0} = \lambda\mathbf{0},$$

and $\mathbf{0}$ is by definition not an eigenvector (eigenvectors are nonzero). The eigenspace is the set of eigenvectors together with $\mathbf{0}$, so it does not consist only of eigenvectors. The statement is **False**.
