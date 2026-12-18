---
id: "calc1-notes-varberg-calculus-c0431-q165"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 165
question_label: "Problem Set 8.4 #31"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q165.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)"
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

$$\int_{2c}^{4c} \frac{dx}{(2x-4c)^2}, \quad c>0$$

## Hint

The denominator vanishes at the lower endpoint $x=2c$.

## Solution

For $c>0$, $2x-4c=0$ at $x=2c$, the lower endpoint. For $t>2c$,

$$\int_t^{4c}\frac{dx}{(2x-4c)^2}=\left[-\frac{1}{2(2x-4c)}\right]_t^{4c}=-\frac{1}{8c}+\frac{1}{2(2t-4c)}\longrightarrow\infty.$$

The integral diverges.
