---
id: "calc1-notes-varberg-calculus-c0431-q014"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 14
question_label: "Problem Set 8.1 #14"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q014.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 434)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "The digit 2 in the denominator is present in the text layer but absent from the span dump, so the denominator was read as 2 - x."
---

## Problem

$$\lim_{x \to 0^-} \frac{3\sin x}{2 - x}$$

## Hint

Check the form before applying l'Hôpital's Rule. The denominator tends to 2, not to 0.

## Solution

As $x\to 0^-$, $3\sin x\to 0$ and $2-x\to 2$, so the quotient tends to $0/2=0$. This is not an indeterminate form, so l'Hôpital's Rule is unnecessary:

$$\lim_{x\to 0^-}\frac{3\sin x}{2-x}=\boxed{0}.$$
