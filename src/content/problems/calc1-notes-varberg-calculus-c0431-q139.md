---
id: calc1-notes-varberg-calculus-c0431-q139
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 139
question_label: 'Problem Set 8.4 #5'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q139.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q245
- calc1-notes-varberg-calculus-c0431-q148
- calc1-notes-varberg-calculus-c0431-q138
- calc1-notes-varberg-calculus-c0431-q137
duplicate_of: calc1-notes-varberg-calculus-c0431-q245
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_0^1 \frac{dx}{\sqrt{1-x^2}}$$

## Hint

An antiderivative is $\sin^{-1}x$.

## Solution

The integrand is infinite at $x=1$. For $t<1$,

$$\int_0^t\frac{dx}{\sqrt{1-x^2}}=\left[\sin^{-1}x\right]_0^t=\sin^{-1}t\longrightarrow \boxed{\frac{\pi}{2}}.$$

The integral converges to $\dfrac{\pi}{2}$.
