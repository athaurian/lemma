---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q48.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the given linear system by any method.

$$\begin{aligned} x_1 + 3x_2 + x_4 &= 0 \\ x_1 + 4x_2 + 2x_3 &= 0 \\ -2x_2 - 2x_3 - x_4 &= 0 \\ 2x_1 - 4x_2 + x_3 + x_4 &= 0 \\ x_1 - 2x_2 - x_3 + x_4 &= 0 \end{aligned}$$

## Hint

Eliminate $x_1$ with the first equation, then combine the equations in $x_2, x_3, x_4$. Five equations in four unknowns may still force everything to zero.

## Solution

From the first equation $x_1 = -3x_2 - x_4$. Substituting into the second:
$$x_2 + 2x_3 - x_4 = 0.$$
The third is $-2x_2 - 2x_3 - x_4 = 0$. Adding it to twice the previous relation? Instead add the two:
$$(x_2 - 2x_2) + (2x_3 - 2x_3) + (-x_4 - x_4) = -x_2 - 2x_4 = 0,$$
so $x_2 = -2x_4$. Then $x_2 + 2x_3 - x_4 = -2x_4 + 2x_3 - x_4 = 0$ gives $x_3 = \frac{3}{2}x_4$. Substituting into the fourth equation:
$$2(-3x_2 - x_4) - 4x_2 + x_3 + x_4 = -10x_2 + x_3 - x_4 = 20x_4 + \frac{3}{2}x_4 - x_4 = \frac{41}{2}x_4 = 0,$$
so $x_4 = 0$ and hence $x_1 = x_2 = x_3 = 0$. The system has only the trivial solution (the fifth equation is then satisfied as well).