---
id: calc1-notes-varberg-calculus-c0431-q043
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 43
question_label: 'Problem Set 8.2 #1'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q043.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q044
duplicate_of: calc1-notes-varberg-calculus-c0431-q044
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to \infty} \frac{(\ln x)^{10000}}{x}$$

## Hint

The form is $\infty/\infty$. Apply l'Hôpital's Rule repeatedly, or note that any power of $\ln x$ grows more slowly than $x$.

## Solution

The form is $\infty/\infty$. Applying l'Hôpital's Rule once gives

$$\lim_{x\to\infty}\frac{10000(\ln x)^{9999}\cdot \frac{1}{x}}{1}=\lim_{x\to\infty}\frac{10000(\ln x)^{9999}}{x},$$

which has the same shape. Iterating $10000$ times eventually leaves a constant times $\lim_{x\to\infty} 1/x=0$. Hence the limit is $\boxed{0}$: powers of $\ln x$ grow more slowly than $x$.
