---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q227"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 50
question_label: "Sample Test 50"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q227.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 221)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Newton's Method to solve $3x - \cos 2x = 0$ accurate to six decimal places. Use $x_1 = 0.5$.

## Hint

With $f(x) = 3x - \cos 2x$, $f'(x) = 3 + 2\sin 2x$; iterate $x_{n+1} = x_n - f(x_n)/f'(x_n)$.

## Solution

Let $f(x) = 3x - \cos 2x$, so $f'(x) = 3 + 2\sin 2x$ and
$$x_{n+1} = x_n - \frac{3x_n - \cos 2x_n}{3 + 2\sin 2x_n}.$$
Starting with $x_1 = 0.5$:
$$x_2 \approx 0.29505,\quad x_3 \approx 0.28179,\quad x_4 \approx 0.281785,\quad x_5 \approx 0.281785.$$
Hence
$$\boxed{x \approx 0.281785}$$
to six decimal places.
