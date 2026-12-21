---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q109.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-8, use the following matrices and find an elementary matrix $E$ that satisfies the stated equation.
$$A=\begin{bmatrix}3&4&1\\2&-7&-1\\8&1&5\end{bmatrix},\quad B=\begin{bmatrix}8&1&5\\2&-7&-1\\3&4&1\end{bmatrix},\quad C=\begin{bmatrix}3&4&1\\2&-7&-1\\2&-7&3\end{bmatrix},$$
$$D=\begin{bmatrix}8&1&5\\-6&21&3\\3&4&1\end{bmatrix},\quad F=\begin{bmatrix}8&1&5\\8&1&1\\3&4&1\end{bmatrix}$$

8. (a) $EB=D$
(b) $ED=B$
(c) $EB=F$
(d) $EF=B$

## Hint

Compare each row of the target with the rows of the source and spot the single row operation needed.

## Solution

(a) Multiply row 2 of $B$ by $-3$: $E=\begin{bmatrix}1&0&0\\0&-3&0\\0&0&1\end{bmatrix}$.

(b) Multiply row 2 of $D$ by $-\frac13$: $E=\begin{bmatrix}1&0&0\\0&-\frac13&0\\0&0&1\end{bmatrix}$.

(c) Row 2 of $F$ equals row 2 of $B$ plus twice row 3 of $B$: $E=\begin{bmatrix}1&0&0\\0&1&2\\0&0&1\end{bmatrix}$.

(d) Row 2 of $B$ equals row 2 of $F$ minus twice row 3 of $F$: $E=\begin{bmatrix}1&0&0\\0&1&-2\\0&0&1\end{bmatrix}$.
