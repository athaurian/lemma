---
id: "calc1-notes-varberg-calculus-c0431-q209"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 209
question_label: "Problem Set 8.5 Concepts Test #17"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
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

Respond with true or false: If $f(x)$ and $g(x)$ are both differentiable and $\displaystyle\lim_{x\to0}\frac{f'(x)}{g'(x)}=L$, then $\displaystyle\lim_{x\to0}\frac{f(x)}{g(x)}=L$.

## Hint

Try $f(x)=x^2$, $g(x)=x$.

## Solution

**False.** With $f(x)=x^2$, $g(x)=x$: $f'/g'=2x\to0$, but $f/g=x\to\infty$. l'Hôpital's Rule requires $f/g$ to have an indeterminate form ($0/0$ or $\infty/\infty$) in addition to the limit of $f'/g'$.
