---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q216"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 0
question_label: "TF(g)"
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
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 140)"
rubric_files: []
has_diagram: false
---

## Problem

(g) The determinant of a lower triangular matrix is the sum of the entries along the main diagonal.

## Hint

Test a diagonal matrix with entries other than $1$.

## Solution

The determinant of a triangular matrix is the product of its diagonal entries, not the sum. For example,

$$\begin{vmatrix} 2 & 0 \\ 0 & 3 \end{vmatrix} = 6,$$

while the sum of the diagonal entries is $2 + 3 = 5$.

The statement is **False**.
