---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q113"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 13
question_label: "7.3 Exercise 13"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q113.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int \sin 4y \cos 5y \, dy$$

## Hint

Use $\sin A\cos B = \dfrac{\sin(A+B)+\sin(A-B)}{2}$.

## Solution

Since $\sin 4y\cos 5y = \dfrac{\sin 9y+\sin(-y)}{2} = \dfrac{\sin 9y-\sin y}{2}$,

$$\int \sin 4y\cos 5y\,dy = \frac{1}{2}\int (\sin 9y-\sin y)\,dy = -\frac{\cos 9y}{18}+\frac{\cos y}{2}+C.$$

$$\boxed{\int \sin 4y \cos 5y \, dy = -\frac{\cos 9y}{18}+\frac{\cos y}{2}+C}$$
