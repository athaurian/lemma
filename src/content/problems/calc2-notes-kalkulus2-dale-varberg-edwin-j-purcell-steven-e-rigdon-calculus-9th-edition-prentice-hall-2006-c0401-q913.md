---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q913"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 13
question_label: "8.3 Exercise 13"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q913.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_2^{\infty} \frac{\ln x}{x^2}\,dx$$

## Hint

Integrate by parts with $u = \ln x$ and $dv = x^{-2}\,dx$.

## Solution

Integrate by parts with $u = \ln x$, $dv = x^{-2}\,dx$, so $du = dx/x$ and $v = -1/x$:

$$\int_2^{b} \frac{\ln x}{x^2}\,dx = \left[-\frac{\ln x}{x}\right]_2^{b} + \int_2^{b} \frac{dx}{x^2} = \left[-\frac{\ln x}{x} - \frac{1}{x}\right]_2^{b}.$$

As $b \to \infty$, $\frac{\ln b}{b} \to 0$ and $\frac{1}{b} \to 0$, so

$$\int_2^{\infty} \frac{\ln x}{x^2}\,dx = \frac{\ln 2}{2} + \frac{1}{2} = \boxed{\frac{1+\ln 2}{2}}.$$
