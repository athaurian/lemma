---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q207"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 207
question_label: "6.3 Exercise T2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q207.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $P_4$ have the evaluation inner product at the points $-2, -1, 0, 1, 2$. Find an orthogonal basis for $P_4$ relative to this inner product by applying the Gram–Schmidt process to the vectors

$$p_0 = 1, \quad p_1 = x, \quad p_2 = x^2, \quad p_3 = x^3, \quad p_4 = x^4.$$

## Hint

The evaluation inner product is $\langle p,q\rangle = \sum_{i=1}^{5} p(x_i)q(x_i)$ at the five points.

## Solution

Applying Gram–Schmidt:

$$v_0 = 1, \quad v_1 = x, \quad v_2 = x^2-2, \quad v_3 = x^3-\tfrac{17}{5}x, \quad v_4 = x^4-\tfrac{31}{7}x^2+\tfrac{72}{35}.$$

Rescaling to clear fractions gives the orthogonal basis

$$\left\{1,\ x,\ x^2-2,\ 5x^3-17x,\ 35x^4-155x^2+72\right\}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q207.py` checks pairwise orthogonality with SymPy.
