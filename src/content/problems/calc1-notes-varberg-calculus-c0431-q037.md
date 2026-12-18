---
id: "calc1-notes-varberg-calculus-c0431-q037"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 37
question_label: "Problem Set 8.1 #37"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q037.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 435)"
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

Use a CAS to evaluate the limit.

$$\lim_{x\to 0}\frac{\tan x - x}{\arcsin x - x}$$

## Hint

Expand both $\tan x$ and $\arcsin x$ to third order.

## Solution

Since $\tan x = x + \dfrac{x^3}{3} + O(x^5)$ and $\arcsin x = x + \dfrac{x^3}{6} + O(x^5)$,

$$\frac{\tan x - x}{\arcsin x - x}=\frac{x^3/3 + O(x^5)}{x^3/6 + O(x^5)}\longrightarrow \boxed{2}.$$
