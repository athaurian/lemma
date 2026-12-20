---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q344"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 44
question_label: "7.5 Exercise 44"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q344.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 41-44, solve the logistic differential equation representing population growth with the given initial condition. Then use the solution to predict the population size at time $t = 3$.*

$$y' = 0.001y(4000-y), \quad y(0) = 100$$

## Hint

Logistic with $L=4000$, $k=0.001$: write $\frac{y}{4000-y}=Ke^{4t}$ and use $y(0)=100$.

## Solution

Here $L=4000$ and $k=0.001$, so $kL=4$. Separating and integrating:

$$\frac{y}{4000-y} = Ke^{4t}, \qquad K = \frac{100}{3900} = \frac{1}{39},$$

$$y = \frac{4000}{1+39e^{-4t}}.$$

At $t=3$:

$$y(3) = \frac{4000}{1+39e^{-12}} \approx 3999.04173.$$

$$\boxed{y(t) = \frac{4000}{1+39e^{-4t}}, \qquad y(3) \approx 3999.0}$$
