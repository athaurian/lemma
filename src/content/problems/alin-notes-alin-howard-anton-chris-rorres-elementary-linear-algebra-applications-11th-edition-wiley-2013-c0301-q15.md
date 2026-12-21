---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 15
question_label: "15"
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

(a) $A = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 0 \\ 0 & -5 \end{bmatrix}$

## Hint

A diagonal matrix scales each coordinate independently: the entry $a_{11}$ acts in the $x$-direction and $a_{22}$ in the $y$-direction.

## Solution

(a) Multiplication by $A$ sends $(x, y)$ to $(3x, y)$. The unit square with vertices $(0,0)$, $(1,0)$, $(1,1)$, $(0,1)$ becomes the rectangle with vertices

$$(0,0), \quad (3,0), \quad (3,1), \quad (0,1),$$

so the square is expanded by a factor $3$ in the $x$-direction and left unchanged in the $y$-direction.

(b) Multiplication by $A$ sends $(x, y)$ to $(x, -5y)$. The unit square becomes the rectangle with vertices

$$(0,0), \quad (1,0), \quad (1,-5), \quad (0,-5),$$

so the square is reflected about the $x$-axis and expanded by a factor $5$ in the $y$-direction.
