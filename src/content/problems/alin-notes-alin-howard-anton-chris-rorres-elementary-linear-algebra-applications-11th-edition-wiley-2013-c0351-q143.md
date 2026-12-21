---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q143.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

33. (Calculus required) Let $C[-1, 1]$ have the integral inner product
$$\langle p, q\rangle = \int_{-1}^{1} p(x)q(x)\,dx$$
and let $p = p(x) = x^2 - x$ and $q = q(x) = x + 1$.

(a) Find $\langle p, q\rangle$.

(b) Find $\|p\|$ and $\|q\|$.

## Hint

Expand the product and integrate term by term. Odd powers of $x$ integrate to zero on $[-1, 1]$.

## Solution

(a)
$$\langle p, q\rangle = \int_{-1}^{1} (x^2 - x)(x + 1)\,dx = \int_{-1}^{1} (x^3 - x)\,dx = \left[\frac{x^4}{4} - \frac{x^2}{2}\right]_{-1}^{1} = 0.$$
So $p$ and $q$ are orthogonal.

(b)
$$\|p\|^2 = \int_{-1}^{1} (x^2 - x)^2\,dx = \int_{-1}^{1} (x^4 - 2x^3 + x^2)\,dx = \frac{2}{5} + \frac{2}{3} = \frac{16}{15},$$
so $\|p\| = \frac{4}{\sqrt{15}}$. Also
$$\|q\|^2 = \int_{-1}^{1} (x + 1)^2\,dx = \int_{-1}^{1} (x^2 + 2x + 1)\,dx = \frac{2}{3} + 2 = \frac{8}{3},$$
so $\|q\| = \sqrt{\frac{8}{3}} = \frac{2\sqrt{6}}{3}$.
