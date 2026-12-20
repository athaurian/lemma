---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q368"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 368
question_label: "13.3 Exercise 23"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q368.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-32, sketch the indicated solid. Then find its volume by an iterated integration.

23. Wedge bounded by the coordinate planes and the planes $x=5$ and $y+2z-4=0$

## Hint

In the $yz$-plane the base is the triangle $y\ge 0$, $z\ge 0$, $y+2z\le 4$, and the wedge extends $5$ units in $x$.

## Solution

The wedge has cross-section in the $yz$-plane the triangle $y\ge 0$, $z\ge 0$, $y+2z\le 4$, of area $\frac{1}{2}(4)(2)=4$, extruded over $0\le x\le 5$:
$$V=5\cdot 4=20.$$
Directly,
$$V=\int_{0}^{5}\int_{0}^{4}\frac{4-y}{2}\,dy\,dx=20.$$
