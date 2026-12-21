---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.6 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex66"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q34.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

9. Find the Fourier series of $f(x) = 1$, $0 < x < \pi$ and $f(x) = 0$, $\pi \le x \le 2\pi$ over the interval $[0, 2\pi]$.

## Hint

Integrate only over $(0,\pi)$ where $f = 1$. The coefficients $b_k$ contain the factor $1-\cos k\pi = 1-(-1)^k$.

## Solution

$$a_0 = \frac{1}{\pi}\int_0^{\pi}dx = 1, \qquad a_k = \frac{1}{\pi}\int_0^{\pi}\cos kx\,dx = 0 \quad (k \ge 1),$$
$$b_k = \frac{1}{\pi}\int_0^{\pi}\sin kx\,dx = \frac{1-\cos k\pi}{k\pi} = \frac{1-(-1)^k}{k\pi}.$$
Thus $b_k = 2/(k\pi)$ for odd $k$ and $b_k = 0$ for even $k$, so
$$f(x) \sim \frac{1}{2} + \frac{2}{\pi}\sum_{j=0}^{\infty}\frac{\sin(2j+1)x}{2j+1}.$$
