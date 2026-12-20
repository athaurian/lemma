---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q223"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps153"
question_number: 5
question_label: "15.3 Exercise 5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q223.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 794)"
rubric_files: []
has_diagram: false
---

## Problem

A spring with a spring constant $k$ of $20$ pounds per foot is loaded with a $10$-pound weight and allowed to reach equilibrium. It is then displaced $1$ foot downward and released. If the weight experiences a retarding force in pounds equal to one-tenth the velocity, find the equation of motion.

## Hint

$m = 10/32$ slug and $c = 1/10$. The equation is $\frac{5}{16}y'' + \frac{1}{10}y' + 20y = 0$.

## Solution

Here $m = 10/32 = 5/16$ slug, $c = 1/10$, and $k = 20$, so
$$\frac{5}{16}y'' + \frac{1}{10}y' + 20y = 0, \quad\text{or}\quad y'' + 0.32y' + 64y = 0.$$
Measuring $y$ downward, $y(0) = 1$ and $y'(0) = 0$. The roots are $-0.16 \pm \omega_d i$ with $\omega_d = \sqrt{64 - 0.0256} \approx 7.9984$. Hence
$$y = e^{-0.16t}\left(\cos 7.9984t + 0.0200\sin 7.9984t\right).$$
