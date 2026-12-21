---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 33
question_label: "7.5 Exercise 33"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q33.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Under what conditions is the following matrix normal?
$$A = \begin{bmatrix} a & 0 & 0 \\ 0 & 0 & c \\ 0 & b & 0 \end{bmatrix}$$

## Hint

Write down $AA^{*}$ and $A^{*}A$ and compare the diagonal entries.

## Solution

$$AA^{*} = \begin{bmatrix} a & 0 & 0 \\ 0 & 0 & c \\ 0 & b & 0 \end{bmatrix}\begin{bmatrix} \overline{a} & 0 & 0 \\ 0 & 0 & \overline{b} \\ 0 & \overline{c} & 0 \end{bmatrix} = \begin{bmatrix} |a|^{2} & 0 & 0 \\ 0 & |c|^{2} & 0 \\ 0 & 0 & |b|^{2} \end{bmatrix},$$
$$A^{*}A = \begin{bmatrix} \overline{a} & 0 & 0 \\ 0 & 0 & \overline{b} \\ 0 & \overline{c} & 0 \end{bmatrix}\begin{bmatrix} a & 0 & 0 \\ 0 & 0 & c \\ 0 & b & 0 \end{bmatrix} = \begin{bmatrix} |a|^{2} & 0 & 0 \\ 0 & |b|^{2} & 0 \\ 0 & 0 & |c|^{2} \end{bmatrix}.$$
The two products are equal exactly when $|b|^{2} = |c|^{2}$, that is, when $|b| = |c|$. So $A$ is normal if and only if $|b| = |c|$ (a is arbitrary).
