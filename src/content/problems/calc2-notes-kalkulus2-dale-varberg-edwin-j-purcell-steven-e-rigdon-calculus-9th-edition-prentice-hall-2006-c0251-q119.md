---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q119"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 13
question_label: "4.5 Exercise 13"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q119.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-14, find the average value of the function on the given interval.

$h(z) = \dfrac{\sin\sqrt{z}}{\sqrt{z}}$; $[\pi/4,\pi/2]$

## Hint

Substitute $u = \sqrt z$, so $dz = 2u\,du$ and the integrand becomes $2\sin u\,du$.

## Solution

With $u = \sqrt z$, $dz = 2u\,du$:
$$\int_{\pi/4}^{\pi/2}\frac{\sin\sqrt z}{\sqrt z}\,dz = 2\int_{\sqrt\pi/2}^{\sqrt{\pi/2}}\sin u\,du = 2\left[-\cos u\right]_{\sqrt\pi/2}^{\sqrt{\pi/2}}.$$
The interval has length $\pi/4$, so
$$\bar h = \frac{4}{\pi}\cdot 2\left(\cos\frac{\sqrt\pi}{2}-\cos\sqrt{\frac{\pi}{2}}\right) = \boxed{\frac{8}{\pi}\left(\cos\frac{\sqrt\pi}{2}-\cos\sqrt{\frac{\pi}{2}}\right)}.$$
