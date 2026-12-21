---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q217"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 217
question_label: "6.4 Exercise 9"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q217.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 5"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q213"
    excerpt: "$A$ is the $4 \\times 3$ matrix of Exercise 5 with $b = (6,0,9,3)$, and $x = (12,-3,9)$."
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–10, find the least squares error vector and least squares error of the stated equation. Verify that the least squares error vector is orthogonal to the column space of $A$.

The equation in Exercise 5.

## Hint

The error vector is $b-Ax$ for the least squares solution $x = (12,-3,9)$.

## Solution

$$Ax = \begin{bmatrix} 12-9 \\ 24-3-18 \\ 12-3 \\ 12-3-9 \end{bmatrix} = \begin{bmatrix} 3 \\ 3 \\ 9 \\ 0 \end{bmatrix},$$

so the error vector is $b-Ax = (3,-3,0,3)$ and the least squares error is

$$\|b-Ax\| = \sqrt{9+9+0+9} = 3\sqrt3.$$

Orthogonality to the columns: $3+2(-3)+0+3 = 0$, $0-3-0+3 = 0$, $-3+6+0-3 = 0$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q217.py` checks the error vector, its norm, and orthogonality.
