---
id: calc1-notes-varberg-calculus-c0431-q044
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 44
question_label: 'Problem Set 8.2 #2'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q044.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q043
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to \infty} \frac{(\ln x)^2}{2^x}$$

## Hint

The form is $\infty/\infty$. The exponential $2^x$ eventually grows faster than any power of $\ln x$.

## Solution

The form is $\infty/\infty$. By l'Hôpital's Rule,

$$\lim_{x\to\infty}\frac{(\ln x)^2}{2^x}=\lim_{x\to\infty}\frac{2\ln x\cdot\frac{1}{x}}{2^x\ln 2},$$

and applying the rule again shows the limit is $\boxed{0}$. In general $\lim_{x\to\infty}\frac{(\ln x)^m}{a^x}=0$ for $a>1$.
