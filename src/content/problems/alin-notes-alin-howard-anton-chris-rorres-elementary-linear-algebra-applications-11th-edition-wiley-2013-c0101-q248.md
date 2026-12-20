---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q248"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "linear-systems"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

By examining the determinant of the coefficient matrix, show that the following system has a nontrivial solution if and only if $\alpha = \beta$.

$$x + y + \alpha z = 0$$
$$x + y + \beta z = 0$$
$$\alpha x + \beta y + z = 0$$

## Hint

A homogeneous square system has a nontrivial solution exactly when its coefficient matrix is singular.

## Solution

The system is homogeneous, so it has a nontrivial solution if and only if the coefficient matrix

$$A = \begin{bmatrix} 1 & 1 & \alpha \\ 1 & 1 & \beta \\ \alpha & \beta & 1 \end{bmatrix}$$

is singular, that is, if and only if $\det(A) = 0$.

Expanding along the first row,

$$\det(A) = 1\begin{vmatrix} 1 & \beta \\ \beta & 1 \end{vmatrix} - 1\begin{vmatrix} 1 & \beta \\ \alpha & 1 \end{vmatrix} + \alpha\begin{vmatrix} 1 & 1 \\ \alpha & \beta \end{vmatrix}$$

$$= (1 - \beta^2) - (1 - \alpha\beta) + \alpha(\beta - \alpha)$$

$$= -\beta^2 + 2\alpha\beta - \alpha^2 = -(\alpha - \beta)^2.$$

Hence $\det(A) = 0$ if and only if $\alpha = \beta$, which proves the claim.

Concretely, when $\alpha = \beta$ the first two equations coincide, and $(x, y, z) = (1, -1, 0)$ satisfies both $x + y + \alpha z = 0$ and $\alpha x + \alpha y + z = 0$, so a nontrivial solution exists. When $\alpha \neq \beta$ the determinant is nonzero and the system has only the trivial solution.
