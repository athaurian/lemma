---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q328"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 27
question_label: "14.2 Exercise 27"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q328.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Christy plans to paint both sides of a fence whose base is in the $xy$-plane with shape $x = 30\cos^3 t$, $y = 30\sin^3 t$, $0 \le t \le \pi/2$, and whose height at $(x,y)$ is $1 + \frac{1}{3}y$, all measured in feet. Sketch a picture of the fence and decide how much paint she will need if a gallon covers 200 square feet.

## Hint

The area of one side is $\int_C h\,ds$ with $h = 1+y/3$ and $ds = \sqrt{(dx/dt)^2+(dy/dt)^2}\,dt$. Double it for both sides.

## Solution

Here $x' = -90\cos^2 t\sin t$ and $y' = 90\sin^2 t\cos t$, so
$$ds = 90\sin t\cos t\sqrt{\cos^2 t + \sin^2 t}\,dt = 90\sin t\cos t\,dt$$
on $0 \le t \le \pi/2$. The height is $h = 1 + 10\sin^3 t$. One side has area
$$\int_0^{\pi/2}(1+10\sin^3 t)\,90\sin t\cos t\,dt = 90\int_0^{\pi/2}(\sin t\cos t + 10\sin^4 t\cos t)\,dt = 90\left(\frac{1}{2} + 10\cdot\frac{1}{5}\right) = 225.$$
Both sides total $450$ square feet, so she needs $450/200 = 2.25$ gallons.
