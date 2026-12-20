---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q194"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 13
question_label: "13.9 Exercise 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q194.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-16, find the transformation from the $uv$-plane to the $xy$-plane and find the Jacobian. Assume that $x \ge 0$ and $y \ge 0$.

$$u = x^2 + y^2,\ v = x$$

## Hint

With $x \ge 0$ and $y \ge 0$ we get $x = v$ and $y = \sqrt{u - v^2}$.

## Solution

Since $v = x$ and $x,y \ge 0$,

$$x = v, \qquad y = \sqrt{u - v^2}.$$

The Jacobian is

$$J = \begin{vmatrix} \frac{\partial x}{\partial u} & \frac{\partial x}{\partial v} \\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v} \end{vmatrix} = \begin{vmatrix} 0 & 1 \\ \frac{1}{2\sqrt{u-v^2}} & -\frac{v}{\sqrt{u-v^2}} \end{vmatrix} = -\frac{1}{2\sqrt{u-v^2}} = -\frac{1}{2y}.$$

So $x = v$, $y = \sqrt{u - v^2}$, with $|J| = \frac{1}{2\sqrt{u-v^2}}$.
