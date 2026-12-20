---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q294"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 25
question_label: "14.1 Exercise 25"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q294.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 743)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

This problem relates to the interpretation of div and curl given in the margin box just after their definition. Consider the four velocity fields $\mathbf{F}$, $\mathbf{G}$, $\mathbf{H}$, and $\mathbf{L}$, which have for every $z$ the configuration illustrated in Figure 6. Determine each of the following by geometric reasoning.

(a) Is the divergence at $\mathbf{p}$ positive, negative, or zero?
(b) Will a paddle wheel with vertical axis at $\mathbf{p}$ (Figure 4, Section 14.7) rotate clockwise, counterclockwise, or not at all?
(c) Now suppose $\mathbf{F} = c\mathbf{j}$, $\mathbf{G} = e^{-y^2}\mathbf{j}$, $\mathbf{H} = e^{-x^2}\mathbf{j}$, and $\mathbf{L} = (x\mathbf{i} + y\mathbf{j})/\sqrt{x^2+y^2}$, which might be modeled as in Figure 6. Calculate the divergence and curl for each of these fields and thereby confirm your answers in parts (a) and (b).

## Hint

For (a) and (b), look at whether arrows spread apart or crowd together near $\mathbf{p}$, and whether the arrows turn around $\mathbf{p}$. For (c), use $\operatorname{div}\mathbf{F} = M_x + N_y + P_z$ and $\operatorname{curl}\mathbf{F} = (P_y-N_z)\mathbf{i} + (M_z-P_x)\mathbf{j} + (N_x-M_y)\mathbf{k}$.

## Solution

The point $\mathbf{p}$ sits in the first quadrant, at $x > 0$, $y > 0$.

(a) Divergence at $\mathbf{p}$:
- $\mathbf{F} = c\mathbf{j}$: arrows have constant length, so the divergence is zero.
- $\mathbf{G} = e^{-y^2}\mathbf{j}$: arrows shorten as $y$ increases, so the divergence is negative.
- $\mathbf{H} = e^{-x^2}\mathbf{j}$: the vertical arrows neither lengthen nor shorten as $y$ increases, so the divergence is zero.
- $\mathbf{L}$: arrows point radially outward and spread apart, so the divergence is positive.

(b) Paddle wheel at $\mathbf{p}$:
- $\mathbf{F}$: no rotation.
- $\mathbf{G}$: the arrows run parallel to the wheel's axis, so they exert no torque and it does not rotate.
- $\mathbf{H}$: to the right of the $y$-axis the arrows are weaker than on the axis, which turns the wheel clockwise.
- $\mathbf{L}$: radial arrows give no rotation.

(c) Compute each field.
- $\mathbf{F} = c\mathbf{j}$: $\operatorname{div}\mathbf{F} = 0$, $\operatorname{curl}\mathbf{F} = \mathbf{0}$.
- $\mathbf{G} = e^{-y^2}\mathbf{j}$: $\operatorname{div}\mathbf{G} = -2ye^{-y^2}$, $\operatorname{curl}\mathbf{G} = \mathbf{0}$.
- $\mathbf{H} = e^{-x^2}\mathbf{j}$: $\operatorname{div}\mathbf{H} = 0$, $\operatorname{curl}\mathbf{H} = -2xe^{-x^2}\mathbf{k}$.
- $\mathbf{L} = (x\mathbf{i} + y\mathbf{j})/\sqrt{x^2+y^2}$, with $\rho = \sqrt{x^2+y^2}$: $\operatorname{div}\mathbf{L} = 1/\rho$, $\operatorname{curl}\mathbf{L} = \mathbf{0}$.

At $\mathbf{p}$ ($x > 0$, $y > 0$) these signs are: $\mathbf{G}$ divergence negative and curl zero, $\mathbf{H}$ divergence zero and curl clockwise, $\mathbf{F}$ with divergence and curl zero, and $\mathbf{L}$ with divergence $1/\rho > 0$ and curl zero. These agree with the geometric reasoning.
