---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q250"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q250.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 146)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 29–30, show that $\det(A) = 0$ without directly evaluating the determinant.

$$A = \begin{bmatrix} -2 & 8 & 1 & 4 \\ 3 & 2 & 5 & 1 \\ 1 & 10 & 6 & 5 \\ 4 & -6 & 4 & -3 \end{bmatrix}$$

## Hint

Compare the third row with the first two rows.

## Solution

Add the first two rows of $A$:

$$(-2, 8, 1, 4) + (3, 2, 5, 1) = (1, 10, 6, 5),$$

which is exactly row 3. So $R_{3} = R_{1} + R_{2}$, meaning the rows of $A$ are linearly dependent. A square matrix whose rows are linearly dependent is singular, hence

$$\det(A) = 0.$$

Equivalently, $R_{3} \leftarrow R_{3} - R_{1} - R_{2}$ produces a zero row without changing the determinant, so the determinant must be zero.
