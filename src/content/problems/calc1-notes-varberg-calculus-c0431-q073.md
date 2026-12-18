---
id: "calc1-notes-varberg-calculus-c0431-q073"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 73
question_label: "Problem Set 8.2 #31"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q073.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 0^+} \left(1 + 2e^x\right)^{1/x}$$

## Hint

The base tends to 3 and the exponent to $+\infty$.

## Solution

As $x\to 0^+$, $1+2e^x\to 3$ and $\dfrac1x\to+\infty$. Since $3>1$,

$$\lim_{x\to 0^+}(1+2e^x)^{1/x}=\boxed{\infty}.$$
