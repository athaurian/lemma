---
id: "calc1-notes-varberg-calculus-c0318-q024"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)"
paper_slug: "varberg-calculus-5-6"
question_number: 24
question_label: "24"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

**Justify your answer two ways: (1) using the properties of the graph of the function, and (2) using the error formulas from Theorem A.**

20. If a function $f$ is increasing on $[a,b]$, will the right Riemann sum be larger or smaller than $\int_a^b f(x)\,dx$?

## Hint

Compare the approximating rectangles with the region under the graph, then check the sign of the error term.

## Solution

The answer is **larger**.

**Graph.** On each subinterval the right endpoint has the largest value, so each rectangle lies above the graph.

**Error formula.** By Theorem A, $E_n = -\frac{(b-a)^2}{2n}f'(c)$ for some $c$ in $[a,b]$. Since $f' > 0$, E_n < 0, and the right sum exceeds the integral by $-E_n$.
