---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q213"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 19
question_label: "15.2 Exercise 19"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q213.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

Solve each differential equation by variation of parameters.

Solve by variation of parameters: $y'' + y = \csc x\cot x$

## Hint

Fundamental solutions are $\cos x$ and $\sin x$, with $W = 1$.

## Solution

The homogeneous solutions are $u_1 = \cos x$, $u_2 = \sin x$, with $W = 1$. Then
$$v_1 = -\int \sin x\,\csc x\cot x\,dx = -\int\cot x\,dx = -\ln|\sin x|,$$
$$v_2 = \int \cos x\,\csc x\cot x\,dx = \int\frac{\cos^2 x}{\sin^2 x}dx = -\cot x - x.$$
So $y_p = -\cos x\ln|\sin x| - \cos x - x\sin x$. Dropping the homogeneous term $-\cos x$,
$$y = C_1\cos x + C_2\sin x - \cos x\ln|\sin x| - x\sin x.$$
