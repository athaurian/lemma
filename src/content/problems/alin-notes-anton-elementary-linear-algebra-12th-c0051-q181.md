---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q181.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17–18, create a symmetric matrix by substituting appropriate numbers for the $\times$'s.

18. (a) $\begin{bmatrix}0&\times\\3&0\end{bmatrix}$ (b) $\begin{bmatrix}1&7&-3&2\\\times&4&5&-7\\\times&\times&1&-6\\\times&\times&\times&3\end{bmatrix}$

## Hint

A matrix is symmetric when $a_{ij}=a_{ji}$, so each missing entry below the diagonal must be copied from the matching entry above it.

## Solution

(a) The $(1,2)$ entry must equal the $(2,1)$ entry, so $\times=3$:

$$\begin{bmatrix}0&3\\3&0\end{bmatrix}$$

(b) Each entry below the diagonal must equal the entry mirrored above it:

$$\begin{bmatrix}1&7&-3&2\\7&4&5&-7\\-3&5&1&-6\\2&-7&-6&3\end{bmatrix}$$
