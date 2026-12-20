---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q044"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.1"
paper_slug: "varberg-calculus-9e-ps01"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 16)"
rubric_files: []
has_diagram: false
---

## Problem

Show that any rational number $p/q$, for which the prime factorization of $q$ consists entirely of 2s and 5s, has a terminating decimal expansion.

## Hint

Write $q = 2^{a}5^{b}$ and multiply numerator and denominator by a power of $10$.

## Solution

Write $q = 2^{a}5^{b}$ with $a, b \geq 0$ and let $m = \max(a,b)$. Then
$$\frac{p}{q} = \frac{p\,2^{m-a}5^{m-b}}{2^{m}5^{m}} = \frac{p\,2^{m-a}5^{m-b}}{10^{m}},$$
an integer divided by $10^{m}$. Dividing by $10^{m}$ shifts the decimal point $m$ places, so the result is a terminating decimal (with at most $m$ decimal places).
