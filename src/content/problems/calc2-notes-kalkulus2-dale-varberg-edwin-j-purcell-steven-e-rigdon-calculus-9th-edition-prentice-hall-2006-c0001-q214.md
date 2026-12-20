---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q214"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 53
question_label: "53"
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 32)"
rubric_files: []
has_diagram: false
---

## Problem

53. Show that the two circles $x^2+y^2-4x-2y-11=0$ and $x^2+y^2+20x-12y+72=0$ do not intersect. *Hint:* Find the distance between their centers.

## Hint

Complete the square in each equation, then compare the distance between the centers with the sum and difference of the radii.

## Solution

First circle: $x^2-4x+y^2-2y=11$, that is $(x-2)^2+(y-1)^2=16$. Center $(2,1)$, radius $4$.

Second circle: $x^2+20x+y^2-12y=-72$, that is $(x+10)^2+(y-6)^2=64$. Center $(-10,6)$, radius $8$.

The distance between the centers is

$$d=\sqrt{(2+10)^2+(1-6)^2}=\sqrt{144+25}=13$$

Two circles meet only when $|r_2-r_1|\le d\le r_1+r_2$. Here $|8-4|=4$ and $4+8=12$, but $d=13>12$. The circles are separate and do not intersect.
