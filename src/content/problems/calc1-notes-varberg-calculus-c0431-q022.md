---
id: "calc1-notes-varberg-calculus-c0431-q022"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 22
question_label: "Problem Set 8.1 #22"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q022.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 434)"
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

$$\lim_{x \to 0^-} \frac{\sin x + \tan x}{e^x + e^{-x} - 2}$$

## Hint

The form is $0/0$. Expand: numerator $\sim 2x$, denominator $\sim x^2$.

## Solution

Using $\sin x \sim x$, $\tan x \sim x$ and $e^x + e^{-x} - 2 = 2\cosh x - 2 \sim x^2$ as $x\to 0$,

$$\frac{\sin x + \tan x}{e^x+e^{-x}-2}\sim \frac{2x}{x^2}=\frac{2}{x}.$$

As $x\to 0^-$ this tends to $-\infty$:

$$\lim_{x\to 0^-}\frac{\sin x+\tan x}{e^x+e^{-x}-2}=\boxed{-\infty}.$$
