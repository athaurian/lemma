---
id: calc1-notes-varberg-calculus-c0431-q171
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 171
question_label: 'Problem Set 8.4 #37'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q171.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references:
  - kind: problem
    label: Problem 35
    id: calc1-notes-varberg-calculus-c0431-q169
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q170
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Evaluate $\displaystyle\int_{-4}^4\frac{dx}{16-x^2}$ or show that it diverges. See Problem 35.

## Hint

Split at 0. $\dfrac{1}{16-x^2}=\dfrac18\left(\dfrac{1}{4-x}+\dfrac{1}{4+x}\right)$.

## Solution

Split at 0. Using partial fractions,

$$\int_0^t\frac{dx}{16-x^2}=\frac18\left[\ln\frac{4+x}{4-x}\right]_0^t=\frac18\ln\frac{4+t}{4-t}\longrightarrow\infty\quad(t\to4^-).$$

So the integral over $[0,4]$ diverges, and the given integral diverges.
