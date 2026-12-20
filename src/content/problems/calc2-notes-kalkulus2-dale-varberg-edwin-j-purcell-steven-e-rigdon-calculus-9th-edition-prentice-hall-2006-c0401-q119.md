---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q119"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 19
question_label: "7.3 Exercise 19"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q119.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int \tan^{4} x \, dx$$

## Hint

Write $\tan^{4}x = \tan^{2}x(\sec^{2}x-1)$ and use $\tan^{2}x = \sec^{2}x-1$.

## Solution

$$\int \tan^{4}x\,dx = \int \tan^{2}x\sec^{2}x\,dx - \int \tan^{2}x\,dx.$$

With $u = \tan x$, $\int \tan^{2}x\sec^{2}x\,dx = \dfrac{\tan^{3}x}{3}$, and

$$\int \tan^{2}x\,dx = \int (\sec^{2}x-1)\,dx = \tan x-x.$$

Therefore

$$\boxed{\int \tan^{4} x \, dx = \frac{\tan^{3}x}{3}-\tan x+x+C}$$
