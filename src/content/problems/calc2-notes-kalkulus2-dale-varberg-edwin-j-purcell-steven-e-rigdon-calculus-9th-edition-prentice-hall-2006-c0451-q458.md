---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q458"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 35
question_label: "9.6 Exercise 35"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 492)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the convergence set for each series.

(a) $\sum_{n=1}^{\infty} \frac{(3x+1)^n}{n\cdot 2^n}$ $\qquad$ (b) $\sum_{n=1}^{\infty} (-1)^n \frac{(2x-3)^n}{4^n\sqrt{n}}$

## Hint

Substitute to reduce each series to one of the standard forms, then test the endpoints.

## Solution

(a) Put $t = 3x+1$. The series $\sum \frac{t^n}{n\,2^n}$ has ratio limit $|t|/2$, so it converges for $|t| < 2$, that is $|3x+1| < 2$, or $-1 < x < \frac13$. Endpoints: at $3x+1 = 2$ ($x = \frac13$) it is $\sum \frac1n$, divergent. At $3x+1 = -2$ ($x = -1$) it is $\sum \frac{(-1)^n}{n}$, convergent. The convergence set is $\left[-1, \frac13\right)$.

(b) Put $t = 2x-3$. The series $\sum (-1)^n \frac{t^n}{4^n\sqrt n}$ has ratio limit $|t|/4$, so it converges for $|t| < 4$, that is $|2x-3| < 4$, or $-\frac12 < x < \frac72$. Endpoints: at $t = 4$ ($x = \frac72$) it is $\sum \frac{(-1)^n}{\sqrt n}$, convergent. At $t = -4$ ($x = -\frac12$) it is $\sum \frac{(-1)^n(-1)^n}{\sqrt n} = \sum \frac{1}{\sqrt n}$, divergent. The convergence set is $\left(-\frac12, \frac72\right]$.
