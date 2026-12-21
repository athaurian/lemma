---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q218"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 218
question_label: "6.4 Exercise 10"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q218.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 6"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q214"
    excerpt: "$A$ is the $4 \\times 3$ matrix of Exercise 6 with $b = (0,6,0,6)$, and $x = (14,30,26)$."
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–10, find the least squares error vector and least squares error of the stated equation. Verify that the least squares error vector is orthogonal to the column space of $A$.

The equation in Exercise 6.

## Hint

Use the least squares solution $x = (14,30,26)$.

## Solution

$$Ax = \begin{bmatrix} 28-26 \\ 14-60+52 \\ 28-30 \\ 30-26 \end{bmatrix} = \begin{bmatrix} 2 \\ 6 \\ -2 \\ 4 \end{bmatrix},$$

so the error vector is $b-Ax = (-2,0,2,2)$ and the least squares error is

$$\|b-Ax\| = \sqrt{4+0+4+4} = 2\sqrt3.$$

Orthogonality to the columns: $-4+0+4+0 = 0$, $0+0-2+2 = 0$, $2+0+0-2 = 0$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q218.py` checks the error vector, its norm, and orthogonality.
