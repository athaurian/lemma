---
id: calc1-notes-varberg-calculus-c0318-q062
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Chapter Review Concepts Test
paper_slug: varberg-calculus-5-7-concepts-test
question_number: 27
question_label: '27'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: true-false
choices:
- key: 'True'
  text: 'True'
- key: 'False'
  text: 'False'
correct_choice: 'False'
verification: self-derived
verification_script: null
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 324)
rubric_files: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0318-q064
- calc1-notes-varberg-calculus-c0318-q063
- calc1-notes-varberg-calculus-c0318-q061
- calc1-notes-varberg-calculus-c0318-q060
- calc1-notes-varberg-calculus-c0318-q059
duplicate_of: calc1-notes-varberg-calculus-c0318-q064
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

27. If $F(x)$ is an antiderivative of $f(x)$, then $\int f(v(x))\,dx = F(v(x))+C$.

## Hint

Look for a counterexample first; if none exists, prove the assertion.

## Solution

$\frac{d}{dx}F(v(x)) = f(v(x))v'(x)$, which is not $f(v(x))$ unless $v'(x)=1$. The correct form is $\int f(v(x))v'(x)\,dx = F(v(x))+C$.
