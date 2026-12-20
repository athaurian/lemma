---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q120"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 28
question_label: "10.7 Exercise 28"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q120.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

28. Find the length of the logarithmic spiral $r = e^{\theta/2}$ from $\theta = 0$ to $\theta = 2\pi$.

## Hint

Here $r^2 + r'^2 = e^\theta(1 + 1/4)$.

## Solution

$r = e^{\theta/2}$ and $r' = \frac{1}{2}e^{\theta/2}$, so

$$r^2 + r'^2 = e^\theta\left(1 + \frac14\right) = \frac54 e^\theta.$$

Hence

$$L = \int_0^{2\pi}\frac{\sqrt5}{2}e^{\theta/2}\,d\theta = \sqrt5\left[e^{\theta/2}\right]_0^{2\pi} = \sqrt5\,(e^\pi - 1).$$