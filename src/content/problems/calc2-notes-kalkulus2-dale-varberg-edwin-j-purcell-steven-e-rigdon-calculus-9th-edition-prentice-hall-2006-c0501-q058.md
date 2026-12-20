---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q058"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 18
question_label: "9.9 Exercise 18"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q058.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

Find the Maclaurin polynomial of order $n$ ($n$ odd) for $\sin x$. Then use it with $n=5$ to approximate each of the following. (This example should convince you that the Maclaurin approximation can be exceedingly poor if $x$ is far from zero.) Compare your answers with those given by your calculator. What conclusion do you draw?

(a) $\sin(0.1)$ (b) $\sin(0.5)$ (c) $\sin(1)$ (d) $\sin(10)$

## Hint

For odd $n=2m+1$, $P_n(x)=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots+(-1)^m\frac{x^{2m+1}}{(2m+1)!}$, so $P_5(x)=x-\frac{x^3}{6}+\frac{x^5}{120}$.

## Solution

For $n=2m+1$,

$$P_n(x)=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots+(-1)^m\frac{x^{2m+1}}{(2m+1)!}.$$

With $n=5$, $P_5(x)=x-\frac{x^3}{6}+\frac{x^5}{120}$:

| $x$ | $P_5(x)$ | $\sin x$ |
| --- | --- | --- |
| $0.1$ | $0.09983342$ | $0.09983342$ |
| $0.5$ | $0.47942708$ | $0.47942554$ |
| $1$ | $0.84166667$ | $0.84147098$ |
| $10$ | $676.66667$ | $-0.54402111$ |

The approximation is excellent for small $x$ and hopeless for $x=10$. The conclusion is that a Maclaurin polynomial should only be used near the base point $0$: the error grows like the next omitted power of $x$, and $\sin(10)$ is not close to $P_5(10)$.
