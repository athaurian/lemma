---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 81
question_label: "6.1 Exercise 38"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q81.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let the vector space $P_3$ have the inner product

$$\langle p, q\rangle = \int_{-1}^{1} p(x)q(x)\,dx.$$

Find the following for $p = 2x^3$ and $q = 1-x^3$.

a. $\langle p, q\rangle$

b. $d(p, q)$

c. $\|p\|$

d. $\|q\|$

## Hint

Use the fact that $\int_{-1}^1 x^k\,dx = 0$ for odd $k$ and $\frac{2}{k+1}$ for even $k$.

## Solution

a. $\langle p,q\rangle = \int_{-1}^1 2x^3(1-x^3)\,dx = 2\int_{-1}^1 x^3\,dx - 2\int_{-1}^1 x^6\,dx = 0 - 2\cdot\frac{2}{7} = -\frac{4}{7}$.

b. $p-q = 3x^3-1$, so

$$d(p,q)^2 = \int_{-1}^1 (3x^3-1)^2\,dx = 9\cdot\frac{2}{7} - 0 + 2 = \frac{32}{7},$$

hence $d(p,q) = \sqrt\frac{32}{7}$.

c. $\|p\|^2 = \int_{-1}^1 4x^6\,dx = \frac{8}{7}$, so $\|p\| = \sqrt\frac{8}{7}$.

d. $\|q\|^2 = \int_{-1}^1 (1-x^3)^2\,dx = 2 - 0 + \frac{2}{7} = \frac{16}{7}$, so $\|q\| = \sqrt\frac{16}{7}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q81.py` recomputes the integrals with SymPy.
