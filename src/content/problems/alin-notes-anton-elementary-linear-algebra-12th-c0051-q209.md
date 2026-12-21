---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q209"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

46. Prove: If the matrices $A$ and $B$ are both upper triangular or both lower triangular, then the diagonal entries of both $AB$ and $BA$ are the products of the diagonal entries of $A$ and $B$.

## Hint

Write out the $i$th diagonal entry of $AB$ as $\sum_j a_{ij}b_{ji}$ and show that every term with $j\neq i$ vanishes in the triangular case.

## Solution

Suppose first that $A$ and $B$ are upper triangular, and let $C=AB$. The $i$th diagonal entry is

$$c_{ii}=\sum_{j=1}^{n}a_{ij}b_{ji}$$

If $j<i$, then $i>j$ and $a_{ij}=0$. If $j>i$, then $j>i$ and $b_{ji}=0$. Only the term with $j=i$ remains, so $c_{ii}=a_{ii}b_{ii}$. The same computation applies to $BA$, whose $i$th diagonal entry is $\sum_j b_{ij}a_{ji}=b_{ii}a_{ii}$.

If $A$ and $B$ are both lower triangular, the argument is the same with the roles of the two conditions reversed: for $j<i$ we have $b_{ji}=0$, and for $j>i$ we have $a_{ij}=0$. Again only $j=i$ survives, so the diagonal entries of $AB$ and of $BA$ are $a_{ii}b_{ii}$.

Hence in either case the diagonal entries of $AB$ and $BA$ are the products of the diagonal entries of $A$ and $B$.
