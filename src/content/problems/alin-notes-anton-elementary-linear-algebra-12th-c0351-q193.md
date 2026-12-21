---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q193"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 193
question_label: "6.3 Exercise 43"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q193.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $P_2$ have the inner product

$$\langle p, q\rangle = \int_{0}^{1} p(x)q(x)\,dx.$$

Apply the Gram–Schmidt process to transform the standard basis $S = \{1, x, x^2\}$ into an orthonormal basis.

## Hint

Compute the integrals $\int_0^1 x^k\,dx = \frac{1}{k+1}$ as needed.

## Solution

$v_1 = 1$. Since $\langle x,1\rangle = \frac12$ and $\|1\|^2 = 1$,

$$v_2 = x-\tfrac12.$$

Then $\langle x^2,1\rangle = \frac13$, $\langle x^2,x-\frac12\rangle = \frac14-\frac16 = \frac1{12}$, and $\|x-\frac12\|^2 = \frac13-\frac12+\frac14 = \frac1{12}$, so

$$v_3 = x^2-\tfrac13-(x-\tfrac12) = x^2-x+\tfrac16.$$

The norms are $\|v_1\| = 1$, $\|v_2\| = \frac{1}{2\sqrt3}$, $\|v_3\| = \frac{1}{6\sqrt5}$, hence

$$q_1 = 1, \quad q_2 = \sqrt3(2x-1), \quad q_3 = \sqrt5(6x^2-6x+1).$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q193.py` checks orthonormality with SymPy.
