---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q062"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 62
question_label: "Chapter 4 Supplementary Exercise 15"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the result in Exercise 14 to find the possible ranks for matrices of the form
$$\begin{bmatrix} 0 & 0 & 0 & 0 & 0 & a_{16} \\ 0 & 0 & 0 & 0 & 0 & a_{26} \\ 0 & 0 & 0 & 0 & 0 & a_{36} \\ 0 & 0 & 0 & 0 & 0 & a_{46} \\ a_{51} & a_{52} & a_{53} & a_{54} & a_{55} & a_{56} \end{bmatrix}.$$

## Hint

Each of the first four rows is a multiple of the same vector. Count how many independent rows can remain.

## Solution

Each of the first four rows has the form $a_{i6}\mathbf{e}_6$, so the row space is spanned by $\mathbf{e}_6$ (if some $a_{i6} \neq 0$) and by the fifth row. Hence the rank is at most $2$.

All three values occur:

- rank $0$: the zero matrix.
- rank $1$: all $a_{i6} = 0$ and the fifth row nonzero, or the fifth row zero and some $a_{i6} \neq 0$.
- rank $2$: for example $a_{16} = 1$, $a_{51} = 1$, and all other entries $0$, which gives the independent rows $\mathbf{e}_6$ and $\mathbf{e}_1$.

So the possible ranks are $0, 1, 2$.
