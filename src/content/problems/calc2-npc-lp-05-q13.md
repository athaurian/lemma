---
id: "calc2-npc-lp-05-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 5 - Alternating Series, Power Series, Taylor dan Maclaurin"
paper_slug: "calc2-npc-lp-05"
question_number: 13
question_label: "A13"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP05 - Alternating Series, Power Series, Taylor dan Maclaurin.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Printed lower limit is n=0, but the term at n=0 has denominator 0. The statement is kept verbatim and the series is evaluated from n=1."

---

## Problem

Selidikilah kekonvergenan deret berikut ini.

$$\sum_{n=0}^{\infty} \frac{(-1)^{n}}{n^{4}+n^{3}}$$

## Hint

The $n=0$ term is undefined, so start at $n=1$. For $n \ge 1$ apply the alternating series test with $b_n = \frac{1}{n^4+n^3}$, and compare the absolute series with $\sum \frac{1}{n^3}$.

## Solution

The term printed for $n=0$ is $\frac{(-1)^0}{0^4+0^3}$, which is undefined, so the series is understood from $n=1$ onward.

For $n \ge 1$, set $b_n = \frac{1}{n^4+n^3}$. Then $b_n > 0$, $b_n \to 0$, and $b_{n+1} < b_n$ because $n^4+n^3$ is strictly increasing. By the alternating series test, the series converges.

It even converges absolutely, since

$$\frac{1}{n^{4}+n^{3}} \le \frac{1}{n^{3}}$$

and $\sum \frac{1}{n^3}$ is a convergent $p$-series with $p = 3 > 1$.

Therefore the series converges absolutely.
