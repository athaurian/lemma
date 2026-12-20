---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q928"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 28
question_label: "8.3 Exercise 28"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q928.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If a 1000-pound capsule weighs only 165 pounds on the moon (radius 1080 miles), how much work is done in propelling this capsule out of the moon's gravitational field (see Example 3)?

## Hint

Use $F = k/r^2$ with $F = 165$ at $r = 1080$ to find $k$, then integrate the force from $1080$ miles to infinity.

## Solution

The force on the capsule at distance $r$ from the moon's center is $F = k/r^2$. At the surface $r = 1080$ miles, $F = 165$ pounds, so

$$k = 165 \cdot 1080^2.$$

The work to escape the moon's gravitational field is

$$W = \int_{1080}^{\infty} \frac{k}{r^2}\,dr = \frac{k}{1080} = 165 \cdot 1080 = \boxed{178{,}200 \text{ mile-pounds}}.$$

Converting ($1$ mile $= 5280$ ft),

$$W = 178{,}200 \cdot 5280 \approx 9.41 \times 10^8 \text{ foot-pounds}.$$
