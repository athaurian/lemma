---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q219"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 54
question_label: "9.1 Exercise 54"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q219.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

54. $\lim_{n\to\infty}\left(1+\dfrac{1}{n}\right)^n$

## Hint

Substitute $x = 1/n$ and use $\lim_{x\to 0^+}(1+x)^{1/x} = e$.

## Solution

The lead-in lets us set $x = 1/n \to 0^+$:

$$\left(1+\frac{1}{n}\right)^n = (1+x)^{1/x}.$$

Taking logarithms, $\dfrac{\ln(1+x)}{x} \to 1$ by l'Hopital's Rule (derivative $1/(1+x)$ at $0$ is $1$). Hence

$$\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n = e^1 = e.$$
