---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 128
question_label: "6.2 Exercise 33"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q128.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $C[-1,1]$ have the integral inner product

$$\langle p, q\rangle = \int_{-1}^{1} p(x)q(x)\,dx$$

and let $p = p(x) = x^2 - x$ and $q = q(x) = x + 1$.

a. Find $\langle p, q\rangle$.

b. Find $\|p\|$ and $\|q\|$.

## Hint

Integrate term by term, using that $\int_{-1}^1 x^k\,dx = 0$ for odd $k$ and $\frac{2}{k+1}$ for even $k$.

## Solution

a. $\langle p,q\rangle = \int_{-1}^1 (x^2-x)(x+1)\,dx = \int_{-1}^1 (x^3-x)\,dx = 0-0 = 0$.

b. $\|p\|^2 = \int_{-1}^1 (x^2-x)^2\,dx = \frac25+\frac23 = \frac{16}{15}$, so $\|p\| = \frac{4}{\sqrt{15}}$.

$\|q\|^2 = \int_{-1}^1 (x+1)^2\,dx = \frac23+0+2 = \frac83$, so $\|q\| = \sqrt\frac83$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q128.py` recomputes the integrals with SymPy.
