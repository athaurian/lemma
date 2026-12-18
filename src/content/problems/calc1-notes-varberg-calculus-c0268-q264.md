---
id: "calc1-notes-varberg-calculus-c0268-q264"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)"
audit_notes:
  - "The printed key value could not be reconciled with the interval read from the text layer."
---

## Problem

Find the average value of the function on the given interval.

$$h(z) = \frac{\sin\sqrt{z}}{\sqrt{z}},\quad \left[\frac{\pi}{4},\frac{\pi}{2}\right]$$

## Hint

Substitute $u = \sqrt{z}$, so $dz = 2u\,du$ and $\frac{dz}{\sqrt z} = 2\,du$.

## Solution

$$\frac{4}{\pi}\int_{\pi/4}^{\pi/2}\frac{\sin\sqrt{z}}{\sqrt{z}}dz = \frac{8}{\pi}\int_{\sqrt{\pi}/2}^{\sqrt{\pi}/\sqrt{2}}\sin u\,du = \boxed{\frac{8}{\pi}\left[\cos\frac{\sqrt{\pi}}{2}-\cos\frac{\sqrt{2\pi}}{2}\right]}.$$
