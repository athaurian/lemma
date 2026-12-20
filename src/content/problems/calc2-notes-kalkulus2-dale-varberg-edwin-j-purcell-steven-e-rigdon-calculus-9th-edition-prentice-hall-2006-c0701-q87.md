---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q87"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 12
question_label: "13.6 Exercise 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q87.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the cylinder $x^2+y^2=ay$ inside the sphere $x^2+y^2+z^2=a^2$, $a>0$. Hint: Project to the $yz$-plane to get the region of integration.

## Hint

On the cylinder $x=\pm\sqrt{ay-y^2}$, and the sphere gives $z^2\le a^2-ay$. Project to the $yz$-plane.

## Solution

On the cylinder $x^2=ay-y^2$ we have $x=\pm\sqrt{ay-y^2}$ and $$\sqrt{1+x_y^2+x_z^2} = \sqrt{1+\frac{(a-2y)^2}{4(ay-y^2)}} = \frac{a}{2\sqrt{ay-y^2}}.$$ Inside the sphere, $x^2+y^2+z^2=ay+z^2\le a^2$, so $z^2\le a^2-ay=a(a-y)$ and the projection in the $yz$-plane is $0\le y\le a$, $-\sqrt{a(a-y)}\le z\le\sqrt{a(a-y)}$. Doubling for $x=\pm$ the surface, $$A = 2\int_0^a\int_{-\sqrt{a(a-y)}}^{\sqrt{a(a-y)}}\frac{a\,dz\,dy}{2\sqrt{ay-y^2}} = a\int_0^a\frac{2\sqrt{a(a-y)}}{\sqrt{y(a-y)}}\,dy = 2a\sqrt{a}\int_0^a\frac{dy}{\sqrt{y}} = \boxed{4a^2}$$
