---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q63.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the following system of nonlinear equations for $x$, $y$, and $z$.
$$\begin{aligned} x^2 + y^2 + z^2 &= 6 \\ x^2 - y^2 + 2z^2 &= 2 \\ 2x^2 + y^2 - z^2 &= 3 \end{aligned}$$
[Hint: Begin by making the substitutions $X = x^2$, $Y = y^2$, $Z = z^2$.]

## Hint

The substituted system is linear in $X$, $Y$, $Z$. Solve it, then take square roots with both signs.

## Solution

With $X = x^2$, $Y = y^2$, $Z = z^2$:
$$\begin{aligned} X + Y + Z &= 6 \\ X - Y + 2Z &= 2 \\ 2X + Y - Z &= 3 \end{aligned}$$
Adding the first two gives $2X + 3Z = 8$, and subtracting them gives $2Y - Z = 4$. From the third equation with $Y = \frac{Z + 4}{2}$ and $X = \frac{8 - 3Z}{2}$:
$$2\cdot\frac{8 - 3Z}{2} + \frac{Z + 4}{2} - Z = 3 \;\Longrightarrow\; 8 - 3Z + \frac{Z + 4}{2} - Z = 3 \;\Longrightarrow\; -7Z = -14,$$
so $Z = 2$, $Y = 3$, $X = 1$. Hence
$$x = \pm 1, \quad y = \pm\sqrt{3}, \quad z = \pm\sqrt{2},$$
which gives $2 \cdot 2 \cdot 2 = 8$ solutions.