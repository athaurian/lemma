---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 22
question_label: "T2"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q65.py"
audit_notes:
  - "Figure Ex-T2 is described in the Hint instead of being reproduced as an image."
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514-515 / book p. 500-501)"
rubric_files: []
has_diagram: false
---

## Problem

The accompanying figure shows a metal plate whose edges are held at the temperatures shown. It follows from thermodynamic principles that the temperature at each of the six interior nodes will eventually stabilize at a value that is approximately the average of the temperatures at the four neighboring nodes. These are called the steady-state temperatures at the nodes. Thus, for example, if we denote the steady-state temperatures at the interior nodes in the accompanying figure as $T_1$, $T_2$, $T_3$, $T_4$, $T_5$ and $T_6$, then at the node labeled $T_1$ that temperature will be $T_1 = \frac{1}{4}(0 + 5 + T_2 + T_3)$ or, equivalently,
$$4T_1 - T_2 - T_3 = 5.$$
Find a linear system whose solution gives the steady-state temperatures at the nodes, and use your technology utility to solve that system by $LU$-decomposition.

## Hint

In Figure Ex-T2 the six nodes form a $3 \times 2$ grid: $T_1, T_3, T_5$ on the upper row and $T_2, T_4, T_6$ on the lower row. The top edge is held at $5^\circ$, the left edge at $0^\circ$, the right edge at $10^\circ$, and the bottom edge at $20^\circ$. Each node satisfies $4T_i$ equals the sum of its four neighbors.

## Solution

Writing the averaging condition at each node, with the boundary temperatures from the figure:
$$
\begin{aligned}
4T_1 - T_2 - T_3 &= 5 \\
-T_1 + 4T_2 - T_4 &= 20 \\
-T_1 + 4T_3 - T_4 - T_5 &= 5 \\
-T_2 - T_3 + 4T_4 - T_6 &= 20 \\
-T_3 + 4T_5 - T_6 &= 15 \\
-T_4 - T_5 + 4T_6 &= 30
\end{aligned}
$$
For example, $T_1$ averages $0, 5, T_2, T_3$ and $T_6$ averages $T_4, T_5, 10, 20$.

The coefficient matrix
$$M = \begin{bmatrix} 4 & -1 & -1 & 0 & 0 & 0 \\ -1 & 4 & 0 & -1 & 0 & 0 \\ -1 & 0 & 4 & -1 & -1 & 0 \\ 0 & -1 & -1 & 4 & 0 & -1 \\ 0 & 0 & -1 & 0 & 4 & -1 \\ 0 & 0 & 0 & -1 & -1 & 4 \end{bmatrix}$$
is invertible ($\det M = 2415$), so the system has the unique solution
$$T_1 = \frac{2735}{483}, \quad T_2 = \frac{4625}{483}, \quad T_3 = \frac{1300}{161}, \quad T_4 = \frac{2035}{161}, \quad T_5 = \frac{4345}{483}, \quad T_6 = \frac{6235}{483},$$
approximately $5.66^\circ$, $9.58^\circ$, $8.07^\circ$, $12.64^\circ$, $9.00^\circ$, and $12.91^\circ$.

To solve by $LU$-decomposition with a utility, factor $M = LU$, solve $L\mathbf{y} = \mathbf{b}$ by forward substitution, and then solve $U\mathbf{x} = \mathbf{y}$ by back substitution.
