---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 153
question_label: "6.3 Exercise 3"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q153.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, determine whether the set of vectors is orthogonal with respect to the standard inner product on $P_2$ (see Example 7 of Section 6.1).

a. $p_1(x) = \frac23 - \frac23x + \frac13x^2$, $p_2(x) = \frac23 + \frac13x - \frac23x^2$, $p_3(x) = \frac13 + \frac23x + \frac23x^2$

b. $p_1(x) = 1$, $p_2(x) = \frac{1}{\sqrt2}x + \frac{1}{\sqrt2}x^2$, $p_3(x) = x^2$

## Hint

The standard inner product of two polynomials is the dot product of their coefficient vectors.

## Solution

a. Coefficient vectors: $(2/3,-2/3,1/3)$, $(2/3,1/3,-2/3)$, $(1/3,2/3,2/3)$. Each pair has dot product
$$\tfrac49-\tfrac29-\tfrac29 = 0, \quad \tfrac29-\tfrac49+\tfrac29 = 0, \quad \tfrac29+\tfrac29-\tfrac49 = 0.$$
The set is orthogonal.

b. $\langle p_1,p_2\rangle = 0 + 0 + \frac{1}{\sqrt2} = \frac{1}{\sqrt2} \neq 0$. Not orthogonal.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q153.py` checks the pairwise inner products.
