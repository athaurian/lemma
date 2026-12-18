---
id: "calc1-notes-varberg-calculus-c0431-q182"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 182
question_label: "Problem Set 8.4 #48"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)"
rubric_files: []
references:
  - kind: problem
    label: Problem 46
    id: calc1-notes-varberg-calculus-c0431-q180
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Use the Comparison Test of Problem 46 to show that $\displaystyle\int_2^{\infty}\frac{dx}{\sqrt{x+2}-1}$ diverges.

## Hint

For large $x$, $\sqrt{x+2}-1\le\sqrt{x+2}\le \ldots$; compare with $1/\sqrt{x}$.

## Solution

For $x\ge2$, $\sqrt{x+2}-1\le\sqrt{x+2}\le\sqrt{2x}$ (since $x+2\le 2x$ when $x\ge2$). Hence

$$\frac{1}{\sqrt{x+2}-1}\ge \frac{1}{\sqrt{2x}}.$$

Since $\int_2^{\infty}\dfrac{dx}{\sqrt{2x}}$ diverges ($p=1/2<1$), the Comparison Test gives that the given integral diverges.
