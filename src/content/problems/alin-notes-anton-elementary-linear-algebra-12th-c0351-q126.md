---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 126
question_label: "6.2 Exercise 31"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q126.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 373 / book p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $C[0,1]$ have the integral inner product

$$\langle p, q\rangle = \int_{0}^{1} p(x)q(x)\,dx$$

and let $p = p(x) = x$ and $q = q(x) = x^2$.

a. Find $\langle p, q\rangle$.

b. Find $\|p\|$ and $\|q\|$.

## Hint

Integrate powers of $x$ over $[0,1]$, using $\int_0^1 x^k\,dx = \frac{1}{k+1}$.

## Solution

a. $\langle p,q\rangle = \int_0^1 x^3\,dx = \frac14$.

b. $\|p\| = \sqrt{\int_0^1 x^2\,dx} = \sqrt{\frac13}$ and $\|q\| = \sqrt{\int_0^1 x^4\,dx} = \sqrt{\frac15}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q126.py` recomputes the three integrals with SymPy.
