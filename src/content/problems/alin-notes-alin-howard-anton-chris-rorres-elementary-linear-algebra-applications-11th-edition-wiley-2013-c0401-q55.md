---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 414 / book p. 400)"
rubric_files: []
has_diagram: false
---

## Problem

19. Show that if $p$ and $q$ are positive integers, then the functions $f(x) = \cos px$ and $g(x) = \sin qx$ are orthogonal with respect to the inner product
$$\langle \mathbf{f}, \mathbf{g}\rangle = \int_0^{2\pi} f(x)g(x)\,dx$$

## Hint

Use $\cos px\sin qx = \frac{1}{2}[\sin(q+p)x + \sin(q-p)x]$.

## Solution

$$\int_0^{2\pi}\cos px\sin qx\,dx = \frac{1}{2}\int_0^{2\pi}\left[\sin(q+p)x + \sin(q-p)x\right]dx.$$
For positive integers $p, q$ both $q+p$ and $q-p$ are integers, and $\int_0^{2\pi}\sin kx\,dx = 0$ for every integer $k$ (including $k = 0$, where the integrand is $0$). Hence the integral is $0$ and the functions are orthogonal.
