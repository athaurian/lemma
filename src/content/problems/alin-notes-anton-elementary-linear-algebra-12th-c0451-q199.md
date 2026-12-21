---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q199"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 199
question_label: "8.4 Exercise 17"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q199.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $D : P_2 \to P_2$ be the differentiation operator $D(p) = p'(x)$.

a. Find the matrix for $D$ relative to the basis $B = \{\mathbf{p}_1, \mathbf{p}_2, \mathbf{p}_3\}$ for $P_2$ in which $\mathbf{p}_1 = 1$, $\mathbf{p}_2 = x$, $\mathbf{p}_3 = x^{2}$.

b. Use the matrix in part (a) to compute $D(6-6x+24x^{2})$.

## Hint

$D(\mathbf{p}_1) = 0$, $D(\mathbf{p}_2) = \mathbf{p}_1$, $D(\mathbf{p}_3) = 2\mathbf{p}_2$.

## Solution

**a.**
$$[D]_B = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{bmatrix}.$$

**b.** The coordinate vector of $6-6x+24x^{2}$ is $(6,-6,24)^{T}$, and
$$[D]_B\begin{bmatrix} 6 \\ -6 \\ 24 \end{bmatrix} = \begin{bmatrix} -6 \\ 48 \\ 0 \end{bmatrix},$$
so $D(6-6x+24x^{2}) = -6+48x$.
