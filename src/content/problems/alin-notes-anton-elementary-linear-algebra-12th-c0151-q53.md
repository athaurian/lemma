---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

10. a. Construct a $4 \times 4$ matrix whose determinant is easy to compute using cofactor expansion but hard to evaluate using elementary row operations.

b. Construct a $4 \times 4$ matrix whose determinant is easy to compute using elementary row operations but hard to evaluate using cofactor expansion.

## Hint

"Easy" for cofactor expansion means many zeros in one row or column. "Easy" for row operations means rows that are nearly equal, so differences create zeros quickly.

## Solution

a. Put all the zeros in one row:

$$A = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 2 & 3 & 4 & 5 \\ 6 & 7 & 8 & 9 \\ 10 & 11 & 12 & 13 \end{bmatrix}.$$

Cofactor expansion along the first row gives $\det(A) = \begin{vmatrix} 3 & 4 & 5 \\ 7 & 8 & 9 \\ 11 & 12 & 13 \end{vmatrix} = 3(-1) - 4(-2) + 5(1) = 0$ in one step. Row reduction, by contrast, has to work through a full $4 \times 4$ elimination before the zeros appear.

b. Take a matrix whose rows differ by a constant pattern:

$$B = \begin{bmatrix} 1 & 2 & 3 & 4 \\ 2 & 3 & 4 & 5 \\ 3 & 4 & 5 & 6 \\ 4 & 5 & 6 & 7 \end{bmatrix}.$$

Successive row differences are all $(1, 1, 1, 1)$, so $R_3 - R_2 = R_2 - R_1$ and $R_4 - R_3 = R_3 - R_2$, which makes the rows linearly dependent and gives $\det(B) = 0$ after two subtractions. By cofactor expansion there are no zeros to exploit, and each minor is a full $3 \times 3$ determinant.
