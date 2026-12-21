---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q200"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 200
question_label: "8.4 Exercise 18"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q200.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $D : P_2 \to P_2$ be the differentiation operator $D(p) = p'(x)$.

a. Find the matrix for $D$ relative to the basis $B = \{\mathbf{p}_1, \mathbf{p}_2, \mathbf{p}_3\}$ for $P_2$ in which $\mathbf{p}_1 = 2$, $\mathbf{p}_2 = 2-3x$, $\mathbf{p}_3 = 2-3x+8x^{2}$.

b. Use the matrix in part (a) to compute $D(6-6x+24x^{2})$.

## Hint

Differentiate each basis polynomial and express the result in $B$: $D(\mathbf{p}_1) = 0$, $D(\mathbf{p}_2) = -3 = -\frac32\mathbf{p}_1$, $D(\mathbf{p}_3) = -3+16x$.

## Solution

**a.** $D(\mathbf{p}_1) = 0$, $D(\mathbf{p}_2) = -3 = -\frac32\mathbf{p}_1$, and $D(\mathbf{p}_3) = -3+16x = \frac{23}{6}\mathbf{p}_1 - \frac{16}{3}\mathbf{p}_2$, so
$$[D]_B = \begin{bmatrix} 0 & -\frac32 & \frac{23}{6} \\[2pt] 0 & 0 & -\frac{16}{3} \\[2pt] 0 & 0 & 0 \end{bmatrix}.$$

**b.** $6-6x+24x^{2} = 1\mathbf{p}_1 - 1\mathbf{p}_2 + 3\mathbf{p}_3$, so $[p]_B = (1,-1,3)^{T}$ and
$$[D]_B\begin{bmatrix} 1 \\ -1 \\ 3 \end{bmatrix} = \begin{bmatrix} 13 \\ -16 \\ 0 \end{bmatrix}.$$
Hence $D(p) = 13\mathbf{p}_1 - 16\mathbf{p}_2 = 26 - 16(2-3x) = -6+48x$, as expected.
