---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q202"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

Show that

$$\det(A) = \frac{1}{2} \begin{vmatrix} \operatorname{tr}(A) & 1 \\ \operatorname{tr}(A^{2}) & \operatorname{tr}(A) \end{vmatrix}$$

for every $2 \times 2$ matrix $A$.

## Hint

Write $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and compute $\operatorname{tr}(A)$ and $\operatorname{tr}(A^{2})$.

## Solution

Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Then

$$\operatorname{tr}(A) = a + d, \qquad A^{2} = \begin{bmatrix} a^{2} + bc & ab + bd \\ ac + cd & bc + d^{2} \end{bmatrix},$$

so

$$\operatorname{tr}(A^{2}) = a^{2} + 2bc + d^{2}.$$

The determinant on the right-hand side is

$$\begin{aligned} \begin{vmatrix} \operatorname{tr}(A) & 1 \\ \operatorname{tr}(A^{2}) & \operatorname{tr}(A) \end{vmatrix} &= (\operatorname{tr}(A))^{2} - \operatorname{tr}(A^{2}) \\ &= (a+d)^{2} - (a^{2} + 2bc + d^{2}) \\ &= a^{2} + 2ad + d^{2} - a^{2} - 2bc - d^{2} \\ &= 2(ad - bc). \end{aligned}$$

Dividing by $2$ gives $ad - bc = \det(A)$, as required.
