---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q294"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 18
question_label: "9.3 Exercise 18"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q294.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-22, use any test developed so far, including any from Section 9.2, to decide about the convergence or divergence of the series. Give a reason for your conclusion.

18. $\sum_{k=1}^{\infty}k\sin\dfrac{1}{k}$

## Hint

Find $\lim_{k\to\infty} k\sin(1/k)$.

## Solution

With $h = 1/k \to 0$,

$$\lim_{k\to\infty}k\sin\frac{1}{k} = \lim_{h\to 0}\frac{\sin h}{h} = 1 \ne 0.$$

By the $n$th-Term Test the series **diverges**.
