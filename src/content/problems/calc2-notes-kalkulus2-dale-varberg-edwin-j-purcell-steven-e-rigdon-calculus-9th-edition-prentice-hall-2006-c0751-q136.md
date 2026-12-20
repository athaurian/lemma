---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q136"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 19
question_label: "14.7 Exercise 19"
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

Let $S$ be a solid sphere (or any solid enclosed by a "nice" surface $\partial S$). Show that
$$\iint_S (\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS = 0$$
(a) By using Stokes's Theorem.
(b) By using Gauss's Theorem. Hint: Show $\operatorname{div}(\operatorname{curl}\mathbf{F}) = 0$.

## Hint

For (a), a closed surface has no boundary curve. For (b), apply the Divergence Theorem to $\operatorname{curl}\mathbf{F}$.

## Solution

(a) The surface $S$ here is closed, with no boundary. Split it into two pieces $S_1$ and $S_2$ by a curve $C$, each with boundary $C$ but opposite orientations. Stokes's Theorem gives
$$\iint_{S_1}(\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS = \oint_C \mathbf{F}\cdot d\mathbf{r}, \qquad \iint_{S_2}(\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS = -\oint_C \mathbf{F}\cdot d\mathbf{r},$$
and the two cancel.

(b) If $\mathbf{F} = (P, Q, R)$, then
$$\operatorname{div}(\operatorname{curl}\mathbf{F}) = \frac{\partial}{\partial x}(R_y - Q_z) + \frac{\partial}{\partial y}(P_z - R_x) + \frac{\partial}{\partial z}(Q_x - P_y) = 0$$
for a field with continuous second partials. By Gauss's Theorem,
$$\iint_S (\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS = \iiint \operatorname{div}(\operatorname{curl}\mathbf{F})\,dV = 0.
