---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q060"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 20
question_label: "9.9 Exercise 20"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q060.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-28, plot on the same axes the given function along with the Maclaurin polynomials of orders 1, 2, 3, and 4.

$$\sin x$$

## Hint

Only odd powers occur in the Maclaurin series of $\sin x$.

## Solution

The Maclaurin series begins

$$\sin x = x - \frac{x^3}{6} + \cdots$$

so the four polynomials are

$$P_1(x)=P_2(x)=x,\quad P_3(x)=P_4(x)=x-\frac{x^3}{6}.$$

Plotted on the same axes: $P_1=P_2$ is the tangent line $y=x$ at the origin, and $P_3=P_4$ is the cubic that bends back toward the curve. The function oscillates forever while the polynomials diverge from it outside a neighborhood of $0$.
