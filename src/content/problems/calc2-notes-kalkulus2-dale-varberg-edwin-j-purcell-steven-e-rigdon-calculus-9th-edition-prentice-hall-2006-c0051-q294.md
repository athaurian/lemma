---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q294"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q294.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 98 / book p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

At what points, if any, is the function discontinuous?
$$f(x) = \frac{33 - x^2}{x\pi + 3x - 3\pi - x^2}$$

## Hint

Factor the denominator: $x\pi + 3x - 3\pi - x^2 = -(x - \pi)(x - 3)$.

## Solution

The denominator is $-(x - \pi)(x - 3)$, so $f$ is discontinuous at $x = 3$ and $x = \pi$, where the limits are infinite. The numerator does not vanish there ($33 - 9 = 24$ and $33 - \pi^2 \ne 0$), so the discontinuities are nonremovable.
