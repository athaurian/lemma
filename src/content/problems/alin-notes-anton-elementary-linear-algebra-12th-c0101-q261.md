---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q261"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 0
question_label: "TF(f)"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 146)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

(f) If the sum of the second and fourth row vectors of a $6 \times 6$ matrix $A$ is equal to the last row vector, then $\det(A) = 0$.

## Hint

A nontrivial linear combination of the rows equals the zero vector.

## Solution

The condition says $R_{6} = R_{2} + R_{4}$, that is,

$$R_{6} - R_{2} - R_{4} = \mathbf{0}.$$

This is a nontrivial linear combination of the rows (the coefficients $1$, $-1$, $-1$ are not all zero) that equals the zero vector, so the rows of $A$ are linearly dependent. A square matrix with linearly dependent rows is singular, hence $\det(A) = 0$. The statement is **true**.
