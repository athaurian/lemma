---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q188"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 7
question_label: "13.9 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q188.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-10, find the image of the rectangle with the given corners and find the Jacobian of the transformation.

$$x = u + 2v,\quad y = u - 2v$$

with corners $(0,0)$, $(2,0)$, $(2,1)$, $(0,1)$.

## Hint

Map each of the four edges of the rectangle (where one of $u, v$ is constant) and compute $J = \frac{\partial(x,y)}{\partial(u,v)}$.

## Solution

The Jacobian is

$$J = \begin{vmatrix} \frac{\partial x}{\partial u} & \frac{\partial x}{\partial v} \\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v} \end{vmatrix} = \begin{vmatrix} 1 & 2 \\ 1 & -2 \end{vmatrix} = -2 - 2 = -4.$$

The four edges of the rectangle map as follows.

- $v = 0$, $0 \le u \le 2$: $(x,y) = (u,u)$ runs from $(0,0)$ to $(2,2)$.
- $u = 2$, $0 \le v \le 1$: $(x,y) = (2+2v, 2-2v)$ runs from $(2,2)$ to $(4,0)$.
- $v = 1$, $0 \le u \le 2$: $(x,y) = (u+2, u-2)$ runs from $(2,-2)$ to $(4,0)$.
- $u = 0$, $0 \le v \le 1$: $(x,y) = (2v, -2v)$ runs from $(0,0)$ to $(2,-2)$.

So the image is the parallelogram with vertices $(0,0)$, $(2,2)$, $(4,0)$, $(2,-2)$, and $J = -4$.
