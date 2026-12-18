---
id: "calc1-notes-varberg-calculus-c0431-q013"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 13
question_label: "Problem Set 8.1 #13"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q013.py"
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

$$\lim_{x \to 0} \frac{\ln(\cos 2x)}{7x^2}$$

## Hint

The form is $0/0$. Apply l'Hôpital's Rule twice, or use $\ln(\cos 2x)\approx -2x^2$ for small $x$.

## Solution

The form is $0/0$. By l'Hôpital's Rule,

$$\lim_{x\to 0}\frac{\ln(\cos 2x)}{7x^2}=\lim_{x\to 0}\frac{\dfrac{-2\sin 2x}{\cos 2x}}{14x}=\lim_{x\to 0}\frac{-2\tan 2x}{14x}.$$

Since $\tan 2x\sim 2x$, this is $\dfrac{-2\cdot 2x}{14x}=\boxed{-\dfrac{2}{7}}$.
