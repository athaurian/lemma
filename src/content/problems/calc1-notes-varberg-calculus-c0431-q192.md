---
id: "calc1-notes-varberg-calculus-c0431-q192"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 192
question_label: "Problem Set 8.4 #58"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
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

Suppose that $0<p<q$ and $\displaystyle\int_0^{\infty}\frac{dx}{x^p+x^q}$ converges. What can you say about $p$ and $q$?

## Hint

Near 0 the term $x^p$ dominates (so we need $p<1$); near $\infty$ the term $x^q$ dominates (so we need $q>1$).

## Solution

Near $x=0$, $x^p+x^q\sim x^p$, so $\int_0\dfrac{dx}{x^p}$ converges iff $p<1$. Near $x=\infty$, $x^p+x^q\sim x^q$, so convergence at infinity requires $q>1$.

Therefore the integral converges exactly when $\boxed{p<1}$ and $\boxed{q>1}$ (given $0<p<q$). If $p\ge1$ it diverges at 0; if $q\le1$ it diverges at infinity.
