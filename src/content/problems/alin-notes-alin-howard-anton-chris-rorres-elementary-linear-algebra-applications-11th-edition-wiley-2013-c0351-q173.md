---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q173"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q173.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the set of vectors is orthogonal with respect to the standard inner product on $P_{2}$ (see Example 7 of Section 6.1).

(a) $p_{1}(x) = \frac{2}{3} - \frac{2}{3}x + \frac{1}{3}x^{2}, \quad p_{2}(x) = \frac{2}{3} + \frac{1}{3}x - \frac{2}{3}x^{2}, \quad p_{3}(x) = \frac{1}{3} + \frac{2}{3}x + \frac{2}{3}x^{2}$

(b) $p_{1}(x) = 1, \quad p_{2}(x) = \frac{1}{\sqrt{2}}x + \frac{1}{\sqrt{2}}x^{2}, \quad p_{3}(x) = x^{2}$

## Hint

For the standard inner product on $P_{2}$, two polynomials $p = a_{0} + a_{1}x + a_{2}x^{2}$ and $q = b_{0} + b_{1}x + b_{2}x^{2}$ have $\langle p, q\rangle = a_{0}b_{0} + a_{1}b_{1} + a_{2}b_{2}$. Compare coefficients, not values of the functions.

## Solution

(a) Reading off the coefficient vectors $(2/3, -2/3, 1/3)$, $(2/3, 1/3, -2/3)$, $(1/3, 2/3, 2/3)$:
$$\langle p_{1}, p_{2}\rangle = \frac{4}{9} - \frac{2}{9} - \frac{2}{9} = 0, \qquad \langle p_{1}, p_{3}\rangle = \frac{2}{9} - \frac{4}{9} + \frac{2}{9} = 0, \qquad \langle p_{2}, p_{3}\rangle = \frac{2}{9} + \frac{2}{9} - \frac{4}{9} = 0.$$
The set is orthogonal. Its vectors also have norm $1$, so it is orthonormal.

(b) $\langle p_{1}, p_{2}\rangle = 0$ and $\langle p_{1}, p_{3}\rangle = 0$, but
$$\langle p_{2}, p_{3}\rangle = 0 \cdot 0 + \frac{1}{\sqrt{2}} \cdot 0 + \frac{1}{\sqrt{2}} \cdot 1 = \frac{1}{\sqrt{2}} \neq 0.$$
The set is not orthogonal.
