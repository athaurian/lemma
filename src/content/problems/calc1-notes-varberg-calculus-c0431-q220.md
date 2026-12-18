---
id: "calc1-notes-varberg-calculus-c0431-q220"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 220
question_label: "Problem Set 8.5 Sample Test #3"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q220.py"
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
audit_notes:
  - "The denominator is partly ambiguous in the text extraction; it is read as (1/3) x squared from the stacked 1 over 3 followed by x squared."
---

## Problem

$$\lim_{x\to0}\frac{\sin x-\tan x}{\frac13 x^2}$$

## Hint

The numerator is $\sim -x^3/2$, so the quotient is $\sim -\frac{3x}{2}$.

## Solution

Using $\sin x=x-\dfrac{x^3}{6}+\cdots$ and $\tan x=x+\dfrac{x^3}{3}+\cdots$, the numerator is $-\dfrac{x^3}{2}+O(x^5)$. Hence

$$\lim_{x\to0}\frac{\sin x-\tan x}{\frac13x^2}=\lim_{x\to0}\frac{-x^3/2}{x^2/3}=\boxed{0}.$$
