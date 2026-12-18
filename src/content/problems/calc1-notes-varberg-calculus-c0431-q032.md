---
id: "calc1-notes-varberg-calculus-c0431-q032"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 32
question_label: "Problem Set 8.1 #32"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q032.py"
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

Determine constants $a$, $b$, and $c$ so that

$$\lim_{x\to 1}\frac{ax^4+bx^3+1}{(x-1)\sin \pi x}=c.$$

## Hint

For the limit to be finite the numerator must vanish at $x=1$; for it to be finite after that, its derivative must vanish too. Then evaluate the limit with l'Hôpital's Rule.

## Solution

Write $P(x)=ax^4+bx^3+1$. Since $(x-1)\sin\pi x\to 0$, we need $P(1)=0$, i.e. $a+b+1=0$.

Near $x=1$, $\sin\pi x\sim -\pi(x-1)$, so the denominator is $\sim -\pi(x-1)^2$. Hence we also need $P'(1)=0$, i.e. $4a+3b=0$.

Solving $a+b=-1$, $4a+3b=0$ gives $a=3$, $b=-4$.

With $P(x)=3x^4-4x^3+1$: $P(1)=P'(1)=0$, $P''(1)=36-24=12$, while the denominator has second derivative $-2\pi$ at $x=1$. Two applications of l'Hôpital's Rule give

$$c=\lim_{x\to 1}\frac{3x^4-4x^3+1}{(x-1)\sin\pi x}=\frac{12}{-2\pi}=-\frac{6}{\pi}.$$

Hence $\boxed{a=3}$, $\boxed{b=-4}$, $\boxed{c=-\dfrac{6}{\pi}}$.
