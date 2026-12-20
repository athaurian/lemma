---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q317"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q317.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
has_diagram: false
---

## Problem

A right circular cylinder of radius $r$ is inscribed in a sphere of radius $2r$. Find a formula for $V(r)$, the volume of the cylinder, in terms of $r$.

## Hint

Relate the cylinder's radius, half its height, and the sphere's radius with the Pythagorean theorem.

## Solution

Let $H$ be the height of the cylinder. The distance from the sphere's center to the center of the cylinder's base circle satisfies

$$r^{2} + \left(\frac{H}{2}\right)^{2} = (2r)^{2} = 4r^{2}$$

so $\frac{H}{2} = \sqrt{3}\,r$ and $H = 2\sqrt{3}\,r$. The volume is

$$V(r) = \pi r^{2} H = 2\sqrt{3}\,\pi r^{3}$$

for $r > 0$.
