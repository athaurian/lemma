---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q214"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 20
question_label: "15.2 Exercise 20"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q214.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

Solve each differential equation by variation of parameters.

Solve by variation of parameters: $y'' + y = \cot x$

## Hint

Fundamental solutions are $\cos x$ and $\sin x$, with $W = 1$. Use $\int\cos^2 x/\sin x\,dx = \ln|\tan(x/2)| + \cos x$.

## Solution

The homogeneous solutions are $u_1 = \cos x$, $u_2 = \sin x$, with $W = 1$. Then
$$v_1 = -\int \sin x\cot x\,dx = -\int\cos x\,dx = -\sin x,$$
$$v_2 = \int \cos x\cot x\,dx = \int\frac{\cos^2 x}{\sin x}dx = \ln\left|\tan\frac{x}{2}\right| + \cos x.$$
So $y_p = -\sin x\cos x + \sin x\ln|\tan(x/2)| + \sin x\cos x = \sin x\ln|\tan(x/2)|$, and
$$y = C_1\cos x + C_2\sin x + \sin x\ln\left|\tan\frac{x}{2}\right|.$$
