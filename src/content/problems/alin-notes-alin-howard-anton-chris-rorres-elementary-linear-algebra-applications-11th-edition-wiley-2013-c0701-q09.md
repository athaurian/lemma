---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.18 (A Least Squares Model for Human Hearing)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1018"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 710 / book p. 696)"
rubric_files: []
has_diagram: false
---

## Problem

Find the trigonometric polynomial of order 3 that is the least squares approximation to the function $f(t) = (t-\pi)^2$ over the interval $[0, 2\pi]$.

## Hint

Use Theorem 10.18.1: $a_k = \frac{1}{\pi}\int_0^{2\pi} f(t)\cos kt\,dt$ and $b_k = \frac{1}{\pi}\int_0^{2\pi} f(t)\sin kt\,dt$. Center at $u = t-\pi$ to simplify the integrals.

## Solution

With $u = t-\pi$ and $f = u^2$, all sine coefficients vanish ($u^2\sin ku$ is odd on $[-\pi,\pi]$), and
$$a_k = \frac{1}{\pi}\int_0^{2\pi} (t-\pi)^2\cos kt\,dt = \frac{(-1)^k}{\pi}\int_{-\pi}^{\pi} u^2\cos ku\,du.$$
Integrating by parts twice, $\int_{-\pi}^{\pi} u^2\cos ku\,du = 4\pi(-1)^k/k^2$ for $k \ge 1$, so $a_k = 4/k^2$. For $k = 0$,
$$a_0 = \frac{1}{\pi}\int_0^{2\pi}(t-\pi)^2\,dt = \frac{1}{\pi}\cdot\frac{2\pi^3}{3} = \frac{2\pi^2}{3}.$$
The least squares polynomial of order 3 is
$$g(t) = \frac{\pi^2}{3} + 4\cos t + \cos 2t + \frac{4}{9}\cos 3t.$$
