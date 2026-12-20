---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q591"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 29
question_label: "7.7 Sample Test Problem 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q591.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \tan^{3/2}x\sec^4 x\,dx$$

## Hint

Write $\sec^4 x = (1+\tan^2 x)\sec^2 x$ and substitute $u = \tan x$.

## Solution

With $u = \tan x$, $du = \sec^2 x\,dx$ and $\sec^4 x\,dx = (1+u^2)\,du$, so

$$\int\tan^{3/2}x\sec^4 x\,dx = \int\left(u^{3/2}+u^{7/2}\right)du = \boxed{\frac25\tan^{5/2}x+\frac29\tan^{9/2}x+C}$$
