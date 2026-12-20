---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q309"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 33
question_label: "9.3 Exercise 33"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

33. For what values of $p$ does $\sum_{n=2}^{\infty}1/[n(\ln n)^p]$ converge? Explain.

## Hint

Use the Integral Test with the substitution $u = \ln x$.

## Solution

For $p > 0$, $f(x) = 1/(x(\ln x)^p)$ is positive and decreasing on $[2, \infty)$, and with $u = \ln x$, $du = dx/x$,

$$\int_2^{\infty}\frac{dx}{x(\ln x)^p} = \int_{\ln 2}^{\infty}\frac{du}{u^p},$$

which converges exactly when $p > 1$ (it diverges for $0 < p \le 1$).

For $p \le 0$, $(\ln n)^{-p} = (\ln n)^{|p|} \ge 1$ for $n \ge 3$, so the terms are at least $1/n$ and the series diverges by comparison with the harmonic series.

Therefore the series **converges if and only if $p > 1$**.
