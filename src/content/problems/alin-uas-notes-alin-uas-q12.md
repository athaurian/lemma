---
id: "alin-uas-notes-alin-uas-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 12
question_label: "Latihan (a)"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

Apa hubungan ruang eigen $E_\lambda$ dengan ruang Null$(A - \lambda I)$

## Hint

Compare the definitions: a vector is in $E_\lambda$ when $A\bar{x} = \lambda\bar{x}$, and in $\operatorname{Null}(A-\lambda I)$ when $(A-\lambda I)\bar{x} = \bar{0}$.

## Solution

They are the same subspace:
$$E_\lambda = \operatorname{Null}(A - \lambda I).$$
Indeed,
$$E_\lambda = \{\bar{x} : A\bar{x} = \lambda\bar{x}\} = \{\bar{x} : A\bar{x} - \lambda\bar{x} = \bar{0}\} = \{\bar{x} : (A - \lambda I)\bar{x} = \bar{0}\} = \operatorname{Null}(A - \lambda I).$$
Consequences: $E_\lambda$ is a subspace of $\mathbb{R}^n$, its dimension is the geometric multiplicity of $\lambda$, and a basis of $E_\lambda$ is a basis of $\operatorname{Null}(A-\lambda I)$, obtained by solving $(A-\lambda I)\bar{x} = \bar{0}$.