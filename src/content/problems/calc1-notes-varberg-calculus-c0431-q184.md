---
id: "calc1-notes-varberg-calculus-c0431-q184"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 184
question_label: "Problem Set 8.4 #50"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Formulate a comparison test for improper integrals with infinite integrands.

## Hint

Mimic the Comparison Test for infinite limits, using the definition with $\lim_{t\to b^-}\int_a^t$.

## Solution

Let $f$ and $g$ be continuous on $[a,b)$ with $|f(x)|\to\infty$ or not, and suppose $0\le f(x)\le g(x)$ on $[a,b)$. Then:

- if $\displaystyle\int_a^b g(x)\,dx$ converges, then $\displaystyle\int_a^b f(x)\,dx$ converges;
- if $\displaystyle\int_a^b f(x)\,dx$ diverges, then $\displaystyle\int_a^b g(x)\,dx$ diverges.

Indeed, since $\int_a^t f\le\int_a^t g$ and both integrals are monotone in $t$, the first integral is bounded above by the convergent value of the second, so its limit as $t\to b^-$ exists. The second statement is the contrapositive. The same holds at the lower endpoint or at an interior point, by splitting the interval.
