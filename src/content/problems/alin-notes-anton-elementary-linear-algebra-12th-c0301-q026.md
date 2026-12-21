---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q026"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 26
question_label: "4.9 Exercise 26"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

26. a. Give an example of a $3 \times 3$ matrix whose column space is a plane through the origin in 3-space.

b. What kind of geometric object is the null space of your matrix?

c. What kind of geometric object is the row space of your matrix?

## Hint

A rank 2 matrix has a 2-dimensional column space and a 1-dimensional null space. Take the simplest such matrix.

## Solution

**a.** Let
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$
Its columns are $\mathbf{e}_1$, $\mathbf{e}_2$ and $\mathbf{0}$, so the column space is $\operatorname{span}\{\mathbf{e}_1, \mathbf{e}_2\}$, the $xy$-plane through the origin.

**b.** The null space consists of the vectors $(0, 0, z)$, that is the $z$-axis, a line through the origin.

**c.** The row space is also $\operatorname{span}\{\mathbf{e}_1, \mathbf{e}_2\}$, the $xy$-plane through the origin.
