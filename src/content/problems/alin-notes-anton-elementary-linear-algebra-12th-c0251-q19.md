---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 19
question_label: "4.4 Exercise 22"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that for any vectors $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ in a vector space $V$, the vectors $\mathbf{u} - \mathbf{v}$, $\mathbf{v} - \mathbf{w}$, and $\mathbf{w} - \mathbf{u}$ form a linearly dependent set.

## Hint

Add the three vectors.

## Solution

$$(\mathbf{u} - \mathbf{v}) + (\mathbf{v} - \mathbf{w}) + (\mathbf{w} - \mathbf{u}) = \mathbf{0}.$$
This is a linear combination with all coefficients equal to $1$, hence a nontrivial combination equal to the zero vector. The three vectors are linearly dependent.
