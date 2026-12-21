---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.6 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex66"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q26.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

1. Find the least squares approximation of $f(x) = 1 + x$ over the interval $[0, 2\pi]$ by
(a) a trigonometric polynomial of order 2 or less.
(b) a trigonometric polynomial of order $n$ or less.

## Hint

Use the Fourier coefficient formulas $a_k = \frac{1}{\pi}\int_0^{2\pi} f(x)\cos kx\,dx$ and $b_k = \frac{1}{\pi}\int_0^{2\pi} f(x)\sin kx\,dx$, with $a_0 = \frac{1}{\pi}\int_0^{2\pi} f(x)\,dx$.

## Solution

The coefficients are
$$a_0 = \frac{1}{\pi}\int_0^{2\pi}(1+x)\,dx = 2 + 2\pi,$$
$$a_k = \frac{1}{\pi}\int_0^{2\pi}(1+x)\cos kx\,dx = 0 \quad (k \ge 1),$$
$$b_k = \frac{1}{\pi}\int_0^{2\pi}(1+x)\sin kx\,dx = -\frac{2}{k} \quad (k \ge 1).$$
For $a_k$ the term $\int x\cos kx\,dx$ vanishes over a full period, and for $b_k$ the term $\int x\sin kx\,dx = -2\pi/k$.

(a) The order-2 approximation is
$$1 + \pi - 2\sin x - \sin 2x.$$
(b) The order-$n$ approximation is
$$1 + \pi - 2\sum_{k=1}^{n}\frac{\sin kx}{k}.$$
