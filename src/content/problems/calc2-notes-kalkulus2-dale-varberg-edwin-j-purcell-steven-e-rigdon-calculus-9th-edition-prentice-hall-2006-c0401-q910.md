---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q910"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 10
question_label: "8.3 Exercise 10"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q910.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_1^{\infty} \frac{x}{(1+x^2)^2}\,dx$$

## Hint

Substitute $u = 1+x^2$ and apply the power rule.

## Solution

Let $u = 1+x^2$, $du = 2x\,dx$. Then

$$\int \frac{x}{(1+x^2)^2}\,dx = \frac{1}{2}\int u^{-2}\,du = -\frac{1}{2(1+x^2)}.$$

Hence

$$\int_1^{b} \frac{x}{(1+x^2)^2}\,dx = \left[-\frac{1}{2(1+x^2)}\right]_1^{b} = -\frac{1}{2(1+b^2)} + \frac{1}{4}.$$

As $b \to \infty$, $\frac{1}{2(1+b^2)} \to 0$, so the integral converges to $\boxed{\frac{1}{4}}$.
