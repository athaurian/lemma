---
id: "calc1-notes-varberg-calculus-c0431-q030"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 30
question_label: "Problem Set 8.1 #30"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q030.py"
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

Let

$$f(x)=\begin{cases}\dfrac{\ln x}{x-1}, & \text{if } x\neq 1\\[2mm] c, & \text{if } x=1\end{cases}$$

What value of $c$ makes $f(x)$ continuous at $x=1$?

## Hint

Continuity at 1 requires $c=\lim_{x\to 1}\ln x/(x-1)$, a $0/0$ form.

## Solution

For continuity we need $c=\lim_{x\to 1}\dfrac{\ln x}{x-1}$. The form is $0/0$, so by l'Hôpital's Rule

$$\lim_{x\to 1}\frac{\ln x}{x-1}=\lim_{x\to 1}\frac{1/x}{1}=1.$$

Hence $\boxed{c=1}$.
