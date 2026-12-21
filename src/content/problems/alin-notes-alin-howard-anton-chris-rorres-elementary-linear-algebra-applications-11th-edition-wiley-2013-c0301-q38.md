---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q38.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
---

## Problem

For the purpose of this exercise, let us define a "checkerboard matrix" to be a square matrix $A = [a_{ij}]$ such that

$$a_{ij} = \begin{cases} 1 & \text{if } i + j \text{ is even} \\ 0 & \text{if } i + j \text{ is odd} \end{cases}$$

Find the rank and nullity of the following checkerboard matrices.

(a) The $3 \times 3$ checkerboard matrix.

(b) The $4 \times 4$ checkerboard matrix.

(c) The $n \times n$ checkerboard matrix.

## Hint

Write out the first few rows. Odd rows repeat one pattern and even rows repeat another, so the rank is small.

## Solution

(a) The $3 \times 3$ checkerboard matrix is

$$\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}.$$

The third row equals the first, and the first two rows are not multiples of each other, so the rank is $2$. The nullity is $3 - 2 = 1$.

(b) The $4 \times 4$ checkerboard matrix is

$$\begin{bmatrix} 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \end{bmatrix}.$$

Rows $1$ and $3$ are equal, rows $2$ and $4$ are equal, and the first two rows are not multiples of each other, so the rank is $2$. The nullity is $4 - 2 = 2$.

(c) For $n = 1$ the matrix is $[1]$, with rank $1$ and nullity $0$.

For $n \ge 2$, the odd rows are all the pattern $(1, 0, 1, 0, \ldots)$ and the even rows are all the pattern $(0, 1, 0, 1, \ldots)$. These two patterns are nonzero and are not multiples of each other, so the rank is $2$ and the nullity is $n - 2$.

In summary, for $n = 1$ the rank is $1$ and the nullity is $0$. For $n \ge 2$ the rank is $2$ and the nullity is $n - 2$.
