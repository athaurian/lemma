---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 12
question_label: "4.7 Exercise 12"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–12, a matrix in row echelon form is given. By inspection, find a basis for the row space and for the column space of that matrix.

(a) $\begin{bmatrix} 1 & 2 & 4 & 5 \\ 0 & 1 & -3 & 0 \\ 0 & 0 & 1 & -3 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & 2 & -1 & 5 \\ 0 & 1 & 4 & 3 \\ 0 & 0 & 1 & -7 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

## Hint

Take the nonzero rows for the row space, and the columns at the leading 1's for the column space.

## Solution

**(a)** All four rows are nonzero, so $\{(1, 2, 4, 5),\ (0, 1, -3, 0),\ (0, 0, 1, -3),\ (0, 0, 0, 1)\}$ is a row-space basis. The leading 1's occur in columns 1–4, so a column-space basis is the set of columns 1–4 of the matrix: $\{(1, 0, 0, 0, 0),\ (2, 1, 0, 0, 0),\ (4, -3, 1, 0, 0),\ (5, 0, -3, 1, 0)\}$.

**(b)** All four rows are nonzero, so the rows themselves form a row-space basis. The leading 1's occur in columns 1–4, and the matrix is $4 \times 4$, so the column space is all of $\mathbb{R}^4$ with basis $\{(1, 0, 0, 0),\ (0, 1, 0, 0),\ (0, 0, 1, 0),\ (0, 0, 0, 1)\}$.
