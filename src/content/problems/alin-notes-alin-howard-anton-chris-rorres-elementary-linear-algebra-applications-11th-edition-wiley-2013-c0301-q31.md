---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q31.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, the solution space of the system is a subspace of $\mathbb{R}^3$ and so must be a line through the origin, a plane through the origin, all of $\mathbb{R}^3$, or the origin only. For each system, determine which is the case. If the subspace is a plane, find an equation for it, and if it is a line, find parametric equations.

(a) $0x + 0y + 0z = 0$

(b) $2x - 3y + z = 0$, $\quad 6x - 9y + 3z = 0$, $\quad -4x + 6y - 2z = 0$

(c) $x - 2y + 7z = 0$, $\quad -4x + 8y + 5z = 0$, $\quad 2x - 4y + 3z = 0$

(d) $x + 4y + 8z = 0$, $\quad 2x + 5y + 6z = 0$, $\quad 3x + y - 4z = 0$

## Hint

Reduce the coefficient matrix of each system and count its rank: the solution space has dimension $3 - \operatorname{rank}$.

## Solution

(a) Every triple $(x, y, z)$ satisfies $0 = 0$, so the solution space is all of $\mathbb{R}^3$.

(b) The second equation is $3$ times the first, and the third is $-2$ times the first. The system is therefore equivalent to the single equation

$$2x - 3y + z = 0,$$

so the solution space is the plane through the origin with that equation.

(c) Adding $4$ times the first equation to the second gives $33z = 0$, and subtracting $2$ times the first from the third gives $-11z = 0$. Hence $z = 0$, and then the first equation gives $x = 2y$. The solution space is the line

$$x = 2t, \qquad y = t, \qquad z = 0,$$

with direction vector $(2, 1, 0)$.

(d) The coefficient matrix has determinant

$$\begin{vmatrix} 1 & 4 & 8 \\ 2 & 5 & 6 \\ 3 & 1 & -4 \end{vmatrix} = 1(-20 - 6) - 4(-8 - 18) + 8(2 - 15) = -26 \ne 0,$$

so the only solution is $x = y = z = 0$. The solution space is the origin only.
