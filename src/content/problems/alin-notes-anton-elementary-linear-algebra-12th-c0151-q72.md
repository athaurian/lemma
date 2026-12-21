---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 159 / book p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

29. a. For the triangle in the accompanying figure, use trigonometry to show that

$$b\cos\gamma + c\cos\beta = a, \qquad c\cos\alpha + a\cos\gamma = b, \qquad a\cos\beta + b\cos\alpha = c$$

and then apply Cramer's rule to show that

$$\cos\alpha = \frac{b^2 + c^2 - a^2}{2bc}.$$

b. Use Cramer's rule to obtain similar formulas for $\cos\beta$ and $\cos\gamma$.

## Hint

Each equation is the projection of the two sides adjacent to a vertex onto the opposite side. Then treat the three equations as a linear system in $\cos\alpha$, $\cos\beta$, $\cos\gamma$.

## Solution

a. Drop the altitude from the vertex with angle $\gamma$ to the opposite side $c$. It splits the side $c$ into the segments $b\cos\alpha$ and $a\cos\beta$, which gives the third equation. The other two equations come from the altitudes at the other vertices.

The system in the unknowns $\cos\alpha$, $\cos\beta$, $\cos\gamma$ is

$$\begin{bmatrix} 0 & c & b \\ c & 0 & a \\ b & a & 0 \end{bmatrix}\begin{bmatrix} \cos\alpha \\ \cos\beta \\ \cos\gamma \end{bmatrix} = \begin{bmatrix} a \\ b \\ c \end{bmatrix}.$$

The coefficient determinant is $0(0 - a^2) - c(0 - ab) + b(ac - 0) = 2abc$. For $\cos\alpha$, replace the first column by the constants:

$$\begin{vmatrix} a & c & b \\ b & 0 & a \\ c & a & 0 \end{vmatrix} = a(0 - a^2) - c(0 - ac) + b(ab - 0) = a(b^2 + c^2 - a^2).$$

Therefore

$$\cos\alpha = \frac{a(b^2 + c^2 - a^2)}{2abc} = \frac{b^2 + c^2 - a^2}{2bc}.$$

b. By the symmetry of the system, replacing the second or third column gives

$$\cos\beta = \frac{a^2 + c^2 - b^2}{2ac}, \qquad \cos\gamma = \frac{a^2 + b^2 - c^2}{2ab}.$$
