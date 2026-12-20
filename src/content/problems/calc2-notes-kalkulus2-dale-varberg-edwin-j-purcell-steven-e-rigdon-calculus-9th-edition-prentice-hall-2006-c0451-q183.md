---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q183"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 18
question_label: "9.1 Exercise 18"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q183.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 462)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-20, an explicit formula for $a_n$ is given. Write the first five terms of $\{a_n\}$, determine whether the sequence converges or diverges, and, if it converges, find $\lim_{n\to\infty} a_n$.

18. $a_n = \dfrac{\ln(1/n)}{\sqrt{2n}}$

## Hint

Use $\ln(1/n) = -\ln n$ and l'Hopital's Rule.

## Solution

Since $\ln(1/n) = -\ln n$, the first five terms are

$$0,\ -\frac{\ln 2}{2},\ -\frac{\ln 3}{\sqrt{6}},\ -\frac{\ln 4}{\sqrt{8}},\ -\frac{\ln 5}{\sqrt{10}}.$$

As in Problem 17, $\ln n/\sqrt{2n} \to 0$ (l'Hopital's Rule on $\ln x/\sqrt{x}$). Hence $a_n \to 0$ and the sequence **converges** to $0$.
