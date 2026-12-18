---
id: calc1-notes-varberg-calculus-c0431-q023
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 23
question_label: 'Problem Set 8.1 #23'
points: null
language: en
topics:
- definite-integrals
- limits-and-continuity
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q023.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 434)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q082
duplicate_of: calc1-notes-varberg-calculus-c0431-q082
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 0} \frac{\displaystyle\int_0^x (1+\sin t)\,dt}{x}$$

## Hint

Both numerator and denominator tend to 0. Apply l'Hôpital's Rule with the Fundamental Theorem of Calculus.

## Solution

Let $F(x)=\int_0^x (1+\sin t)\,dt$. Since $F(0)=0$ and $F'(x)=1+\sin x$, l'Hôpital's Rule gives

$$\lim_{x\to 0}\frac{F(x)}{x}=\lim_{x\to 0}\frac{1+\sin x}{1}=\boxed{1}.$$
