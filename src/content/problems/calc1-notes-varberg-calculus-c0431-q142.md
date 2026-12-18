---
id: calc1-notes-varberg-calculus-c0431-q142
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 142
question_label: 'Problem Set 8.4 #8'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q142.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q248
- calc1-notes-varberg-calculus-c0431-q244
- calc1-notes-varberg-calculus-c0431-q239
- calc1-notes-varberg-calculus-c0431-q145
- calc1-notes-varberg-calculus-c0431-q141
- calc1-notes-varberg-calculus-c0431-q136
- calc1-notes-varberg-calculus-c0414-q52
duplicate_of: calc1-notes-varberg-calculus-c0431-q248
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_{5}^{-5} \frac{dx}{x^{2/3}}$$

## Hint

The integrand is infinite at $x=0$, inside the interval, but $2/3<1$ so each half converges.

## Solution

Since $x^{2/3}=(\sqrt[3]{x})^2$, an antiderivative is $3\sqrt[3]{x}$. The singularity at 0 is interior, and each half converges ($p=2/3<1$):

$$\int_5^{-5}x^{-2/3}dx=\left[3\sqrt[3]{x}\right]_5^{-5}=3\left(-\sqrt[3]{5}-\sqrt[3]{5}\right)=\boxed{-6\sqrt[3]{5}}.$$

The integral converges to $-6\sqrt[3]{5}$.
