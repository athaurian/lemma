---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q592"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 30
question_label: "7.7 Sample Test Problem 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q592.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \frac{dt}{t\left(t^{1/6}+1\right)}$$

## Hint

Substitute $u = t^{1/6}$.

## Solution

Let $u = t^{1/6}$, so $t = u^6$ and $dt = 6u^5\,du$. Then

$$\int\frac{dt}{t(t^{1/6}+1)} = 6\int\frac{du}{u(u+1)} = 6\int\left(\frac1u-\frac{1}{u+1}\right)du = 6\ln\left|\frac{u}{u+1}\right|+C.$$

Therefore

$$\boxed{6\ln\frac{t^{1/6}}{t^{1/6}+1}+C}$$
