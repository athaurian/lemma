---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

If the linear system
$$\begin{aligned} a_1x + b_1y + c_1z &= 0 \\ a_2x - b_2y + c_2z &= 0 \\ a_3x + b_3y - c_3z &= 0 \end{aligned}$$
has only the trivial solution, what can be said about the solutions of the following system?
$$\begin{aligned} a_1x + b_1y + c_1z &= 3 \\ a_2x - b_2y + c_2z &= 7 \\ a_3x + b_3y - c_3z &= 11 \end{aligned}$$

## Hint

Both systems share the same coefficient matrix. A homogeneous system with only the trivial solution says something strong about that matrix.

## Solution

Both systems have the same coefficient matrix $A$. The homogeneous system $A\mathbf{x} = \mathbf{0}$ having only the trivial solution means $A$ is invertible. Therefore the nonhomogeneous system $A\mathbf{x} = \mathbf{b}$ has exactly one solution for every right-hand side $\mathbf{b}$, in particular for $(3, 7, 11)$. That unique solution is $\mathbf{x} = A^{-1}(3, 7, 11)$.