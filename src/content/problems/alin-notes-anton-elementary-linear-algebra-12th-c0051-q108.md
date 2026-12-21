---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q108.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-8, use the following matrices and find an elementary matrix $E$ that satisfies the stated equation.
$$A=\begin{bmatrix}3&4&1\\2&-7&-1\\8&1&5\end{bmatrix},\quad B=\begin{bmatrix}8&1&5\\2&-7&-1\\3&4&1\end{bmatrix},\quad C=\begin{bmatrix}3&4&1\\2&-7&-1\\2&-7&3\end{bmatrix},$$
$$D=\begin{bmatrix}8&1&5\\-6&21&3\\3&4&1\end{bmatrix},\quad F=\begin{bmatrix}8&1&5\\8&1&1\\3&4&1\end{bmatrix}$$

7. (a) $EA=B$
(b) $EB=A$
(c) $EA=C$
(d) $EC=A$

## Hint

Compare each row of the target with the rows of the source to spot the single row operation needed.

## Solution

(a) Interchange rows 1 and 3 of $A$: $E=\begin{bmatrix}0&0&1\\0&1&0\\1&0&0\end{bmatrix}$.

(b) The same interchange applied to $B$ gives $A$: $E=\begin{bmatrix}0&0&1\\0&1&0\\1&0&0\end{bmatrix}$.

(c) Row 3 of $C$ equals row 3 of $A$ minus twice row 1: $E=\begin{bmatrix}1&0&0\\0&1&0\\-2&0&1\end{bmatrix}$.

(d) Row 3 of $A$ equals row 3 of $C$ plus twice row 1: $E=\begin{bmatrix}1&0&0\\0&1&0\\2&0&1\end{bmatrix}$.
