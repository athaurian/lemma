---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q353"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 53
question_label: "7.5 Exercise 53"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q353.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

As a model for the production of trypsin from trypsinogen in digestion, biochemists have proposed the model

$$\frac{dy}{dt} = k(A-y)(B+y)$$

where $k>0$, $A$ is the initial amount of trypsinogen, and $B$ is the original amount of trypsin. Solve this differential equation.

## Hint

Separate and use $\frac{1}{(A-y)(B+y)} = \frac{1}{A+B}\left(\frac{1}{A-y}+\frac{1}{B+y}\right)$, with $y(0)=0$.

## Solution

Separate the variables:

$$\frac{dy}{(A-y)(B+y)} = k\,dt.$$

Since $\frac{1}{(A-y)(B+y)} = \frac{1}{A+B}\left(\frac{1}{A-y} + \frac{1}{B+y}\right)$,

$$\frac{1}{A+B}\left(-\ln|A-y| + \ln|B+y|\right) = kt + C.$$

Hence

$$\ln\frac{B+y}{A-y} = (A+B)kt + C', \qquad \frac{B+y}{A-y} = Ce^{(A+B)kt}.$$

At $t=0$ no trypsin has been formed yet, so $y(0)=0$ and $C = \frac{B}{A}$:

$$\frac{B+y}{A-y} = \frac{B}{A}e^{(A+B)kt} = R.$$

Solving for $y$:

$$y = \frac{AR-B}{1+R},$$

and since $R\to\infty$, $y \to A$ as $t\to\infty$ (all the trypsinogen is eventually converted).

$$\boxed{\frac{B+y}{A-y} = \frac{B}{A}e^{(A+B)kt}, \qquad y = \frac{AR-B}{1+R} \text{ with } R = \frac{B}{A}e^{(A+B)kt}}$$
