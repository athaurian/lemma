---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.6 (Function Approximation; Fourier Series)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 25
question_label: "6.6 Exercise 8"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q25.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the Fourier series of $f(x) = \pi - x$ over the interval $[0, 2\pi]$.

## Hint

Compute $a_0 = \frac{1}{\pi}\int_0^{2\pi}(\pi - x)\, dx$, $a_k = \frac{1}{\pi}\int_0^{2\pi}(\pi - x)\cos kx\, dx$, and $b_k = \frac{1}{\pi}\int_0^{2\pi}(\pi - x)\sin kx\, dx$. On the full period, the integrals of $\cos kx$ and $\sin kx$ are zero, and $\int_0^{2\pi}x\sin kx\, dx = -\frac{2\pi}{k}$.

## Solution

The Fourier coefficients are
$$a_0 = \frac{1}{\pi}\int_0^{2\pi}(\pi - x)\, dx, \qquad a_k = \frac{1}{\pi}\int_0^{2\pi}(\pi - x)\cos kx\, dx, \qquad b_k = \frac{1}{\pi}\int_0^{2\pi}(\pi - x)\sin kx\, dx.$$
First,
$$a_0 = \frac{1}{\pi}\left[\pi x - \frac{x^2}{2}\right]_0^{2\pi} = \frac{1}{\pi}(2\pi^2 - 2\pi^2) = 0.$$
Since $\int_0^{2\pi}\cos kx\, dx = 0$ and $\int_0^{2\pi}x\cos kx\, dx = 0$,
$$a_k = \frac{1}{\pi}\left(\pi\int_0^{2\pi}\cos kx\, dx - \int_0^{2\pi}x\cos kx\, dx\right) = 0.$$
Since $\int_0^{2\pi}\sin kx\, dx = 0$ and $\int_0^{2\pi}x\sin kx\, dx = -\frac{2\pi}{k}$,
$$b_k = \frac{1}{\pi}\left(\pi\int_0^{2\pi}\sin kx\, dx - \int_0^{2\pi}x\sin kx\, dx\right) = \frac{1}{\pi}\left(0 + \frac{2\pi}{k}\right) = \frac{2}{k}.$$
Hence the Fourier series is
$$\pi - x = \sum_{k=1}^{\infty}\frac{2}{k}\sin kx = 2\sin x + \sin 2x + \frac{2}{3}\sin 3x + \cdots$$
