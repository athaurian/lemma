---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q146.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 80 / book p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-17, determine conditions on the $b_i$'s, if any, in order to guarantee that the linear system is consistent.
$$\begin{aligned}x_1-2x_2+5x_3&=b_1\\4x_1-5x_2+8x_3&=b_2\\-3x_1+3x_2-3x_3&=b_3\end{aligned}$$

## Hint

Reduce the augmented matrix and look for a row of the form $\begin{bmatrix}0&0&0&d\end{bmatrix}$.

## Solution

Reducing the augmented matrix gives the condition
$$-b_1+b_2+b_3=0,$$
that is, $b_3=b_1-b_2$. When it holds the system is consistent (with infinitely many solutions), and otherwise it is inconsistent.
