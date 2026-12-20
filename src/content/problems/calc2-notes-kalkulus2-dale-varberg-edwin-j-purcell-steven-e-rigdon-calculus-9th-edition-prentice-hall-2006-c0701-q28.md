---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q28"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 28
question_label: "13.4 Exercise 28"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Using polar coordinates, find the volume of the solid bounded above by $2x^2+2y^2+z^2=18$, below by $z=0$, and laterally by $x^2+y^2=4$.

## Hint

The upper surface is $z=\sqrt{18-2r^2}$ over the disk $r\le 2$.

## Solution

Over the disk $0\le r\le 2$ the solid runs from $z=0$ to $z=\sqrt{18-2r^2}$. With $u=18-2r^2$, $du=-4r\,dr$, $$V = \int_0^{2\pi}\int_0^2 \sqrt{18-2r^2}\,r\,dr\,d\theta = 2\pi\cdot\frac{1}{6}\left[(18)^{3/2}-(10)^{3/2}\right] = \boxed{\frac{\pi}{3}\left(54\sqrt{2}-10\sqrt{10}\right)}$$
