---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q060
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Concepts Test'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-concepts
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: true-false
choices:
- key: 'True'
  text: 'True'
- key: 'False'
  text: 'False'
correct_choice: 'True'
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

If $f'(c)$ exists, then $f$ is continuous at $c$.

## Hint

Differentiability implies continuity.

## Solution

If $f$ is differentiable at $c$, then $f$ is continuous at $c$. Indeed, as $x \to c$,
$$f(x) - f(c) = (x - c)\cdot\frac{f(x) - f(c)}{x - c} \to 0 \cdot f'(c) = 0.$$
The assertion is true. The converse fails, since $|x|$ is continuous but not differentiable at $0$.

$$\boxed{\text{True}}$$
