---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q348"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q348.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 346)"
rubric_files: []
has_diagram: false
---

## Problem

Verify the result of Problem 41 for $f(x) = \frac{1}{x}$, $g(x) = 3x + 2$.

## Hint

Compute $h = f \circ g$, invert it directly, then compute $g^{-1} \circ f^{-1}$ and compare.

## Solution

Here
$$h(x) = f(g(x)) = \frac{1}{3x + 2}.$$
Inverting $h$ directly: from $y = \frac{1}{3x+2}$ we get $3x + 2 = \frac{1}{y}$, so
$$h^{-1}(x) = \frac{\frac{1}{x} - 2}{3} = \frac{1 - 2x}{3x}.$$
On the other side, $f^{-1}(x) = \frac{1}{x}$ and $g^{-1}(x) = \frac{x - 2}{3}$, so
$$(g^{-1} \circ f^{-1})(x) = g^{-1}\left(\frac{1}{x}\right) = \frac{\frac{1}{x} - 2}{3} = \frac{1 - 2x}{3x}.$$
The two expressions agree, confirming $h^{-1} = g^{-1} \circ f^{-1}$.

$$\boxed{h^{-1}(x) = \frac{1 - 2x}{3x} = (g^{-1} \circ f^{-1})(x)}$$
