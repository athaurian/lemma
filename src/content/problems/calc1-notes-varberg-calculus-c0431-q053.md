---
id: calc1-notes-varberg-calculus-c0431-q053
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 53
question_label: 'Problem Set 8.2 #11'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q053.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q230
- calc1-notes-varberg-calculus-c0431-q227
- calc1-notes-varberg-calculus-c0431-q076
duplicate_of: calc1-notes-varberg-calculus-c0431-q230
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 0} (x\ln x)^{1000}$$

## Hint

First show $\lim_{x\to 0^+} x\ln x = 0$, then raise to the 1000th power.

## Solution

Rewrite $x\ln x=\dfrac{\ln x}{1/x}$, an $\infty/\infty$ form. By l'Hôpital's Rule,

$$\lim_{x\to 0^+}x\ln x=\lim_{x\to 0^+}\frac{\ln x}{1/x}=\lim_{x\to 0^+}\frac{1/x}{-1/x^2}=\lim_{x\to 0^+}(-x)=0.$$

Since $u\mapsto u^{1000}$ is continuous at 0,

$$\lim_{x\to 0^+}(x\ln x)^{1000}=0^{1000}=\boxed{0}.$$
