---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q114"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 14
question_label: "7.3 Exercise 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q114.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int \cos y \cos 4y \, dy$$

## Hint

Use $\cos A\cos B = \dfrac{\cos(A+B)+\cos(A-B)}{2}$.

## Solution

Since $\cos y\cos 4y = \dfrac{\cos 5y+\cos 3y}{2}$,

$$\int \cos y\cos 4y\,dy = \frac{1}{2}\int (\cos 5y+\cos 3y)\,dy = \frac{\sin 5y}{10}+\frac{\sin 3y}{6}+C.$$

$$\boxed{\int \cos y \cos 4y \, dy = \frac{\sin 5y}{10}+\frac{\sin 3y}{6}+C}$$
