---
id: "alin-npc-lk-06-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 3
question_label: "B3"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $\mathbf{u}$ adalah vektor eigen untuk eigenvalue $\lambda$ dan $\mathbf{w}$ adalah vektor eigen untuk eigenvalue $\alpha$ dengan $\lambda \neq \alpha$, apakah memungkinkan $\mathbf{u}$ dan $\mathbf{w}$ saling kelipatan skalar? Jelaskan secara singkat!

## Hint

Assume $\mathbf{w} = c\mathbf{u}$ and compare $A\mathbf{w}$ computed in two ways.

## Solution

No. Suppose $\mathbf{w} = c\mathbf{u}$ with $c \neq 0$. Since $A\mathbf{u} = \lambda\mathbf{u}$,

$$A\mathbf{w} = A(c\mathbf{u}) = cA\mathbf{u} = c\lambda\mathbf{u} = \lambda\mathbf{w}.$$

But $\mathbf{w}$ is an eigenvector for $\alpha$, so $A\mathbf{w} = \alpha\mathbf{w}$ as well. Hence $(\lambda - \alpha)\mathbf{w} = \mathbf{0}$. Since $\mathbf{w} \neq \mathbf{0}$ (it is an eigenvector), $\lambda = \alpha$, contradicting $\lambda \neq \alpha$. Therefore $\mathbf{u}$ and $\mathbf{w}$ cannot be scalar multiples of each other. Equivalently, eigenvectors belonging to distinct eigenvalues are linearly independent.
