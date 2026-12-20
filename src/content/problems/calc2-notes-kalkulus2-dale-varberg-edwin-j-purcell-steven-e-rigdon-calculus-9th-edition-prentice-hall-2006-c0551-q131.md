---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q131"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 39
question_label: "10.7 Exercise 39"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q131.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

39. Plot the curve $r = 4\sin(3\theta/2)$, $0 \le \theta \le 4\pi$, and then find its length.

## Hint

Over $0 \le \theta \le 4\pi$ the argument $3\theta/2$ runs over a full $6\pi$, so the curve closes, and $r' = 6\cos(3\theta/2)$.

## Solution

As $\theta$ runs from $0$ to $4\pi$, the angle makes two full turns while $3\theta/2$ makes three full turns, so the curve is a six-lobed flower drawn over two turns and closes at $\theta = 4\pi$.

Length: $r' = 6\cos(3\theta/2)$ and

$$r^2 + r'^2 = 16\sin^2\frac{3\theta}{2} + 36\cos^2\frac{3\theta}{2} = 16 + 20\cos^2\frac{3\theta}{2}.$$

Thus

$$L = \int_0^{4\pi}\sqrt{16 + 20\cos^2\frac{3\theta}{2}}\,d\theta \approx 63.462.$$