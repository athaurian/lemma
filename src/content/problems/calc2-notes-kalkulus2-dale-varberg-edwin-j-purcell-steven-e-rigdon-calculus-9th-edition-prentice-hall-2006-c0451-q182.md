---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q182"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 17
question_label: "9.1 Exercise 17"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q182.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 462)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-20, an explicit formula for $a_n$ is given. Write the first five terms of $\{a_n\}$, determine whether the sequence converges or diverges, and, if it converges, find $\lim_{n\to\infty} a_n$.

17. $a_n = \dfrac{\ln n}{\sqrt{n}}$

## Hint

Apply l'Hopital's Rule to $\ln x/\sqrt{x}$.

## Solution

The first five terms are

$$0,\ \frac{\ln 2}{\sqrt{2}},\ \frac{\ln 3}{\sqrt{3}},\ \ln 2,\ \frac{\ln 5}{\sqrt{5}}.$$

For $f(x) = \ln x/\sqrt{x}$ on $(0,\infty)$,

$$\lim_{x\to\infty}\frac{\ln x}{x^{1/2}} = \lim_{x\to\infty}\frac{1/x}{\frac{1}{2}x^{-1/2}} = \lim_{x\to\infty}\frac{2}{\sqrt{x}} = 0.$$

The sequence **converges** to $0$.
