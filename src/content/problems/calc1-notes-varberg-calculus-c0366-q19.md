---
id: "calc1-notes-varberg-calculus-c0366-q19"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 19
question_label: "6.6 Exercise 19"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 18
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 362

---

## Problem

Consider the homogeneous laminas $R_1$ and $R_2$ shown in Figure 18 and the homogeneous lamina $R_3$, which is the union of $R_1$ and $R_2$. For $i = 1, 2, 3$, let $m(R_i)$, $M_y(R_i)$, and $M_x(R_i)$ denote the mass, the moment about the $y$-axis, and the moment about the $x$-axis, respectively, of $R_i$. Show that
$$
m(R_3) = m(R_1) + m(R_2),
$$
$$
M_y(R_3) = M_y(R_1) + M_y(R_2),
$$
$$
M_x(R_3) = M_x(R_1) + M_x(R_2).
$$

## Hint

The two laminas share only a boundary curve, so areas (and masses) add, and integrals over $R_3$ split into integrals over $R_1$ and $R_2$.

## Solution

Write $R_3 = R_1 \cup R_2$, where $R_1$ and $R_2$ overlap only along their common boundary edge. For a homogeneous lamina of density $\delta$, mass is $\delta$ times area and
$$
M_y = \delta\iint_{R} x\,dA, \qquad M_x = \delta\iint_{R} y\,dA.
$$
Because the interiors of $R_1$ and $R_2$ are disjoint, the double integral over $R_3$ equals the sum of the integrals over $R_1$ and $R_2$ (a common boundary has zero area and contributes nothing). The same holds for area. Therefore
$$
m(R_3) = \delta A(R_3) = \delta[A(R_1) + A(R_2)] = m(R_1) + m(R_2),
$$
$$
M_y(R_3) = \delta\iint_{R_3}x\,dA = \delta\iint_{R_1}x\,dA + \delta\iint_{R_2}x\,dA = M_y(R_1) + M_y(R_2),
$$
and identically $M_x(R_3) = M_x(R_1) + M_x(R_2)$. Consequently
$$
\bar{x}(R_3) = \frac{M_y(R_1) + M_y(R_2)}{m(R_1) + m(R_2)}, \qquad
\bar{y}(R_3) = \frac{M_x(R_1) + M_x(R_2)}{m(R_1) + m(R_2)},
$$
i.e. the centroid of $R_3$ is the mass-weighted average of the centroids of $R_1$ and $R_2$.
