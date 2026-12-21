---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.6 (Function Approximation; Fourier Series)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 18
question_label: "6.6 Exercise 1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q18.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the least squares approximation of $f(x) = 1 + x$ over the interval $[0, 2\pi]$ by

a. a trigonometric polynomial of order 2 or less.

b. a trigonometric polynomial of order $n$ or less.

## Hint

The approximation is the orthogonal projection on the span of $1, \cos kx, \sin kx$, so its coefficients are the Fourier coefficients $a_0$, $a_k$, $b_k$ for the inner product $\langle f, g\rangle = \int_0^{2\pi} f(x)g(x)\, dx$. Integrate by parts to evaluate the coefficients of $x$.

## Solution

The trigonometric polynomials of order $n$ or less span
$$W = \operatorname{span}\{1, \cos x, \sin x, \ldots, \cos nx, \sin nx\},$$
and the least squares approximation is $\operatorname{proj}_W f$ for $\langle f, g\rangle = \int_0^{2\pi} f(x)g(x)\, dx$. Its coefficients are
$$a_0 = \frac{1}{\pi}\int_0^{2\pi} f(x)\, dx, \qquad a_k = \frac{1}{\pi}\int_0^{2\pi} f(x)\cos kx\, dx, \qquad b_k = \frac{1}{\pi}\int_0^{2\pi} f(x)\sin kx\, dx.$$
For $f(x) = 1 + x$,
$$a_0 = \frac{1}{\pi}\int_0^{2\pi}(1 + x)\, dx = \frac{1}{\pi}\left[x + \frac{x^2}{2}\right]_0^{2\pi} = \frac{2\pi + 2\pi^2}{\pi} = 2 + 2\pi.$$
Since $\int_0^{2\pi}\cos kx\, dx = \int_0^{2\pi}\sin kx\, dx = 0$ and $\int_0^{2\pi}x\cos kx\, dx = 0$,
$$a_k = \frac{1}{\pi}\int_0^{2\pi}x\cos kx\, dx = 0.$$
Integration by parts gives
$$\int_0^{2\pi}x\sin kx\, dx = \left[-\frac{x\cos kx}{k}\right]_0^{2\pi} + \frac{1}{k}\int_0^{2\pi}\cos kx\, dx = -\frac{2\pi}{k},$$
so
$$b_k = \frac{1}{\pi}\int_0^{2\pi}x\sin kx\, dx = -\frac{2}{k}.$$

**a.** For order 2,
$$1 + x \approx \frac{a_0}{2} + a_1\cos x + a_2\cos 2x + b_1\sin x + b_2\sin 2x = 1 + \pi - 2\sin x - \sin 2x.$$

**b.** For order $n$,
$$1 + x \approx 1 + \pi - 2\sum_{k=1}^{n}\frac{\sin kx}{k}.$$
