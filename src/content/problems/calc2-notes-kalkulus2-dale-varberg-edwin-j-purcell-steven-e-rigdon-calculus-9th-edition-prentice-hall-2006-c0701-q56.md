---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q56"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 23
question_label: "13.5 Exercise 23"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q56.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the moment of inertia and radius of gyration of a homogeneous ($\delta$ a constant) circular lamina of radius $a$ with respect to a diameter.

## Hint

Take the diameter as the $x$-axis and use polar coordinates.

## Solution

With $\delta=k$ and the $x$-axis as the diameter, $$I_x=k\int_0^{2\pi}\int_0^a r^2\sin^2\theta\,r\,dr\,d\theta = k\cdot\frac{a^4}{4}\cdot\pi = \boxed{\frac{\pi k a^4}{4}}$$ Since $m=\pi k a^2$, the radius of gyration is $\sqrt{I_x/m} = \boxed{\frac{a}{2}}$.
