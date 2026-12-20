---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q199"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q199.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---
## Problem

Let $Ax = b$ be the system in Exercise 31.
$$4x + y + z + w = 6$$
$$3x + 7y - z + w = 1$$
$$7x + 3y - 5z + 8w = -3$$
$$x + y + z + 2w = 3$$
(a) Solve by Cramer’s rule.
(b) Solve by Gauss–Jordan elimination.
(c) Which method involves fewer computations?

## Hint

For Cramer’s rule build four replaced determinants on top of $\det(A) = -424$. For Gauss–Jordan, reduce the $4 \times 5$ augmented matrix to reduced row echelon form and compare the amount of arithmetic.

## Solution

The system has
$$A = \begin{bmatrix} 4 & 1 & 1 & 1 \\ 3 & 7 & -1 & 1 \\ 7 & 3 & -5 & 8 \\ 1 & 1 & 1 & 2 \end{bmatrix}, \qquad b = \begin{bmatrix} 6 \\ 1 \\ -3 \\ 3 \end{bmatrix}, \qquad \det(A) = -424.$$

(a) Replacing the columns of $A$ by $b$ in turn,
$$\det(A_x) = -424, \quad \det(A_y) = 0, \quad \det(A_z) = -848, \quad \det(A_w) = 0,$$
so
$$x = \frac{-424}{-424} = 1, \quad y = 0, \quad z = \frac{-848}{-424} = 2, \quad w = 0.$$

(b) Reduce the augmented matrix
$$\begin{bmatrix} 4 & 1 & 1 & 1 & 6 \\ 3 & 7 & -1 & 1 & 1 \\ 7 & 3 & -5 & 8 & -3 \\ 1 & 1 & 1 & 2 & 3 \end{bmatrix}.$$
Interchange $R_1$ and $R_4$, then eliminate the first column:
$$\begin{bmatrix} 1 & 1 & 1 & 2 & 3 \\ 0 & 4 & -4 & -5 & -8 \\ 0 & -4 & -12 & -6 & -24 \\ 0 & -3 & -3 & -7 & -6 \end{bmatrix}.$$
Continuing the elimination in columns 2, 3 and 4 leads to
$$\begin{bmatrix} 1 & 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 2 \\ 0 & 0 & 0 & 1 & 0 \end{bmatrix},$$
so $x = 1$, $y = 0$, $z = 2$, $w = 0$, the same solution as in (a).

(c) Gauss–Jordan elimination involves fewer computations. Cramer’s rule needs five $4 \times 4$ determinants, and a single $4 \times 4$ determinant costs $24$ signed products of four entries by cofactor expansion, so about $120$ such products in total. Gauss–Jordan works on one $4 \times 5$ array and needs on the order of $n^3$ elementary operations, which is far cheaper for $n = 4$ and the gap grows with $n$.
