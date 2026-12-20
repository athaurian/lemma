---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q112"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 8
question_label: "13.7 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q112.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 720)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, evaluate the iterated integrals.

$$\int_0^{\pi/2}\int_0^{z}\int_0^{y} \sin(x+y+z)\,dx\,dy\,dz$$

## Hint

The inner integral is $\cos(y+z)-\cos(2y+z)$.

## Solution

$$\int_0^y\sin(x+y+z)\,dx = \cos(y+z)-\cos(2y+z).$$ Then $$\int_0^z\left[\cos(y+z)-\cos(2y+z)\right]dy = \sin 2z-\sin z-\frac{\sin 3z-\sin z}{2} = \sin 2z-\frac{\sin z}{2}-\frac{\sin 3z}{2},$$ so $$\int_0^{\pi/2}\left(\sin 2z-\frac{\sin z}{2}-\frac{\sin 3z}{2}\right)dz = 1-\frac{1}{2}-\frac{1}{6} = \boxed{\frac{1}{3}}$$
