---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q53.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

1. Verify that each matrix is orthogonal, and find its inverse.
(a) $A = \begin{bmatrix} 3/5 & -4/5 \\ 4/5 & 3/5 \end{bmatrix}$
(b) $B = \begin{bmatrix} 4/5 & 0 & -3/5 \\ -9/25 & 4/5 & -12/25 \\ 12/25 & 3/5 & 16/25 \end{bmatrix}$

## Hint

A square matrix is orthogonal exactly when its rows form an orthonormal set, that is, when $AA^T = I$. An orthogonal matrix is invertible and its inverse is its transpose.

## Solution

(a) The rows of $A$ are $(3/5, -4/5)$ and $(4/5, 3/5)$. Each has length $\sqrt{9/25 + 16/25} = 1$ and their dot product is $12/25 - 12/25 = 0$, so the rows are orthonormal and
$$AA^T = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
Hence $A$ is orthogonal and $A^{-1} = A^T = \begin{bmatrix} 3/5 & 4/5 \\ -4/5 & 3/5 \end{bmatrix}$.

(b) The rows of $B$ are $\mathbf{r}_1 = (4/5, 0, -3/5)$, $\mathbf{r}_2 = (-9/25, 4/5, -12/25)$ and $\mathbf{r}_3 = (12/25, 3/5, 16/25)$. Their squared lengths are
$$\|\mathbf{r}_1\|^2 = \frac{16+9}{25} = 1, \quad \|\mathbf{r}_2\|^2 = \frac{81+400+144}{625} = 1, \quad \|\mathbf{r}_3\|^2 = \frac{144+225+256}{625} = 1,$$
and the pairwise dot products are
$$\mathbf{r}_1\cdot\mathbf{r}_2 = -\frac{36}{125}+\frac{36}{125} = 0, \quad \mathbf{r}_1\cdot\mathbf{r}_3 = \frac{48}{125}-\frac{48}{125} = 0, \quad \mathbf{r}_2\cdot\mathbf{r}_3 = -\frac{108}{625}+\frac{300}{625}-\frac{192}{625} = 0.$$
Thus $BB^T = I$, $B$ is orthogonal, and
$$B^{-1} = B^T = \begin{bmatrix} 4/5 & -9/25 & 12/25 \\ 0 & 4/5 & 3/5 \\ -3/5 & -12/25 & 16/25 \end{bmatrix}.$$
