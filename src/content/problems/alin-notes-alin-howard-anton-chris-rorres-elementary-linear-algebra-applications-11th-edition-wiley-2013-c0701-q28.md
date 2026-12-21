---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.19 (Warps and Morphs)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1019"
question_number: 10
question_label: "T2"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q28.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 720 / book p. 706)"
rubric_files: []
has_diagram: false
---

## Problem

To warp or morph a solid object in $\mathbb{R}^3$ we first partition the object into disjoint tetrahedrons. Let
$$\mathbf{v}_1 = \begin{bmatrix} v_{11} \\ v_{12} \\ v_{13} \end{bmatrix}, \quad \mathbf{v}_2 = \begin{bmatrix} v_{21} \\ v_{22} \\ v_{23} \end{bmatrix}, \quad \mathbf{v}_3 = \begin{bmatrix} v_{31} \\ v_{32} \\ v_{33} \end{bmatrix}, \quad \mathbf{v}_4 = \begin{bmatrix} v_{41} \\ v_{42} \\ v_{43} \end{bmatrix}$$
be four noncoplanar vectors. Then a vector $\mathbf{v} = \begin{bmatrix} v_1 \\ v_2 \\ v_3 \end{bmatrix}$ lies in the solid tetrahedron formed by these four vectors if and only if $\mathbf{v}$ is a convex combination of the three vectors. That is, $\mathbf{v} = c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3+c_4\mathbf{v}_4$ for some nonnegative coefficients $c_1, c_2, c_3, c_4$ whose sum is one.

(a) Show that in this case, $c_1$, $c_2$, $c_3$, and $c_4$ are solutions of the following linear system:
$$\begin{bmatrix} v_{11} & v_{21} & v_{31} & v_{41} \\ v_{12} & v_{22} & v_{32} & v_{42} \\ v_{13} & v_{23} & v_{33} & v_{43} \\ 1 & 1 & 1 & 1 \end{bmatrix}\begin{bmatrix} c_1 \\ c_2 \\ c_3 \\ c_4 \end{bmatrix} = \begin{bmatrix} v_1 \\ v_2 \\ v_3 \\ 1 \end{bmatrix}.$$

In parts (b)-(d) determine whether the vector $\mathbf{v}$ is a convex combination of the vectors $\mathbf{v}_1 = \begin{bmatrix} 2 \\ -6 \\ 1 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} -3 \\ 4 \\ 2 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 7 \\ 2 \\ 3 \end{bmatrix}$, and $\mathbf{v}_4 = \begin{bmatrix} -1 \\ 3 \\ 2 \end{bmatrix}$.

(b) $\mathbf{v} = \begin{bmatrix} 5 \\ 0 \\ 7 \end{bmatrix}$

(c) $\mathbf{v} = \begin{bmatrix} 1 \\ 1 \\ 2 \end{bmatrix}$

(d) $\mathbf{v} = \begin{bmatrix} 1 \\ 2 \\ 2 \end{bmatrix}$

## Hint

The first three rows are the coordinate equations and the last row is the sum condition. The coefficient matrix is invertible because the four vectors are noncoplanar, so the system has a unique solution. Check its signs.

## Solution

(a) The coordinate equations of $\mathbf{v} = \sum_{i=1}^4 c_i\mathbf{v}_i$ are
$$v_r = c_1v_{1r}+c_2v_{2r}+c_3v_{3r}+c_4v_{4r}, \qquad r = 1, 2, 3,$$
and $\sum_{i=1}^4 c_i = 1$ gives the fourth row. These are exactly the displayed equations.

(b) The unique solution is
$$(c_1, c_2, c_3, c_4) = \left( \frac{10}{3}, \frac{106}{3}, \frac{25}{3}, -46 \right).$$
It sums to $1$ but contains negative entries, so $\mathbf{v}$ is not a convex combination.

(c) The unique solution is
$$(c_1, c_2, c_3, c_4) = \left( \frac{2}{9}, \frac{2}{9}, \frac{2}{9}, \frac{1}{3} \right).$$
All coefficients are nonnegative and sum to $1$, so $\mathbf{v}$ is a convex combination.

(d) The unique solution is
$$(c_1, c_2, c_3, c_4) = (0, -1, 0, 2).$$
It sums to $1$ but $c_2 < 0$, so $\mathbf{v}$ is not a convex combination.
