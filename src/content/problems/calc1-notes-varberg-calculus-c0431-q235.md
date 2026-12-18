---
id: "calc1-notes-varberg-calculus-c0431-q235"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 235
question_label: "Problem Set 8.5 Sample Test #18"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q235.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)"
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

$$\lim_{x\to\pi/2}\left(x\tan x-\frac{\pi}{2}\sec x\right)$$

## Hint

Combine over $\cos x$: $\dfrac{x\sin x-\pi/2}{\cos x}$, then apply l'Hôpital's Rule.

## Solution

$$x\tan x-\frac{\pi}{2}\sec x=\frac{x\sin x-\pi/2}{\cos x},$$

a $0/0$ form at $\pi/2$. By l'Hôpital's Rule,

$$\lim_{x\to\pi/2}\frac{x\sin x-\pi/2}{\cos x}=\lim_{x\to\pi/2}\frac{\sin x+x\cos x}{-\sin x}=\frac{1+0}{-1}=\boxed{-1}.$$
