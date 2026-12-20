---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q369"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 369
question_label: "13.3 Exercise 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q369.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-32, sketch the indicated solid. Then find its volume by an iterated integration.

24. Solid in the first octant bounded by the coordinate planes and planes $2x+y-4=0$ and $8x+y-4z=0$

## Hint

Here $0\le x\le 2$, $0\le y\le 4-2x$, and $0\le z\le 2x+y/4$.

## Solution

The plane $2x+y=4$ gives $y=4-2x$ (so $0\le x\le 2$), and the plane $8x+y-4z=0$ gives $z=2x+\frac{y}{4}$. Hence
$$V=\int_{0}^{2}\int_{0}^{4-2x}\left(2x+\frac{y}{4}\right)dy\,dx=\int_{0}^{2}\left(2+6x-\frac{7x^{2}}{2}\right)dx=\frac{20}{3}.$$
