---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q219"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 58
question_label: "58"
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q219.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 32)"
rubric_files: []
has_diagram: false
---

## Problem

58. Show that the set of points that are twice as far from $(3,4)$ as from $(1,1)$ form a circle. Find its center and radius.

## Hint

Write the condition as a distance equation and square it.

## Solution

A point $(x,y)$ of the set satisfies

$$(x-3)^2+(y-4)^2=4\left[(x-1)^2+(y-1)^2\right]$$

Expand both sides:

$$x^2-6x+9+y^2-8y+16=4x^2-8x+4+4y^2-8y+4$$

Collect (moving the left side to the right):

$$3x^2+3y^2-2x-17=0 \Longrightarrow x^2+y^2-\frac{2}{3}x-\frac{17}{3}=0$$

Complete the square:

$$\left(x-\frac{1}{3}\right)^2+y^2=\frac{17}{3}+\frac{1}{9}=\frac{52}{9}$$

This is a circle with center $\left(\frac{1}{3},0\right)$ and radius $\frac{\sqrt{52}}{3}=\frac{2\sqrt{13}}{3}\approx 2.40$.
