---
id: "alin-notes-7-1-nve-shared-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 8
question_label: "Contoh: nilai eigen matriks pangkat"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-7-1-nve-shared-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 21)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh Nilai eigen matriks pangkat

$$A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{bmatrix}$$

mempunyai nilai eigen $0$, $2$, dan $3$.

Akan dihitung nilai eigen untuk $A^2$, $A^{13}$, $A^{20}$:

$$A^2 = \begin{bmatrix} -1 & 5 & 5 \\ -6 & 12 & 12 \\ -4 & 2 & 2 \end{bmatrix}$$

## Hint

If $Av = \lambda v$, then $A^n v = \lambda^n v$. Apply this to each known eigenvalue.

## Solution

Since $A$ has eigenvalues $0$, $2$ and $3$, the powers have eigenvalues

- $A^2$: $0^2 = 0$, $2^2 = 4$, $3^2 = 9$;
- $A^{13}$: $0$, $2^{13} = 8192$, $3^{13} = 1594323$;
- $A^{20}$: $0$, $2^{20} = 1048576$, $3^{20} = 3486784401$.

The displayed $A^2$ agrees with $A \cdot A = \begin{bmatrix} -1 & 5 & 5 \\ -6 & 12 & 12 \\ -4 & 2 & 2 \end{bmatrix}$, and its eigenvalues are indeed $0$, $4$ and $9$. Because eigenvalues of powers are the powers of the eigenvalues, no further matrix multiplication is needed.
