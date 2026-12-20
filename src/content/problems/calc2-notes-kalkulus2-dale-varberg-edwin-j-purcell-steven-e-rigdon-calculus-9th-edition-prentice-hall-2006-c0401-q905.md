---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q905"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 5
question_label: "8.3 Exercise 5"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q905.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_9^{\infty} \frac{x\,dx}{\sqrt{1+x^2}}$$

## Hint

Substitute $u = 1+x^2$ and inspect the antiderivative as the upper limit grows.

## Solution

Let $u = 1+x^2$, $du = 2x\,dx$. Then

$$\int \frac{x\,dx}{\sqrt{1+x^2}} = \sqrt{1+x^2}.$$

Hence

$$\int_9^{b} \frac{x\,dx}{\sqrt{1+x^2}} = \left[\sqrt{1+x^2}\right]_9^{b} = \sqrt{1+b^2} - \sqrt{82}.$$

As $b \to \infty$, $\sqrt{1+b^2} \to \infty$, so the integral $\boxed{\text{diverges}}$.
