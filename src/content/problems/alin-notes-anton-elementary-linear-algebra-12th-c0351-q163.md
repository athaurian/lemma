---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q163"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 163
question_label: "6.3 Exercise 13"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q163.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 9"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q159"
    excerpt: "$S = \\{v_1, v_2, v_3\\}$ is an orthogonal basis for $R^3$ with $v_1 = (2,-2,1)$, $v_2 = (2,1,-2)$, $v_3 = (1,2,2)$, each of norm 3."
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–14, find the coordinate vector $(u)_S$ for the vector $u$ and the basis $S$ that were given in the stated exercise.

Exercise 9: $u = (-1, 0, 2)$ relative to the orthogonal basis $S = \{v_1, v_2, v_3\}$ with $v_1 = (2,-2,1)$, $v_2 = (2,1,-2)$, $v_3 = (1,2,2)$.

## Hint

For an orthogonal basis, the coordinates are $\frac{\langle u,v_i\rangle}{\|v_i\|^2}$.

## Solution

Each $v_i$ has norm 3, and

$$\langle u,v_1\rangle = 0, \quad \langle u,v_2\rangle = -6, \quad \langle u,v_3\rangle = 3,$$

so $(u)_S = \left(0, -\tfrac23, \tfrac13\right)$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q163.py` checks the coordinates.
