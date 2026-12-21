---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q175"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 175
question_label: "6.3 Exercise 25"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q175.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 25–26, the vectors $v_1$, $v_2$, and $v_3$ are orthonormal with respect to the Euclidean inner product on $R^4$. Find the orthogonal projection of $b = (1, 2, 0, -1)$ onto the subspace $W$ spanned by these vectors.

$$v_1 = \left(0, \tfrac{1}{\sqrt{18}}, -\tfrac{4}{\sqrt{18}}, -\tfrac{1}{\sqrt{18}}\right), \quad v_2 = \left(\tfrac12, \tfrac56, \tfrac16, \tfrac16\right), \quad v_3 = \left(\tfrac{1}{\sqrt{18}}, 0, \tfrac{1}{\sqrt{18}}, -\tfrac{4}{\sqrt{18}}\right)$$

## Hint

For an orthonormal basis, $\operatorname{proj}_W b = \langle b,v_1\rangle v_1+\langle b,v_2\rangle v_2+\langle b,v_3\rangle v_3$.

## Solution

$$\langle b,v_1\rangle = \tfrac{3}{\sqrt{18}}, \quad \langle b,v_2\rangle = \tfrac12+\tfrac{10}{6}-\tfrac16 = 2, \quad \langle b,v_3\rangle = \tfrac{5}{\sqrt{18}}.$$

Thus

$$\operatorname{proj}_W b = \tfrac{3}{\sqrt{18}}v_1+2v_2+\tfrac{5}{\sqrt{18}}v_3 = \left(\tfrac{23}{18},\tfrac{11}{6},-\tfrac{1}{18},-\tfrac{17}{18}\right).$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q175.py` checks the projection.
