---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q054"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 54
question_label: "12.6 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q054.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

18. The temperature of a metal plate at $(x,y)$ is $e^{-x-3y}$ degrees. A bug is walking northeast at a rate of $\sqrt{8}$ feet per minute (i.e., $dx/dt=dy/dt=2$). From the bug's point of view, how is the temperature changing with time as it crosses the origin?

## Hint

The bug's position is $(x(t),y(t))$ with $dx/dt=dy/dt=2$, so $dT/dt=T_{x}\,dx/dt+T_{y}\,dy/dt$.

## Solution

With $T=e^{-x-3y}$,
$$\frac{dT}{dt}=-e^{-x-3y}\frac{dx}{dt}-3e^{-x-3y}\frac{dy}{dt}.$$
Since $dx/dt=dy/dt=2$,
$$\frac{dT}{dt}=2\left(-e^{-x-3y}\right)+2\left(-3e^{-x-3y}\right)=-8e^{-x-3y}.$$
At the origin, $dT/dt=-8$ degrees per minute, so from the bug's point of view the temperature is decreasing at 8 degrees per minute.