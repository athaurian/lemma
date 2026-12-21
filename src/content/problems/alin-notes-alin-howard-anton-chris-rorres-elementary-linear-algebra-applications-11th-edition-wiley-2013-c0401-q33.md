---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.6 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex66"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q33.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

8. Find the Fourier series of $f(x) = \pi - x$ over the interval $[0, 2\pi]$.

## Hint

Compute $a_0$, $a_k$, $b_k$ with the formulas (8), reusing $\int_0^{2\pi}x\cos kx\,dx = 0$ and $\int_0^{2\pi}x\sin kx\,dx = -2\pi/k$.

## Solution

$$a_0 = \frac{1}{\pi}\int_0^{2\pi}(\pi-x)\,dx = \frac{1}{\pi}(2\pi^2 - 2\pi^2) = 0,$$
$$a_k = \frac{1}{\pi}\int_0^{2\pi}(\pi-x)\cos kx\,dx = 0 - 0 = 0,$$
$$b_k = \frac{1}{\pi}\int_0^{2\pi}(\pi-x)\sin kx\,dx = 0 - \frac{1}{\pi}\left(-\frac{2\pi}{k}\right) = \frac{2}{k}.$$
Hence the Fourier series is
$$\pi - x \sim 2\sum_{k=1}^{\infty}\frac{\sin kx}{k}.$$
