---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.18 (A Least Squares Model for Human Hearing)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1018"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 710 / book p. 696)"
rubric_files: []
has_diagram: false
---

## Problem

Find the trigonometric polynomial of order 4 that is the least squares approximation to the function $f(t)$ over the interval $[0, 2\pi]$, where
$$f(t) = \begin{cases} \sin t, & 0 \le t \le \pi \\ 0, & \pi < t \le 2\pi \end{cases}$$

## Hint

Use Theorem 10.18.1 and split each integral into $[0,\pi]$ and $[\pi,2\pi]$. Products of sine and cosine integrate to zero over a full period, so only a few coefficients survive.

## Solution

By Theorem 10.18.1,
$$a_k = \frac{1}{\pi}\int_0^{\pi}\sin t\cos kt\,dt, \qquad b_k = \frac{1}{\pi}\int_0^{\pi}\sin t\sin kt\,dt.$$
Using $\sin t\cos kt = \frac{1}{2}[\sin(1+k)t + \sin(1-k)t]$ and orthogonality of the sines on $[0,\pi]$:
- $a_0 = \frac{1}{\pi}\int_0^\pi \sin t\,dt = \frac{2}{\pi}$.
- $a_k = \frac{1}{\pi}\cdot\frac{1+(-1)^k}{1-k^2}$ for $k \ne 1$. In particular $a_2 = -\frac{2}{3\pi}$ and $a_4 = -\frac{2}{15\pi}$, while all odd $a_k$ vanish.
- $b_1 = \frac{1}{\pi}\int_0^\pi \sin^2 t\,dt = \frac{1}{2}$, and $b_k = 0$ for $k \ne 1$.

Hence
$$g(t) = \frac{1}{\pi} + \frac{1}{2}\sin t - \frac{2}{3\pi}\cos 2t - \frac{2}{15\pi}\cos 4t.$$
