---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q40.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 518)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, sketch the image of the unit square under multiplication by the given invertible matrix. As in Example 2, number the edges of the unit square and its image so it is clear how those edges correspond.

$$\begin{bmatrix} 2 & 1 \\ -1 & 2 \end{bmatrix}$$

## Hint

Apply the matrix to the four vertices of the unit square and join corresponding images in the same order.

## Solution

The vertices $(0,0), (1,0), (1,1), (0,1)$ of the unit square map to

$$(0,0), \quad (2,-1), \quad (3,1), \quad (1,2).$$

The image is the parallelogram with those four vertices, where edge 1 joins $(0,0)$ to $(2,-1)$, edge 2 joins $(2,-1)$ to $(3,1)$, edge 3 joins $(3,1)$ to $(1,2)$, and edge 4 joins $(1,2)$ back to $(0,0)$.
