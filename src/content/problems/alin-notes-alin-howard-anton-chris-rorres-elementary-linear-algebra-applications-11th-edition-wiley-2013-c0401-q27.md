---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.6 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex66"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q27.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

2. Find the least squares approximation of $f(x) = x^2$ over the interval $[0, 2\pi]$ by
(a) a trigonometric polynomial of order 3 or less.
(b) a trigonometric polynomial of order $n$ or less.

## Hint

Compute the Fourier coefficients by integration by parts, or use that $\int_0^{2\pi} x^2\cos kx\,dx = 4\pi/k^2$ and $\int_0^{2\pi} x^2\sin kx\,dx = -4\pi^2/k$.

## Solution

The coefficients are
$$a_0 = \frac{1}{\pi}\int_0^{2\pi}x^2\,dx = \frac{8\pi^2}{3},$$
$$a_k = \frac{1}{\pi}\int_0^{2\pi}x^2\cos kx\,dx = \frac{4}{k^2}, \qquad b_k = \frac{1}{\pi}\int_0^{2\pi}x^2\sin kx\,dx = -\frac{4\pi}{k}.$$
(a) The order-3 approximation is
$$\frac{4\pi^2}{3} + 4\cos x - 4\pi\sin x + \cos 2x - 2\pi\sin 2x + \frac{4}{9}\cos 3x - \frac{4\pi}{3}\sin 3x.$$
(b) The order-$n$ approximation is
$$\frac{4\pi^2}{3} + \sum_{k=1}^{n}\left(\frac{4}{k^2}\cos kx - \frac{4\pi}{k}\sin kx\right).$$
