---
id: calc1-notes-varberg-calculus-c0431-q057
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 57
question_label: 'Problem Set 8.2 #15'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q057.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q228
duplicate_of: calc1-notes-varberg-calculus-c0431-q228
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 0^+} (3x)^x$$

## Hint

Write $(3x)^x = e^{x\ln(3x)}$ and find the limit of the exponent.

## Solution

Let $y=(3x)^x$, so $\ln y=x\ln(3x)$. Since $x\ln(3x)\to 0\cdot(-\infty)$... more precisely $x\ln(3x)\to 0$ (as $x\ln x\to 0$), we get $\ln y\to 0$ and thus

$$\lim_{x\to 0^+}(3x)^x=e^0=\boxed{1}.$$
