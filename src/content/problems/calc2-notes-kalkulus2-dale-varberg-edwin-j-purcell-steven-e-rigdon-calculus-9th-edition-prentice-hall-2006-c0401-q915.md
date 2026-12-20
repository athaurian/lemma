---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q915"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 15
question_label: "8.3 Exercise 15"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q915.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_{-\infty}^{1} \frac{dx}{(2x-3)^3}$$

## Hint

Substitute $u = 2x-3$ and use the power rule.

## Solution

Let $u = 2x-3$, $du = 2\,dx$. Then

$$\int \frac{dx}{(2x-3)^3} = \frac{1}{2}\int u^{-3}\,du = -\frac{1}{4(2x-3)^2}.$$

Hence, for $a < 1$,

$$\int_{a}^{1} \frac{dx}{(2x-3)^3} = \left[-\frac{1}{4(2x-3)^2}\right]_{a}^{1} = -\frac{1}{4} + \frac{1}{4(2a-3)^2}.$$

As $a \to -\infty$, $\frac{1}{4(2a-3)^2} \to 0$, so the integral converges to $\boxed{-\frac{1}{4}}$.
