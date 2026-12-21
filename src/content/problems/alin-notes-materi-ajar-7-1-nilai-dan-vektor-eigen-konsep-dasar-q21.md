---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 21
question_label: "Kelipatan skalar vektor eigen"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 45-46)"
rubric_files: []
has_diagram: false
---

## Problem

Kelipatan skalar vektor eigen

Diberikan $A$. Diketahui bahwa $x$ adalah vektor eigen $A$ yang bersesuaian dengan nilai eigen $2$. Selidiki apakah $\frac{1}{2}x$, $10x$, $5x$ juga vektor-vektor eigen $A$.

$$A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{pmatrix}, \quad x = \begin{pmatrix} -4 \\ -6 \\ 2 \end{pmatrix}, \quad \frac{1}{2}x = \begin{pmatrix} -2 \\ -3 \\ 1 \end{pmatrix}, \quad 10x = \begin{pmatrix} -40 \\ -60 \\ 20 \end{pmatrix}, \quad 5x = \begin{pmatrix} -20 \\ -30 \\ 10 \end{pmatrix}$$

Bagaimana jika skalarnya $0$?

## Hint

Compute $A(kx)$ using $Ax = 2x$. A scalar multiple of an eigenvector is again an eigenvector as long as it is nonzero.

## Solution

First check the given fact:

$$Ax = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{pmatrix}\begin{pmatrix} -4 \\ -6 \\ 2 \end{pmatrix} = \begin{pmatrix} -8 \\ -12 \\ 4 \end{pmatrix} = 2x.$$

For any scalar $k$,

$$A(kx) = kAx = k(2x) = 2(kx).$$

So every nonzero multiple of $x$ is again an eigenvector with the same eigenvalue $2$:

$$A\left(\frac{1}{2}x\right) = 2\left(\frac{1}{2}x\right), \qquad A(10x) = 2(10x), \qquad A(5x) = 2(5x).$$

Explicitly,

$$A\left(\frac{1}{2}x\right) = \begin{pmatrix} -4 \\ -6 \\ 2 \end{pmatrix}, \qquad A(10x) = \begin{pmatrix} -80 \\ -120 \\ 40 \end{pmatrix}, \qquad A(5x) = \begin{pmatrix} -40 \\ -60 \\ 20 \end{pmatrix}.$$

If the scalar is $0$, then $0x = 0$ is the zero vector, which is not an eigenvector. So the multiples that are eigenvectors are exactly those with $k \neq 0$.
