---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 130
question_label: "4.8 Exercise 11"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q130.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–12, a matrix in row echelon form is given. By inspection, find a basis for the row space and for the column space of that matrix.

a. $\begin{bmatrix} 1 & 0 & 2 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$

b. $\begin{bmatrix} 1 & -3 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$

## Hint

The nonzero rows form a basis for the row space. The columns containing the leading 1's form a basis for the column space.

## Solution

**a.** The nonzero rows $(1, 0, 2)$ and $(0, 0, 1)$ form a basis for the row space. The leading 1's are in columns $1$ and $3$, so the corresponding columns give the basis $\{(1, 0, 0), (2, 1, 0)\}$ for the column space.

**b.** The nonzero rows $(1, -3, 0, 0)$ and $(0, 1, 0, 0)$ form a basis for the row space. The leading 1's are in columns $1$ and $2$, so the column space has basis $\{(1, 0, 0, 0), (-3, 1, 0, 0)\}$.
