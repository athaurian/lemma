---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.6 (Function Approximation; Fourier Series)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 24
question_label: "6.6 Exercise 7"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q24.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carry out the integrations indicated in Formulas (9a), (9b), and (9c).

## Hint

For $f(x) = x$ the formulas are $a_0 = \frac{1}{\pi}\int_0^{2\pi}x\, dx$, $a_k = \frac{1}{\pi}\int_0^{2\pi}x\cos kx\, dx$, and $b_k = \frac{1}{\pi}\int_0^{2\pi}x\sin kx\, dx$. Use integration by parts for the last two.

## Solution

Formulas (9a), (9b), and (9c), applied to $f(x) = x$ on $[0, 2\pi]$, are
$$a_0 = \frac{1}{\pi}\int_0^{2\pi} x\, dx, \qquad a_k = \frac{1}{\pi}\int_0^{2\pi} x\cos kx\, dx, \qquad b_k = \frac{1}{\pi}\int_0^{2\pi} x\sin kx\, dx.$$
For (9a),
$$a_0 = \frac{1}{\pi}\left[\frac{x^2}{2}\right]_0^{2\pi} = \frac{1}{\pi}\cdot 2\pi^2 = 2\pi.$$
For (9b), integrating by parts,
$$\int_0^{2\pi} x\cos kx\, dx = \left[\frac{x\sin kx}{k} + \frac{\cos kx}{k^2}\right]_0^{2\pi} = \frac{1}{k^2} - \frac{1}{k^2} = 0,$$
so $a_k = 0$. For (9c), integrating by parts,
$$\int_0^{2\pi} x\sin kx\, dx = \left[-\frac{x\cos kx}{k} + \frac{\sin kx}{k^2}\right]_0^{2\pi} = -\frac{2\pi}{k},$$
so $b_k = -\frac{2}{k}$.

In summary,
$$a_0 = 2\pi, \qquad a_k = 0, \qquad b_k = -\frac{2}{k}\quad (k = 1, 2, \ldots).$$
