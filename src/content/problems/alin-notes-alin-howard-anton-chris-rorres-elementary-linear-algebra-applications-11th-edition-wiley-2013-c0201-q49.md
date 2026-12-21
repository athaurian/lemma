---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 49
question_label: "15"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

Determine whether the solution space of the system $A\mathbf{x} = \mathbf{0}$ is a line through the origin, a plane through the origin, or the origin only. If it is a plane, find an equation for it. If it is a line, find parametric equations for it.

(a) $A = \begin{bmatrix} -1 & 1 & 1 \\ 3 & -1 & 0 \\ 2 & -4 & -5 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 5 & 3 \\ 1 & 0 & 8 \end{bmatrix}$

(c) $A = \begin{bmatrix} 1 & -3 & 1 \\ 2 & -6 & 2 \\ 3 & -9 & 3 \end{bmatrix}$

(d) $A = \begin{bmatrix} 1 & -1 & 1 \\ 2 & -1 & 4 \\ 3 & 1 & 11 \end{bmatrix}$

## Hint

The dimension of the solution space is $3 - \operatorname{rank}(A)$. One free variable gives a line, two give a plane, none gives the origin.

## Solution

(a) Row-reducing $A$ gives rank 2, so the solution space is a line:
$$x = -\tfrac{1}{2}t, \quad y = -\tfrac{3}{2}t, \quad z = t.$$

(b) $A$ has rank 3, so the only solution is $x = y = z = 0$. The solution space is the origin.

(c) All three rows are multiples of $(1, -3, 1)$, so the rank is 1 and the solution space is the plane
$$x - 3y + z = 0.$$

(d) The rank is 2, and the solution space is the line
$$x = -3t, \quad y = -2t, \quad z = t.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 15. (a) Line, $x = -\tfrac{1}{2}t$, $y = -\tfrac{3}{2}t$, $z = t$ (b) Origin (c) Plane, $x - 3y + z = 0$ (d) Line, $x = -3t$, $y = -2t$, $z = t$
