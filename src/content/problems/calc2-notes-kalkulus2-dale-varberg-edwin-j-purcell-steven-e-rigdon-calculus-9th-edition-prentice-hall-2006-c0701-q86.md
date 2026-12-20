---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q86"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 11
question_label: "13.6 Exercise 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q86.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the sphere $x^2+y^2+z^2=a^2$ inside the circular cylinder $x^2+y^2=ay$ ($r=a\sin\theta$ in polar coordinates), $a>0$

## Hint

The cylinder is $r=a\sin\theta$ with $0\le\theta\le\pi$. Double the upper cap area $\frac{a}{\sqrt{a^2-r^2}}\,r\,dr\,d\theta$.

## Solution

The cylinder is $r=a\sin\theta$ for $0\le\theta\le\pi$. Doubling for both caps, $$A = 2\int_0^{\pi}\int_0^{a\sin\theta}\frac{a\,r\,dr\,d\theta}{\sqrt{a^2-r^2}} = 2a\int_0^{\pi}\left[a-a|\cos\theta|\right]d\theta = 2a\left[\pi a-2a\right] = \boxed{2a^2(\pi-2)}$$
