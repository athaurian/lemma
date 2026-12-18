---
id: calc1-notes-varberg-calculus-c0399-q106
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 17
question_label: '17'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q106.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q113
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q113
- calc1-notes-varberg-calculus-c0399-q112
- calc1-notes-varberg-calculus-c0399-q111
- calc1-notes-varberg-calculus-c0399-q110
- calc1-notes-varberg-calculus-c0399-q109
- calc1-notes-varberg-calculus-c0399-q108
- calc1-notes-varberg-calculus-c0399-q107
- calc1-notes-varberg-calculus-c0399-q105
- calc1-notes-varberg-calculus-c0399-q104
- calc1-notes-varberg-calculus-c0399-q103
- calc1-notes-varberg-calculus-c0399-q102
---

## Problem

(a) $\int x^2\sqrt{9-2x^2}\,dx$ (b) $\int \sin^2 x\cos x\sqrt{9-2\sin^2 x}\,dx$

## Hint

Use $x = \frac{3}{\sqrt2}\sin\theta$ in (a), and $u = \sin x$ in (b).

## Solution

(a) With $x = \frac{3}{\sqrt2}\sin\theta$ the integral becomes $\frac{81}{16\sqrt2}\int\sin^2 2\theta\,d\theta = \frac{81}{32\sqrt2}(\theta-\sin 2\theta\cos 2\theta)$ where $\sin\theta = \frac{\sqrt2 x}{3}$, giving $\boxed{\frac{81}{16\sqrt2}\arcsin\frac{\sqrt2 x}{3}-\frac{x}{16}(9-4x^2)\sqrt{9-2x^2}+C}$. (b) With $u = \sin x$, this is the same integral with $x$ replaced by $\sin x$: $\boxed{\frac{81}{16\sqrt2}\arcsin\frac{\sqrt2\sin x}{3}-\frac{\sin x}{16}(9-4\sin^2x)\sqrt{9-2\sin^2x}+C}$.
