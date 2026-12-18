---
id: "calc1-notes-varberg-calculus-c0399-q145"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.6"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-6"
question_number: 60
question_label: "60"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

Find the coordinates of the first inflection point of the Fresnel function $S(x)$ that is to the right of the origin.

## Hint

Inflection points solve $S^{\prime\prime}(x) = \pi x\cos\frac{\pi x^2}{2} = 0$.

## Solution

$S^{\prime\prime}(x) = \pi x\cos\frac{\pi x^2}{2} = 0$ for $x>0$ when $\frac{\pi x^2}{2} = \frac{\pi}{2}$, i.e. $x=1$. So the first inflection point is $\left(1, S(1)\right) = \left(1, \int_0^1\sin\frac{\pi t^2}{2}dt\right)\approx\boxed{(1, 0.4383)}$.
