---
id: "alin-npc-lk-04-q08"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 8
question_label: "C2"
points: 3
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK4/LK4_NVE_Rev01_Mei2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Vektor $\mathbf{u}$ merupakan vektor eigen dari $A$ yang bersesuaian dengan nilai eigen $3$, maka $2\mathbf{u}$ juga vektor eigen dari $A$ yang bersesuaian dengan nilai eigen $3$.

## Hint

Use $A\mathbf{u} = 3\mathbf{u}$ and the linearity of $A$.

## Solution

**BENAR.** Since $A\mathbf{u} = 3\mathbf{u}$ and $\mathbf{u} \neq \mathbf{0}$,

$$A(2\mathbf{u}) = 2A\mathbf{u} = 2(3\mathbf{u}) = 3(2\mathbf{u}).$$

Also $2\mathbf{u} \neq \mathbf{0}$, so $2\mathbf{u}$ is an eigenvector with the same eigenvalue $3$. In general, every nonzero scalar multiple of an eigenvector is again an eigenvector with the same eigenvalue.
