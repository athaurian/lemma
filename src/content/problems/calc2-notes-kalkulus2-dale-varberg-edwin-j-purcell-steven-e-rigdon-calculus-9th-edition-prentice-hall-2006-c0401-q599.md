---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q599"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 37
question_label: "7.7 Sample Test Problem 37"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q599.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \frac{w}{\sqrt{w+5}}\,dw$$

## Hint

Substitute $u = w+5$.

## Solution

Let $u = w+5$, so $w = u-5$ and $dw = du$. Then

$$\int\frac{w\,dw}{\sqrt{w+5}} = \int\left(u^{1/2}-5u^{-1/2}\right)du = \frac23u^{3/2}-10u^{1/2}+C.$$

Therefore

$$\boxed{\frac23(w+5)^{3/2}-10\sqrt{w+5}+C}$$
