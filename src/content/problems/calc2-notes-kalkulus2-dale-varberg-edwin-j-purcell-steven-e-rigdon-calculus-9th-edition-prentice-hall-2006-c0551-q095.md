---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q095"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 3
question_label: "10.7 Exercise 3"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q095.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 559)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-10, sketch the graph of the given equation and find the area of the region bounded by it.

3. $r = 2 + \cos\theta$

## Hint

The curve is a limaçon traced once over $0 \le \theta \le 2\pi$.

## Solution

The graph is a dimpled limaçon, symmetric about the polar axis, reaching $r = 3$ at $\theta = 0$ and $r = 1$ at $\theta = \pi$. Its area is

$$A = \frac{1}{2}\int_0^{2\pi}(2 + \cos\theta)^2\,d\theta = \frac{1}{2}\int_0^{2\pi}(4 + 4\cos\theta + \cos^2\theta)\,d\theta.$$

Since $\int_0^{2\pi}\cos\theta\,d\theta = 0$ and $\int_0^{2\pi}\cos^2\theta\,d\theta = \pi$,

$$A = \frac{1}{2}(8\pi + \pi) = \frac{9\pi}{2}.$$