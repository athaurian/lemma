---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q192"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 11
question_label: "13.9 Exercise 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q192.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-16, find the transformation from the $uv$-plane to the $xy$-plane and find the Jacobian. Assume that $x \ge 0$ and $y \ge 0$.

$$u = x + 2y,\ v = x - 2y$$

## Hint

Add and subtract the two equations to isolate $x$ and $y$.

## Solution

Adding gives $u + v = 2x$, so $x = \frac{u+v}{2}$. Subtracting gives $u - v = 4y$, so $y = \frac{u-v}{4}$.

The Jacobian is

$$J = \begin{vmatrix} \frac{\partial x}{\partial u} & \frac{\partial x}{\partial v} \\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v} \end{vmatrix} = \begin{vmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{4} & -\frac{1}{4} \end{vmatrix} = -\frac{1}{8} - \frac{1}{8} = -\frac{1}{4}.$$

So the transformation is $x = \frac{u+v}{2}$, $y = \frac{u-v}{4}$, with $|J| = \frac{1}{4}$.
