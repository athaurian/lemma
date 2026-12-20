---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q925"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 25
question_label: "8.3 Exercise 25"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q925.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

Find the area of the region under the curve $y = 2/(4x^2-1)$ to the right of $x = 1$. *Hint:* Use partial fractions.

## Hint

The area is the improper integral $\int_1^{\infty} \frac{2}{4x^2-1}\,dx$. Use partial fractions.

## Solution

The area is

$$\int_1^{\infty} \frac{2}{4x^2-1}\,dx.$$

With partial fractions,

$$\frac{2}{4x^2-1} = \frac{1}{2x-1} - \frac{1}{2x+1}.$$

Then

$$\int_1^{b} \frac{2}{4x^2-1}\,dx = \left[\frac{1}{2}\ln\frac{2x-1}{2x+1}\right]_1^{b} = \frac{1}{2}\ln\frac{2b-1}{2b+1} - \frac{1}{2}\ln\frac{1}{3}.$$

As $b \to \infty$, $\frac{2b-1}{2b+1} \to 1$, so the area is $\boxed{\frac{\ln 3}{2}}$.
