---
id: "calc1-notes-varberg-calculus-c0431-q015"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 15
question_label: "Problem Set 8.1 #15"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q015.py"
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
audit_notes: []
---

## Problem

$$\lim_{x \to 0} \frac{\tan x - x}{\sin 2x - 2x}$$

## Hint

The form is $0/0$. Apply l'Hôpital's Rule repeatedly, or use the Taylor expansions $\tan x - x \sim x^3/3$ and $\sin 2x - 2x \sim -4x^3/3$.

## Solution

The form is $0/0$. Using $\tan x = x + \dfrac{x^3}{3} + O(x^5)$ and $\sin 2x = 2x - \dfrac{8x^3}{6} + O(x^5)$,

$$\frac{\tan x - x}{\sin 2x - 2x}=\frac{x^3/3 + O(x^5)}{-4x^3/3 + O(x^5)}\longrightarrow \frac{1/3}{-4/3}=\boxed{-\frac{1}{4}}.$$
