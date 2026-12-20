---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q07"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 7
question_label: "13.4 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 703)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-12, find the area of the given region $S$ by calculating $\iint_S r\,dr\,d\theta$. Be sure to make a sketch of the region first.

$S$ is the region inside the circle $r=4\cos\theta$ and outside the circle $r=2$.

## Hint

The circles meet where $4\cos\theta=2$, that is $\theta=\pm\pi/3$. Use symmetry and $A=\frac{1}{2}\int (r_{\text{outer}}^2-r_{\text{inner}}^2)\,d\theta$.

## Solution

The circles intersect where $4\cos\theta=2$, so $\theta=\pm\pi/3$. By symmetry about the $x$-axis, $$A = 2\cdot\frac{1}{2}\int_0^{\pi/3}\left[(4\cos\theta)^2-2^2\right]d\theta = \int_0^{\pi/3}(16\cos^2\theta-4)\,d\theta.$$ Since $16\cos^2\theta=8+8\cos 2\theta$, $$A = \int_0^{\pi/3}(4+8\cos 2\theta)\,d\theta = \left[4\theta+4\sin 2\theta\right]_0^{\pi/3} = \boxed{\frac{4\pi}{3}+2\sqrt{3}}$$
