---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q029"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 29
question_label: "9.8 Exercise 29"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q029.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

29. Calculate, accurate to four decimal places,

$$\int_0^1 \cos(x^2) \, dx$$

## Hint

Expand $\cos(x^2)$ as a series, integrate term by term, and bound the error with the alternating series test.

## Solution

Substitute $u = x^2$ in $\cos u = 1 - \frac{u^2}{2!} + \frac{u^4}{4!} - \frac{u^6}{6!} + \cdots$ to get

$$\cos(x^2) = 1 - \frac{x^4}{2} + \frac{x^8}{24} - \frac{x^{12}}{720} + \frac{x^{16}}{40320} - \cdots.$$

Integrating term by term on $[0, 1]$,

$$\int_0^1 \cos(x^2) \, dx = 1 - \frac{1}{10} + \frac{1}{216} - \frac{1}{9360} + \frac{1}{685440} - \cdots.$$

This is an alternating series whose terms decrease in absolute value, so the error after stopping is at most the first omitted term. The partial sum through $\frac{1}{685440}$ is

$$1 - 0.1 + 0.00462963 - 0.00010684 + 0.00000146 = 0.90452425,$$

and the first omitted term is $\frac{1}{3628800 \cdot 21} < 2 \times 10^{-8}$. Therefore

$$\int_0^1 \cos(x^2) \, dx \approx 0.9045$$

to four decimal places.
