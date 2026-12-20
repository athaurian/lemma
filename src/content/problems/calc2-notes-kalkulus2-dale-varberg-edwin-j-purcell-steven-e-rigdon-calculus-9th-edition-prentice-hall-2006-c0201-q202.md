---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q202"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 25
question_label: "Sample Test 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q202.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 220)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 23-30, sketch the graph of the given function $f$, labeling all extrema (local and global) and the inflection points and showing any asymptotes. Be sure to make use of $f'$ and $f''$.

$$f(x) = x\sqrt{x - 3}$$

## Hint

The domain is $[3, \infty)$; analyze $f'$ and $f''$ there.

## Solution

The domain is $[3, \infty)$. With $f(x) = x(x-3)^{1/2}$,
$$f'(x) = \sqrt{x-3} + \frac{x}{2\sqrt{x-3}} = \frac{3x - 6}{2\sqrt{x-3}} > 0 \text{ for } x > 3,$$
$$f''(x) = \frac{3x - 12}{4(x-3)^{3/2}}.$$
- $f$ is increasing on $[3,\infty)$; global minimum $f(3) = 0$, no maximum.
- Inflection at $x = 4$ ($f(4) = 4$): concave down on $(3,4)$, concave up on $(4,\infty)$.
- No asymptotes.

Sketch: starts at $(3,0)$ rising steeply, turns from concave down to concave up at $(4,4)$, then grows like $x^{3/2}$.
