---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q215"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 215
question_label: "6.4 Exercise 7"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q215.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 3"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q211"
    excerpt: "$A = \\begin{bmatrix} 1 & -1 \\\\ 2 & 3 \\\\ 4 & 5 \\end{bmatrix}$, $b = (2,-1,5)$, with least squares solution $x = (20/11, -8/11)$."
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–10, find the least squares error vector and least squares error of the stated equation. Verify that the least squares error vector is orthogonal to the column space of $A$.

The equation in Exercise 3.

## Hint

The error vector is $b - Ax$ with $x$ the least squares solution, and the error is its norm.

## Solution

With $x = \left(\tfrac{20}{11}, -\tfrac{8}{11}\right)$,

$$Ax = \begin{bmatrix} 20/11+8/11 \\ 40/11-24/11 \\ 80/11-40/11 \end{bmatrix} = \begin{bmatrix} 28/11 \\ 16/11 \\ 40/11 \end{bmatrix},$$

so the error vector is

$$b-Ax = \begin{bmatrix} 2 \\ -1 \\ 5 \end{bmatrix}-\begin{bmatrix} 28/11 \\ 16/11 \\ 40/11 \end{bmatrix} = \begin{bmatrix} -6/11 \\ -27/11 \\ 15/11 \end{bmatrix}.$$

The least squares error is

$$\|b-Ax\| = \sqrt{\frac{36+729+225}{121}} = \sqrt{\frac{990}{121}} = \frac{3\sqrt{110}}{11}.$$

The error vector is orthogonal to the columns of $A$: $(-6)+2(-27)+4(15) = 0$ and $6+3(-27)+5(15) = 0$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q215.py` checks the error vector, its norm, and orthogonality.
