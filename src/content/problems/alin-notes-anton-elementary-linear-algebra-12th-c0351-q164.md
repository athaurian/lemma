---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q164"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 164
question_label: "6.3 Exercise 14"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q164.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 10"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q160"
    excerpt: "$S = \\{v_1, v_2, v_3, v_4\\}$ is an orthogonal basis for $R^4$ with $v_1 = (1,-1,2,-1)$, $v_2 = (-2,2,3,2)$, $v_3 = (1,2,0,-1)$, $v_4 = (1,0,0,1)$."
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–14, find the coordinate vector $(u)_S$ for the vector $u$ and the basis $S$ that were given in the stated exercise.

Exercise 10: $u = (1, 1, 1, 1)$ relative to the orthogonal basis $S = \{v_1, v_2, v_3, v_4\}$ with $v_1 = (1,-1,2,-1)$, $v_2 = (-2,2,3,2)$, $v_3 = (1,2,0,-1)$, $v_4 = (1,0,0,1)$.

## Hint

Each coordinate is $\frac{\langle u,v_i\rangle}{\|v_i\|^2}$.

## Solution

From Exercise 10, the squared norms are $7, 21, 6, 2$ and the inner products with $u$ are $1, 5, 2, 2$. Hence

$$(u)_S = \left(\tfrac17, \tfrac{5}{21}, \tfrac13, 1\right).$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q164.py` checks the coordinates.
