---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q221"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 56
question_label: "9.1 Exercise 56"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q221.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

56. $\lim_{n\to\infty}\left(1+\dfrac{1}{n^2}\right)^n$

## Hint

Take logarithms and use $\ln(1+h)/h \to 1$ with $h = 1/n^2$.

## Solution

Take logarithms with $h = 1/n^2 \to 0$:

$$\ln\left[\left(1+\frac{1}{n^2}\right)^n\right] = n\ln\left(1+\frac{1}{n^2}\right) = \frac{1}{n}\cdot\frac{\ln(1+h)}{h} \to 0\cdot 1 = 0.$$

Therefore the limit is $e^0 = 1$.
