---
id: "calc1-notes-varberg-calculus-c0431-q132"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 132
question_label: "Problem Set 8.3 #41"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q132.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 449)"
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

We can use a computer to approximate $\displaystyle\int_1^{\infty}f(x)\,dx$ by taking $b$ very large in $\displaystyle\int_1^{b}f(x)\,dx$ provided we know that the first integral converges. Calculate $\displaystyle\int_1^{100}(1/x^p)\,dx$ for $p=2$, $1.1$, $1.01$, $1$, and $0.99$. Note that this gives no hint that the integral $\displaystyle\int_1^{\infty}(1/x^p)\,dx$ converges for $p>1$ and diverges for $p\le 1$.

## Hint

Integrate $x^{-p}$ directly and substitute $b=100$.

## Solution

For $p=2$: $\int_1^{100}x^{-2}dx=1-\dfrac{1}{100}=\boxed{0.99}$.

For $p=1.1$: $\dfrac{1-100^{-0.1}}{0.1}\approx \boxed{3.690}$.

For $p=1.01$: $\dfrac{1-100^{-0.01}}{0.01}\approx \boxed{4.500}$.

For $p=1$: $\ln 100\approx \boxed{4.605}$.

For $p=0.99$: $\dfrac{100^{0.01}-1}{0.01}\approx \boxed{4.712}$.

The values are all comparable (about 4 or 5), so numerically they give little warning of the difference between convergence and divergence.
