---
id: "dm1-slides-fungsi-q09"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Fungsi"
paper_slug: "dm1-slides-fungsi"
question_number: 9
question_label: "Contoh (slide 18)"
points: null
language: "id"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-fungsi-q09.py"
source_files:
  - "md_01/slides/fungsi.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints no answer, so the inverse was derived and checked with the verification script."
---

## Problem

Diberikan $f \colon \mathbb{Z} \to \mathbb{Z}$ yaitu $f(x) = x + 1$. Tentukan inversenya.

## Hint

Write $y = f(x)$ and solve for $x$ in terms of $y$. Then rename $y$ back to $x$.

## Solution

Set $y = f(x) = x + 1$. Solving for $x$ yields $x = y - 1$, and

$$f^{-1}(y) = y - 1, \qquad \text{that is} \quad f^{-1}(x) = \boxed{x - 1}.$$

Both compositions return the identity:

$$f^{-1}(f(x)) = (x + 1) - 1 = x, \qquad f(f^{-1}(x)) = (x - 1) + 1 = x.$$
