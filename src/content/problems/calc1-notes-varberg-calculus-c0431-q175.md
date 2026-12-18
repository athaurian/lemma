---
id: calc1-notes-varberg-calculus-c0431-q175
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 175
question_label: 'Problem Set 8.4 #41'
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q175.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q176
duplicate_of: calc1-notes-varberg-calculus-c0431-q176
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Find the area of the region between the curves $y=(x-8)^{-2/3}$ and $y=0$ for $0\le x<8$.

## Hint

The area is $\int_0^8 (8-x)^{-2/3}dx$, an improper integral at $x=8$.

## Solution

The area is

$$\int_0^8(8-x)^{-2/3}dx=\lim_{t\to8^-}\left[-3(8-x)^{1/3}\right]_0^{t}=0-(-3\cdot 2)=\boxed{6}.$$

The area is 6.
