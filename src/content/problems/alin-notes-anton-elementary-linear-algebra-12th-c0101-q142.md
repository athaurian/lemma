---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q142.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 129)"
rubric_files: []
has_diagram: false
---

## Problem

Use Gauss–Jordan elimination to solve for $x'$ and $y'$ in terms of $x$ and $y$.
$$x = \frac{3}{5}x' - \frac{4}{5}y', \qquad y = \frac{4}{5}x' + \frac{3}{5}y'$$

## Hint

Treat $x$ and $y$ as the right-hand side and $x'$, $y'$ as the unknowns, then reduce the $2 \times 2$ coefficient matrix to the identity.

## Solution

With unknowns $x'$ and $y'$, the augmented matrix is
$$\begin{bmatrix} \frac{3}{5} & -\frac{4}{5} & x \\ \frac{4}{5} & \frac{3}{5} & y \end{bmatrix}$$

Multiply both rows by $5$:
$$\begin{bmatrix} 3 & -4 & 5x \\ 4 & 3 & 5y \end{bmatrix}$$

Divide the first row by $3$ and subtract $4$ times it from the second row:
$$\begin{bmatrix} 1 & -\frac{4}{3} & \frac{5x}{3} \\ 0 & \frac{25}{3} & 5y - \frac{20x}{3} \end{bmatrix}$$

Multiply the second row by $\frac{3}{25}$:
$$\begin{bmatrix} 1 & -\frac{4}{3} & \frac{5x}{3} \\ 0 & 1 & \frac{3y}{5} - \frac{4x}{5} \end{bmatrix}$$

Add $\frac{4}{3}$ times the second row to the first row:
$$\begin{bmatrix} 1 & 0 & \frac{3x}{5} + \frac{4y}{5} \\ 0 & 1 & -\frac{4x}{5} + \frac{3y}{5} \end{bmatrix}$$

Therefore
$$x' = \frac{3}{5}x + \frac{4}{5}y, \qquad y' = -\frac{4}{5}x + \frac{3}{5}y.$$
