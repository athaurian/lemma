---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q359
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.3"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps23
question_number: 59
question_label: '59'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q359.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 123 / book p. 114)"
references:
  - kind: figure
    label: "Figure 5"
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 123
    excerpt: "A fly is crawling from left to right along the top of the curve $y = 7 - x^2$ (Figure 5)."
has_diagram: false
---

## Problem

A fly is crawling from left to right along the top of the curve $y = 7 - x^2$ (Figure 5). A spider waits at the point $(4, 0)$. Find the distance between the two insects when they first see each other.

## Hint

They first see each other when the line of sight from the fly to the spider is tangent to the curve at the fly.

## Solution

Let the fly be at $F = (x, 7 - x^2)$ and the spider at $S = (4, 0)$. The insects first see each other when the segment $FS$ is tangent to the curve at $F$, that is, when the tangent line at the fly passes through the spider. The tangent line at $F$ is

$$y = -2x(X - x) + 7 - x^2.$$

Substituting $X = 4$ and $y = 0$:

$$0 = -2x(4 - x) + 7 - x^2 = x^2 - 8x + 7 = (x - 1)(x - 7).$$

The fly starts on the left, so the first point where the line of sight clears the hill is $x = 1$, at $F = (1, 6)$. The distance is then

$$d = \sqrt{(4 - 1)^2 + (0 - 6)^2} = \sqrt{9 + 36} = \sqrt{45} = 3\sqrt{5}.$$
