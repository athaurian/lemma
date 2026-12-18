---
id: "calc1-notes-varberg-calculus-c0431-q259"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 259
question_label: "Problem Set 8.5 Sample Test #42"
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
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)"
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

Use a comparison test to decide whether the integral converges or diverges.

$$\int_1^{\infty}\frac{\ln x}{e^{2x}}\,dx$$

## Hint

$\ln x\le x$ for $x\ge1$, so $\dfrac{\ln x}{e^{2x}}\le\dfrac{x}{e^{2x}}$, and $\int x e^{-2x}dx$ converges.

## Solution

For $x\ge1$, $\ln x\le x$, hence

$$0\le\frac{\ln x}{e^{2x}}\le x e^{-2x}.$$

The integral $\int_1^{\infty}xe^{-2x}dx$ converges (integration by parts, or comparison with $e^{-x}$ since $xe^{-2x}\le x e^{-x}$ and $\int_1^\infty xe^{-x}dx$ converges). Therefore the given integral converges.
