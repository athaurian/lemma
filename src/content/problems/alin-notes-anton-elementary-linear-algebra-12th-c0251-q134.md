---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 134
question_label: "4.8 Exercise 15"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q134.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 14–15, find a basis for the subspace of $\mathbb{R}^4$ that is spanned by the given vectors.
$$(1, 1, 0, 0), \quad (0, 0, 1, 1), \quad (-2, 0, 2, 2), \quad (0, -3, 0, 3)$$

## Hint

Form the matrix with these as columns and keep the pivot columns.

## Solution

The matrix with these vectors as columns has rank $4$ (its determinant is nonzero), so the four vectors are linearly independent and form a basis for the subspace, which is all of $\mathbb{R}^4$:
$$\{(1, 1, 0, 0), (0, 0, 1, 1), (-2, 0, 2, 2), (0, -3, 0, 3)\}.$$
