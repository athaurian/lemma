---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q322"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 322
question_label: "13.2 Exercise 19"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q322.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 17-20, evaluate the indicated double integral over $R$.

19. $\displaystyle\iint_R \sin(x+y)\,dA$; $R=\{(x,y):0\le x\le \pi/2,\ 0\le y\le \pi/2\}$

## Hint

Integrate with respect to $x$ first, then use $\sin(y+\pi/2)=\cos y$.

## Solution

Integrating first with respect to $x$,
$$\int_0^{\pi/2}\int_0^{\pi/2}\sin(x+y)\,dx\,dy = \int_0^{\pi/2}\Big[-\cos(x+y)\Big]_{x=0}^{x=\pi/2}dy = \int_0^{\pi/2}\left(\cos y+\sin y\right)dy.$$
Then
$$\Big[\sin y-\cos y\Big]_0^{\pi/2} = (1-0)-(0-1) = 2.$$
