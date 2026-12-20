---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q144.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 80 / book p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-17, determine conditions on the $b_i$'s, if any, in order to guarantee that the linear system is consistent.
$$\begin{aligned}x_1+3x_2&=b_1\\-2x_1+x_2&=b_2\end{aligned}$$

## Hint

Reduce the augmented matrix and look for a row of the form $\begin{bmatrix}0&0&d\end{bmatrix}$.

## Solution

The coefficient matrix has determinant $1\cdot1-3\cdot(-2)=7\neq0$, so it is invertible and the system has a unique solution for every choice of $b_1,b_2$. There are no conditions on the $b_i$'s.
