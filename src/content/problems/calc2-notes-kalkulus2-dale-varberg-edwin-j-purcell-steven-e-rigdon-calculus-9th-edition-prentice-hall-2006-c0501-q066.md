---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q066"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 26
question_label: "9.9 Exercise 26"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q066.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-28, plot on the same axes the given function along with the Maclaurin polynomials of orders 1, 2, 3, and 4.

$$\sin(\ln(1+x))$$

## Hint

Substitute $u=\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\frac{x^4}{4}+\cdots$ into $\sin u=u-\frac{u^3}{6}+\cdots$.

## Solution

The Maclaurin series begins

$$\sin(\ln(1+x)) = x - \frac{x^2}{2} + \frac{x^3}{6} + \cdots$$

so the four polynomials are

$$P_1(x)=x,\quad P_2(x)=x-\frac{x^2}{2},\quad P_3(x)=P_4(x)=x-\frac{x^2}{2}+\frac{x^3}{6}.$$

Plotted on the same axes: the tangent line $y=x$ is followed by the quadratic and then the cubic, which is also the fourth-order polynomial because the $x^4$ coefficient is $0$. The function is only defined for $x>-1$ and oscillates as $x\to\infty$ slowly, while the polynomials eventually deviate from it.
