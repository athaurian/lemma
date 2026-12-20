---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q921"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 21
question_label: "8.3 Exercise 21"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q921.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_{-\infty}^{\infty} \operatorname{sech} x\,dx$$

*Hint:* Use a table of integrals or a CAS.

## Hint

Write $\operatorname{sech} x$ in terms of $e^x$ and substitute $u = e^x$.

## Solution

Since

$$\operatorname{sech} x = \frac{2}{e^x + e^{-x}} = \frac{2e^x}{e^{2x}+1},$$

substitute $u = e^x$, $du = e^x\,dx$:

$$\int \operatorname{sech} x\,dx = \int \frac{2\,du}{1+u^2} = 2\arctan u = 2\arctan(e^x).$$

Therefore

$$\int_{-\infty}^{\infty} \operatorname{sech} x\,dx = \left[2\arctan(e^x)\right]_{-\infty}^{\infty} = 2\left(\frac{\pi}{2} - 0\right) = \boxed{\pi}.$$
