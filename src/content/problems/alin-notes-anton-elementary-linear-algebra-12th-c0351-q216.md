---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q216"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 216
question_label: "6.4 Exercise 8"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q216.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 4"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q212"
    excerpt: "$A = \\begin{bmatrix} 2 & -2 \\\\ 1 & 1 \\\\ 3 & 1 \\end{bmatrix}$, $b = (2,-1,1)$, with least squares solution $x = (3/7, -2/3)$."
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–10, find the least squares error vector and least squares error of the stated equation. Verify that the least squares error vector is orthogonal to the column space of $A$.

The equation in Exercise 4.

## Hint

Compute $b-Ax$ for the least squares solution and take its norm.

## Solution

With $x = \left(\tfrac37,-\tfrac23\right)$,

$$Ax = \begin{bmatrix} 6/7+4/3 \\ 3/7-2/3 \\ 9/7-2/3 \end{bmatrix} = \begin{bmatrix} 46/21 \\ -5/21 \\ 13/21 \end{bmatrix},$$

so the error vector is

$$b-Ax = \begin{bmatrix} -4/21 \\ -16/21 \\ 8/21 \end{bmatrix}$$

with least squares error

$$\|b-Ax\| = \sqrt{\frac{16+256+64}{441}} = \frac{4\sqrt{21}}{21}.$$

The error vector is orthogonal to the columns: $2(-4)+(-16)+3(8) = 0$ and $2(4)+(-16)+8 = 0$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q216.py` checks the error vector, its norm, and orthogonality.
