---
id: "calc2-uts-2026-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Kalkulus 2 (Semester Genap 2025/2026)"
paper_slug: "calc2-uts-2026"
question_number: 5
question_label: "5"
points: 10
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uts-2026-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UTS)/CamScanner 07-07-2026 23.09.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Andaikan $a_{n+3} = a_n$ dan misalkan $S(x) = \sum_{n=0}^{\infty} a_n x^n$. Perlihatkan bahwa deret ini konvergen untuk $|x| < 1$ dan berikan rumus untuk $S(x)$.

## Hint

The relation $a_{n+3} = a_n$ makes $(a_n)$ periodic with period $3$, so it is bounded. Compare $\sum a_n x^n$ with a geometric series, then split the sum into the three residue classes of $n$ modulo $3$.

## Solution

**Convergence.** The relation $a_{n+3} = a_n$ means that $a_n$ depends only on $n \bmod 3$. Let
$$M = \max\{|a_0|, |a_1|, |a_2|\}.$$
Then $|a_n| \le M$ for every $n$, so
$$|a_n x^n| \le M|x|^n.$$
For $|x| < 1$ the geometric series $\sum_{n=0}^{\infty} M|x|^n = \dfrac{M}{1-|x|}$ converges, so by the comparison test $\sum_{n=0}^{\infty} a_n x^n$ converges absolutely for $|x| < 1$.

**Formula.** Group the terms by $n \bmod 3$:
$$
S(x) = \sum_{k=0}^{\infty} a_{3k}x^{3k} + \sum_{k=0}^{\infty} a_{3k+1}x^{3k+1} + \sum_{k=0}^{\infty} a_{3k+2}x^{3k+2}.
$$
Using $a_{3k} = a_0$, $a_{3k+1} = a_1$ and $a_{3k+2} = a_2$,
$$
S(x) = a_0\sum_{k=0}^{\infty}(x^3)^k + a_1x\sum_{k=0}^{\infty}(x^3)^k + a_2x^2\sum_{k=0}^{\infty}(x^3)^k.
$$
Because $|x| < 1$ implies $|x^3| < 1$, each geometric series equals $\dfrac{1}{1-x^3}$. Hence
$$
S(x) = \boxed{\frac{a_0 + a_1x + a_2x^2}{1-x^3}}, \qquad |x| < 1.
$$
