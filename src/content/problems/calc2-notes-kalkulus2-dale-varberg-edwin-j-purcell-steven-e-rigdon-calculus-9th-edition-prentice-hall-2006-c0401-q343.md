---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q343"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 43
question_label: "7.5 Exercise 43"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q343.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 41-44, solve the logistic differential equation representing population growth with the given initial condition. Then use the solution to predict the population size at time $t = 3$.*

$$y' = 0.0003y(8000-y), \quad y(0) = 1000$$

## Hint

Logistic with $L=8000$, $k=0.0003$: write $\frac{y}{8000-y}=Ke^{2.4t}$ and use $y(0)=1000$.

## Solution

Here $L=8000$ and $k=0.0003$, so $kL=2.4$. Separating and integrating as in the logistic formula:

$$\frac{y}{8000-y} = Ke^{2.4t}, \qquad K = \frac{1000}{7000} = \frac{1}{7},$$

$$y = \frac{8000}{1+7e^{-2.4t}}.$$

At $t=3$:

$$y(3) = \frac{8000}{1+7e^{-7.2}} \approx 7958.40856.$$

$$\boxed{y(t) = \frac{8000}{1+7e^{-2.4t}}, \qquad y(3) \approx 7958.4}$$
