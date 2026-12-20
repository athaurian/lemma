---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 23 / book p. 9)"
rubric_files: []
has_diagram: false
---

## Problem

Each linear system has infinitely many solutions. Use parametric equations to describe its solution set.

(a) $$\begin{aligned} 6x_1 + 2x_2 &= -8 \\ 3x_1 + x_2 &= -4 \end{aligned}$$

(b) $$\begin{aligned} 2x - y + 2z &= -4 \\ 6x - 3y + 6z &= -12 \\ -4x + 2y - 4z &= 8 \end{aligned}$$

## Hint

Divide repeated equations down to a single relation, then solve it for one variable in terms of the others.

## Solution

(a) The first equation is twice the second, so $3x_1 + x_2 = -4$. With $x_1 = t$:
$$x_2 = -4 - 3t.$$

(b) The second equation is 3 times the first and the third is $-2$ times the first, so only $2x - y + 2z = -4$ matters. With $x = s$, $z = t$:
$$y = 2s + 2t + 4.$$