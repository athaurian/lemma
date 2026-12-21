---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 53)"
rubric_files: []
has_diagram: false
---

## Problem

36. (a) Prove: If $AB$ and $BA$ are both defined, then $AB$ and $BA$ are square matrices.

(b) Prove: If $A$ is an $m\times n$ matrix and $A(BA)$ is defined, then $B$ is an $n\times m$ matrix.

## Hint

Track the inner dimensions: a product is defined only when the number of columns of the left factor equals the number of rows of the right factor.

## Solution

(a) Let $A$ be $m\times n$ and $B$ be $p\times q$. For $AB$ to be defined, $n=p$, so $AB$ is $m\times q$. For $BA$ to be defined, $q=m$, so $BA$ is $p\times n$. With $p=n$ and $q=m$, both $AB$ (size $m\times m$) and $BA$ (size $n\times n$) are square.

(b) Let $B$ be $p\times q$. For $BA$ to be defined we need $q=m$, so $BA$ is $p\times n$. For $A(BA)$ to be defined, the number of columns of $A$, which is $n$, must equal the number of rows of $BA$, which is $p$. Hence $p=n$ and $q=m$, so $B$ is $n\times m$.
