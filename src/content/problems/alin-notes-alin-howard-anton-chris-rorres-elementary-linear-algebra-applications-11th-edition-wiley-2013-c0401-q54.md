---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 18
question_label: "18"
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

18. Show that if $p$ and $q$ are distinct positive integers, then the functions $f(x) = \sin px$ and $g(x) = \sin qx$ are orthogonal with respect to the inner product
$$\langle \mathbf{f}, \mathbf{g}\rangle = \int_0^{2\pi} f(x)g(x)\,dx$$

## Hint

Use $\sin px\sin qx = \frac{1}{2}[\cos(p-q)x - \cos(p+q)x]$.

## Solution

$$\int_0^{2\pi}\sin px\sin qx\,dx = \frac{1}{2}\int_0^{2\pi}\left[\cos(p-q)x - \cos(p+q)x\right]dx.$$
Since $p \neq q$, both $p-q$ and $p+q$ are nonzero integers, and $\int_0^{2\pi}\cos kx\,dx = 0$ for every nonzero integer $k$. Hence the integral is $0$ and the functions are orthogonal.
