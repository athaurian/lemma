---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q412"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 12
question_label: "7.6 Exercise 12"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q412.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-12, evaluate the given integral.

$$\int_0^{2\pi} |\sin 2x|\,dx$$

## Hint

Use the period of $|\sin 2x|$ and compute one period.

## Solution

The function $|\sin 2x|$ has period $\pi/2$. On one period,

$$\int_0^{\pi/2} \sin 2x\,dx = \left[-\frac{\cos 2x}{2}\right]_0^{\pi/2} = \frac{1}{2} + \frac{1}{2} = 1.$$

The interval $[0,2\pi]$ contains four periods, so

$$\int_0^{2\pi} |\sin 2x|\,dx = 4\cdot 1 = \boxed{4}$$
