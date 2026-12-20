---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q130"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 13
question_label: "14.7 Exercise 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that the surface $S$ is determined by the formula $z = g(x, y)$. Show that the surface integral in Stokes's Theorem can be written as a double integral in the following way:
$$\iint_S (\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS = \iint_{S_{xy}} (\operatorname{curl}\mathbf{F})\cdot(-g_x\mathbf{i} - g_y\mathbf{j} + \mathbf{k})\,dA$$
where $\mathbf{n}$ is the upward normal to $S$ and $S_{xy}$ is the projection of $S$ in the $xy$-plane.

## Hint

For the graph $z = g(x, y)$, the upward normal satisfies $\mathbf{n}\,dS = (-g_x, -g_y, 1)\,dx\,dy$.

## Solution

Parametrize $S$ by $\mathbf{R}(x, y) = x\mathbf{i} + y\mathbf{j} + g(x, y)\mathbf{k}$ over $S_{xy}$. Then
$$\mathbf{R}_x \times \mathbf{R}_y = -g_x\mathbf{i} - g_y\mathbf{j} + \mathbf{k},$$
which is upward because its $\mathbf{k}$-component is $1$, and $\|\mathbf{R}_x \times \mathbf{R}_y\|\,dx\,dy = dS$. Hence
$$\mathbf{n}\,dS = (-g_x\mathbf{i} - g_y\mathbf{j} + \mathbf{k})\,dx\,dy,$$
and substituting into the surface integral gives the stated formula.
