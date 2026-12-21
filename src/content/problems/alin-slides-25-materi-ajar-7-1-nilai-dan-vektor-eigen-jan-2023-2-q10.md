---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 10
question_label: "Contoh: nilai eigen matriks pangkat"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (p. 28)"
rubric_files: []
has_diagram: false
---

## Problem

Nilai eigen matriks pangkat

Nilai eigen dari $A$ adalah $0$, $2$, dan $3$.

$$A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{bmatrix}$$

Akan dihitung nilai eigen untuk $A^2 = \begin{bmatrix} -1 & 5 & 5 \\ -6 & 12 & 12 \\ -4 & 2 & 2 \end{bmatrix}$, $A^{13}$, $A^{20}$.

## Hint

If $Av = \lambda v$, then $A^n v = \lambda^n v$. Apply this to each known eigenvalue.

## Solution

If $A\vec{v} = \lambda\vec{v}$ for a nonzero $\vec{v}$, then

$$A^n\vec{v} = \lambda^n\vec{v}.$$

This follows by induction: $A^2\vec{v} = A(\lambda\vec{v}) = \lambda A\vec{v} = \lambda^2\vec{v}$, and repeating the step gives the claim for every positive integer $n$. Hence the eigenvalues of $A^n$ are the $n$-th powers of the eigenvalues of $A$.

With eigenvalues $0$, $2$, $3$:

- $A^2$: $0^2 = 0$, $2^2 = 4$, $3^2 = 9$.
- $A^{13}$: $0$, $2^{13} = 8192$, $3^{13} = 1594323$.
- $A^{20}$: $0$, $2^{20} = 1048576$, $3^{20} = 3486784401$.

The displayed $A^2 = \begin{bmatrix} -1 & 5 & 5 \\ -6 & 12 & 12 \\ -4 & 2 & 2 \end{bmatrix}$ agrees with $A \cdot A$, and its eigenvalues are indeed $0$, $4$, and $9$.
