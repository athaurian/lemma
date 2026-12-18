---
id: "calc1-notes-varberg-calculus-c0431-q017"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 17
question_label: "Problem Set 8.1 #17"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q017.py"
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

$$\lim_{x \to 0^+} \frac{x^2}{\sin x - x}$$

## Hint

The form is $0/0$. Use $\sin x - x \sim -x^3/6$.

## Solution

The form is $0/0$. Since $\sin x - x = -\dfrac{x^3}{6} + O(x^5)$,

$$\frac{x^2}{\sin x - x}=\frac{x^2}{-x^3/6 + O(x^5)}=-\frac{6}{x}+O(x)\longrightarrow \boxed{-\infty}.$$

Equivalently, one application of l'Hôpital's Rule gives $\dfrac{2x}{\cos x - 1}=-\dfrac{2x}{x^2/2}\to -\infty$.
