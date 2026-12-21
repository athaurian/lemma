---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q09.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
references:
  - kind: problem
    label: "Exercises 7-8"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q07"
has_diagram: false
---

## Problem

In Exercises 9-10, use matrices $A$ and $B$ from Exercises 7-8.

(a) Express each column vector of $AA$ as a linear combination of the column vectors of $A$.
(b) Express each column vector of $BB$ as a linear combination of the column vectors of $B$.

## Hint

The $k$th column of $AM$ is $A$ times the $k$th column of $M$, so the coefficients are the entries of that column.

## Solution

Let $c_1,c_2,c_3$ be the columns of $A$ and $\mathbf{b}_1,\mathbf{b}_2,\mathbf{b}_3$ the columns of $B$.

(a) $\operatorname{col}_1(AA)=3c_1+6c_2+0c_3$, $\operatorname{col}_2(AA)=-2c_1+5c_2+4c_3$, $\operatorname{col}_3(AA)=7c_1+4c_2+9c_3$.

(b) $\operatorname{col}_1(BB)=6\mathbf{b}_1+0\mathbf{b}_2+7\mathbf{b}_3$, $\operatorname{col}_2(BB)=-2\mathbf{b}_1+\mathbf{b}_2+7\mathbf{b}_3$, $\operatorname{col}_3(BB)=4\mathbf{b}_1+3\mathbf{b}_2+5\mathbf{b}_3$.
