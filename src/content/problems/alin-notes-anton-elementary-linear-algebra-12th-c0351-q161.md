---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q161"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 161
question_label: "6.3 Exercise 11"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q161.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 7"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q157"
    excerpt: "$S = \\{v_1, v_2, v_3\\}$ is an orthonormal basis for $R^3$ with $v_1 = (-3/5, 4/5, 0)$, $v_2 = (4/5, 3/5, 0)$, $v_3 = (0,0,1)$."
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–14, find the coordinate vector $(u)_S$ for the vector $u$ and the basis $S$ that were given in the stated exercise.

Exercise 7: $u = (1, -2, 2)$ and $S = \{v_1, v_2, v_3\}$ with $v_1 = (-3/5, 4/5, 0)$, $v_2 = (4/5, 3/5, 0)$, $v_3 = (0, 0, 1)$.

## Hint

For an orthonormal basis, $(u)_S = (\langle u,v_1\rangle, \langle u,v_2\rangle, \langle u,v_3\rangle)$.

## Solution

$$\langle u,v_1\rangle = -\tfrac95-\tfrac85 = -\tfrac{11}{5}, \quad \langle u,v_2\rangle = \tfrac45-\tfrac65 = -\tfrac25, \quad \langle u,v_3\rangle = 2,$$

so $(u)_S = \left(-\tfrac{11}{5}, -\tfrac25, 2\right)$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q161.py` checks the coordinates.
