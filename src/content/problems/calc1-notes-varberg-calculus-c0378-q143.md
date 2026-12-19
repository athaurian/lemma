---
id: calc1-notes-varberg-calculus-c0378-q143
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 8
question_label: '8'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
audit_notes:
- The extracted integrand is non-elementary, so only a Beta-function reduction is given.
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int (\sin^3 2t)^2\sqrt{\cos 2t}\,dt$

## Hint

Substitute $u = \cos 2t$.

## Solution

Since $(\sin^3 2t)^2 = \sin^6 2t = (1-\cos^2 2t)^3$, with $u = \cos 2t$, $du = -2\sin 2t\,dt$, the integral becomes $-\frac{1}{2}\int (1-u^2)^{5/2}\sqrt{u}\,du$. This is a Beta-type integral with no elementary antiderivative. Its closed form is $\boxed{-\frac{1}{4}B_{\cos^2 2t}\left(\frac{3}{4}, \frac{7}{2}\right) + C}$, where $B$ is the incomplete beta function. The printed integrand may be a typesetting artifact of a simpler product.
