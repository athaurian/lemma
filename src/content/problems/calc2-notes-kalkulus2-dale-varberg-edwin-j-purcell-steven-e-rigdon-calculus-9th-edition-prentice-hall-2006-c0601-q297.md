---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q297"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Review and Preview Problems (Chapter 12)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review-preview"
question_number: 16
question_label: "Review and Preview 16"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q297.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 625 / book p. 616)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A three-dimensional box without a lid is to be made of a material that costs $1 per square foot for the sides and $3 per square foot for the bottom. The box is to contain 27 cubic feet. Let $l$, $w$, and $h$ denote, respectively, the length, width, and height of the box. Since the box must contain 27 cubic feet, we must have $lwh = 27$, or, equivalently, $h = 27/(lw)$. Use this expression for $h$ to find a formula for the cost of a box having length $l$ and width $w$.

## Hint

Cost = 3(bottom area) + 1(side area), and the side area is $2lh+2wh$.

## Solution

The bottom costs $3lw$ dollars and the four sides cost $1\cdot(2lh+2wh)$ dollars. Substituting $h = \frac{27}{lw}$,

$$C = 3lw + 2(l+w)\frac{27}{lw} = 3lw + \frac{54}{w} + \frac{54}{l}.$$
