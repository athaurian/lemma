---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q287"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps111"
question_number: 45
question_label: "11.1 Exercise 45"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q287.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 569)"
rubric_files: []
has_diagram: false
---

## Problem

45. The solid spheres $(x - 1)^2 + (y - 2)^2 + (z - 1)^2 \le 4$ and $(x - 2)^2 + (y - 4)^2 + (z - 3)^2 \le 4$ intersect in a solid. Find its volume.

## Hint

Both spheres have radius $2$. Use the spherical-cap formula $V = \frac{\pi h^2(3R - h)}{3}$ for each cap.

## Solution

The centers are $(1,2,1)$ and $(2,4,3)$, distance $\sqrt{1 + 4 + 4} = 3$. The intersection of two equal spheres of radius $R = 2$ at distance $d = 3$ consists of two equal caps of height $h = R - d/2 = 1/2$. Each cap has volume

$$V_{\text{cap}} = \frac{\pi h^2(3R - h)}{3} = \frac{\pi(1/4)(6 - 1/2)}{3} = \frac{11\pi}{24},$$

so the total volume is

$$V = 2\cdot\frac{11\pi}{24} = \frac{11\pi}{12} \approx 2.880.$$