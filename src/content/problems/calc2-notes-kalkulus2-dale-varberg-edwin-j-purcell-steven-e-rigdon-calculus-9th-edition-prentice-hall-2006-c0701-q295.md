---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q295"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 26
question_label: "14.1 Exercise 26"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q295.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 744)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch a plot of the vector field $\mathbf{F} = y\mathbf{i}$ for $(x,y)$ in the rectangle $1 \le x \le 2$, $0 \le y \le 2$. From the plot, use the marginal box that describes the interpretation of div and curl to determine whether div is positive, negative, or zero at the point $(1,1)$, and whether a paddle wheel placed at $(1,1)$ would rotate clockwise, counterclockwise, or not at all.

## Hint

The vectors are horizontal, with length $y$, independent of $x$. Check whether they spread apart near $(1,1)$ and which way they turn.

## Solution

At every point $\mathbf{F}(x,y) = (y,0)$: all arrows are horizontal, pointing right, and their length equals $y$. In the rectangle the arrows on the line $y = 2$ are twice as long as those on $y = 1$, and the picture is the same in every column.

$$\operatorname{div}\mathbf{F} = \frac{\partial y}{\partial x} + \frac{\partial 0}{\partial y} = 0, \qquad \operatorname{curl}\mathbf{F} = \left(\frac{\partial 0}{\partial x} - \frac{\partial y}{\partial y}\right)\mathbf{k} = -\mathbf{k}.$$

At $(1,1)$: the divergence is zero (arrows neither spread nor crowd), and the curl is $-\mathbf{k}$, so a paddle wheel rotates clockwise. The plot shows this: arrows above $(1,1)$ are longer than those below, pushing the wheel clockwise.
