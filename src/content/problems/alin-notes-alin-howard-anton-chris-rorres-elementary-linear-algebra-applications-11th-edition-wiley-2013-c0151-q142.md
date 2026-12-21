---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q142.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 186 / book p. 172)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, find a general solution of the system, and use that solution to find a general solution of the associated homogeneous system and a particular solution of the given system.

28. $\begin{bmatrix} 9 & -3 & 5 & 6 \\ 6 & -2 & 3 & 1 \\ 3 & -1 & 3 & 14 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} 4 \\ 5 \\ -8 \end{bmatrix}$

## Hint

Row-reduce the augmented matrix; the system is consistent with two free variables.

## Solution

Row reduction gives $x_3 = -7 - 9t$, $x_1 = p$ free, $x_2 = 3p - 13 - 13t$, $x_4 = t$. Hence

$$\mathbf{x} = (0, -13, -7, 0) + s(1, 3, 0, 0) + t(0, -13, -9, 1).$$

Homogeneous general solution: $s(1, 3, 0, 0) + t(0, -13, -9, 1)$; particular solution: $(0, -13, -7, 0)$.

Check: $A(0, -13, -7, 0) = (39 - 35, 26 - 21, 13 - 21) = (4, 5, -8)$.
