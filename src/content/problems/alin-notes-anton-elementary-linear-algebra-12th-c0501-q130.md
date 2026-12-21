---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

Consider matrices

$$A = \begin{bmatrix} -1 & 0 \\ 0 & 0 \end{bmatrix} \quad \text{and} \quad x_0 = \begin{bmatrix} a \\ b \end{bmatrix}$$

where $x_0$ is a unit vector and $a \neq 0$. Show that even though the matrix $A$ is symmetric and has a dominant eigenvalue, the power sequence (1) in Theorem 9.2.1 does not converge. This shows that the requirement in that theorem that the dominant eigenvalue be positive is essential.

## Hint

Compute $Ax_0$ and normalize it, then apply $A$ again.

## Solution

$A$ has eigenvalues $-1$ and $0$, so the dominant eigenvalue is $-1$, which is negative. For $x_0 = (a, b)$ with $a \neq 0$ and $a^2 + b^2 = 1$,

$$Ax_0 = (-a, 0), \qquad \|Ax_0\| = |a|, \qquad x_1 = \frac{Ax_0}{\|Ax_0\|} = (-\operatorname{sgn}(a), 0).$$

Then $Ax_1 = (\operatorname{sgn}(a), 0)$ and $\|Ax_1\| = 1$, so

$$x_2 = (\operatorname{sgn}(a), 0) = -x_1.$$

The sequence alternates between $(\operatorname{sgn}(a), 0)$ and $(-\operatorname{sgn}(a), 0)$ and does not converge, as claimed. (The Rayleigh quotients $Ax_k \cdot x_k$ alternate between $-1$ and $0$.)
