---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q068"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 28
question_label: "9.9 Exercise 28"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q068.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-28, plot on the same axes the given function along with the Maclaurin polynomials of orders 1, 2, 3, and 4.

$$\frac{1}{1+x^2}$$

## Hint

This is a geometric series with ratio $-x^2$.

## Solution

The Maclaurin series begins

$$\frac{1}{1+x^2} = 1 - x^2 + x^4 - \cdots$$

so the four polynomials are

$$P_1(x)=P_2(x)=1-x^2,\quad P_3(x)=P_4(x)=1-x^2+x^4.$$

Plotted on the same axes: there is no linear term, so $P_1=P_2$ and $P_3=P_4$. The polynomials oscillate around the bell-shaped curve, matching it near $0$ and diverging from it for larger $|x|$, since the series converges only for $|x|<1$.
