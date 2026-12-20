---
id: "alin-npc-lk-04-q09"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 9
question_label: "C3"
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
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK4/LK4_NVE_Rev01_Mei2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Vektor $\mathbf{u}$ dan $\mathbf{v}$ merupakan vektor eigen dari $A$ yang bersesuaian dengan nilai eigen yang sama. Maka, $\mathbf{u}$ dan $\mathbf{v}$ pasti bergantung linear.

## Hint

An eigenspace can have dimension larger than one. Think of the identity matrix.

## Solution

**SALAH.** Eigenvectors belonging to the same eigenvalue can be linearly independent. For example, with $A = I_{2}$ every nonzero vector is an eigenvector for $\lambda = 1$, and

$$\mathbf{u} = (1,0)^{T}, \qquad \mathbf{v} = (0,1)^{T}$$

are independent. In general $E_{\lambda} = Null(A - \lambda I)$ can have dimension $n - \operatorname{rank}(A - \lambda I)$, which may be greater than $1$. Only when this dimension is $1$ must any two eigenvectors for $\lambda$ be dependent.
