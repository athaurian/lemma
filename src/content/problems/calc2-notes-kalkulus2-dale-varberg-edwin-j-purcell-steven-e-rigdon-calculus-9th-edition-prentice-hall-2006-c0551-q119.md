---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q119"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 27
question_label: "10.7 Exercise 27"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q119.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

27. Use the formula of Problem 26 to find the perimeter of the cardioid $r = a(1 + \cos\theta)$.

## Hint

Simplify $r^2 + r'^2$ and use $1 + \cos\theta = 2\cos^2(\theta/2)$.

## Solution

$r = a(1 + \cos\theta)$ and $r' = -a\sin\theta$, so

$$r^2 + r'^2 = a^2\left((1 + \cos\theta)^2 + \sin^2\theta\right) = a^2(2 + 2\cos\theta) = 4a^2\cos^2\frac{\theta}{2}.$$

Thus

$$L = \int_0^{2\pi} 2a\left|\cos\frac{\theta}{2}\right|d\theta = 2a\left(\int_0^\pi \cos\frac{\theta}{2}\,d\theta - \int_\pi^{2\pi}\cos\frac{\theta}{2}\,d\theta\right) = 2a(2 + 2) = 8a.$$