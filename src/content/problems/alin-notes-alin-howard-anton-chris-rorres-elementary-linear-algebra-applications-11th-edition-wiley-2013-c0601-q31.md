---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.11 (Computed Tomography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1011"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q31.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF pp. 636-637 / book pp. 622-623)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Setting $x_k^{(p)} = (x_{k1}^{(p)}, x_{k2}^{(p)})$, show that the three projection equations
$$x_k^{(p)} = x_{k-1}^{(p)} + \frac{b_k - a_k^T x_{k-1}^{(p)}}{a_k^T a_k} a_k, \qquad k = 1, 2, 3$$
for the three lines in Equation (5) can be written as
$$k = 1: \quad x_{11}^{(p)} = \frac{1}{2}\left[2 + x_{01}^{(p)} - x_{02}^{(p)}\right], \quad x_{12}^{(p)} = \frac{1}{2}\left[2 - x_{01}^{(p)} + x_{02}^{(p)}\right]$$
$$k = 2: \quad x_{21}^{(p)} = \frac{1}{5}\left[-2 + 4x_{11}^{(p)} + 2x_{12}^{(p)}\right], \quad x_{22}^{(p)} = \frac{1}{5}\left[4 + 2x_{11}^{(p)} + x_{12}^{(p)}\right]$$
$$k = 3: \quad x_{31}^{(p)} = \frac{1}{10}\left[9 + x_{21}^{(p)} + 3x_{22}^{(p)}\right], \quad x_{32}^{(p)} = \frac{1}{10}\left[-3 + 3x_{21}^{(p)} + 9x_{22}^{(p)}\right]$$
where $(x_{01}^{(p+1)}, x_{02}^{(p+1)}) = (x_{31}^{(p)}, x_{32}^{(p)})$ for $p = 1, 2, \ldots$.

(b) Show that the three pairs of equations in part (a) can be combined to produce
$$x_{31}^{(p)} = \frac{1}{20}\left[28 + x_{31}^{(p-1)} - x_{32}^{(p-1)}\right]$$
$$x_{32}^{(p)} = \frac{1}{20}\left[24 + 3x_{31}^{(p-1)} - 3x_{32}^{(p-1)}\right]$$
where $(x_{31}^{(0)}, x_{32}^{(0)}) = (x_{01}^{(1)}, x_{02}^{(1)}) = \mathbf{x}_0^{(1)}$ for $p = 1, 2, \ldots$. [Note: Using this pair of equations, we can perform one complete cycle of three orthogonal projections in a single step.]

(c) Because $\mathbf{x}_3^{(p)}$ tends to the limit point $\mathbf{x}_3^*$ as $p \to \infty$, the equations in part (b) become
$$x_{31}^* = \frac{1}{20}\left[28 + x_{31}^* - x_{32}^*\right]$$
$$x_{32}^* = \frac{1}{20}\left[24 + 3x_{31}^* - 3x_{32}^*\right]$$
as $p \to \infty$. Solve this linear system for $\mathbf{x}_3^* = (x_{31}^*, x_{32}^*)$.

## Hint

For each line $a_k^Tx = b_k$, read off $a_k$ and $b_k$ and substitute into the projection formula. To combine the three steps, substitute the $k = 1$ formulas into the $k = 2$ formulas and those into the $k = 3$ formulas.

## Solution

The three lines of Equation (5) are $L_1: x_1 + x_2 = 2$, $L_2: x_1 - 2x_2 = -2$, $L_3: 3x_1 - x_2 = 3$, so
$$a_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, b_1 = 2, \qquad a_2 = \begin{bmatrix} 1 \\ -2 \end{bmatrix}, b_2 = -2, \qquad a_3 = \begin{bmatrix} 3 \\ -1 \end{bmatrix}, b_3 = 3,$$
with $a_1^Ta_1 = 2$, $a_2^Ta_2 = 5$, $a_3^Ta_3 = 10$.

**(a)** For $k = 1$,
$$x_1^{(p)} = x_0^{(p)} + \frac{2 - x_{01}^{(p)} - x_{02}^{(p)}}{2}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} \frac{1}{2}(2 + x_{01}^{(p)} - x_{02}^{(p)}) \\ \frac{1}{2}(2 - x_{01}^{(p)} + x_{02}^{(p)}) \end{bmatrix}.$$
For $k = 2$,
$$x_2^{(p)} = x_1^{(p)} + \frac{-2 - x_{11}^{(p)} + 2x_{12}^{(p)}}{5}\begin{bmatrix} 1 \\ -2 \end{bmatrix} = \begin{bmatrix} \frac{1}{5}(-2 + 4x_{11}^{(p)} + 2x_{12}^{(p)}) \\ \frac{1}{5}(4 + 2x_{11}^{(p)} + x_{12}^{(p)}) \end{bmatrix}.$$
For $k = 3$,
$$x_3^{(p)} = x_2^{(p)} + \frac{3 - 3x_{21}^{(p)} + x_{22}^{(p)}}{10}\begin{bmatrix} 3 \\ -1 \end{bmatrix} = \begin{bmatrix} \frac{1}{10}(9 + x_{21}^{(p)} + 3x_{22}^{(p)}) \\ \frac{1}{10}(-3 + 3x_{21}^{(p)} + 9x_{22}^{(p)}) \end{bmatrix}.$$

**(b)** Substituting the $k = 1$ pair into the $k = 2$ pair, and the result into the $k = 3$ pair, then collecting terms and using $x_{01}^{(p)} = x_{31}^{(p-1)}$, $x_{02}^{(p)} = x_{32}^{(p-1)}$, gives
$$x_{31}^{(p)} = \frac{1}{20}\left[28 + x_{31}^{(p-1)} - x_{32}^{(p-1)}\right], \qquad x_{32}^{(p)} = \frac{1}{20}\left[24 + 3x_{31}^{(p-1)} - 3x_{32}^{(p-1)}\right].$$

**(c)** The limiting equations are
$$19x_{31}^* + x_{32}^* = 28, \qquad -3x_{31}^* + 23x_{32}^* = 24.$$
From the first, $x_{32}^* = 28 - 19x_{31}^*$. Substituting into the second,
$$-3x_{31}^* + 23(28 - 19x_{31}^*) = 24 \iff 644 - 440x_{31}^* = 24 \iff x_{31}^* = \frac{620}{440} = \frac{31}{22},$$
and then $x_{32}^* = 28 - 19\cdot\frac{31}{22} = \frac{616 - 589}{22} = \frac{27}{22}$. So
$$\mathbf{x}_3^* = \left(\frac{31}{22}, \frac{27}{22}\right) \approx (1.40909, 1.22727),$$
in agreement with the limit cycle stated in Example 1.
