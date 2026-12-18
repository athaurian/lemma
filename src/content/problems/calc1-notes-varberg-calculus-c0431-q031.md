---
id: "calc1-notes-varberg-calculus-c0431-q031"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 31
question_label: "Problem Set 8.1 #31"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 435)"
rubric_files: []
references:
  - kind: section
    label: Section 6.4
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 348
    excerpt: Section 6.4 Length of a Plane Curve and for the parabola we write
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "The displayed surface-area formula is partly garbled in the text layer; it is transcribed as the standard prolate-spheroid formula that matches the extracted fragments."
---

## Problem

Using the concepts of Section 6.4, you can show that the surface area of the prolate spheroid gotten by rotating the ellipse $x^2/a^2 + y^2/b^2 = 1$ $(a>b)$ about the $x$-axis is

$$A = 2\pi b^2 + 2\pi ab\,\frac{\arcsin\!\left(\dfrac{\sqrt{a^2-b^2}}{a}\right)}{\dfrac{\sqrt{a^2-b^2}}{a}}$$

What should $A$ approach as $a\to b^+$? Use l'Hôpital's Rule to show that this does happen.

## Hint

As $a\to b^+$ the eccentricity $e=\sqrt{a^2-b^2}/a$ tends to 0, and $\arcsin e\sim e$.

## Solution

As $a\to b^+$, $e=\dfrac{\sqrt{a^2-b^2}}{a}\to 0$, so we expect

$$A\to 2\pi b^2 + 2\pi b^2\cdot 1 = 4\pi b^2,$$

the surface area of a sphere of radius $b$.

To prove it, write $A=2\pi b^2+2\pi ab\,\dfrac{\arcsin e}{e}$ with $e=\sqrt{a^2-b^2}/a$. As $a\to b^+$ both $\arcsin e$ and $e$ tend to 0, so by l'Hôpital's Rule (in $e$)

$$\lim_{e\to 0}\frac{\arcsin e}{e}=\lim_{e\to 0}\frac{1/\sqrt{1-e^2}}{1}=1.$$

Since $a\to b$ and the other factors are continuous, $A\to 2\pi b^2+2\pi b^2=\boxed{4\pi b^2}$.
