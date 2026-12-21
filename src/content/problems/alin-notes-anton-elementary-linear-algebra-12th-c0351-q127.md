---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 127
question_label: "6.2 Exercise 32"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q127.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $C[0,1]$ have the integral inner product of Exercise 31, and let $p = x$ and $q = x^2$.

a. Find the cosine of the angle between the vectors $p$ and $q$.

b. Find the distance between the vectors $p$ and $q$.

## Hint

For (a) use the values from Exercise 31 in $\cos\theta = \frac{\langle p,q\rangle}{\|p\|\,\|q\|}$. For (b) compute $\|p-q\|$.

## Solution

a. $\cos\theta = \frac{1/4}{\sqrt{1/3}\sqrt{1/5}} = \frac{1/4}{\sqrt{1/15}} = \frac{\sqrt{15}}{4}$.

b. $p-q = x-x^2$, so

$$d(p,q)^2 = \int_0^1 (x-x^2)^2\,dx = \frac13 - \frac12 + \frac15 = \frac{1}{30},$$

hence $d(p,q) = \frac{1}{\sqrt{30}}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q127.py` recomputes both values with SymPy.
