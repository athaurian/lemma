---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q288"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps111"
question_number: 46
question_label: "11.1 Exercise 46"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q288.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 569)"
rubric_files: []
has_diagram: false
---

## Problem

46. Do Problem 45 assuming that the second solid sphere is $(x - 2)^2 + (y - 4)^2 + (z - 3)^2 \le 9$.

## Hint

The radii differ, so use the two-sphere intersection formula $V = \dfrac{\pi(R_1 + R_2 - d)^2\left(d^2 + 2d(R_1 + R_2) - 3(R_1 - R_2)^2\right)}{12d}$.

## Solution

Here $R_1 = 2$, $R_2 = 3$, and $d = 3$. The two-sphere intersection formula gives

$$V = \frac{\pi(2 + 3 - 3)^2\left(9 + 2\cdot3\cdot5 - 3(2 - 3)^2\right)}{12\cdot3} = \frac{4\pi\cdot36}{36} = 4\pi.$$

A cap check confirms it. Let the plane of intersection be at distance $a$ from the center of the first sphere, so $a^2 + h^2 = 4$ and $(3 - a)^2 + h^2 = 9$. Subtracting gives $6a = 4$, so $a = 2/3$ and $h^2 = 32/9$. The solid is the cap of the first sphere (height $2 - a = 4/3$) plus the cap of the second (height $a = 2/3$):

$$V = \frac{\pi(4/3)^2(6 - 4/3)}{3} + \frac{\pi(2/3)^2(9 - 2/3)}{3} = \frac{224\pi}{81} + \frac{100\pi}{81} = 4\pi.$$

Thus $V = 4\pi \approx 12.566$.
