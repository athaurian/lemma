---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q345"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q345.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 346)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-40, find $(f^{-1})'(2)$ by using Theorem B (see Example 4). Note that you can find the $x$ corresponding to $y = 2$ by inspection.

$$f(x) = 2\tan x, \quad -\frac{\pi}{2} < x < \frac{\pi}{2}$$

## Hint

Observe that $f(\pi/4) = 2$, then apply Theorem B: $(f^{-1})'(2) = 1/f'(\pi/4)$.

## Solution

By inspection, $2\tan(\pi/4) = 2$, so the $x$ corresponding to $y = 2$ is $x = \pi/4$. Also
$$f'(x) = 2\sec^2 x, \qquad f'\left(\frac{\pi}{4}\right) = 2 \cdot 2 = 4.$$
By Theorem B,
$$(f^{-1})'(2) = \frac{1}{f'(\pi/4)} = \frac{1}{4}.$$

$$\boxed{(f^{-1})'(2) = \frac{1}{4}}$$
