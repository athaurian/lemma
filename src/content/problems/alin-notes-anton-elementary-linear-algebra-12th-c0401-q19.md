---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.6 (Function Approximation; Fourier Series)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 19
question_label: "6.6 Exercise 2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q19.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the least squares approximation of $f(x) = x^2$ over the interval $[0, 2\pi]$ by

a. a trigonometric polynomial of order 3 or less.

b. a trigonometric polynomial of order $n$ or less.

## Hint

Compute the Fourier coefficients of $x^2$ for the inner product $\langle f, g\rangle = \int_0^{2\pi} f(x)g(x)\, dx$. Two integrations by parts give $\int_0^{2\pi} x^2\cos kx\, dx = \frac{4\pi}{k^2}$ and $\int_0^{2\pi} x^2\sin kx\, dx = -\frac{4\pi^2}{k}$.

## Solution

The least squares approximation is the orthogonal projection of $f$ on the span of $1, \cos x, \sin x, \ldots, \cos nx, \sin nx$, with coefficients
$$a_0 = \frac{1}{\pi}\int_0^{2\pi} x^2\, dx, \qquad a_k = \frac{1}{\pi}\int_0^{2\pi} x^2\cos kx\, dx, \qquad b_k = \frac{1}{\pi}\int_0^{2\pi} x^2\sin kx\, dx.$$
First,
$$a_0 = \frac{1}{\pi}\left[\frac{x^3}{3}\right]_0^{2\pi} = \frac{8\pi^2}{3}.$$
Two integrations by parts give
$$\int_0^{2\pi} x^2\cos kx\, dx = \left[\frac{x^2\sin kx}{k}\right]_0^{2\pi} - \frac{2}{k}\int_0^{2\pi} x\sin kx\, dx = -\frac{2}{k}\left(-\frac{2\pi}{k}\right) = \frac{4\pi}{k^2},$$
so $a_k = \frac{4}{k^2}$. Similarly,
$$\int_0^{2\pi} x^2\sin kx\, dx = \left[-\frac{x^2\cos kx}{k}\right]_0^{2\pi} + \frac{2}{k}\int_0^{2\pi} x\cos kx\, dx = -\frac{4\pi^2}{k},$$
so $b_k = -\frac{4\pi}{k}$.

**a.** For order 3,
$$x^2 \approx \frac{4\pi^2}{3} + 4\cos x - 4\pi\sin x + \cos 2x - 2\pi\sin 2x + \frac{4}{9}\cos 3x - \frac{4\pi}{3}\sin 3x.$$

**b.** For order $n$,
$$x^2 \approx \frac{4\pi^2}{3} + \sum_{k=1}^{n}\left(\frac{4}{k^2}\cos kx - \frac{4\pi}{k}\sin kx\right).$$
