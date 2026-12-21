---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q174"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 174
question_label: "6.3 Exercise 24"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q174.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 23–24, the vectors $v_1$ and $v_2$ are orthogonal with respect to the Euclidean inner product on $R^4$. Find the orthogonal projection of $b = (1, 2, 0, -2)$ on the subspace $W$ spanned by these vectors.

$$v_1 = (0, 1, -4, -1), \quad v_2 = (3, 5, 1, 1)$$

## Hint

Use $\operatorname{proj}_W b = \frac{\langle b,v_1\rangle}{\|v_1\|^2}v_1+\frac{\langle b,v_2\rangle}{\|v_2\|^2}v_2$.

## Solution

$\langle b,v_1\rangle = 0+2+0+2 = 4$, $\|v_1\|^2 = 0+1+16+1 = 18$, $\langle b,v_2\rangle = 3+10+0-2 = 11$, $\|v_2\|^2 = 9+25+1+1 = 36$. Hence

$$\operatorname{proj}_W b = \tfrac{4}{18}(0,1,-4,-1)+\tfrac{11}{36}(3,5,1,1) = \left(\tfrac{11}{12},\tfrac74,-\tfrac{7}{12},\tfrac{1}{12}\right).$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q174.py` checks the projection.
