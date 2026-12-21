---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q123"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 63
question_label: "63"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 40)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: False is selected and highlighted."
---

## Problem

Ruang Eigen dari suatu nilai Eigen hanya terdiri dari vektor-vektor Eigen yang bersesuaian dengan nilai Eigen tersebut.

## Hint

Is the zero vector an eigenvector? Is it in the eigenspace?

## Solution

The statement is **False**. The eigenspace $E_{\lambda} = \operatorname{Null}(A - \lambda I)$ is a subspace, so it contains the zero vector, which is by definition not an eigenvector. It consists of all eigenvectors for $\lambda$ together with $\mathbf{0}$.
