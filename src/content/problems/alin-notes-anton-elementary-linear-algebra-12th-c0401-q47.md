---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 47
question_label: "6 Supplementary Exercise 19"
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

19. Show that if $p$ and $q$ are positive integers, then the functions $f(x) = \cos px$ and $g(x) = \sin qx$ are orthogonal with respect to the inner product
$$\langle f, g\rangle = \int_0^{2\pi} f(x)g(x)\, dx.$$

## Hint

Use the product-to-sum identity $\cos px\sin qx = \frac{1}{2}[\sin((q+p)x) + \sin((q-p)x)]$ and integrate each sine over a full period.

## Solution

By the product-to-sum identity,
$$\langle f, g\rangle = \int_0^{2\pi}\cos px\sin qx\, dx = \frac{1}{2}\int_0^{2\pi}\left[\sin((q+p)x) + \sin((q-p)x)\right]dx.$$
For any integer $m$,
$$\int_0^{2\pi}\sin(mx)\, dx = \left[-\frac{\cos(mx)}{m}\right]_0^{2\pi} = 0 \quad (m \neq 0),$$
and the integral is also $0$ when $m = 0$. Since $p, q$ are positive integers, $q + p$ and $q - p$ are integers, so both integrals vanish and $\langle f, g\rangle = 0$.
