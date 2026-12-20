---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q919"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 19
question_label: "8.3 Exercise 19"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q919.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_{-\infty}^{\infty} \frac{dx}{x^2+2x+10}$$

## Hint

Complete the square: $x^2+2x+10 = (x+1)^2+9$.

## Solution

Complete the square:

$$x^2+2x+10 = (x+1)^2+9.$$

Then

$$\int \frac{dx}{(x+1)^2+9} = \frac{1}{3}\arctan\frac{x+1}{3}.$$

Therefore

$$\int_{-\infty}^{\infty} \frac{dx}{x^2+2x+10} = \frac{1}{3}\left[\arctan\frac{x+1}{3}\right]_{-\infty}^{\infty} = \frac{1}{3}\left(\frac{\pi}{2} + \frac{\pi}{2}\right) = \boxed{\frac{\pi}{3}}.$$
