---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q575"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 13
question_label: "7.7 Sample Test Problem 13"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q575.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \frac{dy}{\sqrt{2+3y^2}}$$

## Hint

Substitute $u = \sqrt3\,y$.

## Solution

Let $u = \sqrt3\,y$, so $du = \sqrt3\,dy$ and $2+3y^2 = 2+u^2$. Then

$$\int\frac{dy}{\sqrt{2+3y^2}} = \frac{1}{\sqrt3}\int\frac{du}{\sqrt{2+u^2}} = \boxed{\frac{1}{\sqrt3}\ln\left|\sqrt3\,y+\sqrt{2+3y^2}\right|+C}$$
