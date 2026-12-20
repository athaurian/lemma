---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q099"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 59
question_label: "9.9 Exercise 59"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q099.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

Calculate $\sin 43^\circ=\sin(43\pi/180)$ by using the Taylor polynomial of order 3 based at $\pi/4$ for $\sin x$. Then obtain a good bound for the error made. See Example 6.

## Hint

Use the polynomial from Exercise 10, $P_3(x)=\frac{\sqrt{2}}{2}\left(1+h-\frac{h^2}{2}-\frac{h^3}{6}\right)$ with $h=x-\frac{\pi}{4}$, at $x=43\pi/180$.

## Solution

Since $43^\circ=43\pi/180$ and $\pi/4=45\pi/180$,

$$h=\frac{43\pi}{180}-\frac{\pi}{4}=-\frac{\pi}{90}\approx -0.0349066.$$

With $P_3(x)=\frac{\sqrt{2}}{2}\left(1+h-\frac{h^2}{2}-\frac{h^3}{6}\right)$,

$$P_3\approx 0.7071068\left(1-0.0349066-0.0006092+0.0000071\right)=0.7071068\cdot 0.9644913\approx 0.681998.$$

The error is $R_3(x)=\frac{\sin^{(4)}(\xi)}{4!}h^4=\frac{\sin\xi}{24}h^4$ with $\xi$ between $\frac{\pi}{4}$ and $\frac{43\pi}{180}$. Since $|\sin\xi|\le 1$,

$$|R_3|\le\frac{(\pi/90)^4}{24}\approx 6.2\times 10^{-8}.$$

The true value is $\sin 43^\circ=0.681998$, in agreement with the approximation.
