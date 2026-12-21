---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q256"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 0
question_label: "TF(a)"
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

(a) If $A$ is a $4 \times 4$ matrix and $B$ is obtained from $A$ by interchanging the first two rows and then interchanging the last two rows, then $\det(B) = \det(A)$.

## Hint

Track the effect of each row interchange on the determinant.

## Solution

Interchanging two rows multiplies the determinant by $-1$. Two interchanges multiply it by $(-1)^{2} = 1$, so

$$\det(B) = (-1)^{2}\det(A) = \det(A).$$

The statement is **true**, and the size $4 \times 4$ plays no role beyond providing two pairs of rows to swap.
