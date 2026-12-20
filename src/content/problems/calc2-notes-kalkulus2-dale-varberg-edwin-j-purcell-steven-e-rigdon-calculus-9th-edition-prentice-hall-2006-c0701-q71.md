---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q71"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 32
question_label: "13.5 Exercise 32"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q71.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The Parallel Axis Theorem also holds for lines that are perpendicular to a lamina. Use this fact to find the moment of inertia of the rectangular lamina of Problem 24 about an axis perpendicular to the lamina and through a corner.

## Hint

The distance from the center of mass to a corner is $\sqrt{a^2+b^2}/2$, and the moment about the perpendicular axis through the center is $\frac{k}{12}(a^3b+ab^3)$.

## Solution

With $m=kab$ and $I_{CM}=\frac{k}{12}(a^3b+ab^3)=\frac{m}{12}(a^2+b^2)$, the corner axis is at distance $d=\frac{1}{2}\sqrt{a^2+b^2}$ from the center of mass, so $$I = I_{CM}+md^2 = \frac{m(a^2+b^2)}{12}+\frac{m(a^2+b^2)}{4} = \frac{m(a^2+b^2)}{3} = \boxed{\frac{kab(a^2+b^2)}{3}}$$
