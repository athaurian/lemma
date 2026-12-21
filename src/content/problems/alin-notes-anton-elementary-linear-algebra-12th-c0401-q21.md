---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.6 (Function Approximation; Fourier Series)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 21
question_label: "6.6 Exercise 4"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q21.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Find the least squares approximation of $e^x$ over the interval $[0, 1]$ by a polynomial of the form $a_0 + a_1x$.

b. Find the mean square error of the approximation.

## Hint

Use $\langle f, g\rangle = \int_0^1 f(x)g(x)\, dx$ and the basis $\{1, x\}$, then solve the $2 \times 2$ normal equations. Recall $\int_0^1 xe^x\, dx = 1$.

## Solution

Use $\langle f, g\rangle = \int_0^1 f(x)g(x)\, dx$ and the basis $\{1, x\}$. The inner products are
$$\langle 1, 1\rangle = 1, \quad \langle 1, x\rangle = \frac{1}{2}, \quad \langle x, x\rangle = \frac{1}{3}, \quad \langle e^x, 1\rangle = e - 1, \quad \langle e^x, x\rangle = 1,$$
since $\int_0^1 xe^x\, dx = [xe^x - e^x]_0^1 = 1$.

**a.** The normal equations for $g = a_0 + a_1x$ are
$$a_0 + \frac{1}{2}a_1 = e - 1, \qquad \frac{1}{2}a_0 + \frac{1}{3}a_1 = 1.$$
The coefficient matrix has determinant $\frac{1}{12}$, so
$$a_0 = 4e - 10, \qquad a_1 = 18 - 6e,$$
and the least squares approximation is
$$g(x) = (4e - 10) + (18 - 6e)x.$$

**b.** Since $e^x - g$ is orthogonal to $g$,
$$\int_0^1 (e^x - g)^2\, dx = \int_0^1 e^{2x}\, dx - \left[a_0(e - 1) + a_1\right] = \frac{e^2 - 1}{2} - \left(4e^2 - 20e + 28\right) = \frac{-7e^2 + 40e - 57}{2} \approx 0.00394.$$
