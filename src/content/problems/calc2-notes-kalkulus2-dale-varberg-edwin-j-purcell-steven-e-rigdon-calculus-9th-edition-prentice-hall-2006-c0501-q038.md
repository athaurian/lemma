---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q038"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 38
question_label: "9.8 Exercise 38"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

38. Prove Theorem D as follows: Let

$$f(x) = 1 + \sum_{n=1}^{\infty} \binom{p}{n} x^n$$

(a) Show that the series converges for $|x| < 1$.

(b) Show that $(1 + x)f'(x) = pf(x)$ and $f(0) = 1$.

(c) Solve this differential equation to get $f(x) = (1 + x)^p$.

## Hint

Use the ratio test with $\binom{p}{n+1}/\binom{p}{n} = \frac{p - n}{n + 1}$, then compare coefficients and separate variables in the differential equation.

## Solution

Here $\binom{p}{n} = \frac{p(p - 1)\cdots(p - n + 1)}{n!}$ for $n \ge 1$ and $\binom{p}{0} = 1$.

(a) For $n \ge 1$, the ratio of consecutive terms is

$$\left|\frac{\binom{p}{n+1} x^{n+1}}{\binom{p}{n} x^n}\right| = \left|\frac{p - n}{n + 1}\right| |x| \longrightarrow |x|.$$

By the ratio test the series converges absolutely for $|x| < 1$ (and diverges for $|x| > 1$).

(b) Differentiating term by term inside the interval of convergence,

$$f'(x) = \sum_{n=1}^{\infty} n\binom{p}{n} x^{n-1} = \sum_{n=0}^{\infty} (n + 1)\binom{p}{n+1} x^n.$$

Since $(n + 1)\binom{p}{n+1} = (p - n)\binom{p}{n}$,

$$f'(x) = \sum_{n=0}^{\infty} (p - n)\binom{p}{n} x^n = p\sum_{n=0}^{\infty}\binom{p}{n} x^n - \sum_{n=0}^{\infty} n\binom{p}{n} x^n = p f(x) - x f'(x),$$

where the last sum is $x f'(x)$. Hence $(1 + x)f'(x) = p f(x)$. Also $f(0) = 1$ directly from the definition.

(c) For $|x| < 1$ we can divide by $f(x)$ and by $1 + x$, since $f(x) = (1+x)^p$ is being sought and at this stage $f(x) \neq 0$ near $0$ because $f(0) = 1$.

$$\frac{f'(x)}{f(x)} = \frac{p}{1 + x}.$$

Integrating,

$$\ln f(x) = p \ln(1 + x) + C.$$

The condition $f(0) = 1$ gives $C = 0$, so $f(x) = (1 + x)^p$ for $|x| < 1$. This is Theorem D.
