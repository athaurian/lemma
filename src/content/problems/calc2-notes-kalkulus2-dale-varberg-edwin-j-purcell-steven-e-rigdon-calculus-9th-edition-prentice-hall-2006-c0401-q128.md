---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q128"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 28
question_label: "7.3 Exercise 28"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q128.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int \tan^{3} x \sec^{-1/2} x \, dx$$

## Hint

Put $s = \sec x$, so $ds = \sec x\tan x\,dx$ and $\tan^{2}x = s^{2}-1$.

## Solution

Put $s = \sec x$, $ds = \sec x\tan x\,dx$. Then

$$\tan^{3}x\sec^{-1/2}x\,dx = \tan^{2}x\sec^{-3/2}x\,(\sec x\tan x\,dx) = (s^{2}-1)s^{-3/2}\,ds = (s^{1/2}-s^{-3/2})\,ds.$$

$$\int (s^{1/2}-s^{-3/2})\,ds = \frac{2s^{3/2}}{3}+2s^{-1/2}+C.$$

$$\boxed{\int \tan^{3} x \sec^{-1/2} x \, dx = \frac{2\sec^{3/2}x}{3}+\frac{2}{\sqrt{\sec x}}+C}$$
