---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 12
question_label: "Nilai eigen matriks pangkat"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 34)"
rubric_files: []
has_diagram: false
---

## Problem

Nilai eigen matriks pangkat

Nilai eigen dari $A$ adalah $0$, $2$, dan $3$.

$$A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{pmatrix}$$

Akan dihitung nilai eigen untuk $A^2 = \begin{pmatrix} -1 & 5 & 5 \\ -6 & 12 & 12 \\ -4 & 2 & 2 \end{pmatrix}$, $A^{13}$, $A^{20}$.

## Hint

Use Teorema 7.1: if $\lambda$ is an eigenvalue of $A$ with eigenvector $v$, then $A^n v = \lambda^n v$.

## Solution

Let $v \neq 0$ with $Av = \lambda v$. Multiplying by $A$ repeatedly,

$$Av = \lambda v, \qquad A^2v = A(\lambda v) = \lambda Av = \lambda^2 v, \qquad A^n v = \lambda^n v,$$

so $\lambda^n$ is an eigenvalue of $A^n$.

Applying this to the eigenvalues $0$, $2$, $3$ of $A$:

- For $A^2$: $0^2 = 0$, $2^2 = 4$, $3^2 = 9$. The eigenvalues are $0$, $4$ and $9$. This is consistent with the displayed $A^2$: its trace is $-1 + 12 + 2 = 13 = 0 + 4 + 9$ and its determinant is $0$.
- For $A^{13}$: the eigenvalues are $0$, $2^{13} = 8192$ and $3^{13} = 1594323$.
- For $A^{20}$: the eigenvalues are $0$, $2^{20} = 1048576$ and $3^{20} = 3486784401$.

So, if the eigenvalues of $A$ are known, the eigenvalues of $A^n$ follow directly without computing $A^n$.
