---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q79.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 159 / book p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

36. Without directly evaluating the determinant, show that

$$\begin{vmatrix} \sin\alpha & \cos\alpha & \sin(\alpha + \delta) \\ \sin\beta & \cos\beta & \sin(\beta + \delta) \\ \sin\gamma & \cos\gamma & \sin(\gamma + \delta) \end{vmatrix} = 0.$$

## Hint

Expand $\sin(\alpha + \delta)$ with the addition formula.

## Solution

By the addition formula, $\sin(\alpha + \delta) = \sin\alpha\cos\delta + \cos\alpha\sin\delta$, and the same holds for $\beta$ and $\gamma$. Hence the third column is

$$\cos\delta\begin{bmatrix} \sin\alpha \\ \sin\beta \\ \sin\gamma \end{bmatrix} + \sin\delta\begin{bmatrix} \cos\alpha \\ \cos\beta \\ \cos\gamma \end{bmatrix},$$

a linear combination of the first two columns. A determinant with linearly dependent columns is zero.
