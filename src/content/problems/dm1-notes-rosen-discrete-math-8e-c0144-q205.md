---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q205"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 79
question_label: "79"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

79. For each of these partial functions, determine its domain, codomain, domain of definition, and the set of values for which it is undefined. Also, determine whether it is a total function.

a) $f : \mathbb{Z} \to \mathbb{R}$, $f(n) = 1/n$

b) $f : \mathbb{Z} \to \mathbb{Z}$, $f(n) = \lceil n/2 \rceil$

c) $f : \mathbb{Z} \times \mathbb{Z} \to \mathbb{Q}$, $f(m, n) = m/n$

d) $f : \mathbb{Z} \times \mathbb{Z} \to \mathbb{Z}$, $f(m, n) = mn$

e) $f : \mathbb{Z} \times \mathbb{Z} \to \mathbb{Z}$, $f(m, n) = m - n$ if $m > n$

## Hint

The domain and codomain are declared before the arrow; the domain of definition is the set of inputs for which the formula is actually defined (watch for division by zero and restricted conditions). A partial function is total when these two domains coincide.

## Solution

a) Domain $\mathbb{Z}$, codomain $\mathbb{R}$, domain of definition $\mathbb{Z} - \{0\}$, undefined at $n = 0$. Not total.

b) Domain $\mathbb{Z}$, codomain $\mathbb{Z}$, domain of definition $\mathbb{Z}$ (defined for every integer), undefined nowhere. Total.

c) Domain $\mathbb{Z} \times \mathbb{Z}$, codomain $\mathbb{Q}$, domain of definition $\{(m, n) \mid n \ne 0\}$, undefined when $n = 0$. Not total.

d) Domain $\mathbb{Z} \times \mathbb{Z}$, codomain $\mathbb{Z}$, domain of definition $\mathbb{Z} \times \mathbb{Z}$, undefined nowhere. Total.

e) Domain $\mathbb{Z} \times \mathbb{Z}$, codomain $\mathbb{Z}$, domain of definition $\{(m, n) \mid m > n\}$, undefined when $m \le n$. Not total.
