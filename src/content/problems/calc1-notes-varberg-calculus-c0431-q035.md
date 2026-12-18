---
id: "calc1-notes-varberg-calculus-c0431-q035"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 35
question_label: "Problem Set 8.1 #35"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q035.py"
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

$$\lim_{x\to 0}\frac{e^x - 1 - x - x^2/2 - x^3/6}{x^4}$$

## Hint

The form is $0/0$. Expand $e^x$ through the $x^4$ term.

## Solution

Since $e^x = 1 + x + \dfrac{x^2}{2} + \dfrac{x^3}{6} + \dfrac{x^4}{24} + O(x^5)$,

$$\frac{e^x - 1 - x - x^2/2 - x^3/6}{x^4}=\frac{x^4/24 + O(x^5)}{x^4}\longrightarrow \boxed{\frac{1}{24}}.$$
