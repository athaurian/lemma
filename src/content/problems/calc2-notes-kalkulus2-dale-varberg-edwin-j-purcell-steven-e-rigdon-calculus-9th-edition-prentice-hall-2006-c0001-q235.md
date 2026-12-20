---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q235"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 74
question_label: "74"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 33)"
rubric_files: []
has_diagram: false
---

## Problem

74. Express the perpendicular distance between the parallel lines $y=mx+b$ and $y=mx+B$ in terms of $m$, $b$, and $B$. Hint: The required distance is the same as that between $y=mx$ and $y=mx+B-b$.

## Hint

Translate both lines so that one passes through the origin, then use the point-to-line distance.

## Solution

Following the hint, the distance equals that between $y=mx$ (that is $mx-y=0$) and $y=mx+(B-b)$, which passes through the point $(0,B-b)$.

The distance from $(0,B-b)$ to $mx-y=0$ is

$$d=\frac{|m\cdot 0-(B-b)|}{\sqrt{m^2+1}}=\frac{|B-b|}{\sqrt{m^2+1}}$$

For $B=b$ the lines coincide and $d=0$, as expected.
