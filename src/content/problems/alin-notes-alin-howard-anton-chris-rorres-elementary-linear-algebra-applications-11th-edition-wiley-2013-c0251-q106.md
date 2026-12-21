---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 106
question_label: "4.9 Exercise 40"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q106.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In $\mathbb{R}^3$ the orthogonal projections onto the $x$-axis, $y$-axis, and $z$-axis are

$$T_1(x, y, z) = (x, 0, 0), \quad T_2(x, y, z) = (0, y, 0), \quad T_3(x, y, z) = (0, 0, z)$$

respectively.

(a) Show that the orthogonal projections onto the coordinate axes are matrix operators, and then find their standard matrices.

(b) Show that if $T: \mathbb{R}^3 \to \mathbb{R}^3$ is an orthogonal projection onto one of the coordinate axes, then for every vector $\mathbf{x}$ in $\mathbb{R}^3$, the vectors $T(\mathbf{x})$ and $\mathbf{x} - T(\mathbf{x})$ are orthogonal.

(c) Make a sketch showing $\mathbf{x}$ and $\mathbf{x} - T(\mathbf{x})$ in the case where $T$ is the orthogonal projection onto the $x$-axis.

## Hint

Each $T_i$ is multiplication by a matrix with a single 1 on the diagonal. For (b) compute the dot product, or use $P^2 = P$ and $P^T = P$.

## Solution

**(a)** Each $T_i$ is multiplication by a matrix:

$$T_1(\mathbf{x}) = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}\mathbf{x}, \quad T_2(\mathbf{x}) = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}\mathbf{x}, \quad T_3(\mathbf{x}) = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\mathbf{x},$$

so the standard matrices are $\operatorname{diag}(1, 0, 0)$, $\operatorname{diag}(0, 1, 0)$, and $\operatorname{diag}(0, 0, 1)$.

**(b)** For $T_1$: $T_1(\mathbf{x}) = (x, 0, 0)$ and $\mathbf{x} - T_1(\mathbf{x}) = (0, y, z)$, so

$$T_1(\mathbf{x}) \cdot (\mathbf{x} - T_1(\mathbf{x})) = x \cdot 0 + 0 \cdot y + 0 \cdot z = 0.$$

The same computation works for $T_2$ and $T_3$. In general, if $P$ is the standard matrix, then $P^T = P$ and $P^2 = P$, so

$$(P\mathbf{x}) \cdot (\mathbf{x} - P\mathbf{x}) = \mathbf{x}^T P^T (I - P)\mathbf{x} = \mathbf{x}^T (P - P^2)\mathbf{x} = 0.$$

**(c)** For $T = T_1$ the vector $\mathbf{x} = (x, y, z)$ decomposes as the sum of $T(\mathbf{x}) = (x, 0, 0)$, which lies on the $x$-axis, and $\mathbf{x} - T(\mathbf{x}) = (0, y, z)$, which lies in the $yz$-plane and is perpendicular to the $x$-axis. The sketch is a right triangle with hypotenuse $\mathbf{x}$, one leg along the $x$-axis from the origin to $(x, 0, 0)$, and the other leg from $(x, 0, 0)$ to $(x, y, z)$, with a right angle at $(x, 0, 0)$.
