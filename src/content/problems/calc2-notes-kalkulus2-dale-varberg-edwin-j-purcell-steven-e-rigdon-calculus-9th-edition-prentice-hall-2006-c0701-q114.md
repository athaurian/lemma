---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q114"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 10
question_label: "13.7 Exercise 10"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q114.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 720)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, evaluate the iterated integrals.

$$\int_0^{\pi/2}\int_{\sin 2z}^{0}\int_0^{2yz} \sin\left(\frac{x}{y}\right)dx\,dy\,dz$$

## Hint

For fixed $y\ne 0$, $\int_0^{2yz}\sin(x/y)\,dx = y\left(1-\cos 2z\right)$.

## Solution

$$\int_0^{2yz}\sin\left(\frac{x}{y}\right)dx = y\left[1-\cos 2z\right].$$ Then $$\int_{\sin 2z}^{0}y\left(1-\cos 2z\right)dy = \left(1-\cos 2z\right)\left[-\frac{\sin^2 2z}{2}\right].$$ Finally, with $u=2z$, $$-\frac{1}{2}\int_0^{\pi/2}(1-\cos 2z)\sin^2 2z\,dz = -\frac{1}{4}\int_0^{\pi}(1-\cos u)\sin^2u\,du = -\frac{1}{4}\cdot\frac{\pi}{2} = \boxed{-\frac{\pi}{8}}$$
