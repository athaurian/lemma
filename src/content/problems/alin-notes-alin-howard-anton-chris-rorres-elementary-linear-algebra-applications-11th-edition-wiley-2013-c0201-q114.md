---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 114
question_label: "T2"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q114.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Show that $S = \{\cos t, \sin t, \cos 2t, \sin 2t\}$ is a linearly independent set in $C(-\infty, \infty)$ by evaluating the left side of the equation
$$c_1\cos t + c_2\sin t + c_3\cos 2t + c_4\sin 2t = 0$$
at sufficiently many values of $t$ to obtain a linear system whose only solution is $c_1 = c_2 = c_3 = c_4 = 0$.

## Hint

Use $t = 0, \pi/4, \pi/2, \pi$ and compute the determinant of the resulting $4 \times 4$ system.

## Solution

Evaluating at $t = 0, \pi/4, \pi/2, \pi$ gives the system
$$\begin{aligned} c_1 + c_3 &= 0 \\ \tfrac{\sqrt{2}}{2}c_1 + \tfrac{\sqrt{2}}{2}c_2 + c_4 &= 0 \\ c_2 - c_3 &= 0 \\ -c_1 + c_3 &= 0 \end{aligned}$$
The coefficient matrix has determinant $2 \neq 0$, so the only solution is $c_1 = c_2 = c_3 = c_4 = 0$. Hence $S$ is linearly independent.
