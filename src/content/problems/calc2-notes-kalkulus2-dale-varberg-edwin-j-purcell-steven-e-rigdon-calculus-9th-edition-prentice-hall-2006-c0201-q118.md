---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q118"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 25
question_label: "3.9 Exercise 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q118.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 218)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The rate of change of volume $V$ of a melting snowball is proportional to the surface area $S$ of the ball; that is, $dV/dt = -kS$, where $k$ is a positive constant. If the radius of the ball at $t = 0$ is $r = 2$ and at $t = 10$ is $r = 0.5$, show that $r = -\frac{3}{20}t + 2$.

## Hint

Use $V = \frac43\pi r^3$ and $S = 4\pi r^2$, so $dV/dt = 4\pi r^2\,dr/dt$.

## Solution

For a sphere, $V = \frac43\pi r^3$ and $S = 4\pi r^2$, so
$$\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}.$$
The law $dV/dt = -kS$ becomes
$$4\pi r^2\frac{dr}{dt} = -k\cdot 4\pi r^2 \quad\Longrightarrow\quad \frac{dr}{dt} = -k,$$
so $r = 2 - kt$. The condition $r(10) = 0.5$ gives $2 - 10k = 0.5$, hence $k = \frac{3}{20}$ and
$$\boxed{r = -\frac{3}{20}t + 2}.$$
