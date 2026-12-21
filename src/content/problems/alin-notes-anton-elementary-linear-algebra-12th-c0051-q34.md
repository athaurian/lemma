---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q34.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 53)"
rubric_files: []
has_diagram: false
---

## Problem

34. The accompanying table shows a record of May and June unit sales for a clothing store. Let $M$ denote the $4\times3$ matrix of May sales and $J$ the $4\times3$ matrix of June sales.

May Sales

| | Small | Medium | Large |
| --- | --- | --- | --- |
| Shirts | 45 | 60 | 75 |
| Jeans | 30 | 30 | 40 |
| Suits | 12 | 65 | 45 |
| Raincoats | 15 | 40 | 35 |

June Sales

| | Small | Medium | Large |
| --- | --- | --- | --- |
| Shirts | 30 | 33 | 40 |
| Jeans | 21 | 23 | 25 |
| Suits | 9 | 12 | 11 |
| Raincoats | 8 | 10 | 9 |

(a) What does the matrix $M+J$ represent?
(b) What does the matrix $M-J$ represent?
(c) Find a column vector $\mathbf{x}$ for which $M\mathbf{x}$ provides a list of the number of shirts, jeans, suits, and raincoats sold in May.
(d) Find a row vector $\mathbf{y}$ for which $\mathbf{y}M$ provides a list of the number of small, medium, and large items sold in May.
(e) Using the matrices $\mathbf{x}$ and $\mathbf{y}$ that you found in parts (c) and (d), what does $\mathbf{y}M\mathbf{x}$ represent?

## Hint

Multiplying by a vector of ones sums the entries of each row (on the right) or each column (on the left).

## Solution

(a) $M+J$ lists the total number of each item in each size sold over May and June combined.

(b) $M-J$ lists the May sales minus the June sales for each item and size, that is, how much May exceeded June (negative entries mean June was larger).

(c) With $\mathbf{x}=\begin{bmatrix}1\\1\\1\end{bmatrix}$, $M\mathbf{x}=\begin{bmatrix}180\\100\\122\\90\end{bmatrix}$ lists the shirts, jeans, suits, and raincoats sold in May.

(d) With $\mathbf{y}=\begin{bmatrix}1&1&1&1\end{bmatrix}$, $\mathbf{y}M=\begin{bmatrix}102&195&195\end{bmatrix}$ lists the small, medium, and large items sold in May.

(e) $\mathbf{y}M\mathbf{x}=492$ is the total number of items sold in May.
