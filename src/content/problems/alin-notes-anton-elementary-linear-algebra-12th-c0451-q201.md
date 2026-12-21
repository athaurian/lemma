---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q201"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 201
question_label: "8.4 Exercise 19"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q201.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $V$ be the vector space of real-valued functions defined on the interval $(-\infty,\infty)$, and let $D : V \to V$ be the differentiation operator.

a. Find the matrix for $D$ relative to the basis $B = \{f_1, f_2, f_3\}$ for $V$ in which $f_1 = 1$, $f_2 = \sin x$, $f_3 = \cos x$.

b. Use the matrix in part (a) to compute $D(2+3\sin x-4\cos x)$.

## Hint

$D(1) = 0$, $D(\sin x) = \cos x$, $D(\cos x) = -\sin x$.

## Solution

**a.**
$$[D]_B = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix}.$$

**b.** The coordinate vector of $2+3\sin x-4\cos x$ is $(2,3,-4)^{T}$, and
$$[D]_B\begin{bmatrix} 2 \\ 3 \\ -4 \end{bmatrix} = \begin{bmatrix} 0 \\ 4 \\ 3 \end{bmatrix},$$
so $D(2+3\sin x-4\cos x) = 4\sin x + 3\cos x$, which matches the direct derivative.
