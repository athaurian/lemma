---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q092"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 52
question_label: "9.9 Exercise 52"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q092.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

Problem 50 suggests that if $n$ is even, then the $n$th order Maclaurin polynomial for $\cos x$ is also the $(n+1)$st order polynomial, so the error can be calculated using $R_{n+1}$. Use this result to find how large $n$ must be so that $|R_{n+1}(x)|$ is less than $0.00005$ for all $x$ in the interval $0 \le x \le \pi/2$. (Note, $n$ must be even.)

## Hint

For even $n$, $|R_{n+1}(x)|\le\frac{x^{n+2}}{(n+2)!}\le\frac{(\pi/2)^{n+2}}{(n+2)!}$. Check even values of $n$.

## Solution

For even $n$ the coefficient of $x^{n+1}$ in the Maclaurin series of $\cos x$ is $0$, so $P_{n+1}=P_n$ and

$$R_{n+1}(x)=\frac{\cos^{(n+2)}(\xi)}{(n+2)!}x^{n+2},\qquad 0<\xi<x.$$

Since $|\cos^{(n+2)}(\xi)|\le 1$ and $x\le\pi/2$,

$$|R_{n+1}(x)|\le\frac{(\pi/2)^{n+2}}{(n+2)!}.$$

For even $n$:

$$n=6:\ \frac{(\pi/2)^8}{8!}\approx 9.19\times 10^{-4},\qquad n=8:\ \frac{(\pi/2)^{10}}{10!}\approx 2.52\times 10^{-5}.$$

The bound decreases with $n$, so the least even order with the bound below $0.00005$ is $n=8$.
