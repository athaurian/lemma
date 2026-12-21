---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q162"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 162
question_label: "6.3 Exercise 12"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q162.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 8"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q158"
    excerpt: "$u = (3,-7,4)$ expressed relative to the orthonormal basis of Exercise 7."
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–14, find the coordinate vector $(u)_S$ for the vector $u$ and the basis $S$ that were given in the stated exercise.

Exercise 8: $u = (3, -7, 4)$ relative to $S = \{v_1, v_2, v_3\}$ with $v_1 = (-3/5, 4/5, 0)$, $v_2 = (4/5, 3/5, 0)$, $v_3 = (0, 0, 1)$.

## Hint

For an orthonormal basis, each coordinate is the inner product of $u$ with the corresponding basis vector.

## Solution

$$\langle u,v_1\rangle = -\tfrac95-\tfrac{28}{5} = -\tfrac{37}{5}, \quad \langle u,v_2\rangle = \tfrac{12}{5}-\tfrac{21}{5} = -\tfrac95, \quad \langle u,v_3\rangle = 4,$$

so $(u)_S = \left(-\tfrac{37}{5}, -\tfrac95, 4\right)$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q162.py` checks the coordinates.
