---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q226"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps153"
question_number: 8
question_label: "15.3 Exercise 8"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q226.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 794)"
rubric_files: []
has_diagram: false
---

## Problem

In Problem 5, what will be the equation of motion if the weight is given an upward velocity of $1$ foot per second at the moment of release?

## Hint

Keep $y(0) = 1$ downward but set $y'(0) = -1$.

## Solution

With the same equation as Problem 5, $y'' + 0.32y' + 64y = 0$, and conditions $y(0) = 1$, $y'(0) = -1$ (upward), the solution is
$$y = e^{-0.16t}\left(\cos 7.9984t - 0.1050\sin 7.9984t\right),$$
where the sine coefficient is $(y'(0) + 0.16\cdot y(0))/\omega_d = -0.84/7.9984 \approx -0.1050$.
