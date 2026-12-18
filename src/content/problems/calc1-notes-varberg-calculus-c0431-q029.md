---
id: "calc1-notes-varberg-calculus-c0431-q029"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 29
question_label: "Problem Set 8.1 #29"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q029.py"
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

$$f(x)=\begin{cases}\dfrac{e^x-1}{x}, & \text{if } x\neq 0\\[2mm] c, & \text{if } x=0\end{cases}$$

What value of $c$ makes $f(x)$ continuous at $x=0$?

## Hint

Continuity at 0 requires $c=\lim_{x\to 0}(e^x-1)/x$, which is a $0/0$ form.

## Solution

For continuity we need $c=\lim_{x\to 0}\dfrac{e^x-1}{x}$. The form is $0/0$, so by l'Hôpital's Rule

$$\lim_{x\to 0}\frac{e^x-1}{x}=\lim_{x\to 0}\frac{e^x}{1}=1.$$

Hence $c=\boxed{1}$.
