---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

41. Show that if $R$ is a $1\times n$ matrix and $C$ is an $n\times 1$ matrix, then $RC=\operatorname{tr}(CR)$.

## Hint

Write both sides as a sum over the index.

## Solution

Let $R=[r_1\ r_2\ \cdots\ r_n]$ and $C=[c_1\ c_2\ \cdots\ c_n]^T$. Then $RC=\sum_{k=1}^{n}r_kc_k$, a $1\times1$ matrix.

The product $CR$ is $n\times n$ with $k$th diagonal entry $c_kr_k$. Hence
$$\operatorname{tr}(CR)=\sum_{k=1}^{n}c_kr_k=\sum_{k=1}^{n}r_kc_k=RC.$$
