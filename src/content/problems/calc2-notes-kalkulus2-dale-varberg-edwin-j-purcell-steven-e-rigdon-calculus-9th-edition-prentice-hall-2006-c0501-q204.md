---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q204"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 58
question_label: "Sample Test 58"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q204.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

Obtain an expression for the error term $R_4(x)$ in Problem 57, and find a bound for it if $x = 1.2$.

## Hint

Use Taylor's formula with remainder, $R_4(x) = \frac{f^{(5)}(\xi)}{5!}(x-1)^5$, with $\xi$ between $1$ and $x$.

## Solution

By Taylor's formula with remainder, for some $\xi$ between $1$ and $x$,
$$R_4(x) = \frac{f^{(5)}(\xi)}{5!}(x-1)^5.$$
Since $f^{(5)}(x) = -120(x+1)^{-6}$,
$$R_4(x) = -\frac{120(\xi+1)^{-6}}{120}(x-1)^5 = -\frac{(x-1)^5}{(\xi+1)^6}.$$
For $x = 1.2$, we have $x - 1 = 0.2$ and $1 \le \xi \le 1.2$, so $(\xi+1)^6 \ge 2^6 = 64$. Hence
$$|R_4(1.2)| \le \frac{(0.2)^5}{2^6} = \frac{0.00032}{64} = 0.000005 = 5 \times 10^{-6}.$$
The actual error is smaller: $P_4(1.2) = 0.45455$ and $f(1.2) = \frac{1}{2.2} \approx 0.45454545$, a difference of about $4.5 \times 10^{-6}$.
