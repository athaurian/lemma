---
id: "calc1-notes-varberg-calculus-c0431-q214"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 214
question_label: "Problem Set 8.5 Concepts Test #22"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "F"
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

Respond with true or false: If $\displaystyle\lim_{b\to\infty}\int_{-b}^{b}f(x)\,dx$ exists and is finite, then $\displaystyle\int_{-\infty}^{\infty}f(x)\,dx$ converges.

## Hint

Try $f(x)=x$ or $f(x)=\dfrac{x}{1+x^2}$.

## Solution

**False.** For $f(x)=x$, $\int_{-b}^{b}x\,dx=0$ for every $b$, but neither half-integral $\int_0^{\infty}x\,dx$ converges, so $\int_{-\infty}^{\infty}x\,dx$ diverges. The symmetric limit is only the Cauchy principal value, not the improper integral.
