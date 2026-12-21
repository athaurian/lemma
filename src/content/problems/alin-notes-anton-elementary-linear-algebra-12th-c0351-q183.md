---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q183"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 183
question_label: "6.3 Exercise 33"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q183.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 23"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q173"
    excerpt: "$W$ is spanned by $v_1 = (1,1,1,1)$ and $v_2 = (1,1,-1,-1)$, and $b = (1,2,0,-2)$."
has_diagram: false
has_illegible: false
---

## Problem

Let $b$ and $W$ be as in Exercise 23. Find vectors $w_1$ in $W$ and $w_2$ in $W^\perp$ such that $b = w_1+w_2$.

## Hint

$w_1 = \operatorname{proj}_W b$ is the projection computed in Exercise 23, and $w_2 = b-w_1$.

## Solution

From Exercise 23, $w_1 = \operatorname{proj}_W b = \left(\tfrac32,\tfrac32,-1,-1\right)$. Then

$$w_2 = b-w_1 = \left(-\tfrac12,\tfrac12,1,-1\right),$$

which is in $W^\perp$ since it is orthogonal to both $v_1$ and $v_2$: for example $-\tfrac12+\tfrac12+1-1 = 0$ and $-\tfrac12+\tfrac12-1+1 = 0$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q183.py` checks the decomposition and both orthogonality conditions.
