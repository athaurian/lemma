---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q317"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 37
question_label: "5.1 Exercise 37"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 281)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Cavalieri's Principle (not integration; see Problem 36) to show that the shaded regions in Figure 14 have the same area.

## Hint

For each $x$ between $0$ and $1$, compare the vertical height of the triangle with the gap between the two parabolas.

## Solution

In Figure 14 the left shaded region is the triangle under the segment from $(0,0)$ to $(1,1)$, with height $x$ at each $x \in [0,1]$.

The right shaded region lies between $y = x^2-2x+1$ and $y = x^2-3x+1$ on $[0,1]$. Its vertical extent at $x$ is
$$(x^2-2x+1)-(x^2-3x+1) = x.$$
Both regions have the same height $x$ at every $x$ in $[0,1]$, so by Cavalieri's Principle (Problem 36) they have equal area. In fact both equal $\int_0^1 x\,dx = \frac12$.
