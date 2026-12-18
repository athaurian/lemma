---
id: "calc1-notes-varberg-calculus-c0399-q032"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.4"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-4"
question_number: 32
question_label: "32"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q032.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)"
rubric_files: []
has_diagram: false
references:
  - kind: figure
    label: Figure 6
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 399

---

## Problem

Two circles of radius $b$ intersect as shown in Figure 6 with their centers $2a$ apart $(0<a<b)$. Find the area of the region of their overlap.

## Hint

Each circle contributes a circular segment cut off by the common chord.

## Solution

Place the centers at $(-a,0)$ and $(a,0)$. The circles meet where $x=0$ and $y^2 = b^2-a^2$. In each circle the chord subtends a central angle $2\theta$ with $\cos\theta = a/b$. One segment has area $\frac{1}{2}b^2(2\theta)-\frac{1}{2}\cdot 2a\sqrt{b^2-a^2} = b^2\theta-a\sqrt{b^2-a^2}$, so the overlap is $\boxed{2b^2\arccos\frac{a}{b}-2a\sqrt{b^2-a^2}}$.
