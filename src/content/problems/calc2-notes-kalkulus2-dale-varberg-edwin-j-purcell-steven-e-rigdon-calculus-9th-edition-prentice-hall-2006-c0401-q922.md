---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q922"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 22
question_label: "8.3 Exercise 22"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q922.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_1^{\infty} \operatorname{csch} x\,dx$$

## Hint

Write $\operatorname{csch} x = \frac{2e^x}{e^{2x}-1}$ and substitute $u = e^x$.

## Solution

Since

$$\operatorname{csch} x = \frac{2}{e^x - e^{-x}} = \frac{2e^x}{e^{2x}-1},$$

substitute $u = e^x$, $du = e^x\,dx$:

$$\int \operatorname{csch} x\,dx = \int \frac{2\,du}{u^2-1} = \ln\left|\frac{u-1}{u+1}\right| = \ln\frac{e^x-1}{e^x+1}.$$

Therefore

$$\int_1^{\infty} \operatorname{csch} x\,dx = \left[\ln\frac{e^x-1}{e^x+1}\right]_1^{\infty} = 0 - \ln\frac{e-1}{e+1} = \boxed{\ln\frac{e+1}{e-1}}.$$
