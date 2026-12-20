---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q202"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 37
question_label: "9.1 Exercise 37"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

37. Assuming that $u_1 = \sqrt{3}$ and $u_{n+1} = \sqrt{3+u_n}$ determine a convergent sequence, find $\lim_{n\to\infty} u_n$ to four decimal places.

## Hint

Iterate numerically, or solve $u = \sqrt{3+u}$ once convergence is known.

## Solution

Computing the iterates from $u_1 = \sqrt{3} \approx 1.7321$:

$$u_2 \approx 2.1753,\quad u_3 \approx 2.2749,\quad u_4 \approx 2.2966,\quad u_5 \approx 2.3015, \ldots$$

Assuming the limit $u$ exists, $u = \sqrt{3+u}$, so $u^2 - u - 3 = 0$ and $u = \frac{1+\sqrt{13}}{2} \approx 2.3028$ (the positive root). To four decimal places, $\lim u_n \approx 2.3028$.
