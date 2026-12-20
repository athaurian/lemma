---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q089"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 49
question_label: "9.9 Exercise 49"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q089.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

Note that the fourth-order Maclaurin polynomial for $\sin x$ is really of third degree since the coefficient of $x^4$ is 0. Thus,

$$\sin x = x-\frac{x^3}{3!}+R_4(x).$$

Show that if $0 \le x \le 0.5$, $|R_4(x)| \le 0.0002605$. Use this result to approximate $\int_0^{0.5}\sin x\,dx$ and give a bound for the error.

## Hint

$R_4(x)=\frac{\cos\xi}{5!}x^5$ with $0<\xi<x$, and $|\cos\xi|\le 1$, $x^5\le(0.5)^5$. Integrate the remainder to bound the error of the integral.

## Solution

By Taylor's formula, $R_4(x)=\frac{\sin^{(5)}(\xi)}{5!}x^5=\frac{\cos\xi}{120}x^5$ with $0<\xi<x$. For $0\le x\le 0.5$,

$$|R_4(x)|\le\frac{(0.5)^5}{120}=\frac{0.03125}{120}=0.00026042\le 0.0002605.$$

Integrating,

$$\int_0^{0.5}\sin x\,dx=\int_0^{0.5}\left(x-\frac{x^3}{6}\right)dx+\int_0^{0.5}R_4(x)\,dx\approx\left[\frac{x^2}{2}-\frac{x^4}{24}\right]_0^{0.5}=0.125-\frac{0.0625}{24}=0.12239583.$$

The error is at most

$$\int_0^{0.5}|R_4(x)|\,dx\le 0.0002605\cdot 0.5=0.00013025.$$

(The exact value is $1-\cos 0.5=0.12241744$, well inside the bound.)
