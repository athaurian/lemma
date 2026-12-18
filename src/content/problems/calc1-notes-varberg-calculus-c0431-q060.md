---
id: calc1-notes-varberg-calculus-c0431-q060
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 60
question_label: 'Problem Set 8.2 #18'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 3
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q060.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q071
duplicate_of: calc1-notes-varberg-calculus-c0431-q071
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 0} \left(\csc^2 x - \frac{1}{x^2}\right)$$

## Hint

Combine the fractions: $\csc^2 x - \frac{1}{x^2}=\dfrac{x^2-\sin^2 x}{x^2\sin^2 x}$ and use $x^2-\sin^2 x\sim \frac{x^4}{3}$.

## Solution

$$\csc^2 x-\frac{1}{x^2}=\frac{x^2-\sin^2 x}{x^2\sin^2 x}.$$

For small $x$, $\sin x=x-\dfrac{x^3}{6}+O(x^5)$, so $\sin^2 x=x^2-\dfrac{x^4}{3}+O(x^6)$ and $x^2-\sin^2 x=\dfrac{x^4}{3}+O(x^6)$. Also $x^2\sin^2 x\sim x^4$. Hence

$$\lim_{x\to 0}\left(\csc^2 x-\frac{1}{x^2}\right)=\frac{1/3}{1}=\boxed{\frac{1}{3}}.$$
