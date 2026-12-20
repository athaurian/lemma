---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q366"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 43
question_label: "9.4 Exercise 43"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q366.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

43. Test for convergence or divergence. In some cases, a clever manipulation using the properties of logarithms will simplify the problem.

(a) $\displaystyle\sum_{n=1}^{\infty} \ln\left(1+\frac{1}{n}\right)$  (b) $\displaystyle\sum_{n=1}^{\infty} \ln\left[\frac{(n+1)^{2}}{n(n+2)}\right]$  (c) $\displaystyle\sum_{n=2}^{\infty} \frac{1}{(\ln n)^{\ln n}}$  (d) $\displaystyle\sum_{n=3}^{\infty} \frac{1}{[\ln(\ln n)]^{\ln n}}$  (e) $\displaystyle\sum_{n=2}^{\infty} \frac{1}{(\ln n)^{4}}$  (f) $\displaystyle\sum_{n=1}^{\infty} \left[\frac{\ln n}{n}\right]^{2}$

## Hint

Use $\ln\frac{k+1}{k} = \ln(k+1)-\ln k$ for (a) and (b), and $u^{\ln n} = n^{\ln u}$ for (c) and (d).

## Solution

**(a)** $\ln\left(1+\frac{1}{n}\right) = \ln(n+1)-\ln n$, so the partial sums telescope:

$$S_N = \ln(N+1) - \ln 1 = \ln(N+1) \longrightarrow \infty.$$

The series diverges.

**(b)** The partial product telescopes as well:

$$\prod_{n=1}^{N}\frac{(n+1)^{2}}{n(n+2)} = \frac{(2\cdot 3\cdots (N+1))^{2}}{(1\cdot 2\cdots N)(3\cdot 4\cdots (N+2))} = \frac{2(N+1)}{N+2}.$$

So $S_N = \ln\frac{2(N+1)}{N+2} \to \ln 2$, and the series converges to $\ln 2$.

**(c)** Write $(\ln n)^{\ln n} = \left(e^{\ln\ln n}\right)^{\ln n} = n^{\ln\ln n}$. For $n$ large, $\ln\ln n \ge 2$, hence $n^{\ln\ln n} \ge n^{2}$ and

$$\frac{1}{(\ln n)^{\ln n}} \le \frac{1}{n^{2}}.$$

The series converges by comparison with $\sum \frac{1}{n^{2}}$.

**(d)** Similarly, $[\ln(\ln n)]^{\ln n} = n^{\ln\ln\ln n}$. For $n$ large, $\ln\ln\ln n \ge 2$, so the term is at most $\frac{1}{n^{2}}$ and the series converges.

**(e)** $\ln n \le n$ for every $n$, so $(\ln n)^{4} \le n^{4}$, and for $n$ large $(\ln n)^4 \le n$, hence

$$\frac{1}{(\ln n)^{4}} \ge \frac{1}{n}.$$

The harmonic series diverges, so this series diverges by comparison.

**(f)** For $n$ large, $(\ln n)^{2} \le n$, hence

$$\left[\frac{\ln n}{n}\right]^{2} = \frac{(\ln n)^{2}}{n^{2}} \le \frac{1}{n^{3/2}}.$$

The series converges by comparison with $\sum \frac{1}{n^{3/2}}$.
