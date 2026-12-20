---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q179"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Answered True for the single-region reading, where one graph lies above the other on [a, b]. If the graphs cross inside [a, b], the region splits and the area is a sum of absolute-value pieces."
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

The area of the region bounded by $y = f(x)$, $y = g(x)$, $x = a$, and $x = b$ is either $\int_a^b [f(x) - g(x)]\, dx$ or its negative.

## Hint

The area between two graphs is the integral of $|f - g|$, which equals $f - g$ or $g - f$ depending on which graph is on top.

## Solution

The area of the region between the two graphs over $[a, b]$ is

$$A = \int_a^b |f(x) - g(x)|\, dx.$$

If $f(x) \ge g(x)$ on $[a, b]$, then $|f - g| = f - g$ and

$$A = \int_a^b [f(x) - g(x)]\, dx.$$

If $g(x) \ge f(x)$ on $[a, b]$, then $|f - g| = g - f$ and

$$A = \int_a^b [g(x) - f(x)]\, dx = -\int_a^b [f(x) - g(x)]\, dx,$$

which is the negative of the first integral. In either case the area is the integral or its negative, as asserted. If the graphs cross inside $[a, b]$, the region splits at the crossing points and each piece is handled separately.

$$\boxed{\text{True}}$$
