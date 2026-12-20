---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q240"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps101"
question_number: 33
question_label: "10.1 Exercise 33"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the vertex is the point on a parabola closest to the focus.

## Hint

Compute the distance from a general point $(x,y)$ on $y^2 = 4px$ to the focus and minimize it.

## Solution

Take $y^2 = 4px$ with $p > 0$ and focus $F(p, 0)$. For a point $(x, y)$ on the parabola,
$$|PF|^2 = (x - p)^2 + y^2 = (x - p)^2 + 4px = x^2 + 2px + p^2 = (x + p)^2.$$
Since $x \ge 0$, $|PF| = x + p \ge p$. The vertex $(0,0)$ gives equality, and every other point has $x > 0$, which means $|PF| > p$. Therefore the vertex is the closest point on the parabola to the focus.
