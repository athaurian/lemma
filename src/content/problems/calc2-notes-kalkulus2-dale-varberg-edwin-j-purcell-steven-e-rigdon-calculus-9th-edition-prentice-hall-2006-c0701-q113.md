---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q113"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 9
question_label: "13.7 Exercise 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q113.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 720)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, evaluate the iterated integrals.

$$\int_{-2}^{4}\int_{x-1}^{x+1}\int_0^{\sqrt{2y/x}} 3xyz\,dz\,dy\,dx$$

## Hint

The inner integral is $3xy\cdot\frac{2y/x}{2}=3y^2$, so the $x$ in the limit cancels.

## Solution

$$\int_0^{\sqrt{2y/x}}3xyz\,dz = 3xy\cdot\frac{y}{x} = 3y^2.$$ Then $$\int_{x-1}^{x+1}3y^2\,dy = (x+1)^3-(x-1)^3 = 6x^2+2,$$ and $$\int_{-2}^{4}(6x^2+2)\,dx = \left[2x^3+2x\right]_{-2}^{4} = 136+20 = \boxed{156}$$
