---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 13
question_label: "Contoh: menentukan ruang eigen"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (p. 40)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh: Menentukan ruang eigen $E_\lambda$

Diberikan matriks $A$ dan salah satu nilai eigennya, yaitu $\lambda = 3$. Akan ditentukan semua vektor eigen yang bersesuaian dengan $\lambda = 3$.

$$A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{bmatrix}$$

## Hint

Solve the homogeneous system $(A - \lambda I)x = 0$ for $\lambda = 3$ and describe its solution set.

## Solution

Form $A - 3I$ and the homogeneous system $(A - 3I)x = 0$:

$$A - 3I = \begin{bmatrix} 1 - 3 & 1 & 1 \\ 0 & 3 - 3 & 3 \\ -2 & 1 & 1 - 3 \end{bmatrix} = \begin{bmatrix} -2 & 1 & 1 \\ 0 & 0 & 3 \\ -2 & 1 & -2 \end{bmatrix},$$

$$\begin{bmatrix} -2 & 1 & 1 \\ 0 & 0 & 3 \\ -2 & 1 & -2 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$

The equations are

$$\begin{aligned} -2x_1 + x_2 + x_3 &= 0 \\ 3x_3 &= 0 \\ -2x_1 + x_2 - 2x_3 &= 0 \end{aligned}$$

From $3x_3 = 0$ we get $x_3 = 0$. The first equation then gives $x_2 = 2x_1$. With $x_1 = a$,

$$x_1 = a, \qquad x_2 = 2a, \qquad x_3 = 0.$$

So the solution set is

$$\left\{ a\begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix} : a \in \mathbb{R} \right\},$$

and the set of eigenvectors corresponding to $\lambda = 3$ is

$$\left\{ a\begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix} : a \ne 0, a \in \mathbb{R} \right\}.$$

The eigenspace is $E_3 = \operatorname{Null}(A - 3I) = \operatorname{span}\left\{\begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix}\right\}$, with basis $\left\{\begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix}\right\}$.
