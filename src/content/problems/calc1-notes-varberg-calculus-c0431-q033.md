---
id: "calc1-notes-varberg-calculus-c0431-q033"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 33
question_label: "Problem Set 8.1 #33"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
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

L'Hôpital's Rule in its 1696 form said this: If $\lim_{x\to a}f(x)=\lim_{x\to a}g(x)=0$, then $\lim_{x\to a}f(x)/g(x)=f'(a)/g'(a)$, provided that $f'(a)$ and $g'(a)$ both exist and $g'(a)\neq 0$. Prove this result without recourse to Cauchy's Mean Value Theorem.

## Hint

Use the definition of the derivative at $a$: $f(x)=f'(a)(x-a)+o(x-a)$ and similarly for $g$.

## Solution

Since $f$ and $g$ are differentiable at $a$ and $f(a)=g(a)=0$ (the limits equal 0 and both functions are continuous at $a$ by differentiability), the definition of the derivative gives

$$f(x)=f(a)+f'(a)(x-a)+o(x-a)=f'(a)(x-a)+o(x-a),$$

$$g(x)=g'(a)(x-a)+o(x-a),$$

as $x\to a$. Therefore

$$\frac{f(x)}{g(x)}=\frac{f'(a)(x-a)+o(x-a)}{g'(a)(x-a)+o(x-a)}=\frac{f'(a)+o(1)}{g'(a)+o(1)}\longrightarrow \frac{f'(a)}{g'(a)},$$

since $g'(a)\neq 0$. This is exactly the claimed result, and no Mean Value Theorem was used.
