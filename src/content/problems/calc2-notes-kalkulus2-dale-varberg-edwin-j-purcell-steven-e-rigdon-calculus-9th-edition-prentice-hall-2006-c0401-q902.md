---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q902"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 2
question_label: "8.3 Exercise 2"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q902.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_{-\infty}^{-5} \frac{dx}{x^4}$$

## Hint

Use the power rule on $[a,-5]$ and take the limit as $a \to -\infty$.

## Solution

For $a < -5$,

$$\int_{a}^{-5} \frac{dx}{x^4} = \left[-\frac{1}{3x^3}\right]_{a}^{-5} = -\frac{1}{3(-125)} + \frac{1}{3a^3} = \frac{1}{375} + \frac{1}{3a^3}.$$

As $a \to -\infty$, $\frac{1}{3a^3} \to 0$, so the integral converges to $\boxed{\frac{1}{375}}$.
