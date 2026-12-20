---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q099"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 7
question_label: "10.7 Exercise 7"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q099.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 559)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-10, sketch the graph of the given equation and find the area of the region bounded by it.

7. $r = a(1 + \cos\theta)$, $a > 0$

## Hint

Expand $(1 + \cos\theta)^2$ and integrate over one full turn.

## Solution

The graph is a cardioid with cusp at the pole pointing left and broad end at $(2a, 0)$. Its area is

$$A = \frac{a^2}{2}\int_0^{2\pi}(1 + 2\cos\theta + \cos^2\theta)\,d\theta = \frac{a^2}{2}(2\pi + \pi) = \frac{3\pi a^2}{2}.$$