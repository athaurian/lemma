---
id: calc1-notes-varberg-calculus-c0399-q165
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 20
question_label: '20'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q165.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q166
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q166
references:
  - kind: figure
    label: Figure 4
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 419

---

## Problem

Find $I$ as a function of time for the circuit of Figure 4, assuming that the switch is closed and $I=0$ at $t=0$. (Figure 4: $L=3.5\ \mathrm{H}$, $R=1000\ \Omega$, $E=120\sin 377t$.)

## Hint

$3.5I^{\prime}+1000I = 120\sin 377t$, so $I^{\prime}+\frac{2000}{7}I = \frac{240}{7}\sin 377t$.

## Solution

The steady-state solution is $I_p = \frac{120}{Z}\sin(377t-\phi)$ with $Z = \sqrt{1000^2+(377\cdot 3.5)^2}\approx 1655.6$ and $\phi = \arctan\frac{1319.5}{1000}\approx 0.922$. With $I(0)=0$, $I(t) = \frac{120}{Z}\sin(377t-\phi)+\frac{120}{Z}\sin\phi\,e^{-2000t/7} \approx \boxed{0.0725\sin(377t-0.922)+0.0578e^{-285.7t}}$.
