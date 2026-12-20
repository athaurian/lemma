---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q296"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 27
question_label: "14.1 Exercise 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q296.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 744)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch a plot of the vector field

$$\mathbf{F} = -\frac{x}{(1+x^2+y^2)^{3/2}}\mathbf{i} - \frac{y}{(1+x^2+y^2)^{3/2}}\mathbf{j}$$

for $(x,y)$ in the rectangle $-1 \le x \le 1$, $-1 \le y \le 1$. From the plot, use the marginal box that describes the interpretation of div and curl to determine whether div is positive, negative, or zero at the origin, and whether a paddle wheel placed at the origin would rotate clockwise, counterclockwise, or not at all. (For the curl, think of $\mathbf{F}$ as being a vector field in 3-space with $z$-component equal to $0$.)

## Hint

The field is radial and points inward, with length $\rho/(1+\rho^2)^{3/2}$ where $\rho = \sqrt{x^2+y^2}$. Decide where that length is largest and whether the field turns.

## Solution

Write $\rho^2 = x^2+y^2$ and $\mathbf{F} = -\dfrac{x\mathbf{i} + y\mathbf{j}}{(1+\rho^2)^{3/2}}$. The length is $\dfrac{\rho}{(1+\rho^2)^{3/2}}$, which is $0$ at the origin, grows to a maximum at $\rho = 1/\sqrt{2}$, and then decays. Near the origin the arrows point inward and get longer as you move out, so they crowd together at the origin: the divergence is negative. The field is radial, so there is no turning and the curl is zero.

Direct computation:
$$\operatorname{div}\mathbf{F} = \frac{x^2+y^2-2}{(1+x^2+y^2)^{5/2}}, \qquad \operatorname{curl}\mathbf{F} = \mathbf{0}.$$
At the origin, $\operatorname{div}\mathbf{F} = -2 < 0$, and the curl vanishes, so the paddle wheel does not rotate.
