---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q342"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 42
question_label: "7.5 Exercise 42"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q342.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 41-44, solve the logistic differential equation representing population growth with the given initial condition. Then use the solution to predict the population size at time $t = 3$.*

$$y' = \frac{1}{10}y(12-y), \quad y(0) = 2$$

## Hint

Separate, use partial fractions $\frac{1}{y(12-y)}=\frac{1}{12}\left(\frac{1}{y}+\frac{1}{12-y}\right)$, and apply $y(0)=2$.

## Solution

Separate the variables:

$$\frac{dy}{y(12-y)} = \frac{1}{10}\,dt.$$

Since $\frac{1}{y(12-y)} = \frac{1}{12}\left(\frac{1}{y}+\frac{1}{12-y}\right)$,

$$\frac{1}{12}\ln\left|\frac{y}{12-y}\right| = \frac{t}{10} + C, \qquad \frac{y}{12-y} = Ke^{6t/5}.$$

With $y(0)=2$: $K=\frac{2}{10}=\frac{1}{5}$, so

$$y = \frac{12}{1+5e^{-6t/5}}.$$

At $t=3$:

$$y(3) = \frac{12}{1+5e^{-18/5}} \approx 10.557631.$$

$$\boxed{y(t) = \frac{12}{1+5e^{-6t/5}}, \qquad y(3) \approx 10.558}$$
