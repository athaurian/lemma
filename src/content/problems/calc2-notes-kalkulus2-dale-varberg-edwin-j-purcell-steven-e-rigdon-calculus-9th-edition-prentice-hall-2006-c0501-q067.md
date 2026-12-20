---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q067"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 27
question_label: "9.9 Exercise 27"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q067.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-28, plot on the same axes the given function along with the Maclaurin polynomials of orders 1, 2, 3, and 4.

$$\frac{\sin x}{2+\sin x}$$

## Hint

Write $u=\sin x$ and expand $\frac{u}{2+u}=\frac{u}{2}\left(1-\frac{u}{2}+\frac{u^2}{4}-\cdots\right)$.

## Solution

The Maclaurin series begins

$$\frac{\sin x}{2+\sin x} = \frac{x}{2} - \frac{x^2}{4} + \frac{x^3}{24} + \frac{x^4}{48} + \cdots$$

so the four polynomials are

$$P_1(x)=\frac{x}{2},\quad P_2(x)=\frac{x}{2}-\frac{x^2}{4},\quad P_3(x)=\frac{x}{2}-\frac{x^2}{4}+\frac{x^3}{24},\quad P_4(x)=\frac{x}{2}-\frac{x^2}{4}+\frac{x^3}{24}+\frac{x^4}{48}.$$

Plotted on the same axes: the polynomials start with the tangent line $y=x/2$ at the origin and add successive corrections. The function stays between $-1$ and $1/3$ for $x\ge 0$ while the polynomials grow without bound.
