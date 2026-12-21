---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.18 (A Least Squares Model for Human Hearing)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1018"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 710 / book p. 696)"
rubric_files: []
has_diagram: false
---

## Problem

Find the trigonometric polynomial of arbitrary order $n$ that is the least squares approximation to the function $f(t) = \sin \frac{1}{2}t$ over the interval $[0, 2\pi]$.

## Hint

Use Theorem 10.18.1. Substitute $u = t/2$, so $\cos kt = \cos 2ku$ and $\sin kt = \sin 2ku$, and use the product-to-sum identities. All sine coefficients vanish.

## Solution

By Theorem 10.18.1,
$$a_k = \frac{1}{\pi}\int_0^{2\pi}\sin\frac{t}{2}\cos kt\,dt, \qquad b_k = \frac{1}{\pi}\int_0^{2\pi}\sin\frac{t}{2}\sin kt\,dt.$$
Substituting $u = t/2$, $dt = 2\,du$:
$$a_k = \frac{2}{\pi}\int_0^{\pi}\sin u\cos 2ku\,du, \qquad b_k = \frac{2}{\pi}\int_0^{\pi}\sin u\sin 2ku\,du.$$
For $k \ge 1$, $\int_0^\pi \sin u\cos 2ku\,du = -\frac{2}{(2k-1)(2k+1)}$, while $\int_0^\pi\sin u\sin 2ku\,du = 0$ (the product is odd about $\pi/2$). Also $a_0 = \frac{2}{\pi}\int_0^\pi \sin u\,du = \frac{4}{\pi}$.

Therefore
$$g(t) = \frac{2}{\pi} - \frac{4}{\pi}\sum_{k=1}^{n}\frac{\cos kt}{(2k-1)(2k+1)} = \frac{4}{\pi}\left( \frac{1}{2} - \sum_{k=1}^{n}\frac{\cos kt}{(2k-1)(2k+1)} \right).$$
