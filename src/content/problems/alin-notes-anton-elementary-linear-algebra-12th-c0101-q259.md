---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q259"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 0
question_label: "TF(d)"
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

(d) If $A$ is an $n \times n$ matrix and $B$ is obtained from $A$ by multiplying each row of $A$ by its row number, then $\det(B) = \frac{n(n+1)}{2}\det(A)$.

## Hint

Multiplying row $i$ by $i$ multiplies the determinant by $i$. The factors multiply, they do not add.

## Solution

Multiplying row $i$ by $i$ multiplies the determinant by $i$, so doing this for every row gives

$$\det(B) = (1)(2)\cdots(n)\det(A) = n!\,\det(A).$$

The claimed factor $\frac{n(n+1)}{2} = 1 + 2 + \cdots + n$ is the sum of the row numbers, not their product. For $n = 4$ the correct factor is $24$ while the statement claims $10$, so the statement is **false**.
