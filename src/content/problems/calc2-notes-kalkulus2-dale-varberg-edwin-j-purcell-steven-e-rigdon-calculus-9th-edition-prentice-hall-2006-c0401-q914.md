---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q914"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 14
question_label: "8.3 Exercise 14"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q914.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_1^{\infty} x e^{-x}\,dx$$

## Hint

Integrate by parts with $u = x$ and $dv = e^{-x}\,dx$.

## Solution

Integrate by parts with $u = x$, $dv = e^{-x}\,dx$, so $du = dx$ and $v = -e^{-x}$:

$$\int_1^{b} x e^{-x}\,dx = \left[-x e^{-x}\right]_1^{b} + \int_1^{b} e^{-x}\,dx = \left[-(x+1)e^{-x}\right]_1^{b}.$$

As $b \to \infty$, $(b+1)e^{-b} \to 0$, so

$$\int_1^{\infty} x e^{-x}\,dx = 0 + 2e^{-1} = \boxed{\frac{2}{e}}.$$
