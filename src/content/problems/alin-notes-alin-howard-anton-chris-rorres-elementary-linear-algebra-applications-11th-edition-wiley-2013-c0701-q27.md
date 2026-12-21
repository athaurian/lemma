---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.19 (Warps and Morphs)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1019"
question_number: 9
question_label: "T1"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q27.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF pp. 719-720 / book pp. 705-706)"
rubric_files: []
has_diagram: false
---

## Problem

To warp or morph a surface in $\mathbb{R}^3$ we must be able to triangulate the surface. Let $\mathbf{v}_1 = \begin{bmatrix} v_{11} \\ v_{12} \\ v_{13} \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} v_{21} \\ v_{22} \\ v_{23} \end{bmatrix}$, and $\mathbf{v}_3 = \begin{bmatrix} v_{31} \\ v_{32} \\ v_{33} \end{bmatrix}$ be three noncollinear vectors on the surface. Then a vector $\mathbf{v} = \begin{bmatrix} v_1 \\ v_2 \\ v_3 \end{bmatrix}$ lies in the triangle formed by these three vectors if and only if $\mathbf{v}$ is a convex combination of the three vectors. That is, $\mathbf{v} = c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3$ for some nonnegative coefficients $c_1$, $c_2$, $c_3$ whose sum is $1$.

(a) Show that in this case, $c_1$, $c_2$, and $c_3$ are solutions of the following linear system:
$$\begin{bmatrix} v_{11} & v_{21} & v_{31} \\ v_{12} & v_{22} & v_{32} \\ v_{13} & v_{23} & v_{33} \\ 1 & 1 & 1 \end{bmatrix}\begin{bmatrix} c_1 \\ c_2 \\ c_3 \end{bmatrix} = \begin{bmatrix} v_1 \\ v_2 \\ v_3 \\ 1 \end{bmatrix}.$$

In parts (b)-(d) determine whether the vector $\mathbf{v}$ is a convex combination of the vectors $\mathbf{v}_1 = \begin{bmatrix} 2 \\ 7 \\ -5 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 3 \\ 0 \\ 9 \end{bmatrix}$, and $\mathbf{v}_3 = \begin{bmatrix} 2 \\ 2 \\ -4 \end{bmatrix}$.

(b) $\mathbf{v} = \frac{1}{4}\begin{bmatrix} 9 \\ 9 \\ 9 \end{bmatrix}$

(c) $\mathbf{v} = \frac{1}{4}\begin{bmatrix} 10 \\ 9 \\ -7 \end{bmatrix}$

(d) $\mathbf{v} = \frac{1}{4}\begin{bmatrix} 13 \\ -7 \\ 50 \end{bmatrix}$

## Hint

The first three rows of the system are the coordinate equations of $\mathbf{v} = c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3$ and the last row is $c_1+c_2+c_3 = 1$. Solve the system and check that all coefficients are nonnegative.

## Solution

(a) The coordinate equations of $\mathbf{v} = c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3$ are
$$\begin{aligned} v_1 &= c_1v_{11}+c_2v_{21}+c_3v_{31}, \\ v_2 &= c_1v_{12}+c_2v_{22}+c_3v_{32}, \\ v_3 &= c_1v_{13}+c_2v_{23}+c_3v_{33}, \end{aligned}$$
and the convexity condition adds $c_1+c_2+c_3 = 1$. Together these are exactly the displayed system.

(b) The first three equations have no common solution with $c_1+c_2+c_3 = 1$ (they give $c_1 = 3/20$, $c_2 = 1/4$, $c_3 = 3/5$ from the first two rows and the sum, but the third row fails), so $\mathbf{v}$ is not a convex combination.

(c) The first two rows together with the sum give $c_1 = 1/4$, $c_2 = 1/2$, $c_3 = 1/4$, but the third row fails, so the system is inconsistent and $\mathbf{v}$ is not a convex combination.

(d) Solving the full system gives
$$\begin{bmatrix} c_1 \\ c_2 \\ c_3 \end{bmatrix} = \begin{bmatrix} -1/4 \\ 5/4 \\ 0 \end{bmatrix}.$$
The coefficients sum to $1$ but $c_1 < 0$, so $\mathbf{v}$ is not a convex combination.
