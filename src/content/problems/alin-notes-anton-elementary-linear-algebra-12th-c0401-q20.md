---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.6 (Function Approximation; Fourier Series)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 20
question_label: "6.6 Exercise 3"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q20.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Find the least squares approximation of $x$ over the interval $[0, 1]$ by a function of the form $a + be^x$.

b. Find the mean square error of the approximation.

## Hint

Use the inner product $\langle f, g\rangle = \int_0^1 f(x)g(x)\, dx$ and the basis $\{1, e^x\}$ of the approximation space. The coefficients $a$, $b$ solve the normal equations built from the inner products of $1$, $e^x$, and $x$.

## Solution

Use $\langle f, g\rangle = \int_0^1 f(x)g(x)\, dx$ and the basis $\{1, e^x\}$. The needed inner products are
$$\langle 1, 1\rangle = 1, \qquad \langle 1, e^x\rangle = e - 1, \qquad \langle e^x, e^x\rangle = \frac{e^2 - 1}{2}, \qquad \langle x, 1\rangle = \frac{1}{2}, \qquad \langle x, e^x\rangle = 1,$$
where $\int_0^1 xe^x\, dx = [xe^x - e^x]_0^1 = 1$.

**a.** The normal equations for $g = a + be^x$ are
$$a + (e - 1)b = \frac{1}{2}, \qquad (e - 1)a + \frac{e^2 - 1}{2}b = 1.$$
The determinant of the coefficient matrix is
$$\frac{e^2 - 1}{2} - (e - 1)^2 = \frac{(e - 1)(3 - e)}{2},$$
so
$$b = \frac{\frac{1}{2}(3 - e)}{\frac{1}{2}(e - 1)(3 - e)} = \frac{1}{e - 1}, \qquad a = \frac{1}{2} - (e - 1)b = -\frac{1}{2}.$$
Thus the least squares approximation is
$$g(x) = -\frac{1}{2} + \frac{e^x}{e - 1}.$$

**b.** Because $x - g$ is orthogonal to $g$,
$$\int_0^1 (x - g)^2\, dx = \int_0^1 x^2\, dx - \int_0^1 xg(x)\, dx = \frac{1}{3} - \left(\frac{a}{2} + b\right) = \frac{1}{3} + \frac{1}{4} - \frac{1}{e - 1} = \frac{7}{12} - \frac{1}{e - 1} \approx 0.00136.$$
