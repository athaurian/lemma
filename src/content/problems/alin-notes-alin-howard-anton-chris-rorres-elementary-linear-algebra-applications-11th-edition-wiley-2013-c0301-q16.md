---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 15-16, describe, in words, the effect on the unit square of multiplication by the given diagonal matrix.

(a) $A = \begin{bmatrix} -2 & 0 \\ 0 & 1 \end{bmatrix}$

(b) $A = \begin{bmatrix} -3 & 0 \\ 0 & -1 \end{bmatrix}$

## Hint

A diagonal matrix scales each coordinate independently: the entry $a_{11}$ acts in the $x$-direction and $a_{22}$ in the $y$-direction, and a negative entry also reflects.

## Solution

(a) Multiplication by $A$ sends $(x, y)$ to $(-2x, y)$. The unit square becomes the rectangle with vertices

$$(0,0), \quad (-2,0), \quad (-2,1), \quad (0,1),$$

so the square is reflected about the $y$-axis and expanded by a factor $2$ in the $x$-direction.

(b) Multiplication by $A$ sends $(x, y)$ to $(-3x, -y)$. The unit square becomes the rectangle with vertices

$$(0,0), \quad (-3,0), \quad (-3,-1), \quad (0,-1),$$

so the square is reflected through the origin (equivalently, reflected about both axes) and expanded by a factor $3$ in the $x$-direction.
