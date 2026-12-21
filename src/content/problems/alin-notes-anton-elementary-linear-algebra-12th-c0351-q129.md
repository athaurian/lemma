---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 129
question_label: "6.2 Exercise 34"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q129.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $C[-1,1]$ have the integral inner product of Exercise 33, and let $p = x^2 - x$ and $q = x+1$.

a. Find the cosine of the angle between the vectors $p$ and $q$.

b. Find the distance between the vectors $p$ and $q$.

## Hint

Use $\langle p,q\rangle = 0$ from Exercise 33 for (a), and $d(p,q) = \|p-q\|$ for (b).

## Solution

a. Since $\langle p,q\rangle = 0$, $\cos\theta = 0$: the vectors are orthogonal and the angle is $\pi/2$.

b. $p-q = x^2-2x-1$, so

$$d(p,q)^2 = \int_{-1}^1 (x^2-2x-1)^2\,dx = \frac25 + \frac43 + 2 = \frac{56}{15},$$

hence $d(p,q) = \sqrt\frac{56}{15}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q129.py` recomputes both values with SymPy.
