---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q021"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 21
question_label: "14.3 Exercise 21"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $\nabla f(x, y, z) = M(x, y, z)\mathbf{i} + N(x, y, z)\mathbf{j} + P(x, y, z)\mathbf{k}$, where $M$, $N$, and $P$ have continuous first-order partial derivatives in an open set $D$. Prove that
$$\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}, \qquad \frac{\partial M}{\partial z} = \frac{\partial P}{\partial x}, \qquad \frac{\partial N}{\partial z} = \frac{\partial P}{\partial y}$$
in $D$. Hint: Use Theorem 12.3C on $f$.

## Hint

Write $M = f_x$, $N = f_y$, $P = f_z$ and use equality of mixed second partials.

## Solution

Since $\nabla f = M\mathbf{i} + N\mathbf{j} + P\mathbf{k}$, we have $M = f_x$, $N = f_y$, and $P = f_z$. The given continuity of the first partials of $M$, $N$, $P$ makes the second partials of $f$ continuous, so Theorem 12.3C (equality of mixed partials) applies:
$$\frac{\partial M}{\partial y} = \frac{\partial}{\partial y}f_x = f_{xy} = f_{yx} = \frac{\partial}{\partial x}f_y = \frac{\partial N}{\partial x},$$
$$\frac{\partial M}{\partial z} = f_{xz} = f_{zx} = \frac{\partial P}{\partial x}, \qquad \frac{\partial N}{\partial z} = f_{yz} = f_{zy} = \frac{\partial P}{\partial y}.$$
This holds at every point of $D$.
