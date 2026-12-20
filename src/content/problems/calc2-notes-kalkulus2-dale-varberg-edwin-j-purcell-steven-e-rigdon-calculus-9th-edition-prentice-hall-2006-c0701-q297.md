---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q297"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 28
question_label: "14.1 Exercise 28"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q297.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 744)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the velocity field $\mathbf{v}(x,y,z) = -\omega y\,\mathbf{i} + \omega x\,\mathbf{j}$, $\omega \ge 0$ (see Example 2 and Figure 1). Note that $\mathbf{v}$ is perpendicular to $x\mathbf{i} + y\mathbf{j}$ and that $\|\mathbf{v}\| = \omega\sqrt{x^2+y^2}$. Thus, $\mathbf{v}$ describes a fluid that is rotating (like a solid) about the $z$-axis with constant angular velocity $\omega$. Show that $\operatorname{div} \mathbf{v} = 0$ and $\operatorname{curl} \mathbf{v} = 2\omega\mathbf{k}$.

## Hint

Compute $M_x + N_y + P_z$ and the three curl components for $\mathbf{v} = (-\omega y, \omega x, 0)$.

## Solution

Here $M = -\omega y$, $N = \omega x$, $P = 0$.
$$\operatorname{div}\mathbf{v} = \frac{\partial}{\partial x}(-\omega y) + \frac{\partial}{\partial y}(\omega x) + 0 = 0.$$
$$\operatorname{curl}\mathbf{v} = (0-0)\mathbf{i} + (0-0)\mathbf{j} + \left(\frac{\partial}{\partial x}(\omega x) - \frac{\partial}{\partial y}(-\omega y)\right)\mathbf{k} = (\omega + \omega)\mathbf{k} = 2\omega\mathbf{k}.$$
