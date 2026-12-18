---
id: calc1-notes-varberg-calculus-c0428-q21
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Review & Preview Problems
paper_slug: calc1-notes-varberg-calculus-c0428
question_number: 11
question_label: Review & Preview Problem 11
points: null
language: en
topics:
- limits-and-continuity
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0428-q21.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 429)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The book prints the instruction once for the whole set; it is repeated in the statement so the problem stands alone. PDF page 429 is printed page 424.
- The book prints no answer key for the review problems, so the limit was checked with SymPy.
duplicate_of: calc1-notes-varberg-calculus-c0428-q22
also_appeared_in:
- calc1-notes-varberg-calculus-c0428-q22
- calc1-notes-varberg-calculus-c0428-q20
- calc1-notes-varberg-calculus-c0428-q19
---

## Problem

Evaluate the limit.
$$\lim_{x\to\infty} e^{2x}$$

## Hint

$2x\to\infty$ and $e^u$ grows without bound as $u\to\infty$.

## Solution

As $x\to\infty$, $2x\to\infty$, and $e^u\to\infty$ as $u\to\infty$. Thus
$$\lim_{x\to\infty} e^{2x} = \boxed{\infty},$$
that is, the expression grows without bound (the limit is not a finite number).
