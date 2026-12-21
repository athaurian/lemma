---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q39.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
---

## Problem

For the purpose of this exercise, let us define an "X-matrix" to be a square matrix with an odd number of rows and columns that has 0's everywhere except on the two diagonals where it has 1's. Find the rank and nullity of the following X-matrices.

(a) $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 & 1 \end{bmatrix}$

(c) the X-matrix of size $(2n + 1) \times (2n + 1)$

## Hint

In each X-matrix, row $i$ equals row $m + 1 - i$ for $i$ away from the middle, and the middle row has a single $1$. Count the distinct independent rows.

## Solution

(a) The matrix is

$$\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}.$$

The first and third rows are equal, and the first two rows are independent, so the rank is $2$ and the nullity is $3 - 2 = 1$.

(b) The first and fifth rows are equal, and the second and fourth rows are equal. The rows $(1,0,0,0,1)$, $(0,1,0,1,0)$, and $(0,0,1,0,0)$ are independent, so the rank is $3$ and the nullity is $5 - 3 = 2$.

(c) Let $m = 2n + 1$. For $i \ne (m+1)/2$, row $i$ equals row $m + 1 - i$, because the two diagonals are symmetric. The middle row is the vector with a single $1$ in the middle position. The $n$ rows for $i = 1, \ldots, n$ each have $1$'s in a different pair of positions $\{i, m+1-i\}$, and the middle row has its $1$ only in the middle position, so these $n + 1$ rows are linearly independent. Hence

$$\operatorname{rank} = n + 1, \qquad \operatorname{nullity} = (2n + 1) - (n + 1) = n.$$

For $n = 0$ this gives the $1 \times 1$ matrix $[1]$, with rank $1$ and nullity $0$, which is correct.
