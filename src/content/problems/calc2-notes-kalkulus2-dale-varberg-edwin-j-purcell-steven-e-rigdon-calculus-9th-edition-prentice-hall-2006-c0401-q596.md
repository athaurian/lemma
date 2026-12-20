---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q596"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 34
question_label: "7.7 Sample Test Problem 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q596.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \frac{\sqrt{9-y^2}}{y}\,dy$$

## Hint

Substitute $y = 3\sin\theta$.

## Solution

Let $y = 3\sin\theta$, so $dy = 3\cos\theta\,d\theta$ and $\sqrt{9-y^2} = 3\cos\theta$. Then

$$\int\frac{3\cos\theta}{3\sin\theta}\cdot 3\cos\theta\,d\theta = 3\int\frac{\cos^2\theta}{\sin\theta}\,d\theta = 3\int(\csc\theta-\sin\theta)\,d\theta = 3\ln|\csc\theta-\cot\theta|+3\cos\theta.$$

Since $\csc\theta-\cot\theta = \frac{3-\sqrt{9-y^2}}{y}$ and $3\cos\theta = \sqrt{9-y^2}$,

$$\boxed{3\ln\left|\frac{3-\sqrt{9-y^2}}{y}\right|+\sqrt{9-y^2}+C}$$
