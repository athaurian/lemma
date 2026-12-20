---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q083"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 43
question_label: "9.9 Exercise 43"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q083.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

Determine the order $n$ of the Maclaurin polynomial for $e^x$ that is required to approximate $e$ to five decimal places, that is, so that $|R_n(1)| \le 0.000005$ (see Example 4).

## Hint

Use Taylor's formula with $a=0$ and $x=1$, $R_n(1)=\frac{e^{\xi}}{(n+1)!}$ with $0<\xi<1$, and compare with $5\times 10^{-6}$.

## Solution

By Taylor's formula based at $0$, evaluated at $x=1$,

$$R_n(1)=\frac{e^{\xi}}{(n+1)!},\qquad 0<\xi<1.$$

The simple Lagrange bound is $|R_n(1)|\le\frac{e}{(n+1)!}$. Since $\frac{e}{9!}\approx 7.5\times 10^{-6}>5\times 10^{-6}$ while $\frac{e}{10!}\approx 7.5\times 10^{-7}\le 5\times 10^{-6}$, this bound certifies the tolerance for $n\ge 9$.

A sharper estimate uses the tail of the series, $R_n(1)=\sum_{k\ge n+1}\frac{1}{k!}$, so

$$|R_n(1)|\le\frac{1}{(n+1)!}\left(1+\frac{1}{n+2}+\frac{1}{(n+2)^2}+\cdots\right)=\frac{1}{(n+1)!}\cdot\frac{n+2}{n+1}.$$

For $n=8$ this is $\frac{1}{9!}\cdot\frac{10}{9}\approx 3.06\times 10^{-6}\le 5\times 10^{-6}$, while for $n=7$ it is $\frac{1}{8!}\cdot\frac{9}{8}\approx 2.79\times 10^{-5}>5\times 10^{-6}$. Hence the least order satisfying the criterion is $n=8$ (the crude bound certifies $n=9$). With $n=8$, $P_8(1)=2.7182788\ldots$ rounds to $2.71828$, the value of $e$ to five decimal places.
