---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q192"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 192
question_label: "6.3 Exercise 42"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q192.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Use Theorem 6.3.2(a) to express the following polynomials as linear combinations of the first three Legendre polynomials (see the Remark following Example 9).

a. $1+x+4x^2$

b. $2-7x^2$

c. $4+3x$

## Hint

The Legendre polynomials $1$, $x$, $\frac12(3x^2-1)$ are orthogonal for $\langle p,q\rangle = \int_{-1}^1 p(x)q(x)\,dx$, with squared norms $2$, $\frac23$, $\frac25$. The coefficients are $\frac{\langle p,L_i\rangle}{\|L_i\|^2}$.

## Solution

Write $L_0 = 1$, $L_1 = x$, $L_2 = \frac12(3x^2-1)$, with $\|L_0\|^2 = 2$, $\|L_1\|^2 = \frac23$, $\|L_2\|^2 = \frac25$.

a. $\langle p,L_0\rangle = \frac{14}{3}$, $\langle p,L_1\rangle = \frac23$, $\langle p,L_2\rangle = \frac{16}{15}$, so

$$p = \tfrac73L_0 + L_1 + \tfrac83L_2.$$

b. $\langle p,L_0\rangle = -\frac23$, $\langle p,L_1\rangle = 0$, $\langle p,L_2\rangle = -\frac{28}{15}$, so

$$p = -\tfrac13L_0 - \tfrac{14}{3}L_2.$$

c. $\langle p,L_0\rangle = 8$, $\langle p,L_1\rangle = 2$, $\langle p,L_2\rangle = 0$, so

$$p = 4L_0 + 3L_1.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q192.py` recomputes the coefficients and reconstructs each polynomial.
