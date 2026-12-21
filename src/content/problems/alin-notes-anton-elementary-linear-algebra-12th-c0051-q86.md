---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

47. Show that if $A$ is a square matrix such that $A^k=0$ for some positive integer $k$, then the matrix $I-A$ is invertible and
$$(I-A)^{-1}=I+A+A^2+\cdots+A^{k-1}$$

## Hint

Multiply $I-A$ by the proposed inverse and watch the sum telescope.

## Solution

Let $S=I+A+A^2+\cdots+A^{k-1}$. Then
$$(I-A)S=I+A+\cdots+A^{k-1}-A-A^2-\cdots-A^k=I-A^k=I,$$
and likewise $S(I-A)=I-A^k=I$. Hence $I-A$ is invertible with inverse $S$.
