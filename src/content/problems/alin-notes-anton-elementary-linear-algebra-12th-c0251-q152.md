---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 152
question_label: "4.8 Exercise 33"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 289 / book p. 275)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that the row vectors of an $n \times n$ invertible matrix $A$ form a basis for $\mathbb{R}^n$.

## Hint

An invertible $n \times n$ matrix has rank $n$.

## Solution

Since $A$ is invertible, its reduced row echelon form is $I_n$, which has $n$ nonzero rows. Hence the row space of $A$ has dimension $n$, that is, it is all of $\mathbb{R}^n$. The $n$ row vectors of $A$ therefore span $\mathbb{R}^n$ and are linearly independent (a spanning set of exactly $n$ vectors in an $n$-dimensional space is a basis), so they form a basis for $\mathbb{R}^n$.
