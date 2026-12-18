---
id: "calc1-notes-varberg-calculus-c0431-q056"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 56
question_label: "Problem Set 8.2 #14"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q056.py"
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

$$\lim_{x \to \pi/2} (\tan x - \sec x)$$

## Hint

$\tan x-\sec x=\dfrac{\sin x-1}{\cos x}$, a $0/0$ form.

## Solution

$$\tan x-\sec x=\frac{\sin x-1}{\cos x}.$$

By l'Hôpital's Rule,

$$\lim_{x\to\pi/2}\frac{\sin x-1}{\cos x}=\lim_{x\to\pi/2}\frac{\cos x}{-\sin x}=\boxed{0}.$$
