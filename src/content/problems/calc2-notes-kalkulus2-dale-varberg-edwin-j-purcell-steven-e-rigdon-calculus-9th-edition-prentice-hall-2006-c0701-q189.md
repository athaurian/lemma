---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q189"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 8
question_label: "13.9 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q189.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-10, find the image of the rectangle with the given corners and find the Jacobian of the transformation.

$$x = 2u + 3v,\quad y = u - v$$

with corners $(0,0)$, $(3,0)$, $(3,1)$, $(0,1)$.

## Hint

Map the edges and compute the determinant of the matrix of partial derivatives.

## Solution

The Jacobian is

$$J = \begin{vmatrix} 2 & 3 \\ 1 & -1 \end{vmatrix} = -2 - 3 = -5.$$

The edges of the rectangle map as follows.

- $v = 0$, $0 \le u \le 3$: $(x,y) = (2u,u)$ runs from $(0,0)$ to $(6,3)$.
- $u = 3$, $0 \le v \le 1$: $(x,y) = (6+3v, 3-v)$ runs from $(6,3)$ to $(9,2)$.
- $v = 1$, $0 \le u \le 3$: $(x,y) = (2u+3, u-1)$ runs from $(3,-1)$ to $(9,2)$.
- $u = 0$, $0 \le v \le 1$: $(x,y) = (3v, -v)$ runs from $(0,0)$ to $(3,-1)$.

So the image is the parallelogram with vertices $(0,0)$, $(6,3)$, $(9,2)$, $(3,-1)$, and $J = -5$.
