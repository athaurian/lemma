---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, the augmented matrix for a linear system is given in which the asterisk represents an unspecified real number. Determine whether the system is consistent, and if so whether the solution is unique. Answer "inconclusive" if there is not enough information to make a decision.

(a) $\begin{bmatrix} 1 & 0 & 0 & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 1 & 1 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & \ast & \ast & \ast \\ \ast & 1 & 0 & \ast \\ \ast & \ast & 1 & \ast \end{bmatrix}$

(c) $\begin{bmatrix} 1 & 0 & 0 & 0 \\ 1 & 0 & 0 & 1 \\ 1 & \ast & \ast & \ast \end{bmatrix}$

(d) $\begin{bmatrix} 1 & \ast & \ast & \ast \\ 1 & 0 & 0 & 1 \\ 1 & 0 & 0 & 1 \end{bmatrix}$

## Hint

Check whether the coefficient part can be singular for some choice of the asterisks, and whether two rows can contradict each other in the first column.

## Solution

(a) Consistent, unique solution: the coefficient part is triangular with leading 1's in all three columns.

(b) Inconclusive: for some asterisk values the coefficient matrix is singular (for example rows $[1\ 2\ 1]$, $[1\ 1\ 0]$, $[1\ 0\ 1]$) and for others it is not, so the system may have a unique solution or none or infinitely many depending on the constants.

(c) Inconsistent: the first row gives $x_1 = 0$ and the second gives $x_1 = 1$.

(d) Inconclusive: the last two rows both say $x_1 = 1$, while the first row says $x_1 + \ast x_2 + \ast x_3 = \ast$. If the $x_2$ and $x_3$ coefficients are zero, consistency depends on the constant ($\ast = 1$); otherwise there are free variables and infinitely many solutions.