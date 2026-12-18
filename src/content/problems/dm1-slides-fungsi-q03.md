---
id: "dm1-slides-fungsi-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Fungsi"
paper_slug: "dm1-slides-fungsi"
question_number: 3
question_label: "Latihan (slide 7)"
points: null
language: "id"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-fungsi-q03.py"
source_files:
  - "md_01/slides/fungsi.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints no answer, so the solution was computed and checked with the verification script."
---

## Problem

Diketahui himpunan:

$$A = \{a, b, c, d, e\}$$

$$B = \{1, 2, 3, 4\}$$

dan

$$f(a) = 2,\quad f(b) = 1,\quad f(c) = 4,\quad f(d) = 1,\quad \text{and } f(e) = 1.$$

Diberikan $S = \{b, c, d\}$.

$$f(S) = \ldots$$

## Hint

Apply $f$ to every element of $S$ and collect the results in a set. Repeated values are written once.

## Solution

$$f(S) = \{f(b), f(c), f(d)\} = \{1, 4, 1\} = \boxed{\{1, 4\}}.$$

The values $f(b) = 1$, $f(c) = 4$ and $f(d) = 1$ form the set $\{1, 4\}$, since $1$ appears twice.
