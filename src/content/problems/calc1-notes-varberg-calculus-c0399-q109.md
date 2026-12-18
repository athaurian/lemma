---
id: calc1-notes-varberg-calculus-c0399-q109
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 20
question_label: '20'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q109.py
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
- calc1-notes-varberg-calculus-c0399-q108
- calc1-notes-varberg-calculus-c0399-q107
- calc1-notes-varberg-calculus-c0399-q106
- calc1-notes-varberg-calculus-c0399-q105
- calc1-notes-varberg-calculus-c0399-q104
- calc1-notes-varberg-calculus-c0399-q103
- calc1-notes-varberg-calculus-c0399-q102
---

## Problem

(a) $\int t^2\sqrt{3+5t^2}\,dt$ (b) $\int t^8\sqrt{3+5t^6}\,dt$

## Hint

In (a) use $t = \sqrt{3/5}\sinh v$. In (b) use $w = t^3$.

## Solution

(a) With $t = \sqrt{3/5}\sinh v$ and $\sqrt{3+5t^2} = \sqrt3\cosh v$, the integral reduces to $\frac{3}{25}\int\sinh^2 v\cosh^2 v\,dv = \frac{3}{100}\int\sinh^2 2v\,dv = \frac{3}{100}\left(\frac{\sinh 4v}{8}-\frac{v}{2}\right)$, which gives $\boxed{\frac{t(3+10t^2)\sqrt{3+5t^2}}{40}-\frac{9\sqrt5}{200}\operatorname{arsinh}\frac{\sqrt{15}\,t}{3}+C}$. (b) With $w = t^3$, $t^8dt = \frac{1}{3}w^2dw$: the result is $\boxed{\frac{t^3(3+10t^6)\sqrt{3+5t^6}}{120}-\frac{3\sqrt5}{200}\operatorname{arsinh}\frac{\sqrt{15}\,t^3}{3}+C}$.
