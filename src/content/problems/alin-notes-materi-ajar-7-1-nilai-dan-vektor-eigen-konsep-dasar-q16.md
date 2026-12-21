---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 16
question_label: "8"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 39)"
rubric_files: []
has_diagram: false
---

## Problem

8. Diketahui $A$ mempunyai inverse dan mempunyai nilai eigen $\lambda$. Tentukan nilai eigen $A^{-1}$

## Hint

Start from $Av = \lambda v$ with $v \neq 0$ and multiply both sides by $A^{-1}$.

## Solution

Let $v \neq 0$ with $Av = \lambda v$.

First, $\lambda \neq 0$: if $\lambda = 0$, then $Av = 0$ with $v \neq 0$, which makes $A$ singular, contradicting the existence of $A^{-1}$.

Multiply $Av = \lambda v$ on the left by $A^{-1}$:

$$A^{-1}Av = A^{-1}(\lambda v) \implies v = \lambda A^{-1}v \implies A^{-1}v = \frac{1}{\lambda}v.$$

So $\frac{1}{\lambda}$ is an eigenvalue of $A^{-1}$, with the same eigenvector $v$.

The handwritten answer on the slide is: "$\frac{1}{\lambda}$ adalah nilai eigen $A^{-1}$."
