---
id: "calc1-notes-varberg-calculus-c0431-q016"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 16
question_label: "Problem Set 8.1 #16"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q016.py"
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

$$\lim_{x \to 0} \frac{\sin x - \tan x}{x^2 \sin x}$$

## Hint

Write $\sin x - \tan x = \sin x\,(1 - \sec x)$ and simplify before taking the limit.

## Solution

The form is $0/0$. Since $\sin x - \tan x = \sin x\left(1-\dfrac{1}{\cos x}\right)=\dfrac{\sin x(\cos x - 1)}{\cos x}$,

$$\frac{\sin x-\tan x}{x^2\sin x}=\frac{\cos x - 1}{x^2\cos x}\longrightarrow \frac{-x^2/2}{x^2}=\boxed{-\frac{1}{2}}.$$
