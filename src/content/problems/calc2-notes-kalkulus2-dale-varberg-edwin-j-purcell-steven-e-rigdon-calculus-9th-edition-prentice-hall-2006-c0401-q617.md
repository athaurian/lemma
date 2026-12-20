---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q617"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 55
question_label: "7.7 Sample Test Problem 55"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q617.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the table of integrals to evaluate the following integrals:

(a) $\displaystyle\int \cos x\sqrt{\sin^2 x+4}\,dx$

(b) $\displaystyle\int \frac{1}{1-4x^2}\,dx$

## Hint

(a) Substitute $u = \sin x$. (b) Use $\int\frac{du}{a^2-u^2}$.

## Solution

(a) Let $u = \sin x$, $du = \cos x\,dx$. Then

$$\int\sqrt{u^2+4}\,du = \frac{u}{2}\sqrt{u^2+4}+2\ln\left(u+\sqrt{u^2+4}\right)+C,$$

so

$$\boxed{\frac{\sin x}{2}\sqrt{\sin^2 x+4}+2\ln\left(\sin x+\sqrt{\sin^2 x+4}\right)+C}$$

(b) With $a = 1/2$ and $u = 2x$,

$$\int\frac{dx}{1-4x^2} = \frac12\int\frac{du}{1-u^2} = \frac12\cdot\frac12\ln\left|\frac{1+u}{1-u}\right|+C,$$

so

$$\boxed{\frac14\ln\left|\frac{1+2x}{1-2x}\right|+C}$$
