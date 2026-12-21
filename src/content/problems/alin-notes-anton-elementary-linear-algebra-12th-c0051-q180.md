---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q180"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q180.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17–18, create a symmetric matrix by substituting appropriate numbers for the $\times$'s.

17. (a) $\begin{bmatrix}2&-1\\\times&3\end{bmatrix}$ (b) $\begin{bmatrix}1&\times&\times&\times\\3&1&\times&\times\\7&-8&0&\times\\2&-3&9&0\end{bmatrix}$

## Hint

A matrix is symmetric when $a_{ij}=a_{ji}$, so each missing entry above the diagonal must be copied from the matching entry below it.

## Solution

(a) The $(2,1)$ entry must equal the $(1,2)$ entry, so $\times=-1$:

$$\begin{bmatrix}2&-1\\-1&3\end{bmatrix}$$

(b) Each entry above the diagonal must equal the entry mirrored below it:

$$\begin{bmatrix}1&3&7&2\\3&1&-8&-3\\7&-8&0&9\\2&-3&9&0\end{bmatrix}$$
