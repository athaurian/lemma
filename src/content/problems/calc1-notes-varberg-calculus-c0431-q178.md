---
id: calc1-notes-varberg-calculus-c0431-q178
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 178
question_label: 'Problem Set 8.4 #44'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q178.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q138
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Find $b$ so that $\displaystyle\int_0^b \ln x\,dx=0$.

## Hint

An antiderivative of $\ln x$ is $x\ln x-x$; remember the improper endpoint at 0.

## Solution

An antiderivative is $x\ln x-x$, and $\lim_{x\to0^+}(x\ln x-x)=0$. Hence

$$\int_0^b\ln x\,dx=b\ln b-b=b(\ln b-1).$$

Setting this equal to 0 with $b>0$ gives $\ln b=1$, i.e. $b=\boxed{e}$.
