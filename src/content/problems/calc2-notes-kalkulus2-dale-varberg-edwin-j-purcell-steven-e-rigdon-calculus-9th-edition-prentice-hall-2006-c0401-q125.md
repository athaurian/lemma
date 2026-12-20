---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q125"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 25
question_label: "7.3 Exercise 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q125.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int \tan^{-3} x \sec^{4} x \, dx$$

## Hint

Put $t = \tan x$, so $\sec^{2}x\,dx = dt$ and $\sec^{2}x = 1+t^{2}$.

## Solution

Put $t = \tan x$, $dt = \sec^{2}x\,dx$. Then $\sec^{4}x\,dx = (1+t^{2})\,dt$ and

$$\int \frac{\sec^{4}x}{\tan^{3}x}\,dx = \int \frac{1+t^{2}}{t^{3}}\,dt = \int (t^{-3}+t^{-1})\,dt = -\frac{1}{2t^{2}}+\ln|t|+C.$$

$$\boxed{\int \tan^{-3} x \sec^{4} x \, dx = -\frac{1}{2\tan^{2}x}+\ln|\tan x|+C}$$
