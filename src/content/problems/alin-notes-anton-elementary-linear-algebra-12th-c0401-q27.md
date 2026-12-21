---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.6 (Function Approximation; Fourier Series)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 27
question_label: "6.6 Exercise 10"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q27.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

What is the Fourier series of $\sin(3x)$?

## Hint

$\sin 3x$ is already a trigonometric polynomial, so compute its Fourier coefficients using the orthogonality of $1, \cos kx, \sin kx$ on $[0, 2\pi]$. Only $b_3$ is nonzero.

## Solution

The Fourier coefficients are
$$a_0 = \frac{1}{\pi}\int_0^{2\pi}\sin 3x\, dx = 0,$$
$$a_k = \frac{1}{\pi}\int_0^{2\pi}\sin 3x\cos kx\, dx = 0,$$
$$b_k = \frac{1}{\pi}\int_0^{2\pi}\sin 3x\sin kx\, dx = 1 \text{ for } k = 3, \qquad b_k = 0 \text{ for } k \neq 3,$$
because $1, \cos x, \sin x, \cos 2x, \sin 2x, \ldots$ are orthogonal on $[0, 2\pi]$ and $\|\sin 3x\|^2 = \pi$. Therefore the Fourier series is
$$\sin 3x = \sin 3x,$$
that is, the series has $b_3 = 1$ and all other coefficients equal to zero, so it reduces to the function itself.
