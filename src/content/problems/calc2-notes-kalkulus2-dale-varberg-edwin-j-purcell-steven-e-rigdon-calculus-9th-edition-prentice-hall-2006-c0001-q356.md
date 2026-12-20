---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q356"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q356.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

The relationship between the unit price $P$ (in cents) for a certain product and the demand $D$ (in thousands of units) appears to satisfy
$$P = \sqrt{29 - 3D + D^2}.$$
On the other hand, the demand has risen over the $t$ years since 1970 according to $D = 2 + \sqrt{t}$.

(a) Express $P$ as a function of $t$.
(b) Evaluate $P$ when $t = 15$.

## Hint

Substitute $D = 2 + \sqrt{t}$ into the formula for $P$ and simplify under the square root.

## Solution

(a) With $D = 2 + \sqrt{t}$,
$$P(t) = \sqrt{29 - 3(2 + \sqrt{t}) + (2 + \sqrt{t})^2}.$$
Now $(2 + \sqrt{t})^2 = 4 + 4\sqrt{t} + t$, so
$$P(t) = \sqrt{29 - 6 - 3\sqrt{t} + 4 + 4\sqrt{t} + t} = \sqrt{27 + \sqrt{t} + t}.$$

(b) $P(15) = \sqrt{27 + \sqrt{15} + 15} = \sqrt{42 + \sqrt{15}} \approx \sqrt{45.8730} \approx 6.7730$.
