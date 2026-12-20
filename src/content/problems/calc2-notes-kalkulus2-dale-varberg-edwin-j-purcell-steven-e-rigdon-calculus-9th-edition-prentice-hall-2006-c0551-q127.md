---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q127"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 35
question_label: "10.7 Exercise 35"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q127.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

35. Third Old Goat Problem: An untethered goat grazes inside a yard enclosed by a circular fence of radius $a$; another grazes outside the fence tethered as in Problem 34. Find the length of the rope if the two goats have the same grazing area.

## Hint

The inside goat grazes the whole disk $\pi a^2$. Set this equal to the result of Problem 34 and solve for $k$.

## Solution

The inside goat grazes the whole yard, with area $\pi a^2$. The outside goat grazes $a^2(\pi k^2/2 + k^3/3)$, so $k$ must satisfy

$$\frac{\pi k^2}{2} + \frac{k^3}{3} = \pi.$$

This has one positive root, $k \approx 1.2566$, found by Newton's method or a numerical solver (the function is increasing for $k > 0$). The rope length is therefore

$$L = ka \approx 1.257a.$$