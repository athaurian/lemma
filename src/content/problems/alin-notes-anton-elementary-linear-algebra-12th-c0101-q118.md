---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 0
question_label: "T2"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q118.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 124)"
rubric_files: []
has_diagram: false
---

## Problem

T2. (Calculus required) Use the method of Example 7 to approximate the integral
$$\int_0^1 e^{x^2}\,dx$$
by subdividing the interval of integration into five equal parts and using an interpolating polynomial to approximate the integrand. Compare your answer to that obtained using the numerical integration capability of your technology utility.

## Hint

The five subintervals give the six nodes $x = 0, 0.2, 0.4, 0.6, 0.8, 1$. Interpolate $e^{x^2}$ at those nodes by a degree-5 polynomial and integrate the polynomial exactly on $[0, 1]$.

## Solution

At the six equally spaced nodes $x_k = k/5$, $k = 0, \dots, 5$, the values of $f(x) = e^{x^2}$ are
$$1,\ 1.0410,\ 1.1735,\ 1.4333,\ 1.8965,\ 2.7183$$
(rounded). The unique interpolating polynomial $p$ of degree at most 5 through these points, integrated exactly over $[0,1]$, gives
$$\int_0^1 p(x)\,dx \approx 1.4628.$$
A numerical integration of the original integrand gives
$$\int_0^1 e^{x^2}\,dx \approx 1.46265,$$
so the polynomial approximation is accurate to about three decimal places. The two values agree to within $0.0002$.
