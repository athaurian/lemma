---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 80
question_label: "6.1 Exercise 37"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q80.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let the vector space $P_2$ have the inner product

$$\langle p, q\rangle = \int_{-1}^{1} p(x)q(x)\,dx.$$

Find the following for $p = 1$ and $q = x^2$.

a. $\langle p, q\rangle$

b. $d(p, q)$

c. $\|p\|$

d. $\|q\|$

## Hint

Use $\|f\| = \sqrt{\int_{-1}^1 f(x)^2\,dx}$ and $d(p,q) = \|p-q\|$.

## Solution

a. $\langle p,q\rangle = \int_{-1}^1 x^2\,dx = \left[\frac{x^3}{3}\right]_{-1}^1 = \frac{2}{3}$.

b. $p-q = 1-x^2$, so

$$d(p,q)^2 = \int_{-1}^1 (1-x^2)^2\,dx = \int_{-1}^1 (1-2x^2+x^4)\,dx = 2-\frac{4}{3}+\frac{2}{5} = \frac{16}{15},$$

hence $d(p,q) = \frac{4}{\sqrt{15}}$.

c. $\|p\| = \sqrt{\int_{-1}^1 1\,dx} = \sqrt2$.

d. $\|q\| = \sqrt{\int_{-1}^1 x^4\,dx} = \sqrt{\frac{2}{5}}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q80.py` recomputes the integrals with SymPy.
