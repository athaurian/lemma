---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 184
question_label: "6.3 Exercise 34"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q184.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 25"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q175"
    excerpt: "$W$ is spanned by the orthonormal vectors $v_1, v_2, v_3$ of Exercise 25, and $b = (1,2,0,-1)$."
has_diagram: false
has_illegible: false
---

## Problem

Let $b$ and $W$ be as in Exercise 25. Find vectors $w_1$ in $W$ and $w_2$ in $W^\perp$ such that $b = w_1+w_2$.

## Hint

$w_1$ is the projection from Exercise 25 and $w_2 = b-w_1$.

## Solution

From Exercise 25, $w_1 = \left(\tfrac{23}{18},\tfrac{11}{6},-\tfrac{1}{18},-\tfrac{17}{18}\right)$. Then

$$w_2 = b-w_1 = \left(-\tfrac{5}{18},\tfrac16,\tfrac{1}{18},-\tfrac{1}{18}\right).$$

Since $w_1$ is the projection on $W$, $w_2$ is orthogonal to each of $v_1, v_2, v_3$ (for example $w_2\cdot v_1 = \tfrac{1}{18}\left(-\tfrac{5}{1}\cdot 0 + 1\cdot\tfrac{1}{\sqrt{18}}\cdot 3 + \cdots\right) = 0$ by the orthonormality of the basis).

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q184.py` checks the decomposition and orthogonality.
