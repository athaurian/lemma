---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 72
question_label: "7.1 Exercise 23"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q72.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

23. The set $S = \{1/\sqrt{3}, (1/\sqrt{2})x, \sqrt{3/2}\,x^2 - \sqrt{2/3}\}$ is an orthonormal basis for $P_2$ with respect to the evaluation inner product at the points $x_0 = -1$, $x_1 = 0$, $x_2 = 1$. Let $p = p(x) = 1 + x + x^2$ and $q = q(x) = 2x - x^2$.

a. Find $(p)_S$ and $(q)_S$.

b. Use Theorem 7.1.4 to compute $\|p\|$, $d(p, q)$ and $\langle p, q\rangle$.

## Hint

For the evaluation inner product, $\langle f, g\rangle = f(-1)g(-1) + f(0)g(0) + f(1)g(1)$. The coordinates in an orthonormal basis are the inner products with the basis vectors.

## Solution

**a.** Let $e_1 = 1/\sqrt{3}$, $e_2 = x/\sqrt{2}$, $e_3 = \sqrt{3/2}\,x^2 - \sqrt{2/3}$. Since $S$ is orthonormal,
$$(p)_S = \begin{bmatrix} \langle p, e_1\rangle \\ \langle p, e_2\rangle \\ \langle p, e_3\rangle \end{bmatrix} = \begin{bmatrix} (1+1+3)/\sqrt{3} \\ (-1+0+3)/\sqrt{2} \\ (1-2+3)/\sqrt{6} \end{bmatrix} = \begin{bmatrix} 5/\sqrt{3} \\ \sqrt{2} \\ 2/\sqrt{6} \end{bmatrix},$$
and
$$(q)_S = \begin{bmatrix} \langle q, e_1\rangle \\ \langle q, e_2\rangle \\ \langle q, e_3\rangle \end{bmatrix} = \begin{bmatrix} (-3+0+1)/\sqrt{3} \\ (3+0+1)/\sqrt{2} \\ (-3+0+1)/\sqrt{6} \end{bmatrix} = \begin{bmatrix} -2/\sqrt{3} \\ 2\sqrt{2} \\ -2/\sqrt{6} \end{bmatrix}.$$

**b.** By Theorem 7.1.4 the inner product and norm equal those of the coordinate vectors:
$$\|p\|^2 = \frac{25}{3}+2+\frac{4}{6} = 11, \qquad \|q\|^2 = \frac{4}{3}+8+\frac{4}{6} = 10,$$
$$\langle p, q\rangle = -\frac{10}{3}+4-\frac{4}{6} = 0.$$
So $\|p\| = \sqrt{11}$ and
$$d(p, q) = \|p-q\| = \sqrt{\|p\|^2+\|q\|^2-2\langle p, q\rangle} = \sqrt{11+10} = \sqrt{21}.$$
