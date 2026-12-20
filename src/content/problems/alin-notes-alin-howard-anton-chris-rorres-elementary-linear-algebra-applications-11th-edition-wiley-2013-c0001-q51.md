---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 23
question_label: "23"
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

(a) $\begin{bmatrix} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 1 & \ast \end{bmatrix}$

(b) $\begin{bmatrix} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 0 & 0 \end{bmatrix}$

(c) $\begin{bmatrix} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 0 & 1 \end{bmatrix}$

(d) $\begin{bmatrix} 1 & \ast & \ast & \ast \\ 0 & 0 & \ast & 0 \\ 0 & 0 & 1 & \ast \end{bmatrix}$

## Hint

An asterisk in the coefficient columns can always be pivoted on if it is nonzero; an asterisk in the last column decides consistency. Look for rows of the form $[0\ 0\ 0 \mid \ast]$.

## Solution

(a) Consistent, unique solution: the three leading 1's are in different columns (one per unknown), so the system has exactly one solution whatever the asterisks are.

(b) Consistent, infinitely many solutions: the zero row is harmless, but the third unknown is free.

(c) Inconsistent: the last row reads $0 = 1$.

(d) Inconclusive. If the middle-row entry in column 3 is nonzero, the system may be inconsistent (the middle row forces $x_3 = 0$ while the last row gives $x_3$ a fixed value). If that entry is zero, the system is consistent with a free variable $x_2$. The asterisks do not settle it.