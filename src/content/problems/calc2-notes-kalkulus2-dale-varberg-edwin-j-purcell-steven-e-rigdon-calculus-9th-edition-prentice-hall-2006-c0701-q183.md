---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q183"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 2
question_label: "13.9 Exercise 2"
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

For the transformation $x = 2u + v$, $y = v - u$, sketch the $u$-curves and $v$-curves for the grid $\{(u,v): (u = 2,3,4,5 \text{ and } 1 \le v \le 3) \text{ or } (v = 1,2,3 \text{ and } 2 \le u \le 5)\}$.

## Hint

Solve for $v$ in terms of $x$ and $y$ to find the curve on which $u$ is constant, and then do the same for $v$.

## Solution

From $y = v - u$ we get $v = y + u$, and substituting into $x = 2u + v$ gives $x = 3u + y$, so $x - y = 3u$. Also $x = 2u + v = 2(y + v) + v$ gives $x - 2y = -v$.

**$u$-curves** ($u$ fixed): $x - y = 3u$, straight lines of slope $1$. For $u = 2,3,4,5$ they are the lines through $(3u, 0)$, drawn between $v = 1$ and $v = 3$.

**$v$-curves** ($v$ fixed): $x - 2y = -v$, straight lines of slope $\frac{1}{2}$. For $v = 1,2,3$ they are the lines through $(0, v/2)$, drawn between $u = 2$ and $u = 5$.

The image of the rectangle $2 \le u \le 5$, $1 \le v \le 3$ is the parallelogram bounded by $x - y = 6$, $x - y = 15$, $x - 2y = -1$, and $x - 2y = -3$.
