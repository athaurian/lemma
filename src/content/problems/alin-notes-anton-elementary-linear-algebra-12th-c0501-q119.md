---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 22
question_label: "T2"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q119.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 533)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The source figure of the heated plate is described in the problem and solution text. No diagram artifact was produced."
---

## Problem

Working with Technology.

The accompanying figure shows a metal plate whose edges are held at the temperatures shown. It follows from thermodynamic principles that the temperature at each of the six interior nodes will eventually stabilize at a value that is approximately the average of the temperatures at the four neighboring nodes. These are called the steady-state temperatures at the nodes. Thus, for example, if we denote the steady-state temperatures at the interior nodes in the accompanying figure as $T_1, T_2, T_3, T_4, T_5$, and $T_6$, then at the node labeled $T_1$ that temperature will be $T_1 = \frac{1}{4}(0 + 5 + T_2 + T_3)$ or, equivalently,

$$4T_1 - T_2 - T_3 = 5.$$

Find a linear system whose solution gives the steady-state temperatures at the nodes, and use your technology utility to solve that system by $LU$-decomposition.

## Hint

Write the averaging equation at each node, using the boundary temperatures from the figure (top $5^\circ$, left $0^\circ$, right $10^\circ$, bottom $20^\circ$).

## Solution

The six nodes sit in two rows of three. Averaging over the four neighbors gives the system

$$4T_1 - T_2 - T_3 = 5, \quad -T_1 + 4T_2 - T_4 = 20, \quad -T_1 + 4T_3 - T_4 - T_5 = 5,$$
$$-T_2 - T_3 + 4T_4 - T_6 = 20, \quad -T_3 + 4T_5 - T_6 = 15, \quad -T_4 - T_5 + 4T_6 = 30,$$

whose coefficient matrix has the $LU$-decomposition

$$L = \begin{bmatrix} 1 & 0 & 0 & 0 & 0 & 0 \\ -1/4 & 1 & 0 & 0 & 0 & 0 \\ -1/4 & -1/15 & 1 & 0 & 0 & 0 \\ 0 & -4/15 & -2/7 & 1 & 0 & 0 \\ 0 & 0 & -15/56 & -1/12 & 1 & 0 \\ 0 & 0 & 0 & -7/24 & -26/89 & 1 \end{bmatrix},$$

with upper triangular factor having diagonal entries $4, \frac{15}{4}, \frac{56}{15}, \frac{24}{7}, \frac{89}{24}, \frac{2415}{712}$. Solving $Ly = b$ and then $Ux = y$ gives

$$T_1 = \frac{2735}{483}, \quad T_2 = \frac{4625}{483}, \quad T_3 = \frac{1300}{161}, \quad T_4 = \frac{2035}{161}, \quad T_5 = \frac{4345}{483}, \quad T_6 = \frac{6235}{483},$$

approximately $(5.66, 9.58, 8.08, 12.64, 9.00, 12.91)$.
