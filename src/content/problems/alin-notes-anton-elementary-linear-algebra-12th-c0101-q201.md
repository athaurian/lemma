---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q201"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

By inspection, what is the relationship between the following determinants?

$$d_{1} = \begin{vmatrix} a & b & c \\ d & 1 & f \\ g & 0 & 1 \end{vmatrix} \quad \text{and} \quad d_{2} = \begin{vmatrix} a + \lambda & b & c \\ d & 1 & f \\ g & 0 & 1 \end{vmatrix}$$

## Hint

A determinant is linear in each row separately, and the first rows differ only in the first entry.

## Solution

The two determinants differ only in the first row, and

$$(a + \lambda,\ b,\ c) = (a,\ b,\ c) + \lambda(1,\ 0,\ 0).$$

By linearity of the determinant in the first row,

$$\begin{aligned} d_{2} &= \begin{vmatrix} a & b & c \\ d & 1 & f \\ g & 0 & 1 \end{vmatrix} + \lambda \begin{vmatrix} 1 & 0 & 0 \\ d & 1 & f \\ g & 0 & 1 \end{vmatrix} \\ &= d_{1} + \lambda \cdot 1 = d_{1} + \lambda, \end{aligned}$$

because the second determinant is upper triangular with diagonal entries $1, 1, 1$. Therefore $d_{2} = d_{1} + \lambda$.
