---
id: "calc1-notes-varberg-calculus-c0431-q025"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 25
question_label: "Problem Set 8.1 #25"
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
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 434)"
rubric_files: []
references:
  - kind: section
    label: Section 2.5
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 100
    excerpt: 2.5 Limits Involving Trigonometric Functions Theorem B of Section 2.3 says that limits of polynomial functions can always be found by substitution, and limits of rational functions can be found by substitution as long as the denominator is not zero at the limit point. This substitution rule applies to the trigonometric functions as well. This result is stated next. Theorem A
  - kind: section
    label: Section 2.4
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 94
    excerpt: '2.4 Limits at Infinity; Infinite Limits Answers to Concepts Review: 3. -8; -4 + 5c 4. 0 1. 48 2. 4 The deepest problems and most profound paradoxes of mathematics are often intertwined with the use of the concept of the infinite. Yet mathematical progress can in part be measured in terms of our understanding the concept of infinity. We have already used the symbols q and - q in our notation for certain intervals. Thus, 13, q 2 is our way of denoting the set of all real numbers greater than 3. Note 89'
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

In Section 2.5, we worked very hard to prove that $\displaystyle\lim_{x\to 0}\frac{\sin x}{x}=1$; l'Hôpital's Rule allows us to show this in one line. However, even if we had l'Hôpital's Rule, say at the end of Section 2.4, it would not have helped us. Explain why. (We really did need to establish $\lim_{x\to 0}\frac{\sin x}{x}=1$ the way we did in Section 2.5.)

## Hint

What is the derivative of $\sin x$, and how was it obtained?

## Solution

To apply l'Hôpital's Rule to $\lim_{x\to 0}\frac{\sin x}{x}$ we need the derivative of $\sin x$. Computing $(\sin x)'=\cos x$ requires the addition formula for sine together with the limit

$$\lim_{h\to 0}\frac{\sin h}{h}=1,$$

which is exactly the limit being evaluated. Using l'Hôpital's Rule here would therefore be circular: it assumes the very fact to be proved. That is why $\lim_{x\to 0}\frac{\sin x}{x}=1$ had to be established first, by geometric means (the squeeze theorem with areas), in Section 2.5.
