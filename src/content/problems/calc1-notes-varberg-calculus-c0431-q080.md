---
id: "calc1-notes-varberg-calculus-c0431-q080"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 80
question_label: "Problem Set 8.2 #38"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q080.py"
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

$$\lim_{x \to 0^+} (\ln x)(\cot x)$$

## Hint

The form is $(-\infty)(+\infty)$. Use $\cot x\sim 1/x$.

## Solution

As $x\to 0^+$, $\ln x\to-\infty$ and $\cot x\to+\infty$, so the product tends to $-\infty$: both factors are unbounded in the same direction. More precisely $\cot x\sim 1/x$, so

$$(\ln x)\cot x\sim \frac{\ln x}{x}\longrightarrow \boxed{-\infty}.$$
