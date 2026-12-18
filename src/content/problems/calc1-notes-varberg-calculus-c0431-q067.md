---
id: "calc1-notes-varberg-calculus-c0431-q067"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 67
question_label: "Problem Set 8.2 #25"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q067.py"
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

$$\lim_{x \to 0^+} (\tan x)^{2/x}$$

## Hint

This is a $0^\infty$ form. Take logarithms: $\ln y=\dfrac{2\ln(\tan x)}{x}$.

## Solution

Let $y=(\tan x)^{2/x}$, so $\ln y=\dfrac{2\ln(\tan x)}{x}$. As $x\to 0^+$, $\ln(\tan x)\to-\infty$ and $x\to 0^+$, so $\ln y\to -\infty$. Hence

$$\lim_{x\to 0^+}(\tan x)^{2/x}=\boxed{0}.$$
