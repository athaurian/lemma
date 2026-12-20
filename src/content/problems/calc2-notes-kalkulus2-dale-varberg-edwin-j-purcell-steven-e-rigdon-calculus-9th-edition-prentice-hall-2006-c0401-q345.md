---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q345"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 45
question_label: "7.5 Exercise 45"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q345.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Solve the logistic differential equation for an arbitrary constant of proportionality $k$, capacity $L$, and initial condition $y(0) = y_0$.

## Hint

Separate $\frac{dy}{y(L-y)} = k\,dt$ and use $\frac{1}{y(L-y)}=\frac{1}{L}\left(\frac{1}{y}+\frac{1}{L-y}\right)$.

## Solution

Separate the variables:

$$\frac{dy}{y(L-y)} = k\,dt.$$

Since $\frac{1}{y(L-y)} = \frac{1}{L}\left(\frac{1}{y}+\frac{1}{L-y}\right)$,

$$\frac{1}{L}\ln\left|\frac{y}{L-y}\right| = kt + C, \qquad \frac{y}{L-y} = Ke^{kLt}.$$

The initial condition $y(0)=y_0$ gives $K=\frac{y_0}{L-y_0}$, hence

$$y = \frac{Ly_0e^{kLt}}{(L-y_0)+y_0e^{kLt}} = \frac{L}{1+\frac{L-y_0}{y_0}e^{-kLt}}.$$

$$\boxed{y(t) = \frac{L}{1+\frac{L-y_0}{y_0}e^{-kLt}}}$$
