---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q196"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 50
question_label: "Sample Test 50"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q196.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

How many terms do we have to take in the convergent series
$$1 - \frac{1}{\sqrt{2}} + \frac{1}{\sqrt{3}} - \frac{1}{\sqrt{4}} + \frac{1}{\sqrt{5}} - \frac{1}{\sqrt{6}} + \cdots$$
to be sure that we have approximated its sum to within $0.001$?

## Hint

For an alternating series with decreasing terms $b_n \to 0$, the error after $n$ terms is at most $b_{n+1}$.

## Solution

This is an alternating series with $b_n = \frac{1}{\sqrt{n}}$, which decreases to $0$. By the alternating series error estimate, the error after taking $n$ terms is at most the first omitted term:
$$|S - S_n| \le b_{n+1} = \frac{1}{\sqrt{n+1}}.$$
We need $\frac{1}{\sqrt{n+1}} \le 0.001$, that is, $\sqrt{n+1} \ge 1000$, or $n+1 \ge 10^6$. Hence
$$n \ge 999999.$$
Taking $n = 999999$ terms is enough (about one million terms).
