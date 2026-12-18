---
id: "dm1-slides-fungsi-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Fungsi"
paper_slug: "dm1-slides-fungsi"
question_number: 4
question_label: "Latihan (slide 10)"
points: null
language: "id"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-fungsi-q04.py"
source_files:
  - "md_01/slides/fungsi.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints no answer, so both claims were checked with the verification script."
---

## Problem

Tentukan apakah fungsi berikut merupakan fungsi injektif:

- Fungsi $f : \mathbb{Z} \to \mathbb{Z}$, dengan $f(x) = x^{2}$
- Fungsi $g : \mathbb{Z}^{+} \to \mathbb{Z}$, dengan $g(x) = x^{2}$

## Hint

A function is injective when $f(a) = f(b)$ forces $a = b$. For the first function look for two different integers with the same square. For the second, use that positive integers are nonnegative when you factor $m^{2} - n^{2}$.

## Solution

**First function.** $f : \mathbb{Z} \to \mathbb{Z}$ with $f(x) = x^{2}$ is **not injective**. The counterexample is $f(-1) = 1 = f(1)$ with $-1 \neq 1$.

**Second function.** $g : \mathbb{Z}^{+} \to \mathbb{Z}$ with $g(x) = x^{2}$ is **injective**. Let $m, n \in \mathbb{Z}^{+}$ with $g(m) = g(n)$, that is $m^{2} = n^{2}$. Then

$$m^{2} - n^{2} = (m - n)(m + n) = 0.$$

Since $m, n \ge 1$ we have $m + n > 0$, so $m - n = 0$ and $m = n$. This shows $g$ is injective on $\mathbb{Z}^{+}$.
