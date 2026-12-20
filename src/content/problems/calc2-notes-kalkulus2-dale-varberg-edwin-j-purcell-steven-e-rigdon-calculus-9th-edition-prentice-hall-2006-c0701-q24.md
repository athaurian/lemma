---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q24"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 24
question_label: "13.4 Exercise 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-26, evaluate by using polar coordinates. Sketch the region of integration first.

$$\int_0^1\int_0^{\sqrt{1-y^2}} \sin(x^2+y^2)\,dx\,dy$$

## Hint

The limits describe the quarter disk $0\le r\le 1$, $0\le\theta\le\pi/2$, and $x^2+y^2=r^2$.

## Solution

The region is the quarter disk $0\le r\le 1$, $0\le\theta\le\pi/2$. $$\int_0^1\int_0^{\sqrt{1-y^2}} \sin(x^2+y^2)\,dx\,dy = \int_0^{\pi/2}\int_0^1 r\sin(r^2)\,dr\,d\theta = \frac{\pi}{2}\left[-\frac{\cos(r^2)}{2}\right]_0^1 = \boxed{\frac{\pi(1-\cos 1)}{4}}$$
