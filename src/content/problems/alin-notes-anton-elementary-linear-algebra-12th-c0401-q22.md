---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.6 (Function Approximation; Fourier Series)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 22
question_label: "6.6 Exercise 5"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q22.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Find the least squares approximation of $\sin \pi x$ over the interval $[-1, 1]$ by a polynomial of the form $a_0 + a_1x + a_2x^2$.

b. Find the mean square error of the approximation.

## Hint

Use $\langle f, g\rangle = \int_{-1}^1 f(x)g(x)\, dx$ and the basis $\{1, x, x^2\}$. The function $\sin \pi x$ is odd, so only the coefficient of $x$ is nonzero.

## Solution

Use $\langle f, g\rangle = \int_{-1}^1 f(x)g(x)\, dx$ and the basis $\{1, x, x^2\}$. The moments of the basis are
$$\langle 1, 1\rangle = 2, \quad \langle 1, x\rangle = 0, \quad \langle 1, x^2\rangle = \frac{2}{3}, \quad \langle x, x\rangle = \frac{2}{3}, \quad \langle x, x^2\rangle = 0, \quad \langle x^2, x^2\rangle = \frac{2}{5}.$$
For $f(x) = \sin \pi x$,
$$\langle f, 1\rangle = 0, \qquad \langle f, x\rangle = 2\int_0^1 x\sin \pi x\, dx = \frac{2}{\pi}, \qquad \langle f, x^2\rangle = 0,$$
because the first and third integrands are odd.

**a.** The normal equations are
$$2a_0 + \frac{2}{3}a_2 = 0, \qquad \frac{2}{3}a_1 = \frac{2}{\pi}, \qquad \frac{2}{3}a_0 + \frac{2}{5}a_2 = 0.$$
The second gives $a_1 = \frac{3}{\pi}$, and the coefficient matrix of the first and third has determinant $\frac{16}{45} \neq 0$, so $a_0 = a_2 = 0$. Hence
$$g(x) = \frac{3}{\pi}x.$$

**b.** Since $\sin \pi x - g$ is orthogonal to $g$,
$$\int_{-1}^1 (\sin \pi x - g)^2\, dx = \int_{-1}^1 \sin^2\pi x\, dx - \frac{3}{\pi}\cdot\frac{2}{\pi} = 1 - \frac{6}{\pi^2} \approx 0.392.$$
