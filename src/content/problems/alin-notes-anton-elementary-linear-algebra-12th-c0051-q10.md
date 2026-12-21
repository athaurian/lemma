---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q10.py"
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

10. (a) Express each column vector of $AB$ as a linear combination of the column vectors of $A$.
(b) Express each column vector of $BA$ as a linear combination of the column vectors of $B$.

## Hint

Each column of $AB$ is $A$ times the corresponding column of $B$, and each column of $BA$ is $B$ times the corresponding column of $A$.

## Solution

Let $c_1,c_2,c_3$ be the columns of $A$ and $\mathbf{b}_1,\mathbf{b}_2,\mathbf{b}_3$ the columns of $B$.

(a) $\operatorname{col}_1(AB)=6c_1+0c_2+7c_3$, $\operatorname{col}_2(AB)=-2c_1+c_2+7c_3$, $\operatorname{col}_3(AB)=4c_1+3c_2+5c_3$.

(b) $\operatorname{col}_1(BA)=3\mathbf{b}_1+6\mathbf{b}_2+0\mathbf{b}_3$, $\operatorname{col}_2(BA)=-2\mathbf{b}_1+5\mathbf{b}_2+4\mathbf{b}_3$, $\operatorname{col}_3(BA)=7\mathbf{b}_1+4\mathbf{b}_2+9\mathbf{b}_3$.
