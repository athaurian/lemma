---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 23 / book p. 9)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, solve the linear system, if possible, and use the result to determine whether the lines represented by the equations in the system have zero, one, or infinitely many points of intersection. If there is a single point of intersection, give its coordinates, and if there are infinitely many, find parametric equations for them.

(a) $$\begin{aligned} 3x - 2y &= 4 \\ 6x - 4y &= 9 \end{aligned}$$

(b) $$\begin{aligned} 2x - 4y &= 1 \\ 4x - 8y &= 2 \end{aligned}$$

(c) $$\begin{aligned} x - 2y &= 0 \\ x - 4y &= 8 \end{aligned}$$

## Hint

Compare the left sides: when one equation's left side is a multiple of the other's, the lines are parallel or coincident and everything depends on the constants.

## Solution

(a) The second left side is twice the first, which would give $6x - 4y = 8$, not $9$. No solution: the lines are parallel and distinct, with zero points of intersection.

(b) The second equation is twice the first, so the two lines coincide: infinitely many points of intersection. Solving $2x - 4y = 1$ for $x$ with $y = t$ gives
$$x = \frac{1}{2} + 2t, \quad y = t.$$

(c) Subtracting the first equation from the second gives $-2y = 8$, so $y = -4$ and then $x = 2y = -8$. One point of intersection: $(-8, -4)$.