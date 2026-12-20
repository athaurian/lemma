---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q581"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 19
question_label: "7.7 Sample Test Problem 19"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q581.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int x\cot^2 x\,dx$$

## Hint

Use $\cot^2 x = \csc^2 x - 1$ and integrate by parts.

## Solution

Since $\cot^2 x = \csc^2 x-1$,

$$\int x\cot^2 x\,dx = \int x\csc^2 x\,dx - \frac{x^2}{2}.$$

With $u = x$ and $dv = \csc^2 x\,dx$, $v = -\cot x$, so

$$\int x\csc^2 x\,dx = -x\cot x+\int\cot x\,dx = -x\cot x+\ln|\sin x|.$$

Therefore

$$\boxed{-x\cot x+\ln|\sin x|-\frac{x^2}{2}+C}$$
