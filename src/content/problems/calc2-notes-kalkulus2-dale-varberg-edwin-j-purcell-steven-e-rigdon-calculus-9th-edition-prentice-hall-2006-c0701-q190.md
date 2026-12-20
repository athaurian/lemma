---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q190"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 9
question_label: "13.9 Exercise 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q190.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-10, find the image of the rectangle with the given corners and find the Jacobian of the transformation.

$$x = u^2 + v^2,\quad y = v$$

with corners $(0,0)$, $(1,0)$, $(1,1)$, $(0,1)$.

## Hint

Here $y = v$, so the image is described by $x = u^2 + y^2$ with $0 \le u \le 1$. The Jacobian depends on $u$.

## Solution

The Jacobian is

$$J = \begin{vmatrix} 2u & 2v \\ 0 & 1 \end{vmatrix} = 2u.$$

Since $y = v$ and $x = u^2 + v^2 = u^2 + y^2$, the image is

$$\{(x,y): 0 \le y \le 1,\ y^2 \le x \le 1 + y^2\},$$

the curved band between the parabolas $x = y^2$ and $x = 1 + y^2$ for $0 \le y \le 1$.

The edges map as follows: $v = 0$ gives the segment from $(0,0)$ to $(1,0)$ on $y = 0$, $u = 1$ gives the arc $x = 1 + y^2$ from $(1,0)$ to $(2,1)$, $v = 1$ gives the segment from $(1,1)$ to $(2,1)$ on $y = 1$, and $u = 0$ gives the arc $x = y^2$ from $(0,0)$ to $(1,1)$. The Jacobian $J = 2u$ vanishes along the edge $u = 0$.
