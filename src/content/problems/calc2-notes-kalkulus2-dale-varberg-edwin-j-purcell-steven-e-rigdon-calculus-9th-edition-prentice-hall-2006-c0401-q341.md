---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q341"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 41
question_label: "7.5 Exercise 41"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q341.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 41-44, solve the logistic differential equation representing population growth with the given initial condition. Then use the solution to predict the population size at time $t = 3$.*

$$y' = y(1-y), \quad y(0) = 0.5$$

## Hint

Separate the variables: $\frac{dy}{y(1-y)} = dt$, and use $\frac{1}{y(1-y)}=\frac{1}{y}+\frac{1}{1-y}$.

## Solution

The equation is separable:

$$\frac{dy}{y(1-y)} = dt.$$

Since $\frac{1}{y(1-y)} = \frac{1}{y} + \frac{1}{1-y}$, integrating gives

$$\ln|y| - \ln|1-y| = t + C, \qquad \text{i.e.} \qquad \frac{y}{1-y} = Ke^{t}.$$

The initial condition $y(0)=\frac{1}{2}$ gives $K=1$, so

$$y = \frac{e^t}{1+e^t} = \frac{1}{1+e^{-t}}.$$

At $t=3$:

$$y(3) = \frac{1}{1+e^{-3}} \approx 0.9526.$$

$$\boxed{y(t) = \frac{1}{1+e^{-t}}, \qquad y(3) \approx 0.953}$$
