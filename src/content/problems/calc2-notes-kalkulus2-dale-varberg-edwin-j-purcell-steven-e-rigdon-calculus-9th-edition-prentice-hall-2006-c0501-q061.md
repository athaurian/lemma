---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q061"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 21
question_label: "9.9 Exercise 21"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q061.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-28, plot on the same axes the given function along with the Maclaurin polynomials of orders 1, 2, 3, and 4.

$$\sin x^2$$

## Hint

Substitute $x^2$ into the series for $\sin u$.

## Solution

The Maclaurin series begins

$$\sin x^2 = x^2 - \frac{x^6}{6} + \cdots$$

so the four polynomials are

$$P_1(x)=0,\quad P_2(x)=P_3(x)=P_4(x)=x^2.$$

Plotted on the same axes: $P_1=0$ is the horizontal tangent at the origin, and $P_2$, $P_3$, $P_4$ all equal $x^2$ because the next nonzero term is $x^6$. The parabola hugs the graph near $0$, and the function oscillates between $-1$ and $1$ as $|x|$ grows.
