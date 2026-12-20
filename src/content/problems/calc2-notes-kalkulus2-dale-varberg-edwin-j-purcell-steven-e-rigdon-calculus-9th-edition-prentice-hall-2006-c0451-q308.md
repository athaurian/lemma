---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q308"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 32
question_label: "9.3 Exercise 32"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q308.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the series given in Problems 27-32, determine how large $n$ must be so that using the $n$th partial sum to approximate the series gives an error of no more than $0.0002$.

32. $\sum_{k=1}^{\infty}\dfrac{1}{k(k+1)}$

## Hint

The tail telescopes exactly: $E_n = 1/(n+1)$.

## Solution

The series telescopes, so the error has the exact value

$$E_n = \sum_{k=n+1}^{\infty}\left(\frac{1}{k}-\frac{1}{k+1}\right) = \frac{1}{n+1}.$$

We need $\dfrac{1}{n+1} \le 0.0002$, i.e. $n+1 \ge 5000$, so $n \ge 4999$. (The cruder integral bound $\ln\frac{n+1}{n} \le 0.0002$ gives $n \ge 5000$.)
