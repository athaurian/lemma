---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q258"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 0
question_label: "TF(c)"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 146)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

(c) If $A$ is a $3 \times 3$ matrix and $B$ is obtained from $A$ by adding $5$ times the first row to each of the second and third rows, then $\det(B) = 25\det(A)$.

## Hint

Adding a multiple of one row to another is a determinant-preserving operation.

## Solution

Adding a multiple of one row to another row does not change the determinant, and doing it twice still does not. Hence

$$\det(B) = \det(A),$$

not $25\det(A)$. The factor $25$ would appear only if rows 2 and 3 were each multiplied by $5$, which is a different operation. The statement is **false**.
