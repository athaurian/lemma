---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q260"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 0
question_label: "TF(e)"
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

(e) If $A$ is a square matrix with two identical columns, then $\det(A) = 0$.

## Hint

Interchanging the two identical columns leaves the matrix unchanged but must change the sign of the determinant.

## Solution

Interchanging the two identical columns does not change the matrix, yet interchanging two columns multiplies the determinant by $-1$. Hence

$$\det(A) = -\det(A),$$

which forces $\det(A) = 0$. Equivalently, a matrix with repeated columns has linearly dependent columns and is therefore singular. The statement is **true**.
