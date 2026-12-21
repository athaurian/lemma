---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q210"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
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
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 140)"
rubric_files: []
has_diagram: false
---

## Problem

(a) The determinant of the $2 \times 2$ matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ is $ad + bc$.

## Hint

Recall the formula for a $2 \times 2$ determinant, then test a concrete matrix.

## Solution

The correct formula is

$$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc,$$

with a minus sign, not a plus sign. For example,

$$\begin{vmatrix} 0 & 1 \\ 1 & 0 \end{vmatrix} = (0)(0) - (1)(1) = -1,$$

whereas $ad + bc = (0)(0) + (1)(1) = 1$.

The statement is **False**.
