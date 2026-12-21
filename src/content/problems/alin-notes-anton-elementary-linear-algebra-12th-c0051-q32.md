---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q32.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 53)"
rubric_files: []
has_diagram: false
---

## Problem

32. Find a $4\times4$ matrix $A=[a_{ij}]$ whose entries satisfy the stated condition.

(a) $a_{ij}=i+j$
(b) $a_{ij}=i^{j-1}$
(c) $a_{ij}=\begin{cases}1&\text{if }|i-j|>1\\-1&\text{if }|i-j|\leq1\end{cases}$

## Hint

Build the matrix row by row, substituting $i=1,2,3,4$ and $j=1,2,3,4$.

## Solution

(a) $\begin{bmatrix}2&3&4&5\\3&4&5&6\\4&5&6&7\\5&6&7&8\end{bmatrix}$

(b) $\begin{bmatrix}1&1&1&1\\1&2&4&8\\1&3&9&27\\1&4&16&64\end{bmatrix}$

(c) $\begin{bmatrix}-1&-1&1&1\\-1&-1&-1&1\\1&-1&-1&-1\\1&1&-1&-1\end{bmatrix}$
