---
id: "alin-npc-lk-06-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 8
question_label: "C2"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Matriks berukuran $5 \times 5$ paling sedikit memiliki 1 nilai eigen dan paling banyak memiliki 5 nilai eigen berbeda.

## Hint

The characteristic polynomial has degree $5$. Recall what an odd degree guarantees about real roots.

## Solution

**BENAR.** The characteristic polynomial of a $5 \times 5$ matrix has degree $5$ with real coefficients. Every real polynomial of odd degree has at least one real root (its limits are $+\infty$ at one end and $-\infty$ at the other), so there is at least one real eigenvalue. A degree-$5$ polynomial has at most $5$ distinct roots, so there are at most $5$ distinct eigenvalues. Both bounds are attained: the identity matrix has the single eigenvalue $1$, and $\operatorname{diag}(1,2,3,4,5)$ has five distinct eigenvalues.
