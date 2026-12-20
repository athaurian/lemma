---
id: "alin-uas-pilgan-uas-alin-20-21-1-q63"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 63
question_label: "63"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "False"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 20)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Ruang Eigen dari suatu nilai Eigen hanya terdiri dari vektor-vektor Eigen yang bersesuaian dengan nilai Eigen tersebut.

## Hint

Does the eigenspace contain the zero vector? Is zero an eigenvector?

## Solution

The eigenspace is

$$E_\lambda = \operatorname{Null}(A - \lambda I) = \{\mathbf{x} : A\mathbf{x} = \lambda\mathbf{x}\},$$

which is a subspace: in particular it contains $\mathbf{0}$. But an eigenvector is by definition a **nonzero** vector, so $\mathbf{0}$ belongs to $E_\lambda$ without being an eigenvector. The eigenspace consists of the eigenvectors for $\lambda$ together with the zero vector, so the statement "only consists of eigenvectors" is **False**.
