---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q378"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 5
question_label: "9.5 Exercise 5"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q378.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 487)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, show that each alternating series converges, and then estimate the error made by using the partial sum $S_9$ as an approximation to the sum $S$ of the series (see Examples 1-3).

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{\ln n}{n}$$

## Hint

Check that the term sizes decrease to zero, then bound the error by the first omitted term.

## Solution

Let $b_n = \frac{\ln n}{n}$. For $f(x) = \frac{\ln x}{x}$,
$$f'(x) = \frac{1-\ln x}{x^2} < 0 \quad \text{for } x > e,$$
so $b_n$ decreases for $n \ge 3$, and $b_n \to 0$. The tail from $n = 3$ passes the Alternating Series Test, so the series converges.

The error estimate for $S_9$ is
$$|S - S_9| \le b_{10} = \boxed{\frac{\ln 10}{10} \approx 0.230}.$$
