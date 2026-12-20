---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q145"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 41
question_label: "Concepts Test 41"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

If $f'(0)$ exists for an even function, then $f'(0) = 0$.

## Hint

For an even function $f(-h) = f(h)$. Write the derivative at $0$ as a limit and use $h \to -h$.

## Solution

True. Since $f$ is even, $f(-h) = f(h)$ for all $h$, and $f(0)$ is the same in both. The derivative at $0$ is
$$f'(0) = \lim_{h \to 0}\frac{f(h) - f(0)}{h}.$$
Replacing $h$ by $-h$ in the same limit gives
$$f'(0) = \lim_{h \to 0}\frac{f(-h) - f(0)}{-h} = -\lim_{h \to 0}\frac{f(h) - f(0)}{h} = -f'(0).$$
Hence $2f'(0) = 0$, so $f'(0) = 0$. (Geometrically, the graph of an even function is symmetric about the $y$-axis, so any tangent at $0$ must be horizontal.)
