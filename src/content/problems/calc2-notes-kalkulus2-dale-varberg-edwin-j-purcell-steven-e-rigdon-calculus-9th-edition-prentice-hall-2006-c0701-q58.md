---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q58"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 25
question_label: "13.5 Exercise 25"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q58.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the moment of inertia of the lamina of Problem 23 about a line tangent to its boundary. Hint: Let the circle be $r=2a\sin\theta$; then the tangent line is the $x$-axis. Formula 113 at the back of the book may help with the integration.

## Hint

With the circle $r=2a\sin\theta$ tangent to the $x$-axis, compute $I_x=k\iint y^2\,dA$ over $0\le\theta\le\pi$, $0\le r\le 2a\sin\theta$.

## Solution

The circle $r=2a\sin\theta$ has radius $a$ and is tangent to the $x$-axis at the origin. $$I_x=k\int_0^{\pi}\int_0^{2a\sin\theta} r^2\sin^2\theta\cdot r\,dr\,d\theta = 4ka^4\int_0^{\pi}\sin^6\theta\,d\theta = 4ka^4\cdot\frac{5\pi}{16} = \boxed{\frac{5\pi k a^4}{4}}$$ This agrees with the Parallel Axis Theorem: $\frac{\pi k a^4}{4}+(\pi k a^2)a^2$.
