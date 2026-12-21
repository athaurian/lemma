---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 546 / book p. 532)"
rubric_files: []
references:
  - kind: section
    label: "Equation (10)"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 544
    excerpt: |
      $\begin{vmatrix} x^2 & xy & y^2 & x & y & 1 \\ x_1^2 & x_1y_1 & y_1^2 & x_1 & y_1 & 1 \\ x_2^2 & x_2y_2 & y_2^2 & x_2 & y_2 & 1 \\ x_3^2 & x_3y_3 & y_3^2 & x_3 & y_3 & 1 \\ x_4^2 & x_4y_4 & y_4^2 & x_4 & y_4 & 1 \\ x_5^2 & x_5y_5 & y_5^2 & x_5 & y_5 & 1 \end{vmatrix} = 0$
has_diagram: false
---

## Problem

Show that Equation (10) is the equation of the conic section that passes through five given distinct points in the plane.

## Hint

Expand along the first row. At each given point the first row equals one of the other rows, so the determinant vanishes. Count degrees of freedom to see that the conic is unique up to a scalar.

## Solution

Let
\[F(x,y) = \begin{vmatrix} x^2 & xy & y^2 & x & y & 1 \\ x_1^2 & x_1y_1 & y_1^2 & x_1 & y_1 & 1 \\ \vdots & & & & & \vdots \\ x_5^2 & x_5y_5 & y_5^2 & x_5 & y_5 & 1 \end{vmatrix}.\]
Expanding along the first row shows that $F$ is a polynomial of the form
\[F(x,y) = c_1x^2 + c_2xy + c_3y^2 + c_4x + c_5y + c_6,\]
a conic equation (or a degenerate form of one).

For each given point $(x_i,y_i)$, the first row of the determinant equals row $i+1$, so two rows coincide and $F(x_i,y_i) = 0$. Hence the curve $F = 0$ passes through all five points.

To see that it is the conic through the points, note that any conic $c_1x^2 + \dots + c_6 = 0$ through them has a coefficient vector $\mathbf{c} \in R^6$ satisfying the five homogeneous equations given by the point rows. When the five points determine the conic uniquely, this system has a one-dimensional solution space, so $\mathbf{c}$ is determined up to a nonzero scalar. Since $F$ is a nonzero element of that solution space (its coefficients are the signed $5 \times 5$ minors), $F = 0$ is that conic.
