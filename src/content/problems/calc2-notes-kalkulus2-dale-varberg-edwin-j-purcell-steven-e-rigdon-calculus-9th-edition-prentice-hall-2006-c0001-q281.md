---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q281"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q281.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

For $F(x) = x^{3} + 3x$, find each value.

- (a) $F(1)$
- (b) $F(\sqrt{2})$
- (c) $F\left(\frac{1}{4}\right)$
- (d) $F(1 + h)$
- (e) $F(1 + h) - F(1)$
- (f) $F(2 + h) - F(2)$

## Hint

Substitute each input for $x$ and expand the cube with $(1 + h)^{3} = 1 + 3h + 3h^{2} + h^{3}$.

## Solution

- $F(1) = 1^{3} + 3(1) = 4$
- $F(\sqrt{2}) = (\sqrt{2})^{3} + 3\sqrt{2} = 2\sqrt{2} + 3\sqrt{2} = 5\sqrt{2}$
- $F\left(\frac{1}{4}\right) = \frac{1}{64} + \frac{3}{4} = \frac{1}{64} + \frac{48}{64} = \frac{49}{64}$
- $F(1 + h) = (1 + h)^{3} + 3(1 + h) = (1 + 3h + 3h^{2} + h^{3}) + (3 + 3h) = 4 + 6h + 3h^{2} + h^{3}$
- $F(1 + h) - F(1) = (4 + 6h + 3h^{2} + h^{3}) - 4 = 6h + 3h^{2} + h^{3}$
- $F(2 + h) - F(2) = \left((2 + h)^{3} + 3(2 + h)\right) - 14 = \left(14 + 15h + 6h^{2} + h^{3}\right) - 14 = 15h + 6h^{2} + h^{3}$
