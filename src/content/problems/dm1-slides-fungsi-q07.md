---
id: "dm1-slides-fungsi-q07"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Fungsi"
paper_slug: "dm1-slides-fungsi"
question_number: 7
question_label: "Latihan (slide 15)"
points: null
language: "id"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/slides/fungsi.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints a short solution in Indonesian. The entry keeps it as a self-derived proof written in English, following the same trichotomy argument."
---

## Problem

Buktikan fungsi naik sejati (strictly increasing function) $f \colon \mathbb{R} \to \mathbb{R}$ adalah fungsi injektif.

Definisi:

- Naik sejati (strictly increasing): jika $x < y$, $f(x) < f(y)$
- Injektif (One-to-one): jika $f(a) = f(b)$, maka $a = b$

## Hint

Assume $f(a) = f(b)$ and compare $a$ with $b$. If $a < b$ or $a > b$, strict increase makes $f(a)$ and $f(b)$ unequal, so only $a = b$ remains.

## Solution

Let $a, b \in \mathbb{R}$ with $f(a) = f(b)$. We show $a = b$ by excluding the other two cases.

- If $a < b$, then strict increase implies $f(a) < f(b)$, which contradicts $f(a) = f(b)$.
- If $a > b$, then strict increase implies $f(a) > f(b)$, which again contradicts $f(a) = f(b)$.

For real numbers exactly one of $a < b$, $a = b$ or $a > b$ is true. The first and third cases are impossible, so $a = b$. This proves that $f$ is injective.
