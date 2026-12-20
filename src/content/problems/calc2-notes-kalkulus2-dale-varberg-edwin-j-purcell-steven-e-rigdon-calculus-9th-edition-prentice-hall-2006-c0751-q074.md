---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q074"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 13
question_label: "14.5 Exercise 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q074.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

Find the mass of the triangle with vertices $(a, 0, 0)$, $(0, a, 0)$, and $(0, 0, a)$ if its density $\delta$ satisfies $\delta(x, y, z) = kx^2$.

## Hint

The triangle lies in $x + y + z = a$, so $dS = \sqrt{3}\,dx\,dy$ over $x, y \ge 0$, $x + y \le a$.

## Solution

The triangle lies in the plane $x + y + z = a$, whose normal is $(1, 1, 1)$, so $dS = \sqrt{3}\,dx\,dy$ with $0 \le x \le a$, $0 \le y \le a - x$. Then
$$m = \sqrt{3}\int_0^a\int_0^{a-x} kx^2\,dy\,dx = k\sqrt{3}\int_0^a x^2(a - x)\,dx = k\sqrt{3}\left(\frac{a^4}{3} - \frac{a^4}{4}\right) = \boxed{\frac{k\sqrt{3}\,a^4}{12}}.
