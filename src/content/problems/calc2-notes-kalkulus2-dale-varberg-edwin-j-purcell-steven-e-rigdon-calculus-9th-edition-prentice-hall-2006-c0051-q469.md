---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q469"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 0.8, Chapter Review (Sample Test Problems)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ch08-st"
question_number: 51
question_label: "51"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "prerequisites"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 62 / book p. 53)"
rubric_files: []
has_diagram: false
---

## Problem

Write $F(x) = \sqrt{1 + \sin^2 x}$ as the composite of four functions, $f\circ g\circ h\circ k$.

## Hint

Build it from the inside out: $\sin x$, then square, add 1, take the square root.

## Solution

Take $k(x) = \sin x$, $h(x) = x^2$, $g(x) = 1 + x$, $f(x) = \sqrt{x}$. Then
$$f(g(h(k(x)))) = \sqrt{1 + (\sin x)^2} = \sqrt{1 + \sin^2 x}.$$
