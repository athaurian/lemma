---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 12
question_label: "Kelipatan skalar vektor eigen"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (pp. 35-36)"
rubric_files: []
has_diagram: false
---

## Problem

Kelipatan skalar vektor eigen

Diberikan $A$. Diketahui bahwa $x$ adalah vektor eigen $A$ yang bersesuaian dengan nilai eigen $2$. Selidiki apakah $\frac{1}{2}x$, $10x$, $5x$ juga vektor-vektor eigen $A$

$$A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{bmatrix}, \quad x = \begin{bmatrix} -4 \\ -6 \\ 2 \end{bmatrix}$$

$$\frac{1}{2}x = \begin{bmatrix} -2 \\ -3 \\ 1 \end{bmatrix}, \qquad 10x = \begin{bmatrix} -40 \\ -60 \\ 20 \end{bmatrix}, \qquad 5x = \begin{bmatrix} -20 \\ -30 \\ 10 \end{bmatrix}$$

Bagaimana jika skalarnya $0$?

## Hint

Use $A(cx) = c(Ax)$ and the known relation $Ax = 2x$. Check the zero scalar separately, since the zero vector is not an eigenvector.

## Solution

Since $x$ is an eigenvector with eigenvalue $2$,

$$Ax = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{bmatrix}\begin{bmatrix} -4 \\ -6 \\ 2 \end{bmatrix} = \begin{bmatrix} -8 \\ -12 \\ 4 \end{bmatrix} = 2x.$$

For any scalar $c$,

$$A(cx) = c(Ax) = c(2x) = 2(cx).$$

So every nonzero scalar multiple of $x$ is again an eigenvector with the same eigenvalue $2$:

- $c = 10$: $A(10x) = 2(10x)$, and directly $A(10x) = \begin{bmatrix} -80 \\ -120 \\ 40 \end{bmatrix} = 2(10x)$.
- $c = 5$: $A(5x) = 2(5x)$.
- $c = \frac{1}{2}$: $A\left(\frac{1}{2}x\right) = 2\left(\frac{1}{2}x\right)$, and directly $A\left(\frac{1}{2}x\right) = \begin{bmatrix} -4 \\ -6 \\ 2 \end{bmatrix} = 2\left(\frac{1}{2}x\right)$.

If the scalar is $0$, then $0x = 0$ is the zero vector, and the zero vector is not an eigenvector. The statement holds only for nonzero scalar multiples. The slide's summary: "Kelipatan skalar (tak nol) dari vektor eigen adalah vektor eigen yang bersesuaian dengan nilai eigen yang sama".
