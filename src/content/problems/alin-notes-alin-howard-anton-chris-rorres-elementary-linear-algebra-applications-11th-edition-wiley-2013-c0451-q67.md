---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, suppose that $T$ is a mapping whose domain is the vector space $M_{22}$. In each part, determine whether $T$ is a linear transformation, and if so, find its kernel.

1. (a) $T(A) = A^2$
(b) $T(A) = \operatorname{tr}(A)$
(c) $T(A) = A + A^T$

## Hint

A map is linear when $T(A + B) = T(A) + T(B)$ and $T(cA) = cT(A)$ for all matrices and scalars. For a kernel, solve $T(A) = 0$ with $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$.

## Solution

(a) Not linear. Squaring does not distribute over sums: with $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$ we get $A + B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, so $(A+B)^2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, while $A^2 + B^2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$. Homogeneity also fails: $T(2A) = 4A^2 \ne 2A^2$ when $A^2 \ne 0$. Since $T$ is not linear, it has no kernel in the sense of the exercise.

(b) Linear, because the trace is additive and homogeneous: $\operatorname{tr}(A+B) = \operatorname{tr}(A) + \operatorname{tr}(B)$ and $\operatorname{tr}(cA) = c\operatorname{tr}(A)$. The kernel is the set of matrices with $a + d = 0$, a subspace of dimension $3$ with basis
$$\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}, \quad \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \quad \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}.$$

(c) Linear, because $(A+B) + (A+B)^T = (A + A^T) + (B + B^T)$ and $(cA) + (cA)^T = c(A + A^T)$. Its kernel is the set of skew-symmetric matrices, $A^T = -A$, that is matrices of the form $\begin{bmatrix} 0 & b \\ -b & 0 \end{bmatrix}$. This is a subspace of dimension $1$.
