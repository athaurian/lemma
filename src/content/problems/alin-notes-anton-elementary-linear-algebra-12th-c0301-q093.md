---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q093"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 93
question_label: "5.1 Exercise 28"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that the characteristic equation of a $2 \times 2$ matrix $A$ can be expressed as $\lambda^{2} - \operatorname{tr}(A)\lambda + \det(A) = 0$, where $\operatorname{tr}(A)$ is the trace of $A$.

## Hint

Write $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and compute $\det(\lambda I - A)$ directly.

## Solution

Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Then

$$\lambda I - A = \begin{bmatrix} \lambda - a & -b \\ -c & \lambda - d \end{bmatrix},$$

so

$$\det(\lambda I - A) = (\lambda - a)(\lambda - d) - (-b)(-c) = \lambda^{2} - (a + d)\lambda + (ad - bc).$$

By definition $\operatorname{tr}(A) = a + d$ and $\det(A) = ad - bc$, hence

$$\det(\lambda I - A) = \lambda^{2} - \operatorname{tr}(A)\lambda + \det(A).$$

The characteristic equation $\det(\lambda I - A) = 0$ is therefore

$$\lambda^{2} - \operatorname{tr}(A)\lambda + \det(A) = 0.$$
