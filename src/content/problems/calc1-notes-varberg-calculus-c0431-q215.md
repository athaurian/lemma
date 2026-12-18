---
id: calc1-notes-varberg-calculus-c0431-q215
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 215
question_label: 'Problem Set 8.5 Concepts Test #23'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: true-false
choices:
- key: T
  text: 'True'
- key: F
  text: 'False'
correct_choice: T
verification: self-derived
verification_script: null
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q212
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Respond with true or false: If $f'$ is continuous on $[0,\infty)$ and $\lim_{x\to\infty}f(x)=0$, then $\displaystyle\int_0^{\infty}f'(x)\,dx$ converges.

## Hint

$\int_0^b f'(x)dx=f(b)-f(0)$ and $f(b)\to0$.

## Solution

**True.** $\int_0^b f'(x)dx=f(b)-f(0)\to 0-f(0)=-f(0)$ as $b\to\infty$. The limit exists, so the improper integral converges (to $-f(0)$).
