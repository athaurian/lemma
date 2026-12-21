---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q200"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q200.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

37. Let $A=[a_{ij}]$ be an $n\times n$ matrix. Determine whether $A$ is symmetric.

(a) $a_{ij}=i^2+j^2$ (b) $a_{ij}=i^2-j^2$ (c) $a_{ij}=2i+2j$ (d) $a_{ij}=2i^2+2j^3$

## Hint

$A$ is symmetric exactly when $a_{ij}=a_{ji}$ for every pair $i,j$. Compare the formula with the formula obtained by interchanging $i$ and $j$.

## Solution

(a) $a_{ji}=j^2+i^2=i^2+j^2=a_{ij}$, so $A$ is symmetric.

(b) $a_{ji}=j^2-i^2=-(i^2-j^2)=-a_{ij}$. For instance $a_{12}=1-4=-3$ while $a_{21}=4-1=3$, so $A$ is not symmetric.

(c) $a_{ji}=2j+2i=2i+2j=a_{ij}$, so $A$ is symmetric.

(d) $a_{ji}=2j^2+2i^3$, which is not the same expression as $2i^2+2j^3$. For instance $a_{12}=2+16=18$ while $a_{21}=8+2=10$, so $A$ is not symmetric.
