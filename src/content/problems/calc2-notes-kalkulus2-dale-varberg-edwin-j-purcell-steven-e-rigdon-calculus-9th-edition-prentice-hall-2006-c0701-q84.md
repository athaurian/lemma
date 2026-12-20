---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q84"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 9
question_label: "13.6 Exercise 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q84.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the sphere $x^2+y^2+z^2=a^2$ inside the circular cylinder $x^2+y^2=b^2$, where $0<b\le a$

## Hint

Both caps project onto the disk $r\le b$, and the area element is $\frac{a}{\sqrt{a^2-r^2}}\,r\,dr\,d\theta$, doubled.

## Solution

The part consists of two caps, projecting onto the disk $r\le b$. For the upper cap $z=\sqrt{a^2-x^2-y^2}$ and $$\sqrt{1+z_x^2+z_y^2} = \frac{a}{\sqrt{a^2-r^2}}.$$ Doubling for the lower cap, $$A = 2\int_0^{2\pi}\int_0^b\frac{a}{\sqrt{a^2-r^2}}\,r\,dr\,d\theta = 4\pi a\left[a-\sqrt{a^2-b^2}\right] = \boxed{4\pi a\left(a-\sqrt{a^2-b^2}\right)}$$
