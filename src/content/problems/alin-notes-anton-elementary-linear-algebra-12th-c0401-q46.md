---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 46
question_label: "6 Supplementary Exercise 18"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 412 / book p. 398)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

18. Show that if $p$ and $q$ are distinct positive integers, then the functions $f(x) = \sin px$ and $g(x) = \sin qx$ are orthogonal with respect to the inner product
$$\langle f, g\rangle = \int_0^{2\pi} f(x)g(x)\, dx.$$

## Hint

Use the product-to-sum identity $\sin px\sin qx = \frac{1}{2}[\cos(p-q)x - \cos(p+q)x]$ and integrate each cosine over a full period.

## Solution

By the product-to-sum identity,
$$\langle f, g\rangle = \int_0^{2\pi}\sin px\sin qx\, dx = \frac{1}{2}\int_0^{2\pi}\left[\cos((p-q)x) - \cos((p+q)x)\right]dx.$$
For any nonzero integer $m$,
$$\int_0^{2\pi}\cos(mx)\, dx = \left[\frac{\sin(mx)}{m}\right]_0^{2\pi} = 0.$$
Since $p \neq q$ are positive integers, both $p - q$ and $p + q$ are nonzero integers, so both integrals vanish and $\langle f, g\rangle = 0$.
