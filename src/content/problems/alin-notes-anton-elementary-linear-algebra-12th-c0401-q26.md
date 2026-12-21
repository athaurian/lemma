---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.6 (Function Approximation; Fourier Series)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 26
question_label: "6.6 Exercise 9"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q26.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the Fourier series of $f(x) = 1$, $0 < x < \pi$ and $f(x) = 0$, $\pi \le x \le 2\pi$ over the interval $[0, 2\pi]$.

## Hint

Compute the Fourier coefficients on $[0, 2\pi]$, where every integral only runs over $(0, \pi)$ because $f = 0$ on the rest of the interval. Use $\cos k\pi = (-1)^k$ to simplify $b_k$.

## Solution

The Fourier coefficients are
$$a_0 = \frac{1}{\pi}\int_0^{2\pi} f(x)\, dx, \qquad a_k = \frac{1}{\pi}\int_0^{2\pi} f(x)\cos kx\, dx, \qquad b_k = \frac{1}{\pi}\int_0^{2\pi} f(x)\sin kx\, dx.$$
Since $f(x) = 1$ only on $(0, \pi)$,
$$a_0 = \frac{1}{\pi}\int_0^{\pi} 1\, dx = 1,$$
$$a_k = \frac{1}{\pi}\int_0^{\pi}\cos kx\, dx = \frac{1}{\pi}\left[\frac{\sin kx}{k}\right]_0^{\pi} = 0,$$
and
$$b_k = \frac{1}{\pi}\int_0^{\pi}\sin kx\, dx = \frac{1}{\pi}\left[-\frac{\cos kx}{k}\right]_0^{\pi} = \frac{1 - \cos k\pi}{k\pi} = \frac{1 - (-1)^k}{k\pi}.$$
Thus $b_k = 0$ for even $k$ and $b_k = \frac{2}{k\pi}$ for odd $k$. The Fourier series is
$$f(x) = \frac{1}{2} + \frac{2}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right) = \frac{1}{2} + \sum_{j=0}^{\infty}\frac{2}{(2j+1)\pi}\sin(2j+1)x.$$
