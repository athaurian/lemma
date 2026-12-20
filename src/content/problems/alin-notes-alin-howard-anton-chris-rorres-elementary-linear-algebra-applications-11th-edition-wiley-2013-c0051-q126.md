---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 74 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Show that
$$A=\begin{bmatrix}0&a&0&0&0\\b&0&c&0&0\\0&d&0&e&0\\0&0&f&0&g\\0&0&0&h&0\end{bmatrix}$$
is not invertible for any values of the entries.

## Hint

Show that $Ax=0$ has a nonzero solution, for example by choosing $x_2=x_4=0$ and solving the remaining equations.

## Solution

We show that $A\mathbf{x}=\mathbf{0}$ has a nontrivial solution. Take $x_2=x_4=0$. Then the equations become
$$0=0,\quad bx_1+cx_3=0,\quad 0=0,\quad fx_3+gx_5=0,\quad 0=0.$$
This is a homogeneous system of two equations in the three unknowns $x_1,x_3,x_5$, so it has a nonzero solution $\mathbf{x}=\begin{bmatrix}x_1&0&x_3&0&x_5\end{bmatrix}^T$. Hence $A$ is not invertible, regardless of the values of its entries.
