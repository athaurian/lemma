---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q352"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 52
question_label: "7.5 Exercise 52"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q352.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The differential equation

$$\frac{dy}{dt} = k(y-m)(M-y)$$

with $k>0$ and $0 \le m < y_0 < M$ is used to model some growth problems. Solve the equation and find $\lim_{t\to\infty} y$.

## Hint

Separate and use $\frac{1}{(y-m)(M-y)} = \frac{1}{M-m}\left(\frac{1}{y-m}+\frac{1}{M-y}\right)$.

## Solution

Separate the variables:

$$\frac{dy}{(y-m)(M-y)} = k\,dt.$$

Since $\frac{1}{(y-m)(M-y)} = \frac{1}{M-m}\left(\frac{1}{y-m} + \frac{1}{M-y}\right)$,

$$\frac{1}{M-m}\left(\ln|y-m| - \ln|M-y|\right) = kt + C.$$

With $y(0) = y_0$ and $m < y_0 < M$:

$$\ln\frac{y-m}{M-y} = (M-m)kt + \ln\frac{y_0-m}{M-y_0}.$$

Exponentiating and writing $R = \frac{y_0-m}{M-y_0}e^{(M-m)kt}$:

$$\frac{y-m}{M-y} = R \;\Rightarrow\; y = \frac{RM+m}{1+R}.$$

Since $R \to \infty$ as $t\to\infty$,

$$\lim_{t\to\infty} y = M.$$

$$\boxed{y(t) = \frac{RM+m}{1+R}, \quad R = \frac{y_0-m}{M-y_0}e^{(M-m)kt}; \qquad \lim_{t\to\infty} y = M}$$
