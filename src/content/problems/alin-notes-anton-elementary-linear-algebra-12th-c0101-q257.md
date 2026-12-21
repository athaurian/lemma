---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q257"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 0
question_label: "TF(b)"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 146)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

(b) If $A$ is a $3 \times 3$ matrix and $B$ is obtained from $A$ by multiplying the first column by $4$ and multiplying the third column by $\frac{3}{4}$, then $\det(B) = 3\det(A)$.

## Hint

Multiplying a single column by $k$ multiplies the determinant by $k$.

## Solution

Multiplying one column of a matrix by $k$ multiplies its determinant by $k$. Applying the two multiplications in turn,

$$\det(B) = 4 \cdot \frac{3}{4} \cdot \det(A) = 3\det(A).$$

The statement is **true**. The dimension $3 \times 3$ only guarantees that the first and third columns are distinct columns.
