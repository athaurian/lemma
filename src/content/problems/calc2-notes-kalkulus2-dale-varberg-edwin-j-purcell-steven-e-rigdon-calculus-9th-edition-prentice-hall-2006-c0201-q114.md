---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q114"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 21
question_label: "3.9 Exercise 21"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q114.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 217)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A ball is thrown upward from the surface of the earth with an initial velocity of 96 feet per second. What is the maximum height that it reaches? (See Example 3.)

## Hint

With $a = -32$ ft/s$^2$, integrate for $v(t)$ and $s(t)$; the top is reached when $v = 0$.

## Solution

Take upward as positive with $a = -32$ ft/s$^2$, $v_0 = 96$ and $s_0 = 0$:
$$v = 96 - 32t, \qquad s = 96t - 16t^2.$$
The ball is at its highest when $v = 0$, i.e. $t = 3$ s. Then
$$s(3) = 96(3) - 16(9) = 288 - 144 = \boxed{144 \text{ ft}}.$$
