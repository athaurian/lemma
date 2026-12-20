---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q065"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 25
question_label: "9.9 Exercise 25"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q065.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-28, plot on the same axes the given function along with the Maclaurin polynomials of orders 1, 2, 3, and 4.

$$\sin e^x$$

## Hint

Compose $e^x=1+v$ with $\sin(1+v)=\sin 1\cos v+\cos 1\sin v$, keeping terms through $v^4$.

## Solution

The Maclaurin series begins

$$\sin e^x = \sin 1 + x\cos 1 + \frac{\cos 1-\sin 1}{2}x^2 - \frac{\sin 1}{2}x^3 - \frac{6\sin 1+5\cos 1}{24}x^4 + \cdots$$

so the four polynomials are

$$P_1(x)=\sin 1 + x\cos 1,\quad P_2(x)=P_1(x)+\frac{\cos 1-\sin 1}{2}x^2,\quad P_3(x)=P_2(x)-\frac{\sin 1}{2}x^3,\quad P_4(x)=P_3(x)-\frac{6\sin 1+5\cos 1}{24}x^4.$$

Plotted on the same axes: $P_1$ is the tangent line at $(0,\sin 1)$, each higher polynomial matches one more derivative of the bounded oscillating function $\sin e^x$, and all of them diverge from it as $|x|$ grows.
