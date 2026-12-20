---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q206"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 41
question_label: "9.1 Exercise 41"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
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

41. Assuming that $u_1 = 0$ and $u_{n+1} = 1.1^{u_n}$ determine a convergent sequence, find $\lim_{n\to\infty} u_n$ to four decimal places.

## Hint

Solve $u = 1.1^u$ numerically.

## Solution

The iterates are

$$u_1 = 0,\quad u_2 = 1,\quad u_3 = 1.1,\quad u_4 = 1.1^{1.1} \approx 1.1105, \ldots$$

Assuming the limit $u$ exists, $u = 1.1^u$. Solving numerically (for example by Newton's method on $1.1^u - u = 0$) gives the root in $(1, 2)$:

$$u \approx 1.1118.$$

To four decimal places, $\lim u_n \approx 1.1118$.
