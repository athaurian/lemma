---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 23 / book p. 9)"
rubric_files: []
has_diagram: false
---

## Problem

Each linear system has infinitely many solutions. Use parametric equations to describe its solution set.

(a) $$\begin{aligned} 2x - 3y &= 1 \\ 6x - 9y &= 3 \end{aligned}$$

(b) $$\begin{aligned} x_1 + 3x_2 - x_3 &= -4 \\ 3x_1 + 9x_2 - 3x_3 &= -12 \\ -x_1 - 3x_2 + x_3 &= 4 \end{aligned}$$

## Hint

Reduce to the equations that actually restrict the unknowns; every equation left has a leading variable you can express through the free ones.

## Solution

(a) The second equation is three times the first, so only $2x - 3y = 1$ matters. With $y = t$:
$$x = \frac{1 + 3t}{2}, \quad y = t.$$

(b) The second and third equations are multiples of the first, so only $x_1 + 3x_2 - x_3 = -4$ matters. With $x_2 = s$, $x_3 = t$:
$$x_1 = -4 - 3s + t, \quad x_2 = s, \quad x_3 = t.$$