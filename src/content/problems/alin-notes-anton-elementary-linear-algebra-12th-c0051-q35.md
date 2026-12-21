---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 53)"
rubric_files: []
has_diagram: false
---

## Problem

35. Prove: If $A$ and $B$ are $n\times n$ matrices, then
$$\operatorname{tr}(A+B)=\operatorname{tr}(A)+\operatorname{tr}(B)$$

## Hint

Write both traces as sums of diagonal entries.

## Solution

Let $A=[a_{ij}]$ and $B=[b_{ij}]$. The diagonal entries of $A+B$ are $a_{ii}+b_{ii}$, so
$$\operatorname{tr}(A+B)=\sum_{i=1}^{n}(a_{ii}+b_{ii})=\sum_{i=1}^{n}a_{ii}+\sum_{i=1}^{n}b_{ii}=\operatorname{tr}(A)+\operatorname{tr}(B).$$
