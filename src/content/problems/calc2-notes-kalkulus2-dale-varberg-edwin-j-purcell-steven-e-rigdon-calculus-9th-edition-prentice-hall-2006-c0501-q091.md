---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q091"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 51
question_label: "9.9 Exercise 51"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q091.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

Problem 49 suggests that if $n$ is odd, then the $n$th order Maclaurin polynomial for $\sin x$ is also the $(n+1)$st order polynomial, so the error can be calculated using $R_{n+1}$. Use this result to find how large $n$ must be so that $|R_{n+1}(x)|$ is less than $0.00005$ for all $x$ in the interval $0 \le x \le \pi/2$. (Note, $n$ must be odd.)

## Hint

For odd $n$, $|R_{n+1}(x)|\le\frac{x^{n+2}}{(n+2)!}\le\frac{(\pi/2)^{n+2}}{(n+2)!}$. Check odd values of $n$ until this drops below $5\times 10^{-5}$.

## Solution

For odd $n$ the coefficient of $x^{n+1}$ in the Maclaurin series of $\sin x$ is $0$, so $P_{n+1}=P_n$ and

$$R_{n+1}(x)=\frac{\sin^{(n+2)}(\xi)}{(n+2)!}x^{n+2},\qquad 0<\xi<x.$$

Since $|\sin^{(n+2)}(\xi)|\le 1$ and $x\le\pi/2$,

$$|R_{n+1}(x)|\le\frac{(\pi/2)^{n+2}}{(n+2)!}.$$

For odd $n$:

$$n=5:\ \frac{(\pi/2)^7}{7!}\approx 0.00468,\qquad n=7:\ \frac{(\pi/2)^9}{9!}\approx 1.60\times 10^{-4},\qquad n=9:\ \frac{(\pi/2)^{11}}{11!}\approx 3.60\times 10^{-6}.$$

The bound decreases with $n$, so the least odd order with the bound below $0.00005$ is $n=9$.
