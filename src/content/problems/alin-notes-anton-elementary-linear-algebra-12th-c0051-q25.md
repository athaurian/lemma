---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

25. (a) Show that if $A$ has a row of zeros and $B$ is any matrix for which $AB$ is defined, then $AB$ also has a row of zeros.

(b) Find a similar result involving a column of zeros.

## Hint

The $i$th row of $AB$ is the $i$th row of $A$ times $B$, and the $j$th column of $AB$ is $A$ times the $j$th column of $B$.

## Solution

(a) Let the $i$th row of $A$ be zero. The $i$th row of $AB$ is the $i$th row of $A$ multiplied by $B$. Every entry $(AB)_{ij}=\sum_k a_{ik}b_{kj}$ is then a sum of terms with $a_{ik}=0$, so $(AB)_{ij}=0$ for all $j$: the $i$th row of $AB$ is a row of zeros.

(b) If $B$ has a column of zeros, say column $j$, then column $j$ of $AB$ is $A$ times column $j$ of $B$, which is the zero vector. Hence $AB$ has a column of zeros. Similarly, if $A$ has a column of zeros, then $BA$ has a column of zeros whenever $BA$ is defined.
