---
id: calc1-notes-varberg-calculus-c0399-q166
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 21
question_label: '21'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q166.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
audit_notes:
- The circuit topology of Figure 5 could not be verified from the text extraction. The component values printed next to the figure were used.
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q165
references:
  - kind: figure
    label: Figure 5
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 419

---

## Problem

Find $I$ as a function of time for the circuit of Figure 5, assuming that the switch is closed and $I=0$ at $t=0$. (Figure 5: $L=3.5\ \mathrm{H}$, $R=1000\ \Omega$, $E=120\sin 377t$ as printed with the figure.)

## Hint

Same series $RL$ equation as in Problem 20: $3.5I^{\prime}+1000I = 120\sin 377t$.

## Solution

With the same data as Figure 4, $I(t) = \frac{120}{Z}\sin(377t-\phi)+\frac{120}{Z}\sin\phi\,e^{-2000t/7}$ with $Z = \sqrt{1000^2+1319.5^2}\approx 1655.6$, $\phi\approx 0.922$, that is $I(t)\approx \boxed{0.0725\sin(377t-0.922)+0.0578e^{-285.7t}}$.
