---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q226"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 226
question_label: "6.4 Exercise 18"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q226.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the orthogonal projection of $u$ on the subspace of $R^4$ spanned by the vectors $v_1$, $v_2$, and $v_3$.

$$u = (6, 3, 9, 6); \quad v_1 = (2, 1, 1, 1), \quad v_2 = (1, 0, 1, 1), \quad v_3 = (-2, -1, 0, -1)$$

## Hint

Orthogonalize the spanning vectors with Gram–Schmidt before projecting.

## Solution

Gram–Schmidt gives

$$w_1 = (2,1,1,1), \quad w_2 = (1,0,1,1)-\tfrac{4}{7}(2,1,1,1) \propto (-1,-4,3,3), \quad w_3 \propto (-2,0,1,1).$$

Projecting $u$:

$$\operatorname{proj} u = \tfrac{24}{7}(2,1,1,1)+\tfrac{9}{35}(-1,-4,3,3)+\tfrac{3}{6}(-2,0,1,1) = (7,2,9,5).$$

Check: $u-(7,2,9,5) = (-1,1,0,1)$ is orthogonal to $v_1$, $v_2$, and $v_3$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q226.py` checks the projection and orthogonality.
