---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q191"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 10
question_label: "13.9 Exercise 10"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q191.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-10, find the image of the rectangle with the given corners and find the Jacobian of the transformation.

$$x = u,\quad y = u^2 - v^2$$

with corners $(0,0)$, $(3,0)$, $(3,1)$, $(0,1)$.

## Hint

Here $x = u$, so the image is described by $y = x^2 - v^2$ with $0 \le v \le 1$.

## Solution

The Jacobian is

$$J = \begin{vmatrix} 1 & 0 \\ 2u & -2v \end{vmatrix} = -2v.$$

Since $x = u$ and $y = u^2 - v^2 = x^2 - v^2$ with $0 \le v \le 1$, the image is

$$\{(x,y): 0 \le x \le 3,\ x^2 - 1 \le y \le x^2\},$$

the curved band between the parabolas $y = x^2 - 1$ and $y = x^2$ for $0 \le x \le 3$.

The edges map as follows: $v = 0$ gives the arc $y = x^2$ from $(0,0)$ to $(3,9)$, $u = 3$ gives the segment from $(3,9)$ to $(3,8)$, $v = 1$ gives the arc $y = x^2 - 1$ from $(3,8)$ back to $(0,-1)$, and $u = 0$ gives the segment from $(0,-1)$ to $(0,0)$. The Jacobian $J = -2v$ vanishes along $v = 0$.
