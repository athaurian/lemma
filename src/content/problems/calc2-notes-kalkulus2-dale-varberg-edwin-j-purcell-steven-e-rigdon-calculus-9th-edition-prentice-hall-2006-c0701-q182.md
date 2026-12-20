---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q182"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 1
question_label: "13.9 Exercise 1"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the transformation $x = u + v$, $y = v - u$, sketch the $u$-curves and $v$-curves for the grid $\{(u,v): (u = 2,3,4,5 \text{ and } 1 \le v \le 3) \text{ or } (v = 1,2,3 \text{ and } 2 \le u \le 5)\}$.

## Hint

Hold $u$ fixed to get a $u$-curve, then eliminate $v$ between the two equations. Do the same with $v$ fixed.

## Solution

Add and subtract the equations: $x + y = 2v$ and $x - y = 2u$.

**$u$-curves** ($u$ fixed, $v$ varying): $x - y = 2u$, straight lines of slope $1$. For $u = 2,3,4,5$ these are the parallel lines through $(2u, 0)$, drawn only for $1 \le v \le 3$, that is, between $x+y = 2$ and $x+y = 6$.

**$v$-curves** ($v$ fixed, $u$ varying): $x + y = 2v$, straight lines of slope $-1$. For $v = 1,2,3$ these are the lines through $(0,2v)$, drawn for $2 \le u \le 5$, that is, between $x - y = 4$ and $x - y = 10$.

The grid is therefore a parallelogram mesh of two families of perpendicular lines, and the image of the whole rectangle $2 \le u \le 5$, $1 \le v \le 3$ is the parallelogram with sides on the lines $x - y = 4$, $x - y = 10$, $x + y = 2$, $x + y = 6$.
